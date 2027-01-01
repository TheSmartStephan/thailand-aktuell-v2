import fs from 'node:fs';
import path from 'node:path';
import {
  ARCHIVE_LABELS,
  ARCHIVE_RUBRIC_IDS,
  ARCHIVE_RUBRIC_LABELS,
  formatIsoDateForDisplay,
  formatLocalizedIssueNumber,
  getIssueIsoDate,
  getLocalizedIssueSummary,
  parseIssueIsoDate,
  resolveLatestIssueHref,
  type LocalizedIssueSummary,
  type PublishedIssueEntry,
} from '../data/archiveCatalog';
import { EDITIONS } from '../data/editions/index';
import {
  CURRENT_ISSUE_DATE_LABEL,
  CURRENT_ISSUE_NUMBER,
  CURRENT_ISSUE_SLUG,
  ISSUES_ARCHIVE_DIR,
  SITE_BASE_URL,
  resolvePublicHttpsUrl,
} from '../data/sharedMedia';
import { LANGUAGES, type LangCode, type MediaSlotId, type RubricId } from '../data/types';
import { buildAllStandaloneArticlePagesForEdition } from './articlePages';
import { ARTICLE_PAGES_DIR } from './articleSeo';
import { buildSharedMediaScript, buildStandaloneEditionHtml } from './htmlExporter';
import {
  buildRobotsTxt,
  buildRssFeedXml,
  buildSitemapXml,
  type SitemapArticleGroup,
} from './seoFeeds';
import type { BreakingTickerConfig } from './breakingNewsTicker';

export type ArchivedIssueMeta = PublishedIssueEntry;

export interface ArchiveSyncOptions {
  issueNumber?: number;
  slug?: string;
  dateLine?: string;
  breakingTicker?: BreakingTickerConfig;
}

export interface ArchiveSyncResult {
  issueDir: string;
  archiveIndexPath: string;
  issueSlug: string;
  archivedIssues: ArchivedIssueMeta[];
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractRubricHeadlinesFromHtml(html: string): Partial<Record<RubricId, string[]>> {
  const result: Partial<Record<RubricId, string[]>> = {};

  for (let i = 0; i < ARCHIVE_RUBRIC_IDS.length; i++) {
    const rubricId = ARCHIVE_RUBRIC_IDS[i];
    const startIdx = html.indexOf(`<section id="${rubricId}"`);
    if (startIdx < 0) continue;

    let endIdx = -1;
    if (i + 1 < ARCHIVE_RUBRIC_IDS.length) {
      endIdx = html.indexOf(`<section id="${ARCHIVE_RUBRIC_IDS[i + 1]}"`, startIdx);
    }
    if (endIdx < 0) {
      endIdx = html.indexOf('<section id="archiv"', startIdx);
    }
    if (endIdx < 0) {
      endIdx = html.indexOf('<footer', startIdx);
    }
    const chunk = endIdx > startIdx ? html.slice(startIdx, endIdx) : html.slice(startIdx);
    const headlines = [...chunk.matchAll(/<article[^>]*>[\s\S]*?<h3[^>]*>([^<]+)<\/h3>/g)]
      .map((m) => decodeHtmlEntities(m[1]).trim())
      .filter(Boolean);

    if (headlines.length > 0) {
      result[rubricId] = headlines;
    }
  }

  return result;
}

function extractLocalizedSummariesFromIssueDir(
  issueDir: string,
  issueNumber: number,
  availableLangs: LangCode[]
): Partial<Record<LangCode, LocalizedIssueSummary>> {
  const localized: Partial<Record<LangCode, LocalizedIssueSummary>> = {};

  for (const lang of availableLangs) {
    const htmlPath = path.join(issueDir, `thailand-aktuell-${lang}.html`);
    if (!fs.existsSync(htmlPath)) continue;
    try {
      const html = fs.readFileSync(htmlPath, 'utf8');
      const metaMatch = html.match(
        /<div class="masthead-meta">\s*<span>([^<]+)<\/span>\s*<span>([^<]+)<\/span>\s*<span>([^<]+)<\/span>/
      );
      const h3Match = html.match(/<article[^>]*>[\s\S]*?<h3[^>]*>([^<]+)<\/h3>/);
      const rawIssueLine = metaMatch ? decodeHtmlEntities(metaMatch[1]).trim() : '';
      const rawDateLine = metaMatch ? decodeHtmlEntities(metaMatch[3]).trim() : '';
      const leadHeadline = h3Match ? decodeHtmlEntities(h3Match[1]).trim() : '';
      const rubricHeadlines = extractRubricHeadlinesFromHtml(html);

      const issueLabel = rawIssueLine
        ? rawIssueLine.split('·')[0].trim()
        : formatLocalizedIssueNumber(issueNumber, lang);
      const dateLine = rawDateLine ? rawDateLine.split('·')[0].trim() : '';

      if (leadHeadline || dateLine) {
        localized[lang] = {
          issueLabel,
          dateLine: dateLine || `Ausgabe Nr. ${issueNumber}`,
          leadHeadline: leadHeadline || `THAILAND AKTUELL — ${issueLabel}`,
          ...(Object.keys(rubricHeadlines).length > 0 ? { rubricHeadlines } : {}),
        };
      }
    } catch {
      // Ignore individual unreadable file
    }
  }

  return localized;
}

function buildLocalizedSummariesFromCurrentEditions(
  issueNumber: number
): Partial<Record<LangCode, LocalizedIssueSummary>> {
  const localized: Partial<Record<LangCode, LocalizedIssueSummary>> = {};
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const issueLabel = edition.ui.issueLine.split('·')[0].trim() || formatLocalizedIssueNumber(issueNumber, lang.code);
    const dateLine = edition.ui.dateLine.split('·')[0].trim();
    const leadHeadline = edition.rubrics[0]?.articles[0]?.headline ?? edition.metaTitle;
    const rubricHeadlines: Partial<Record<RubricId, string[]>> = {};
    for (const rubric of edition.rubrics) {
      rubricHeadlines[rubric.id] = rubric.articles.map((a) => a.headline);
    }
    localized[lang.code] = {
      issueLabel,
      dateLine,
      leadHeadline,
      rubricHeadlines,
    };
  }
  return localized;
}

function assertSafeSlug(slug: string): string {
  if (!/^ausgabe-[a-z0-9-]+$/i.test(slug) || slug.includes('..')) {
    throw new Error(`Ungültiger Ausgaben-Ordnername: ${slug}`);
  }
  return slug;
}

const HTTPS_ENFORCE_SCRIPT =
  `<script>(function(){var h=location.hostname;var isLocal=!h||h==='localhost'||h==='127.0.0.1'||/^192\\.168\\.|^10\\./.test(h);if(!isLocal){if(location.protocol==='http:'){location.replace('https://'+location.host+location.pathname+location.search+location.hash);return;}var m=document.createElement('meta');m.httpEquiv='Content-Security-Policy';m.content='upgrade-insecure-requests';document.head.appendChild(m);}})();</script>`;

/**
 * Generates an entry `index.html` inside `ausgaben/ausgabe-N/` that detects the visitor's
 * requested (`?lang=`) or browser/smartphone language strictly within the 8 supported
 * app languages (`de`, `th`, `en`, `ru`, `zh`, `fr`, `es`, `it`), falling back to German
 * (`thailand-aktuell-de.html`) while offering immediate language links as fallback.
 */
