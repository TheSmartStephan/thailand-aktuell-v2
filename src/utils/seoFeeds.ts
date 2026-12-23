import { getIssueIsoDate, type PublishedIssueEntry } from '../data/archiveCatalog';
import { EDITION_DE } from '../data/editions/de';
import {
  CURRENT_ISSUE_SLUG,
  SITE_BASE_URL,
  resolvePublicHttpsUrl,
} from '../data/sharedMedia';
import { LANGUAGES, type LangCode, type NewspaperEdition } from '../data/types';
import {
  ARTICLE_PAGES_DIR,
  CURRENT_ISSUE_ISO_DATE,
  getArticleBaseSlug,
  getArticlePublicHttpsUrl,
  getArticleSeo,
} from './articleSeo';

export interface SitemapArticleGroup {
  issueSlug: string;
  isoDate: string;
  baseSlug: string;
  languages: LangCode[];
  isLatest?: boolean;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function isoDateToRfc2822(isoDate: string): string {
  const m = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return new Date().toUTCString();
  const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 6, 0, 0));
  return Number.isNaN(date.getTime()) ? new Date().toUTCString() : date.toUTCString();
}

/**
 * Generates `robots.txt` for GitHub Pages (`https://trindo.de/robots.txt`).
 */
export function buildRobotsTxt(siteBaseUrl: string = SITE_BASE_URL): string {
  const base = siteBaseUrl.replace(/\/+$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
}

/**
 * Derives standalone article sitemap groups for the current issue from `EDITION_DE`.
 */
export function buildCurrentIssueSitemapArticleGroups(
  issueSlug: string = CURRENT_ISSUE_SLUG,
  isoDate: string = CURRENT_ISSUE_ISO_DATE,
  isLatest = true
): SitemapArticleGroup[] {
  const allLangs = LANGUAGES.map((l) => l.code);
  const groups: SitemapArticleGroup[] = [];
  for (const rubric of EDITION_DE.rubrics) {
    for (const article of rubric.articles) {
      groups.push({
        issueSlug,
        isoDate,
        baseSlug: getArticleBaseSlug(article.id, article.headline),
        languages: allLangs,
        isLatest,
      });
    }
  }
  return groups;
}

/**
 * Generates a valid multilingual XML Sitemap (`sitemap.xml`) covering the front redirect,
 * archive overview, all archived issues across all 7 languages with `xhtml:link hreflang`
 * alternates, all standalone article pages with `xhtml:link hreflang` alternates, and all 7 RSS feeds.
 */
export function buildSitemapXml(
  archivedIssues: PublishedIssueEntry[],
  siteBaseUrl: string = SITE_BASE_URL,
  options: { articleGroups?: SitemapArticleGroup[] } = {}
): string {
  const base = siteBaseUrl.replace(/\/+$/, '');
  const latestIso = (archivedIssues[0] && getIssueIsoDate(archivedIssues[0])) || CURRENT_ISSUE_ISO_DATE;

  const urlBlocks: string[] = [];

  // Root entry & Archive overview
  urlBlocks.push(`  <url>
    <loc>${escapeXml(`${base}/`)}</loc>
    <lastmod>${escapeXml(latestIso)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`);

  urlBlocks.push(`  <url>
    <loc>${escapeXml(`${base}/archiv.html`)}</loc>
    <lastmod>${escapeXml(latestIso)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`);

  // Every archived issue × every available language edition with full hreflang alternates
  archivedIssues.forEach((issue, idx) => {
    const isoDate = getIssueIsoDate(issue) || latestIso;
    const isLatest = idx === 0;
    const priority = isLatest ? '0.9' : '0.6';
    const changefreq = isLatest ? 'daily' : 'monthly';
    const availLangs = LANGUAGES.filter((l) => issue.languages.includes(l.code));

    const alternates = [
      ...availLangs.map((alt) => {
        const altHref = resolvePublicHttpsUrl(`thailand-aktuell-${alt.code}.html`, issue.slug, base);
        return `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.htmlLang)}" href="${escapeXml(altHref)}" />`;
      }),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
        resolvePublicHttpsUrl('thailand-aktuell-de.html', issue.slug, base)
      )}" />`,
    ].join('\n');

    for (const lang of availLangs) {
      const loc = resolvePublicHttpsUrl(`thailand-aktuell-${lang.code}.html`, issue.slug, base);
      urlBlocks.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(isoDate)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates}
  </url>`);
    }
  });

  // Standalone article pages with full multilingual hreflang alternates
  const articleGroups =
    options.articleGroups !== undefined
      ? options.articleGroups
      : archivedIssues.some((i) => i.slug === CURRENT_ISSUE_SLUG)
        ? buildCurrentIssueSitemapArticleGroups(
            CURRENT_ISSUE_SLUG,
            getIssueIsoDate(archivedIssues.find((i) => i.slug === CURRENT_ISSUE_SLUG)!) || latestIso,
            archivedIssues[0]?.slug === CURRENT_ISSUE_SLUG
          )
        : [];

  for (const group of articleGroups) {
    const availLangs = LANGUAGES.filter((l) => group.languages.includes(l.code));
    if (availLangs.length === 0) continue;
    const priority = group.isLatest ? '0.8' : '0.5';
    const changefreq = group.isLatest ? 'weekly' : 'monthly';
    const defaultLang = availLangs.some((l) => l.code === 'de') ? 'de' : availLangs[0].code;

    const alternates = [
      ...availLangs.map((alt) => {
        const altHref = resolvePublicHttpsUrl(
          `${ARTICLE_PAGES_DIR}/${group.baseSlug}-${alt.code}.html`,
          group.issueSlug,
          base
        );
        return `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.htmlLang)}" href="${escapeXml(altHref)}" />`;
      }),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
        resolvePublicHttpsUrl(
          `${ARTICLE_PAGES_DIR}/${group.baseSlug}-${defaultLang}.html`,
          group.issueSlug,
          base
        )
      )}" />`,
    ].join('\n');

    for (const lang of availLangs) {
      const loc = resolvePublicHttpsUrl(
        `${ARTICLE_PAGES_DIR}/${group.baseSlug}-${lang.code}.html`,
        group.issueSlug,
        base
      );
      urlBlocks.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(group.isoDate || latestIso)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates}
  </url>`);
    }
  }

  // RSS feeds per language
  for (const lang of LANGUAGES) {
    urlBlocks.push(`  <url>
    <loc>${escapeXml(`${base}/feed-${lang.code}.xml`)}</loc>
    <lastmod>${escapeXml(latestIso)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.5</priority>
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlBlocks.join('\n')}
</urlset>
`;
}

/**
 * Generates a valid RSS 2.0 + Atom-self feed (`feed-<lang>.xml`) for a language edition
 * containing all 40 articles of the current issue with HTTPS standalone article permalinks.
 */
export function buildRssFeedXml(
  edition: NewspaperEdition,
  options: {
    issueSlug?: string;
    isoDate?: string;
    siteBaseUrl?: string;
  } = {}
): string {
  const base = (options.siteBaseUrl ?? SITE_BASE_URL).replace(/\/+$/, '');
  const issueSlug = options.issueSlug ?? CURRENT_ISSUE_SLUG;
  const isoDate = options.isoDate ?? CURRENT_ISSUE_ISO_DATE;
  const pubDate = isoDateToRfc2822(isoDate);
  const langMeta = LANGUAGES.find((l) => l.code === edition.lang);
  const htmlLang = langMeta?.htmlLang ?? edition.lang;
  const editionUrl = resolvePublicHttpsUrl(`thailand-aktuell-${edition.lang}.html`, issueSlug, base);
  const feedUrl = `${base}/feed-${edition.lang}.xml`;

  const items: string[] = [];
  for (const rubric of edition.rubrics) {
    for (const article of rubric.articles) {
      const seo = getArticleSeo(article, rubric.title, edition.lang);
      const itemLink = getArticlePublicHttpsUrl(article.id, edition.lang, issueSlug, base);
      const description = article.subheadline
        ? `${article.subheadline} — ${article.paragraphs[0] ?? ''}`.trim()
        : seo.metaDescription;

      items.push(`    <item>
      <title>${escapeXml(article.headline)}</title>
      <link>${escapeXml(itemLink)}</link>
      <guid isPermaLink="true">${escapeXml(itemLink)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(rubric.title)}</category>
      <description>${escapeXml(description)}</description>
    </item>`);
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(edition.metaTitle)}</title>
    <link>${escapeXml(editionUrl)}</link>
    <description>${escapeXml(edition.metaDescription)}</description>
    <language>${escapeXml(htmlLang)}</language>
    <lastBuildDate>${escapeXml(pubDate)}</lastBuildDate>
    <managingEditor>stephan@trindo.de (Stephan Schmidt)</managingEditor>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
}