export function buildIssueRedirectHtml(meta: ArchivedIssueMeta): string {
  const target = 'thailand-aktuell-de.html';
  const canonicalUrl = resolvePublicHttpsUrl(target, meta.slug, SITE_BASE_URL);
  const links = LANGUAGES.map(
    (l) =>
      `<a class="lang-link" href="thailand-aktuell-${l.code}.html"><img src="img/flag-${l.code}.svg" alt="" width="18" height="12" />${escapeHtml(
        l.nativeLabel
      )}</a>`
  ).join('\n      ');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${HTTPS_ENFORCE_SCRIPT}
  <noscript><meta http-equiv="refresh" content="0; url=${target}" /></noscript>
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <title>${escapeHtml(meta.title)}</title>
  <script>
    (function () {
      var supportedLangRe = /^(?:de|th|en|ru|zh|fr|es|it)$/;
      function normalizeSupportedLang(tag) {
        if (typeof tag !== 'string') return '';
        var primary = tag.trim().toLowerCase().split(/[-_]/)[0];
        return supportedLangRe.test(primary) ? primary : '';
      }
      function pickBrowserLang() {
        try {
          var list = [];
          if (typeof navigator !== 'undefined') {
            if (navigator.languages && navigator.languages.length) {
              for (var i = 0; i < navigator.languages.length; i++) list.push(navigator.languages[i]);
            }
            if (navigator.language) list.push(navigator.language);
            if (navigator.userLanguage) list.push(navigator.userLanguage);
            if (navigator.browserLanguage) list.push(navigator.browserLanguage);
          }
          for (var j = 0; j < list.length; j++) {
            var matched = normalizeSupportedLang(list[j]);
            if (matched) return matched;
          }
        } catch (e) {}
        return '';
      }
      function pickRequestedLang() {
        try {
          var params = new URLSearchParams(window.location.search);
          var explicit = normalizeSupportedLang(params.get('lang') || '');
          if (explicit) return explicit;
        } catch (e) {}
        return pickBrowserLang() || 'de';
      }
      var lang = pickRequestedLang();
      var nextTarget = 'thailand-aktuell-' + lang + '.html';
      window.location.replace(nextTarget);
    })();
  </script>
  <style>
    body { font-family: Georgia, 'Times New Roman', serif; background: #faf6ee; color: #161412; margin: 0; padding: 36px 20px; }
    .card { max-width: 680px; margin: 0 auto; background: #fffdf8; border: 1px solid #d4cab8; border-top: 4px solid #161412; padding: 28px; }
    h1 { margin: 0 0 8px; font-size: 28px; letter-spacing: .04em; }
    p { margin: 0 0 18px; color: #544d42; font-size: 15px; }
    .links { display: flex; flex-wrap: wrap; gap: 10px; }
    .lang-link { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border: 1px solid #161412; color: #161412; text-decoration: none; font-family: system-ui, sans-serif; font-size: 13px; font-weight: 600; }
    .lang-link:hover { background: #161412; color: #fff; }
  </style>
</head>
<body>
  <main class="card">
    <h1>THAILAND AKTUELL — Ausgabe Nr. ${meta.issueNumber}</h1>
    <p>${escapeHtml(meta.dateLine)} · <a href="${target}">Zur deutschen Hauptausgabe</a></p>
    <div class="links">
      ${links}
    </div>
  </main>
</body>
</html>
`;
}

const ANTI_CACHE_META_TAGS = `<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
  <meta http-equiv="Pragma" content="no-cache" />
  <meta http-equiv="Expires" content="0" />`;

export interface LatestIssueNavByLang {
  archivedTag: string;
  backLabel: string;
  allIssuesLabel: string;
  currentBadge: string;
  latestIssueLabel: string;
  latestDateLine: string;
  latestLeadHeadline: string;
  href: string;
  overviewHref: string;
}

export interface LatestIssueManifest {
  issueNumber: number;
  slug: string;
  isoDate: string;
  dateLine: string;
  title: string;
  defaultTarget: string;
  targets: Record<LangCode, string>;
  byLang: Record<LangCode, LatestIssueNavByLang>;
}

export function buildArchiveNavByLang(latestIssue: ArchivedIssueMeta): Record<LangCode, LatestIssueNavByLang> {
  const byLang = {} as Record<LangCode, LatestIssueNavByLang>;
  for (const lang of LANGUAGES) {
    const labels = ARCHIVE_LABELS[lang.code];
    const summary = getLocalizedIssueSummary(latestIssue, lang.code);
    byLang[lang.code] = {
      archivedTag: labels.archivedIssueTag,
      backLabel: labels.backToCurrentIssueLabel(latestIssue.issueNumber),
      allIssuesLabel: labels.allIssuesShortLabel,
      currentBadge: labels.currentBadge,
      latestIssueLabel: summary.issueLabel,
      latestDateLine: summary.dateLine,
      latestLeadHeadline: summary.leadHeadline,
      href: resolveLatestIssueHref(latestIssue.slug, lang.code, 'archive-issue'),
      overviewHref: `../archiv.html?lang=${encodeURIComponent(lang.code)}`,
    };
  }
  return byLang;
}

/**
 * Generates `ausgaben/latest.json` — a compact, uncached manifest queried with a
 * timestamp cache-buster (`latest.json?t=...`) by `index.html`, `archiv.html`, and
 * `archive-nav.js` so browsers always jump straight to the newest uploaded issue.
 */
export function buildLatestIssueManifestJson(latestIssue: ArchivedIssueMeta): string {
  const targets = {} as Record<LangCode, string>;
  for (const lang of LANGUAGES) {
    targets[lang.code] = `${encodeURIComponent(latestIssue.slug)}/thailand-aktuell-${lang.code}.html`;
  }
  const manifest: LatestIssueManifest = {
    issueNumber: latestIssue.issueNumber,
    slug: latestIssue.slug,
    isoDate: getIssueIsoDate(latestIssue),
    dateLine: latestIssue.dateLine,
    title: latestIssue.title,
    defaultTarget: targets.de,
    targets,
    byLang: buildArchiveNavByLang(latestIssue),
  };
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

/**
 * Generates `ausgaben/.htaccess` for Apache webhosts (IONOS, Strato, All-Inkl, Hetzner, etc.)
 * so redirect/index/manifest files are never served stale from browser or proxy caches while
 * immutable media assets inside versioned `ausgabe-N/` folders can still be cached cleanly.
 */
export function buildArchiveHtaccess(): string {
  return `# Auto-generated by THAILAND AKTUELL — prevents stale browser caching of latest-issue redirects
<IfModule mod_headers.c>
  <FilesMatch "^(index\\.html|archiv\\.html|latest\\.json|archive-nav\\.js|shared-media\\.js|sitemap\\.xml|robots\\.txt|feed-[a-z]{2}\\.xml)$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
    Header set Pragma "no-cache"
    Header set Expires "0"
  </FilesMatch>

  <FilesMatch "^thailand-aktuell-[a-z]{2}\\.html$">
    Header set Cache-Control "no-cache, must-revalidate"
  </FilesMatch>

  <FilesMatch "\\.(jpg|jpeg|png|webp|gif|svg|mp4|webm|ogg|mov|woff2|css)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType application/json "access plus 0 seconds"
  ExpiresByType application/javascript "access plus 0 seconds"
  ExpiresByType text/javascript "access plus 0 seconds"
</IfModule>
`;
}

/**
 * Generates `ausgaben/_headers` for Cloudflare Pages / Netlify static hosting.
 */
export function buildArchiveStaticHeaders(): string {
  return `# Auto-generated by THAILAND AKTUELL — prevents stale caching of entrypoints and archive manifests
/
  Cache-Control: no-cache, no-store, must-revalidate
  Pragma: no-cache
  Expires: 0

/index.html
  Cache-Control: no-cache, no-store, must-revalidate
  Pragma: no-cache
  Expires: 0

/archiv.html
  Cache-Control: no-cache, no-store, must-revalidate
  Pragma: no-cache
  Expires: 0

/latest.json
  Cache-Control: no-cache, no-store, must-revalidate
  Pragma: no-cache
  Expires: 0

/archive-nav.js
  Cache-Control: no-cache, no-store, must-revalidate
  Pragma: no-cache
  Expires: 0

/sitemap.xml
  Cache-Control: no-cache, no-store, must-revalidate

/feed-*.xml
  Cache-Control: no-cache, no-store, must-revalidate
`;
}

/**
 * Generates a tiny cache-busting loader tag for `../archive-nav.js` embedded in archived issues
 * so bookmarked older issues always fetch the newest return-bar target without stale caching.
 */
export function buildArchiveNavLoaderScriptTag(): string {
  return `<script data-archive-nav-loader="true">(function(){var s=document.createElement('script');s.src=window.location.protocol==='file:'?'../archive-nav.js':'../archive-nav.js?t='+Date.now();s.defer=true;(document.head||document.body).appendChild(s);})();</script>`;
}

/**
 * Generates `ausgaben/index.html` which checks `latest.json?t=<timestamp>` with `cache: 'no-store'`
 * and automatically detects the visitor's preferred browser/smartphone language strictly within
 * the 8 supported app languages (`de`, `th`, `en`, `ru`, `zh`, `fr`, `es`, `it`), with `?lang=xx`
 * taking priority and German (`ausgabe-N/thailand-aktuell-de.html`) as clean fallback.
 */
export function buildLatestIssueRedirectHtml(issues: ArchivedIssueMeta[]): string {
  const latest = issues[0];
  if (!latest) {
    return buildArchiveIndexHtml(issues);
  }
  const encodedSlug = encodeURIComponent(latest.slug);
  const target = `${encodedSlug}/thailand-aktuell-de.html`;
  const canonicalUrl = resolvePublicHttpsUrl(target, undefined, SITE_BASE_URL);
  const langLinks = LANGUAGES.map(
    (l) =>
      `<a class="lang-link" href="${encodedSlug}/thailand-aktuell-${l.code}.html">${escapeHtml(l.nativeLabel)}</a>`
  ).join('\n      ');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${ANTI_CACHE_META_TAGS}
  ${HTTPS_ENFORCE_SCRIPT}
  <noscript><meta http-equiv="refresh" content="0; url=${target}" /></noscript>
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <title>${escapeHtml(latest.title)}</title>
  <script>
    (function () {
      var fallbackTarget = ${JSON.stringify(target)};
      var allowedPattern = /^ausgabe-\\d+\\/thailand-aktuell-(?:de|th|en|ru|zh|fr|es|it)\\.html$/;
      var supportedLangRe = /^(?:de|th|en|ru|zh|fr|es|it)$/;
      var redirected = false;
      function normalizeSupportedLang(tag) {
        if (typeof tag !== 'string') return '';
        var primary = tag.trim().toLowerCase().split(/[-_]/)[0];
        return supportedLangRe.test(primary) ? primary : '';
      }
      function pickBrowserLang() {
        try {
          var list = [];
          if (typeof navigator !== 'undefined') {
            if (navigator.languages && navigator.languages.length) {
              for (var i = 0; i < navigator.languages.length; i++) list.push(navigator.languages[i]);
            }
            if (navigator.language) list.push(navigator.language);
            if (navigator.userLanguage) list.push(navigator.userLanguage);
            if (navigator.browserLanguage) list.push(navigator.browserLanguage);
          }
          for (var j = 0; j < list.length; j++) {
            var matched = normalizeSupportedLang(list[j]);
            if (matched) return matched;
          }
        } catch (e) {}
        return '';
      }
      function pickRequestedLang() {
        try {
          var params = new URLSearchParams(window.location.search);
          var explicit = normalizeSupportedLang(params.get('lang') || '');
          if (explicit) return explicit;
        } catch (e) {}
        return pickBrowserLang() || 'de';
      }
      function go(nextTarget) {
        if (redirected) return;
        redirected = true;
        window.location.replace(nextTarget && allowedPattern.test(nextTarget) ? nextTarget : fallbackTarget);
      }
      var lang = pickRequestedLang();
      var localizedFallback = lang === 'de' ? fallbackTarget : fallbackTarget.replace('-de.html', '-' + lang + '.html');
      if (window.location.protocol === 'file:' || typeof window.fetch !== 'function') {
        go(localizedFallback);
        return;
      }
      var timer = window.setTimeout(function () {
        go(localizedFallback);
      }, 1500);
      try {
        window
          .fetch('latest.json?t=' + Date.now(), { cache: 'no-store' })
          .then(function (res) {
            return res && res.ok ? res.json() : null;
          })
          .then(function (data) {
            window.clearTimeout(timer);
            var candidate =
              data && data.targets && typeof data.targets[lang] === 'string'
                ? data.targets[lang]
                : data && typeof data.defaultTarget === 'string'
                  ? data.defaultTarget
                  : localizedFallback;
            go(candidate);
          })
          .catch(function () {
            window.clearTimeout(timer);
            go(localizedFallback);
          });
      } catch (e) {
        window.clearTimeout(timer);
        go(localizedFallback);
      }
    })();
  </script>
  <style>
    body { font-family: Georgia, 'Times New Roman', serif; background: #faf6ee; color: #161412; margin: 0; padding: 36px 20px; }
    .card { max-width: 680px; margin: 0 auto; background: #fffdf8; border: 1px solid #d4cab8; border-top: 4px solid #161412; padding: 28px; }
    h1 { margin: 0 0 8px; font-size: 28px; letter-spacing: .04em; }
    p { margin: 0 0 18px; color: #544d42; font-size: 15px; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
    .btn { display: inline-flex; align-items: center; padding: 8px 14px; border: 1px solid #161412; color: #161412; text-decoration: none; font-family: system-ui, sans-serif; font-size: 13px; font-weight: 600; }
    .btn-primary { background: #161412; color: #fff; }
    .btn:hover { background: #8c1d18; border-color: #8c1d18; color: #fff; }
    .langs { display: flex; flex-wrap: wrap; gap: 8px; padding-top: 12px; border-top: 1px solid #e2dacb; }
    .lang-link { display: inline-flex; align-items: center; padding: 5px 10px; border: 1px solid #cfc6b5; color: #3a342c; text-decoration: none; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 600; }
    .lang-link:hover { background: #161412; border-color: #161412; color: #fff; }
  </style>
</head>
<body>
  <main class="card">
    <h1>THAILAND AKTUELL — Ausgabe Nr. ${latest.issueNumber}</h1>
    <p>${escapeHtml(latest.dateLine)} · Automatische Sprachweiterleitung zur aktuellen Ausgabe…</p>
    <div class="actions">
      <a class="btn btn-primary" href="${target}">Aktuelle Ausgabe (Deutsch) öffnen</a>
      <a class="btn" href="archiv.html">Alle Ausgaben im Archiv</a>
    </div>
    <nav class="langs" aria-label="Sprachausgaben">
      ${langLinks}
    </nav>
  </main>
</body>
</html>
`;
}

export const ARCHIVE_NAV_STYLE_START = '<!-- THAILAND-AKTUELL-ARCHIVE-NAV-STYLE:START -->';
export const ARCHIVE_NAV_STYLE_END = '<!-- THAILAND-AKTUELL-ARCHIVE-NAV-STYLE:END -->';
export const ARCHIVE_NAV_BAR_START = '<!-- THAILAND-AKTUELL-ARCHIVE-NAV-BAR:START -->';
export const ARCHIVE_NAV_BAR_END = '<!-- THAILAND-AKTUELL-ARCHIVE-NAV-BAR:END -->';
export const ARCHIVE_NAV_FOOTER_START = '<!-- THAILAND-AKTUELL-ARCHIVE-NAV-FOOTER:START -->';
export const ARCHIVE_NAV_FOOTER_END = '<!-- THAILAND-AKTUELL-ARCHIVE-NAV-FOOTER:END -->';
export const ARCHIVE_NAV_SCRIPT_START = '<!-- THAILAND-AKTUELL-ARCHIVE-NAV-SCRIPT:START -->';
export const ARCHIVE_NAV_SCRIPT_END = '<!-- THAILAND-AKTUELL-ARCHIVE-NAV-SCRIPT:END -->';

const ARCHIVE_RETURN_BAR_CSS = `
    .archive-return-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px 16px; padding:10px 14px; margin:12px 0 0; background:#EFECE3; border:1px solid #CBC4B6; border-left:4px solid #8B1E24; font-family:system-ui,-apple-system,sans-serif; font-size:12px; color:#161412; }
    .archive-return-bar[hidden] { display:none !important; }
    .archive-return-bar.is-footer-return { margin:28px 0 0; }
    .archive-return-info { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .archive-return-badge { display:inline-block; padding:2px 7px; background:#8B1E24; color:#F8F5EE; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; }
    .archive-return-meta { font-family:'IBM Plex Mono',ui-monospace,monospace; font-size:11px; color:#524B42; }
    .archive-return-actions { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .archive-return-primary { display:inline-flex; align-items:center; gap:6px; padding:6px 12px; background:#8B1E24; color:#F8F5EE; text-decoration:none; font-weight:700; font-size:12px; border:1px solid #8B1E24; transition:background .15s; }
    .archive-return-primary:hover { background:#6E161B; color:#F8F5EE; }
    .archive-return-secondary { display:inline-flex; align-items:center; gap:6px; padding:6px 11px; background:#F8F5EE; color:#161412; text-decoration:none; font-weight:600; font-size:12px; border:1px solid #161412; transition:background .15s,color .15s; }
    .archive-return-secondary:hover { background:#161412; color:#F8F5EE; }
    @media print { .archive-return-bar { display:none !important; } }`;

/**
 * Renders the broadsheet Archive Return Bar HTML for a given edition & language.
 * Shown immediately on older archived editions and kept hidden on the current issue
 * until a newer issue updates `ausgaben/archive-nav.js`.
 */
export function buildArchiveReturnBarHtml(options: {
  lang: LangCode;
  pageIssueSlug: string;
  pageIssueNumber: number;
  pageDateLine?: string;
  latestIssueSlug: string;
  latestIssueNumber: number;
  hidden?: boolean;
  variant?: 'top' | 'footer';
}): string {
  const { lang, pageIssueSlug, pageIssueNumber, pageDateLine, latestIssueSlug, latestIssueNumber, hidden, variant = 'top' } = options;
  const labels = ARCHIVE_LABELS[lang];
  const issueLabel = formatLocalizedIssueNumber(pageIssueNumber, lang);
  const metaText = pageDateLine ? `${issueLabel} · ${pageDateLine}` : issueLabel;
  const currentHref = resolveLatestIssueHref(latestIssueSlug, lang, 'archive-issue');
  const overviewHref = `../archiv.html?lang=${encodeURIComponent(lang)}`;
  const hiddenAttr = hidden ? ' hidden' : '';
  const extraClass = variant === 'footer' ? ' is-footer-return' : '';

  return `<div class="archive-return-bar${extraClass} no-print" data-archive-return-bar="${variant}" data-issue-slug="${escapeHtml(pageIssueSlug)}" data-issue-number="${pageIssueNumber}" data-lang="${lang}" role="region" aria-label="${escapeHtml(labels.archivedIssueTag)}"${hiddenAttr}>
      <div class="archive-return-info">
        <span class="archive-return-badge" data-archive-return-badge="true">${escapeHtml(labels.archivedIssueTag)}</span>
        <span class="archive-return-meta" data-archive-return-meta="true">${escapeHtml(metaText)}</span>
      </div>
      <div class="archive-return-actions">
        <a class="archive-return-primary" data-archive-return-current="true" href="${escapeHtml(currentHref)}">← ${escapeHtml(labels.backToCurrentIssueLabel(latestIssueNumber))}</a>
        <a class="archive-return-secondary" data-archive-return-overview="true" href="${escapeHtml(overviewHref)}">${escapeHtml(labels.allIssuesShortLabel)}</a>
      </div>
    </div>`;
}

/**
 * Generates `ausgaben/archive-nav.js` — a tiny shared script loaded by all archived issues
 * (`ausgaben/ausgabe-N/thailand-aktuell-<lang>.html`) so that the moment a newer issue is
 * published, every older issue automatically shows a localized "Back to Current Issue" bar
 * pointing to the newest issue in the exact same language.
 */
export function buildArchiveNavScript(latestIssue: ArchivedIssueMeta): string {
  const byLang = buildArchiveNavByLang(latestIssue);

  const payload = JSON.stringify({
    latestSlug: latestIssue.slug,
    latestIssueNumber: latestIssue.issueNumber,
    byLang,
  }).replace(/</g, '\\u003c');

  return `// Auto-generated by THAILAND AKTUELL — keeps all archived editions linked to the latest issue in the same language
(function () {
  var NAV = ${payload};
  window.THAILAND_AKTUELL_ARCHIVE_NAV = NAV;

  function detectLang(navObj) {
    var attr = (document.documentElement.getAttribute('data-edition-lang') || (document.body && document.body.getAttribute('data-active-lang')) || '').toLowerCase();
    if (navObj.byLang[attr]) return attr;
    var m = (window.location.pathname || '').match(/thailand-aktuell-(de|th|en|ru|zh|fr|es|it)\\.html/i);
    if (m && navObj.byLang[m[1].toLowerCase()]) return m[1].toLowerCase();
    return 'de';
  }

  function detectSlug() {
    var bar = document.querySelector('[data-archive-return-bar]');
    if (bar && bar.getAttribute('data-issue-slug')) return bar.getAttribute('data-issue-slug');
    var m = (window.location.pathname || '').match(/\\/(ausgabe-[^/]+)\\//i);
    return m ? m[1] : '';
  }

  function applyArchiveReturnNav(navObj) {
    var activeNav = navObj || NAV;
    var lang = detectLang(activeNav);
    var info = activeNav.byLang[lang] || activeNav.byLang.de;
    if (!info) return;
    var pageSlug = detectSlug();
    var isArchived = Boolean(pageSlug && pageSlug !== activeNav.latestSlug);

    document.querySelectorAll('[data-archive-return-bar]').forEach(function (bar) {
      var badge = bar.querySelector('[data-archive-return-badge]');
      var curLink = bar.querySelector('[data-archive-return-current]');
      var ovLink = bar.querySelector('[data-archive-return-overview]');
      if (badge) badge.textContent = info.archivedTag;
      if (curLink) {
        curLink.setAttribute('href', info.href);
        curLink.textContent = '← ' + info.backLabel;
      }
      if (ovLink) {
        ovLink.setAttribute('href', info.overviewHref);
        ovLink.textContent = info.allIssuesLabel;
      }
      if (isArchived) {
        bar.removeAttribute('hidden');
      } else {
        bar.setAttribute('hidden', '');
      }
    });

    // On older issues that contain an inline #archiv list from when they were published,
    // remove stale "Current Issue" badges on old cards and prepend a direct link to the latest issue.
    if (isArchived) {
      var archiveList = document.querySelector('#archiv .archive-list');
      if (archiveList) {
        archiveList.querySelectorAll('.archive-current-tag, .archive-current-badge').forEach(function (badge) {
          var card = badge.closest('.archive-item');
          var cardSlug = card ? card.getAttribute('data-archive-slug') : '';
          if (cardSlug !== activeNav.latestSlug) {
            badge.style.display = 'none';
          }
        });

        var hasLatestCard = Boolean(
          archiveList.querySelector('[data-archive-slug="' + activeNav.latestSlug + '"]') ||
          archiveList.querySelector('a[href*="' + activeNav.latestSlug + '/thailand-aktuell-"]')
        );
        if (!hasLatestCard) {
          var latestCard = document.createElement('article');
          latestCard.className = 'archive-item';
          latestCard.setAttribute('data-archive-slug', activeNav.latestSlug);
          latestCard.setAttribute('data-injected-latest', 'true');

          var metaRow = document.createElement('div');
          metaRow.className = 'archive-item-meta';
          var leftMeta = document.createElement('div');
          leftMeta.className = 'archive-item-meta-left';
          var numSpan = document.createElement('span');
          numSpan.className = 'archive-issue-num';
          numSpan.textContent = info.latestIssueLabel;
          var sep = document.createElement('span');
          sep.className = 'nav-sep';
          sep.setAttribute('aria-hidden', 'true');
          sep.textContent = '·';
          var dateSpan = document.createElement('span');
          dateSpan.className = 'meta-mono';
          dateSpan.textContent = info.latestDateLine;
          leftMeta.appendChild(numSpan);
          leftMeta.appendChild(sep);
          leftMeta.appendChild(dateSpan);

          var badgeSpan = document.createElement('span');
          badgeSpan.className = 'archive-current-tag';
          badgeSpan.textContent = info.currentBadge;
          metaRow.appendChild(leftMeta);
          metaRow.appendChild(badgeSpan);

          var h3 = document.createElement('h3');
          h3.className = 'archive-item-title';
          var a = document.createElement('a');
          a.setAttribute('href', info.href);
          a.textContent = info.latestLeadHeadline;
          h3.appendChild(a);

          latestCard.appendChild(metaRow);
          latestCard.appendChild(h3);
          archiveList.insertBefore(latestCard, archiveList.firstChild);
        }
      }
    }
  }

  function refreshFromLiveManifest() {
    if (window.location.protocol === 'file:' || typeof window.fetch !== 'function') return;
    try {
      window
        .fetch('../latest.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (res) {
          return res && res.ok ? res.json() : null;
        })
        .then(function (data) {
          if (
            data &&
            typeof data.slug === 'string' &&
            /^ausgabe-\\d+$/.test(data.slug) &&
            typeof data.issueNumber === 'number' &&
            data.issueNumber > NAV.latestIssueNumber &&
            data.byLang &&
            data.byLang.de
          ) {
            NAV = {
              latestSlug: data.slug,
              latestIssueNumber: data.issueNumber,
              byLang: data.byLang,
            };
            window.THAILAND_AKTUELL_ARCHIVE_NAV = NAV;
            applyArchiveReturnNav(NAV);
          }
        })
        .catch(function () {
          // Keep static fallback NAV on offline/network error
        });
    } catch (e) {
      // Ignore fetch errors
    }
  }

  function init() {
    applyArchiveReturnNav(NAV);
    refreshFromLiveManifest();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
`;
}

function replaceOrInsertMarkerBlock(
  html: string,
  startMarker: string,
  endMarker: string,
  content: string,
  insertMatcher: RegExp,
  position: 'before' | 'after'
): string {
  const wrapped = `${startMarker}\n${content}\n${endMarker}`;
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    return `${html.slice(0, startIdx)}${wrapped}${html.slice(endIdx + endMarker.length)}`;
  }
  return html.replace(insertMatcher, (match) =>
    position === 'before' ? `${wrapped}\n${match}` : `${match}\n${wrapped}`
  );
}

/**
 * Surgically and idempotently adds (or updates) the language-preserving "Back to Current Issue"
 * navigation bar inside older archived issues (`ausgaben/ausgabe-5/`, `ausgaben/ausgabe-6/`, etc.)
 * without altering any article text, headlines, SEO tags, or images.
 */
export function syncArchiveReturnNavInOlderIssues(
  archiveRoot: string,
  archivedIssues: ArchivedIssueMeta[],
  latestIssue: ArchivedIssueMeta
): void {
  const styleBlock = `<style data-archive-return-style="true">${ARCHIVE_RETURN_BAR_CSS}\n  </style>`;
  const scriptBlock = buildArchiveNavLoaderScriptTag();

  for (const issue of archivedIssues) {
    if (issue.slug === latestIssue.slug) continue;
    const issueDir = path.join(archiveRoot, issue.slug);
    if (!fs.existsSync(issueDir)) continue;

    for (const lang of LANGUAGES) {
      const filePath = path.join(issueDir, `thailand-aktuell-${lang.code}.html`);
      if (!fs.existsSync(filePath)) continue;

      let html = fs.readFileSync(filePath, 'utf8');
      const summary = getLocalizedIssueSummary(issue, lang.code);
      const topBar = buildArchiveReturnBarHtml({
        lang: lang.code,
        pageIssueSlug: issue.slug,
        pageIssueNumber: issue.issueNumber,
        pageDateLine: summary.dateLine,
        latestIssueSlug: latestIssue.slug,
        latestIssueNumber: latestIssue.issueNumber,
        hidden: false,
        variant: 'top',
      });
      const footerBar = buildArchiveReturnBarHtml({
        lang: lang.code,
        pageIssueSlug: issue.slug,
        pageIssueNumber: issue.issueNumber,
        pageDateLine: summary.dateLine,
        latestIssueSlug: latestIssue.slug,
        latestIssueNumber: latestIssue.issueNumber,
        hidden: false,
        variant: 'footer',
      });

      const originalHtml = html;
      html = replaceOrInsertMarkerBlock(html, ARCHIVE_NAV_STYLE_START, ARCHIVE_NAV_STYLE_END, styleBlock, /<\/head>/i, 'before');
      html = replaceOrInsertMarkerBlock(html, ARCHIVE_NAV_BAR_START, ARCHIVE_NAV_BAR_END, topBar, /<header\s+class="masthead">/i, 'before');
      html = replaceOrInsertMarkerBlock(html, ARCHIVE_NAV_FOOTER_START, ARCHIVE_NAV_FOOTER_END, footerBar, /<footer\s+id="impressum">/i, 'before');
      html = replaceOrInsertMarkerBlock(html, ARCHIVE_NAV_SCRIPT_START, ARCHIVE_NAV_SCRIPT_END, scriptBlock, /<\/body>/i, 'before');

      if (html !== originalHtml) {
        fs.writeFileSync(filePath, html, 'utf8');
      }
    }
  }
}

/**
 * Builds the classic broadsheet-styled archive overview (`ausgaben/archiv.html`) listing every
 * archived issue folder (`ausgabe-N`) newest first, with full 7-language support (`?lang=`)
 * and a direct "Back to Current Issue" button preserving the reader's active language.
 */
export function buildArchiveIndexHtml(issues: ArchivedIssueMeta[]): string {
  const deLabels = ARCHIVE_LABELS.de;
  const deRubricLabels = ARCHIVE_RUBRIC_LABELS.de;
  const latestIssue = issues[0];
  const latestSlug = latestIssue?.slug ?? CURRENT_ISSUE_SLUG;
  const latestNum = latestIssue?.issueNumber ?? CURRENT_ISSUE_NUMBER;
  const flagBaseDir = latestIssue ? `${encodeURIComponent(latestIssue.slug)}/img` : 'img';

  const uniqueDates = Array.from(
    new Set(issues.map((i) => getIssueIsoDate(i)).filter(Boolean))
  ).sort((a, b) => b.localeCompare(a));

  const dateOptionsHtml = uniqueDates
    .map((iso) => `<option value="${escapeHtml(iso)}">${escapeHtml(formatIsoDateForDisplay(iso, 'de'))}</option>`)
    .join('\n          ');

  const rubricOptionsHtml = ARCHIVE_RUBRIC_IDS.map(
    (rId) => `<option value="${rId}">${escapeHtml(deRubricLabels[rId])}</option>`
  ).join('\n          ');

  // Build multilingual dataset for archiv.html so switching language or opening `?lang=en|th|...`
  // localizes every UI label, issue headline, date, matched rubric headline, and "Back to Current Issue" link.
  const archiveIssuesData = issues.map((issue) => {
    const isoDate = getIssueIsoDate(issue);
    const localizedByLang: Record<
      string,
      {
        issueLabel: string;
        dateLine: string;
        displayDate: string;
        leadHeadline: string;
        hrefBase: string;
        rubricHeadlines: Partial<Record<RubricId, string[]>>;
      }
    > = {};

    for (const lang of LANGUAGES) {
      const summary = getLocalizedIssueSummary(issue, lang.code);
      const targetLang = issue.languages.includes(lang.code) ? lang.code : (issue.languages[0] ?? 'de');
      localizedByLang[lang.code] = {
        issueLabel: summary.issueLabel,
        dateLine: summary.dateLine,
        displayDate: formatIsoDateForDisplay(isoDate, lang.code),
        leadHeadline: summary.leadHeadline,
        hrefBase: `${encodeURIComponent(issue.slug)}/thailand-aktuell-${targetLang}.html`,
        rubricHeadlines: summary.rubricHeadlines ?? {},
      };
    }

    return {
      slug: issue.slug,
      issueNumber: issue.issueNumber,
      isoDate,
      isCurrent: issue.slug === latestSlug,
      localized: localizedByLang,
    };
  });

  const uiByLang: Record<
    string,
    {
      kicker: string;
      sub: string;
      backToCurrent: string;
      backToCurrentHref: string;
      currentBadge: string;
      searchLabel: string;
      searchPlaceholder: string;
      dateFilterLabel: string;
      allDatesOption: string;
      rubricFilterLabel: string;
      allRubricsOption: string;
      resetFiltersLabel: string;
      noResultsHeading: string;
      noResultsBody: string;
      matchingArticlesHeading: string;
      rubricArticlesPrefix: string;
      rubricArticlesSuffix: string;
      totalCountLabel: string;
      filteredTemplate: string;
      footerCountLabel: string;
      rubricLabels: Record<RubricId, string>;
      dateDisplay: Record<string, string>;
    }
  > = {};

  for (const lang of LANGUAGES) {
    const l = ARCHIVE_LABELS[lang.code];
    const dateDisplay: Record<string, string> = {};
    for (const iso of uniqueDates) {
      dateDisplay[iso] = formatIsoDateForDisplay(iso, lang.code);
    }
    const sampleRubricHeading = l.rubricArticlesHeading('__R__');
    const [prefix, suffix = ''] = sampleRubricHeading.split('__R__');
    uiByLang[lang.code] = {
      kicker: `THAILAND AKTUELL · ${l.navLabel}`,
      sub: l.subheading,
      backToCurrent: l.backToCurrentIssueLabel(latestNum),
      backToCurrentHref: resolveLatestIssueHref(latestSlug, lang.code, 'archive-overview'),
      currentBadge: l.currentBadge,
      searchLabel: l.searchLabel,
      searchPlaceholder: l.searchPlaceholder,
      dateFilterLabel: l.dateFilterLabel,
      allDatesOption: l.allDatesOption,
      rubricFilterLabel: l.rubricFilterLabel,
      allRubricsOption: l.allRubricsOption,
      resetFiltersLabel: l.resetFiltersLabel,
      noResultsHeading: l.noResultsHeading,
      noResultsBody: l.noResultsBody,
      matchingArticlesHeading: l.matchingArticlesHeading,
      rubricArticlesPrefix: prefix,
      rubricArticlesSuffix: suffix,
      totalCountLabel: l.issueCountLabel(issues.length),
      filteredTemplate: l.filteredCountLabel(0, issues.length).replace('0', '__V__'),
      footerCountLabel: l.issueCountLabel(issues.length),
      rubricLabels: ARCHIVE_RUBRIC_LABELS[lang.code],
      dateDisplay,
    };
  }

  const serializedIssuesData = JSON.stringify(archiveIssuesData).replace(/</g, '\\u003c');
  const serializedUiByLang = JSON.stringify(uiByLang).replace(/</g, '\\u003c');

  const topFlagsHtml = LANGUAGES.map(
    (l) =>
      `<a class="top-lang-btn${l.code === 'de' ? ' is-active' : ''}" href="?lang=${l.code}" data-archive-ui-lang="${l.code}" data-flag-src="${flagBaseDir}/flag-${l.code}.svg" data-native-label="${escapeHtml(l.nativeLabel)}" hreflang="${l.htmlLang}"><span class="top-lang-main"><img src="${flagBaseDir}/flag-${l.code}.svg" alt="" width="18" height="12" /><span>${escapeHtml(l.nativeLabel)}</span></span><span class="top-lang-check" aria-hidden="true">✓</span></a>`
  ).join('\n          ');

  const rowsHtml = issues
    .map((issue) => {
      const isoDate = getIssueIsoDate(issue);
      const isLatest = issue.slug === latestSlug;
      const langLinks = LANGUAGES.filter((l) => issue.languages.includes(l.code))
        .map(
          (l) =>
            `<a class="lang-btn${l.code === 'de' ? ' is-active-lang' : ''}" data-card-lang="${l.code}" data-base-href="${encodeURIComponent(issue.slug)}/thailand-aktuell-${l.code}.html" href="${encodeURIComponent(issue.slug)}/thailand-aktuell-${l.code}.html"><img src="${encodeURIComponent(
              issue.slug
            )}/img/flag-${l.code}.svg" alt="" width="16" height="11" /><span>${escapeHtml(l.nativeLabel)}</span></a>`
        )
        .join('\n          ');

      return `
      <article class="issue-card" data-archive-slug="${escapeHtml(issue.slug)}" data-archive-date="${escapeHtml(isoDate)}">
        <div class="issue-meta">
          <div class="issue-meta-left">
            <span class="issue-num" data-card-issue-label="true">Ausgabe Nr. ${issue.issueNumber}</span>
            <span class="issue-date" data-card-date-line="true">${escapeHtml(issue.dateLine)}</span>
          </div>
          ${isLatest ? `<span class="current-badge" data-card-current-badge="true">${escapeHtml(deLabels.currentBadge)}</span>` : ''}
        </div>
        <h2><a data-archive-primary-link="true" href="${encodeURIComponent(issue.slug)}/thailand-aktuell-de.html">${escapeHtml(issue.leadHeadline)}</a></h2>
        <div class="archive-matches" data-archive-matches="true" style="display:none"></div>
        <div class="lang-row">
          ${langLinks}
        </div>
      </article>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${ANTI_CACHE_META_TAGS}
  ${HTTPS_ENFORCE_SCRIPT}
  <link rel="canonical" href="${escapeHtml(resolvePublicHttpsUrl('archiv.html', undefined, SITE_BASE_URL))}" />
  <title>THAILAND AKTUELL — Ausgaben-Archiv</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #faf6ee; color: #161412; font-family: Georgia, 'Times New Roman', serif; line-height: 1.55; }
    .sheet { max-width: 980px; margin: 28px auto; background: #fffdf8; border: 1px solid #d4cab8; padding: 26px 32px 36px; }
    .top-nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 14px; padding-bottom: 14px; margin-bottom: 18px; border-bottom: 1px solid #d4cab8; font-family: system-ui, sans-serif; }
    .lang-dropdown { position: relative; display: inline-block; }
    .lang-dropdown-btn { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border: 1px solid #d4cab8; background: #fffdf8; color: #161412; cursor: pointer; transition: background .15s, border-color .15s; }
    .lang-dropdown-btn:hover, .lang-dropdown-btn[aria-expanded="true"] { background: #f3efe6; border-color: #8c1d18; }
    .lang-dropdown-btn img { display: block; width: 20px; height: 14px; object-fit: cover; box-shadow: 0 0 0 1px rgba(0,0,0,.15); }
    .lang-dropdown-chevron { width: 12px; height: 12px; color: #5c5448; flex-shrink: 0; transition: transform .15s ease, color .15s ease; }
    .lang-dropdown-btn[aria-expanded="true"] .lang-dropdown-chevron { transform: rotate(180deg); color: #8c1d18; }
    .lang-dropdown-menu { position: absolute; top: calc(100% + 5px); left: 0; z-index: 60; min-width: 184px; padding: 4px 0; border: 1px solid #161412; background: #fffdf8; box-shadow: 0 10px 24px rgba(22,20,18,.18); }
    .lang-dropdown-menu[hidden] { display: none !important; }
    .top-lang-btn { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px 12px; border-left: 2px solid transparent; color: #5c5448; text-decoration: none; font-size: 12px; font-weight: 500; white-space: nowrap; }
    .top-lang-main { display: inline-flex; align-items: center; gap: 8px; }
    .top-lang-main img { display: block; width: 18px; height: 12px; object-fit: cover; box-shadow: 0 0 0 1px rgba(0,0,0,.15); }
    .top-lang-btn:hover { background: #f3efe6; color: #161412; }
    .top-lang-btn.is-active { border-left-color: #8c1d18; background: #f3efe6; color: #161412; font-weight: 700; }
    .top-lang-check { display: none; color: #8c1d18; font-size: 12px; font-weight: 700; }
    .top-lang-btn.is-active .top-lang-check { display: inline; }
    .back-current-btn { display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; background: #8c1d18; color: #fffdf8; text-decoration: none; font-size: 12px; font-weight: 700; border: 1px solid #8c1d18; white-space: nowrap; }
    .back-current-btn:hover { background: #6e161b; }
    header { text-align: center; border-bottom: 3px double #161412; padding-bottom: 18px; margin-bottom: 22px; }
    .kicker { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: #8c1d18; font-weight: 700; }
    h1 { margin: 6px 0 4px; font-size: 42px; letter-spacing: .04em; line-height: 1.05; }
    .sub { margin: 0; font-size: 14px; color: #5c5448; font-style: italic; }
    .filter-bar { display: grid; grid-template-columns: 1.5fr 1fr 1fr auto; gap: 10px; align-items: end; padding: 14px 16px; margin-bottom: 20px; background: #f3efe6; border: 1px solid #c9beaa; border-top: 2px solid #161412; font-family: system-ui, sans-serif; }
    .filter-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .filter-field label { font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #5c5448; }
    .filter-field input, .filter-field select { width: 100%; padding: 8px 10px; font-family: system-ui, sans-serif; font-size: 13px; color: #161412; background: #fffdf8; border: 1px solid #9a9184; }
    .filter-field input:focus, .filter-field select:focus { outline: none; border-color: #8c1d18; }
    .filter-reset { padding: 8px 12px; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 600; color: #161412; background: #fffdf8; border: 1px solid #161412; cursor: pointer; white-space: nowrap; }
    .filter-reset:hover { background: #161412; color: #fff; }
    .filter-status { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #5c5448; margin: 0 0 12px; }
    .issue-card { border: 1px solid #d4cab8; background: #fffdf8; padding: 20px 22px; margin-bottom: 14px; }
    .issue-meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; font-family: system-ui, sans-serif; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: #5c5448; margin-bottom: 8px; }
    .issue-meta-left { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    .issue-num { color: #8c1d18; font-weight: 700; }
    .current-badge { display: inline-block; padding: 2px 8px; background: #8c1d18; color: #fffdf8; font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
    .issue-card h2 { margin: 0 0 12px; font-size: 22px; line-height: 1.28; }
    .issue-card h2 a { color: #161412; text-decoration: none; }
    .issue-card h2 a:hover { color: #8c1d18; text-decoration: underline; }
    .archive-matches { margin: 0 0 14px; padding: 10px 14px; background: #faf6ee; border-left: 3px solid #8c1d18; }
    .archive-matches-title { font-family: system-ui, sans-serif; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: #8c1d18; margin: 0 0 6px; }
    .archive-matches ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }
    .archive-matches li { font-size: 13.5px; line-height: 1.4; }
    .archive-matches a { color: #161412; text-decoration: none; }
    .archive-matches a:hover { color: #8c1d18; text-decoration: underline; }
    .match-rubric { font-family: system-ui, sans-serif; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: #5c5448; margin-right: 6px; }
    .empty-state { padding: 28px 20px; text-align: center; background: #f3efe6; border: 1px solid #d4cab8; }
    .empty-state h3 { margin: 0 0 6px; font-size: 18px; }
    .empty-state p { margin: 0 0 14px; font-size: 14px; color: #5c5448; }
    .lang-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .lang-btn { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border: 1px solid #c9beaa; background: #faf6ee; color: #161412; text-decoration: none; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 600; }
    .lang-btn.is-active-lang { border-color: #8c1d18; box-shadow: inset 0 -2px 0 #8c1d18; }
    .lang-btn:hover { border-color: #161412; background: #161412; color: #fff; }
    footer { margin-top: 24px; padding-top: 14px; border-top: 2px solid #161412; font-family: system-ui, sans-serif; font-size: 12px; color: #5c5448; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
    @media (max-width: 760px) { .filter-bar { grid-template-columns: 1fr; } .sheet { padding: 20px 16px; } }
  </style>
</head>
<body>
  <div class="sheet">
    <nav class="top-nav" aria-label="Archiv-Navigation">
      <div class="lang-dropdown" data-lang-dropdown="true">
        <button type="button" class="lang-dropdown-btn" data-lang-dropdown-toggle="true" aria-haspopup="true" aria-expanded="false" aria-controls="archive-lang-menu" aria-label="Sprachausgabe wählen: Deutsch" title="Sprachausgabe wählen: Deutsch">
          <img src="${flagBaseDir}/flag-de.svg" alt="" width="20" height="14" data-archive-lang-trigger-flag="true" />
          <svg class="lang-dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="lang-dropdown-menu" id="archive-lang-menu" data-lang-dropdown-menu="true" hidden>
          ${topFlagsHtml}
        </div>
      </div>
      <a class="back-current-btn" data-archive-back-current="true" href="${escapeHtml(resolveLatestIssueHref(latestSlug, 'de', 'archive-overview'))}">← ${escapeHtml(deLabels.backToCurrentIssueLabel(latestNum))}</a>
    </nav>
    <header>
      <div class="kicker" data-archive-kicker="true">THAILAND AKTUELL · ${escapeHtml(deLabels.navLabel)}</div>
      <h1>THAILAND AKTUELL</h1>
      <p class="sub" data-archive-sub="true">${escapeHtml(deLabels.subheading)}</p>
    </header>
    <div class="filter-bar" role="search" aria-label="Archiv durchsuchen und filtern">
      <div class="filter-field">
        <label for="archive-search-input" data-archive-label-search="true">${escapeHtml(deLabels.searchLabel)}</label>
        <input id="archive-search-input" type="search" data-archive-search="true" placeholder="${escapeHtml(deLabels.searchPlaceholder)}" />
      </div>
      <div class="filter-field">
        <label for="archive-date-select" data-archive-label-date="true">${escapeHtml(deLabels.dateFilterLabel)}</label>
        <select id="archive-date-select" data-archive-date-filter="true">
          <option value="">${escapeHtml(deLabels.allDatesOption)}</option>
          ${dateOptionsHtml}
        </select>
      </div>
      <div class="filter-field">
        <label for="archive-rubric-select" data-archive-label-rubric="true">${escapeHtml(deLabels.rubricFilterLabel)}</label>
        <select id="archive-rubric-select" data-archive-rubric-filter="true">
          <option value="">${escapeHtml(deLabels.allRubricsOption)}</option>
          ${rubricOptionsHtml}
        </select>
      </div>
      <button type="button" class="filter-reset" data-archive-reset="true" style="display:none">${escapeHtml(deLabels.resetFiltersLabel)}</button>
    </div>
    <p class="filter-status" data-archive-count="true">${escapeHtml(deLabels.issueCountLabel(issues.length))}</p>
    <main data-archive-list="true">
      ${rowsHtml}
      <div class="empty-state" data-archive-empty="true" style="display:none">
        <h3 data-archive-empty-heading="true">${escapeHtml(deLabels.noResultsHeading)}</h3>
        <p data-archive-empty-body="true">${escapeHtml(deLabels.noResultsBody)}</p>
        <button type="button" class="filter-reset" data-archive-reset="true">${escapeHtml(deLabels.resetFiltersLabel)}</button>
      </div>
    </main>
    <footer>
      <span>Chefredakteur: Stephan Schmidt · Liebigstraße 29, 30163 Hannover · Tel.: <a href="tel:+4915756867198" style="color:inherit;text-decoration:underline">+49 15756867198</a></span>
      <span data-archive-footer-count="true">${escapeHtml(deLabels.issueCountLabel(issues.length))}</span>
    </footer>
  </div>
  <script>
    (function () {
      var ISSUES = ${serializedIssuesData};
      var UI_BY_LANG = ${serializedUiByLang};
      var RUBRIC_IDS = Object.keys(UI_BY_LANG.de.rubricLabels);
      var searchInput = document.querySelector('[data-archive-search]');
      var dateSelect = document.querySelector('[data-archive-date-filter]');
      var rubricSelect = document.querySelector('[data-archive-rubric-filter]');
      var resetBtns = document.querySelectorAll('[data-archive-reset]');
      var countEl = document.querySelector('[data-archive-count]');
      var footerCountEl = document.querySelector('[data-archive-footer-count]');
      var emptyEl = document.querySelector('[data-archive-empty]');
      var backCurrentBtn = document.querySelector('[data-archive-back-current]');
      var activeLang = 'de';

      function readQueryLang() {
        try {
          var params = new URLSearchParams(window.location.search || '');
          var l = (params.get('lang') || '').toLowerCase();
          if (UI_BY_LANG[l]) return l;
        } catch (e) {}
        return 'de';
      }

      function applyLanguage(langCode) {
        activeLang = UI_BY_LANG[langCode] ? langCode : 'de';
        var ui = UI_BY_LANG[activeLang];
        document.documentElement.setAttribute('lang', activeLang);

        var triggerFlag = document.querySelector('[data-archive-lang-trigger-flag="true"]');
        var triggerBtn = document.querySelector('[data-lang-dropdown-toggle="true"]');
        document.querySelectorAll('[data-archive-ui-lang]').forEach(function (a) {
          var isCur = a.getAttribute('data-archive-ui-lang') === activeLang;
          a.classList.toggle('is-active', isCur);
          if (isCur) {
            a.setAttribute('aria-current', 'page');
            if (triggerFlag && a.getAttribute('data-flag-src')) {
              triggerFlag.setAttribute('src', a.getAttribute('data-flag-src'));
            }
            if (triggerBtn && a.getAttribute('data-native-label')) {
              var lbl = a.getAttribute('data-native-label');
              triggerBtn.setAttribute('aria-label', lbl);
              triggerBtn.setAttribute('title', lbl);
            }
          } else {
            a.removeAttribute('aria-current');
          }
        });

        if (backCurrentBtn) {
          backCurrentBtn.setAttribute('href', ui.backToCurrentHref);
          backCurrentBtn.textContent = '← ' + ui.backToCurrent;
        }

        var kicker = document.querySelector('[data-archive-kicker]');
        var sub = document.querySelector('[data-archive-sub]');
        var lblSearch = document.querySelector('[data-archive-label-search]');
        var lblDate = document.querySelector('[data-archive-label-date]');
        var lblRubric = document.querySelector('[data-archive-label-rubric]');
        var emptyH = document.querySelector('[data-archive-empty-heading]');
        var emptyB = document.querySelector('[data-archive-empty-body]');
        if (kicker) kicker.textContent = ui.kicker;
        if (sub) sub.textContent = ui.sub;
        if (lblSearch) lblSearch.textContent = ui.searchLabel;
        if (searchInput) searchInput.setAttribute('placeholder', ui.searchPlaceholder);
        if (lblDate) lblDate.textContent = ui.dateFilterLabel;
        if (lblRubric) lblRubric.textContent = ui.rubricFilterLabel;
        if (emptyH) emptyH.textContent = ui.noResultsHeading;
        if (emptyB) emptyB.textContent = ui.noResultsBody;
        if (footerCountEl) footerCountEl.textContent = ui.footerCountLabel;
        resetBtns.forEach(function (b) { b.textContent = ui.resetFiltersLabel; });

        if (dateSelect) {
          Array.prototype.forEach.call(dateSelect.options, function (opt) {
            if (!opt.value) opt.textContent = ui.allDatesOption;
            else if (ui.dateDisplay[opt.value]) opt.textContent = ui.dateDisplay[opt.value];
          });
        }
        if (rubricSelect) {
          Array.prototype.forEach.call(rubricSelect.options, function (opt) {
            if (!opt.value) opt.textContent = ui.allRubricsOption;
            else if (ui.rubricLabels[opt.value]) opt.textContent = ui.rubricLabels[opt.value];
          });
        }

        ISSUES.forEach(function (issue) {
          var card = document.querySelector('[data-archive-slug="' + issue.slug + '"]');
          if (!card) return;
          var loc = issue.localized[activeLang] || issue.localized.de;
          var numEl = card.querySelector('[data-card-issue-label]');
          var dateEl = card.querySelector('[data-card-date-line]');
          var badgeEl = card.querySelector('[data-card-current-badge]');
          var primaryLink = card.querySelector('[data-archive-primary-link]');
          if (numEl) numEl.textContent = loc.issueLabel;
          if (dateEl) dateEl.textContent = loc.dateLine;
          if (badgeEl) badgeEl.textContent = ui.currentBadge;
          if (primaryLink) {
            primaryLink.textContent = loc.leadHeadline;
            primaryLink.setAttribute('href', loc.hrefBase);
          }
          card.querySelectorAll('[data-card-lang]').forEach(function (btn) {
            btn.classList.toggle('is-active-lang', btn.getAttribute('data-card-lang') === activeLang);
          });
        });

        applyFilter();
      }

      function applyFilter() {
        var ui = UI_BY_LANG[activeLang] || UI_BY_LANG.de;
        var rubricLabels = ui.rubricLabels;
        var q = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
        var tokens = q ? q.split(/\\s+/).filter(Boolean) : [];
        var selectedDate = dateSelect ? dateSelect.value : '';
        var selectedRubric = rubricSelect ? rubricSelect.value : '';
        var hasFilter = Boolean(tokens.length || selectedDate || selectedRubric);
        var visibleCount = 0;

        resetBtns.forEach(function (btn) {
          if (btn.closest('.filter-bar')) btn.style.display = hasFilter ? 'inline-block' : 'none';
        });

        ISSUES.forEach(function (issue) {
          var card = document.querySelector('[data-archive-slug="' + issue.slug + '"]');
          if (!card) return;
          var loc = issue.localized[activeLang] || issue.localized.de;
          var show = true;
          var matched = [];
          var rubricsMap = loc.rubricHeadlines || {};

          if (selectedDate && issue.isoDate !== selectedDate) {
            show = false;
          }

          if (show && selectedRubric) {
            var list = rubricsMap[selectedRubric] || [];
            if (!tokens.length) {
              list.forEach(function (h) { matched.push({ rubricId: selectedRubric, headline: h }); });
            } else {
              var meta = [loc.issueLabel, loc.dateLine, issue.isoDate, loc.displayDate, rubricLabels[selectedRubric] || ''].join(' ').toLowerCase();
              list.forEach(function (h) {
                var corpus = h.toLowerCase() + ' ' + meta;
                if (tokens.every(function (t) { return corpus.indexOf(t) !== -1; })) {
                  matched.push({ rubricId: selectedRubric, headline: h });
                }
              });
              if (!matched.length) show = false;
            }
          } else if (show && tokens.length) {
            var allMeta = [loc.issueLabel, loc.dateLine, issue.isoDate, loc.displayDate, loc.leadHeadline].join(' ').toLowerCase();
            var allText = allMeta;
            RUBRIC_IDS.forEach(function (rId) {
              var list = rubricsMap[rId] || [];
              var rName = (rubricLabels[rId] || '').toLowerCase();
              allText += ' ' + rName + ' ' + list.join(' ').toLowerCase();
              list.forEach(function (h) {
                var c = h.toLowerCase() + ' ' + rName;
                if (tokens.every(function (t) { return c.indexOf(t) !== -1; })) {
                  matched.push({ rubricId: rId, headline: h });
                }
              });
            });
            if (!matched.length && !tokens.every(function (t) { return allText.indexOf(t) !== -1; })) {
              show = false;
            }
          }

          card.style.display = show ? '' : 'none';
          var primaryLink = card.querySelector('[data-archive-primary-link]');
          if (primaryLink) {
            primaryLink.setAttribute('href', loc.hrefBase + (selectedRubric ? '#' + selectedRubric : ''));
          }
          card.querySelectorAll('[data-card-lang]').forEach(function (btn) {
            var base = btn.getAttribute('data-base-href') || '';
            btn.setAttribute('href', base + (selectedRubric ? '#' + selectedRubric : ''));
          });
          var box = card.querySelector('[data-archive-matches]');
          if (box) {
            box.textContent = '';
            if (show && matched.length) {
              var title = document.createElement('div');
              title.className = 'archive-matches-title';
              title.textContent = selectedRubric
                ? (ui.rubricArticlesPrefix + (rubricLabels[selectedRubric] || selectedRubric) + ui.rubricArticlesSuffix)
                : ui.matchingArticlesHeading;
              box.appendChild(title);
              var ul = document.createElement('ul');
              matched.slice(0, 6).forEach(function (m) {
                var li = document.createElement('li');
                if (!selectedRubric) {
                  var tag = document.createElement('span');
                  tag.className = 'match-rubric';
                  tag.textContent = '[' + (rubricLabels[m.rubricId] || m.rubricId) + ']';
                  li.appendChild(tag);
                }
                var a = document.createElement('a');
                a.href = loc.hrefBase + '#' + m.rubricId;
                a.textContent = m.headline;
                li.appendChild(a);
                ul.appendChild(li);
              });
              box.appendChild(ul);
              box.style.display = 'block';
            } else {
              box.style.display = 'none';
            }
          }
          if (show) visibleCount += 1;
        });

        if (countEl) {
          countEl.textContent = visibleCount === ISSUES.length
            ? ui.totalCountLabel
            : ui.filteredTemplate.replace('__V__', String(visibleCount));
        }
        if (emptyEl) {
          emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
        }
      }

      var archiveLangWrap = document.querySelector('[data-lang-dropdown="true"]');
      var archiveLangToggle = archiveLangWrap && archiveLangWrap.querySelector('[data-lang-dropdown-toggle="true"]');
      var archiveLangMenu = archiveLangWrap && archiveLangWrap.querySelector('[data-lang-dropdown-menu="true"]');
      function closeArchiveLangMenu() {
        if (archiveLangToggle) archiveLangToggle.setAttribute('aria-expanded', 'false');
        if (archiveLangMenu) archiveLangMenu.hidden = true;
      }
      if (archiveLangToggle && archiveLangMenu) {
        archiveLangToggle.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var nextOpen = archiveLangMenu.hidden;
          archiveLangMenu.hidden = !nextOpen;
          archiveLangToggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        });
        document.addEventListener('click', function (ev) {
          if (archiveLangWrap && !archiveLangWrap.contains(ev.target)) closeArchiveLangMenu();
        });
        document.addEventListener('keydown', function (ev) {
          if (ev.key === 'Escape') closeArchiveLangMenu();
        });
      }

      document.querySelectorAll('[data-archive-ui-lang]').forEach(function (a) {
        a.addEventListener('click', function (ev) {
          ev.preventDefault();
          var nextLang = a.getAttribute('data-archive-ui-lang') || 'de';
          try {
            var url = new URL(window.location.href);
            url.searchParams.set('lang', nextLang);
            window.history.replaceState(null, '', url.pathname + url.search + url.hash);
          } catch (e) {}
          applyLanguage(nextLang);
          closeArchiveLangMenu();
        });
      });

      if (searchInput) searchInput.addEventListener('input', applyFilter);
      if (dateSelect) dateSelect.addEventListener('change', applyFilter);
      if (rubricSelect) rubricSelect.addEventListener('change', applyFilter);
      resetBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (searchInput) searchInput.value = '';
          if (dateSelect) dateSelect.value = '';
          if (rubricSelect) rubricSelect.value = '';
          applyFilter();
        });
      });

      applyLanguage(readQueryLang());

      // If this archiv.html was served from a stale browser cache after a newer issue went live,
      // fetch latest.json without cache and perform a single safe cache-busted reload.
      if (window.location.protocol !== 'file:' && typeof window.fetch === 'function') {
        try {
          var bakedLatest = ${latestNum};
          window
            .fetch('latest.json?t=' + Date.now(), { cache: 'no-store' })
            .then(function (res) {
              return res && res.ok ? res.json() : null;
            })
            .then(function (data) {
              if (data && typeof data.issueNumber === 'number' && data.issueNumber > bakedLatest) {
                var guardKey = 'ta_archiv_refreshed_' + data.issueNumber;
                if (!window.sessionStorage.getItem(guardKey)) {
                  window.sessionStorage.setItem(guardKey, '1');
                  var nextUrl = new URL(window.location.href);
                  nextUrl.searchParams.set('v', String(data.issueNumber));
                  window.location.replace(nextUrl.toString());
                }
              }
            })
            .catch(function () {});
        } catch (e) {}
      }
    })();
  </script>
</body>
</html>
`;
}

/**
 * Scans `ausgaben/ausgabe-*` folders on disk so older issues remain listed and untouched.
 */
export function listArchivedIssues(rootDir: string): ArchivedIssueMeta[] {
  const archiveRoot = path.resolve(rootDir, ISSUES_ARCHIVE_DIR);
  if (!fs.existsSync(archiveRoot)) return [];

  const entries = fs.readdirSync(archiveRoot, { withFileTypes: true });
  const results: ArchivedIssueMeta[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || !/^ausgabe-/i.test(entry.name)) continue;
    const slug = entry.name;
    const issueDir = path.join(archiveRoot, slug);
    const metaPath = path.join(issueDir, 'issue-meta.json');

    const availableLangs = LANGUAGES.filter((l) =>
      fs.existsSync(path.join(issueDir, `thailand-aktuell-${l.code}.html`))
    ).map((l) => l.code);

    if (fs.existsSync(metaPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as ArchivedIssueMeta;
        if (parsed && typeof parsed.issueNumber === 'number' && typeof parsed.slug === 'string') {
          const langs = (
            Array.isArray(parsed.languages) && parsed.languages.length > 0
              ? parsed.languages.filter((c): c is LangCode => LANGUAGES.some((l) => l.code === c))
              : availableLangs
          ) as LangCode[];
          const hasRubricsInParsed =
            parsed.localized &&
            langs.every((c) => {
              const entry = parsed.localized?.[c];
              return Boolean(entry && entry.rubricHeadlines && Object.keys(entry.rubricHeadlines).length >= 8);
            });
          const extracted = hasRubricsInParsed
            ? {}
            : extractLocalizedSummariesFromIssueDir(issueDir, parsed.issueNumber, langs);
          const localized: Partial<Record<LangCode, LocalizedIssueSummary>> = {};
          for (const langCode of langs) {
            const existingSummary = parsed.localized?.[langCode];
            const extractedSummary = extracted[langCode];
            if (existingSummary || extractedSummary) {
              localized[langCode] = {
                issueLabel: existingSummary?.issueLabel ?? extractedSummary?.issueLabel ?? formatLocalizedIssueNumber(parsed.issueNumber, langCode),
                dateLine: existingSummary?.dateLine ?? extractedSummary?.dateLine ?? parsed.dateLine,
                leadHeadline: existingSummary?.leadHeadline ?? extractedSummary?.leadHeadline ?? parsed.leadHeadline,
                ...(existingSummary?.rubricHeadlines || extractedSummary?.rubricHeadlines
                  ? { rubricHeadlines: existingSummary?.rubricHeadlines ?? extractedSummary?.rubricHeadlines }
                  : {}),
              };
            }
          }
          const isoDate =
            parsed.isoDate ||
            parseIssueIsoDate(localized.de?.dateLine ?? parsed.dateLine);
          results.push({
            ...parsed,
            ...(isoDate ? { isoDate } : {}),
            languages: langs,
            localized,
          });
          continue;
        }
      } catch {
        // Fall through to directory inspection
      }
    }

    const numMatch = slug.match(/ausgabe-(\d+)/i);
    const issueNumber = numMatch ? Number(numMatch[1]) : 0;

    if (availableLangs.length > 0) {
      const localized = extractLocalizedSummariesFromIssueDir(issueDir, issueNumber, availableLangs);
      const dateLine = localized.de?.dateLine ?? `Ausgabe Nr. ${issueNumber || slug}`;
      const isoDate = parseIssueIsoDate(dateLine);
      results.push({
        issueNumber,
        slug,
        ...(isoDate ? { isoDate } : {}),
        dateLine,
        title: `THAILAND AKTUELL — Ausgabe Nr. ${issueNumber || slug}`,
        leadHeadline: localized.de?.leadHeadline ?? `THAILAND AKTUELL — Ausgabe Nr. ${issueNumber || slug}`,
        photoCount: 0,
        languages: availableLangs,
        localized,
      });
    }
  }

  return results.sort((a, b) => b.issueNumber - a.issueNumber || b.slug.localeCompare(a.slug));
}

/**
 * Writes the complete, self-contained current issue into `ausgaben/ausgabe-N/`
 * (7 HTML editions, `index.html`, `shared-media.js`, `issue-meta.json`, and `img/`)
 * without modifying any other archived issue folders, and updates `ausgaben/index.html`.
 */
export function syncCurrentIssueArchive(
  rootDir: string,
  staticImages: Partial<Record<MediaSlotId, string>>,
  videoUrl: string,
  options: ArchiveSyncOptions = {}
): ArchiveSyncResult {
  const issueNumber = options.issueNumber ?? CURRENT_ISSUE_NUMBER;
  const slug = assertSafeSlug(options.slug ?? (options.issueNumber ? `ausgabe-${options.issueNumber}` : CURRENT_ISSUE_SLUG));
  const dateLine = options.dateLine ?? CURRENT_ISSUE_DATE_LABEL;

  const archiveRoot = path.resolve(rootDir, ISSUES_ARCHIVE_DIR);
  const issueDir = path.resolve(archiveRoot, slug);
  if (!issueDir.startsWith(archiveRoot + path.sep)) {
    throw new Error('Ungültiger Archivpfad.');
  }
  const issueImgDir = path.join(issueDir, 'img');
  fs.mkdirSync(issueImgDir, { recursive: true });

  // Mirror current root /img/ assets into ausgaben/ausgabe-N/img/ (only touching this issue's folder)
  const rootImgDir = path.resolve(rootDir, 'img');
  const activeMediaFiles = new Set<string>();
  for (const val of Object.values(staticImages)) {
    if (typeof val === 'string' && /^img\/[a-zA-Z0-9._-]+$/i.test(val)) {
      activeMediaFiles.add(val.slice(4));
    }
  }
  if (typeof videoUrl === 'string' && /^img\/[a-zA-Z0-9._-]+$/i.test(videoUrl)) {
    activeMediaFiles.add(videoUrl.slice(4));
  }

  const copiedFiles = new Set<string>();
  if (fs.existsSync(rootImgDir)) {
    for (const entry of fs.readdirSync(rootImgDir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const src = path.join(rootImgDir, entry.name);
      const dest = path.join(issueImgDir, entry.name);
      fs.copyFileSync(src, dest);
      copiedFiles.add(entry.name);
    }
  }

  // Self-heal: if an active media file exists in ausgaben/ausgabe-N/img/ but was missing in root /img/,
  // preserve it and restore it back into root /img/ instead of deleting it (protects CI builds).
  for (const filename of activeMediaFiles) {
    if (copiedFiles.has(filename)) continue;
    const archiveFile = path.join(issueImgDir, filename);
    if (fs.existsSync(archiveFile)) {
      fs.mkdirSync(rootImgDir, { recursive: true });
      fs.copyFileSync(archiveFile, path.join(rootImgDir, filename));
      copiedFiles.add(filename);
    }
  }

  // Only remove stale photo_* or video_* files inside THIS issue's img folder that are no longer active
  for (const existing of fs.readdirSync(issueImgDir, { withFileTypes: true })) {
    if (
      existing.isFile() &&
      (existing.name.startsWith('photo_') || existing.name.startsWith('video_')) &&
      !copiedFiles.has(existing.name) &&
      !activeMediaFiles.has(existing.name)
    ) {
      fs.unlinkSync(path.join(issueImgDir, existing.name));
    }
  }

  // Sync self-hosted local fonts from public/fonts/ into ausgaben/fonts/ (zero external Google Fonts requests)
  const srcFontsDir = path.join(rootDir, 'public', 'fonts');
  const destFontsDir = path.join(archiveRoot, 'fonts');
  if (fs.existsSync(srcFontsDir)) {
    fs.mkdirSync(destFontsDir, { recursive: true });
    for (const entry of fs.readdirSync(srcFontsDir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      fs.copyFileSync(path.join(srcFontsDir, entry.name), path.join(destFontsDir, entry.name));
    }
  }

  // Sync PWA manifest, offline service worker and local icons into ausgaben/ (GitHub Pages root)
  const pwaAssetNames = [
    'manifest.webmanifest',
    'sw.js',
    'favicon.png',
    'icon.svg',
    'apple-touch-icon.png',
    'pwa-192x192.png',
    'pwa-512x512.png',
    'pwa-maskable-512x512.png',
  ];
  for (const assetName of pwaAssetNames) {
    const srcAsset = path.join(rootDir, 'public', assetName);
    if (fs.existsSync(srcAsset)) {
      fs.copyFileSync(srcAsset, path.join(archiveRoot, assetName));
    }
  }

  // Write shared-media.js inside ausgaben/ausgabe-N/
  fs.writeFileSync(
    path.join(issueDir, 'shared-media.js'),
    buildSharedMediaScript(staticImages, videoUrl, options.breakingTicker),
    'utf8'
  );

  const deLead = EDITIONS.de.rubrics[0]?.articles[0]?.headline ?? EDITIONS.de.metaTitle;
  const isoDate = parseIssueIsoDate(dateLine);
  const meta: ArchivedIssueMeta = {
    issueNumber,
    slug,
    ...(isoDate ? { isoDate } : {}),
    dateLine,
    title: EDITIONS.de.metaTitle,
    leadHeadline: deLead,
    photoCount: Object.values(staticImages).filter(Boolean).length,
    languages: LANGUAGES.map((l) => l.code),
    localized: buildLocalizedSummariesFromCurrentEditions(issueNumber),
  };

  // Persist current issue-meta.json first so listArchivedIssues includes this issue + all previous ones
  fs.writeFileSync(path.join(issueDir, 'issue-meta.json'), `${JSON.stringify(meta, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(issueDir, 'index.html'), buildIssueRedirectHtml(meta), 'utf8');

  // Collect all archived issues (newest first) without modifying any older issue directories
  const archivedIssues = listArchivedIssues(rootDir);

  // Write all 7 standalone HTML editions inside ausgaben/ausgabe-N/ with archive list before Impressum
  const issueArticlesDir = path.join(issueDir, ARTICLE_PAGES_DIR);
  fs.mkdirSync(issueArticlesDir, { recursive: true });
  const generatedArticleFilenames = new Set<string>();
  const feedIsoDate = isoDate || getIssueIsoDate(meta);

  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const html = buildStandaloneEditionHtml(edition, staticImages, videoUrl, {
      archivedIssues,
      linkContext: 'archive-issue',
      currentIssueSlug: slug,
      breakingTicker: options.breakingTicker,
      currentIssueNumber: issueNumber,
    });
    fs.writeFileSync(path.join(issueDir, `thailand-aktuell-${lang.code}.html`), html, 'utf8');

    // Generate all 40 standalone article HTML pages for this language inside ausgaben/ausgabe-N/artikel/
    const articlePages = buildAllStandaloneArticlePagesForEdition(edition, staticImages, {
      issueNumber,
      issueSlug: slug,
      datePublished: feedIsoDate,
      siteBaseUrl: SITE_BASE_URL,
    });
    for (const page of articlePages) {
      fs.writeFileSync(path.join(issueArticlesDir, page.filename), page.html, 'utf8');
      generatedArticleFilenames.add(page.filename);
    }
  }

  // Clean up any stale standalone article HTML files inside THIS issue's artikel/ folder only
  for (const existing of fs.readdirSync(issueArticlesDir, { withFileTypes: true })) {
    if (existing.isFile() && existing.name.endsWith('.html') && !generatedArticleFilenames.has(existing.name)) {
      fs.unlinkSync(path.join(issueArticlesDir, existing.name));
    }
  }

  // Rebuild ausgaben/index.html, ausgaben/latest.json, ausgaben/archiv.html, ausgaben/archive-nav.js,
  // plus server cache-control configs (.htaccess & _headers), and ensure all older archived issues
  // carry a cache-busted language-preserving return bar to the current issue.
  const latestMeta = archivedIssues[0] ?? meta;
  const archiveIndexPath = path.join(archiveRoot, 'index.html');
  const archiveLatestJsonPath = path.join(archiveRoot, 'latest.json');
  const archiveListPath = path.join(archiveRoot, 'archiv.html');
  const archiveNavPath = path.join(archiveRoot, 'archive-nav.js');
  const archiveHtaccessPath = path.join(archiveRoot, '.htaccess');
  const archiveHeadersPath = path.join(archiveRoot, '_headers');
  fs.writeFileSync(archiveLatestJsonPath, buildLatestIssueManifestJson(latestMeta), 'utf8');
  fs.writeFileSync(archiveIndexPath, buildLatestIssueRedirectHtml(archivedIssues), 'utf8');
  fs.writeFileSync(archiveListPath, buildArchiveIndexHtml(archivedIssues), 'utf8');
  fs.writeFileSync(archiveNavPath, buildArchiveNavScript(latestMeta), 'utf8');
  fs.writeFileSync(archiveHtaccessPath, buildArchiveHtaccess(), 'utf8');
  fs.writeFileSync(archiveHeadersPath, buildArchiveStaticHeaders(), 'utf8');
  syncArchiveReturnNavInOlderIssues(archiveRoot, archivedIssues, latestMeta);

  // Discover all standalone article pages across archived issues (newest first) for sitemap.xml
  const sitemapArticleGroups: SitemapArticleGroup[] = [];
  archivedIssues.forEach((issue, idx) => {
    const dir = path.join(archiveRoot, issue.slug, ARTICLE_PAGES_DIR);
    if (!fs.existsSync(dir)) return;
    const byBaseSlug = new Map<string, Set<LangCode>>();
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html')).sort();
    for (const file of files) {
      const m = file.match(/^(.+)-(de|th|en|ru|zh|fr|es|it)\.html$/);
      if (!m) continue;
      const baseSlug = m[1];
      const langCode = m[2] as LangCode;
      let set = byBaseSlug.get(baseSlug);
      if (!set) {
        set = new Set<LangCode>();
        byBaseSlug.set(baseSlug, set);
      }
      set.add(langCode);
    }
    const issueIso = getIssueIsoDate(issue);
    for (const [baseSlug, langSet] of byBaseSlug.entries()) {
      sitemapArticleGroups.push({
        issueSlug: issue.slug,
        isoDate: issueIso,
        baseSlug,
        languages: LANGUAGES.filter((l) => langSet.has(l.code)).map((l) => l.code),
        isLatest: idx === 0,
      });
    }
  });

  // Automatically generate GitHub Pages SEO & feed files in ausgaben/
  // (robots.txt, multilingual sitemap.xml, and 7 RSS 2.0 feeds feed-de.xml .. feed-es.xml)
  fs.writeFileSync(path.join(archiveRoot, 'robots.txt'), buildRobotsTxt(SITE_BASE_URL), 'utf8');
  fs.writeFileSync(
    path.join(archiveRoot, 'sitemap.xml'),
    buildSitemapXml(archivedIssues, SITE_BASE_URL, { articleGroups: sitemapArticleGroups }),
    'utf8'
  );
  const latestFeedIsoDate = isoDate || getIssueIsoDate(latestMeta);
  for (const lang of LANGUAGES) {
    const rssXml = buildRssFeedXml(EDITIONS[lang.code], {
      issueSlug: slug,
      isoDate: latestFeedIsoDate,
      siteBaseUrl: SITE_BASE_URL,
    });
    fs.writeFileSync(path.join(archiveRoot, `feed-${lang.code}.xml`), rssXml, 'utf8');
  }

  return {
    issueDir,
    archiveIndexPath,
    issueSlug: slug,
    archivedIssues,
  };
}
