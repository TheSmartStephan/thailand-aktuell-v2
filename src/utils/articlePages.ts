import { CONSENT_SCHEMA_VERSION, CONSENT_STORAGE_KEY, PRIVACY_COPY } from '../data/privacyConsent';
import {
  CURRENT_ISSUE_NUMBER,
  CURRENT_ISSUE_SLUG,
  SITE_BASE_URL,
  STATIC_CARTOON_IMAGE_PATH,
  getEffectivePhotoSlotId,
  resolveArticleSeoImagePath,
  resolvePublicHttpsUrl,
  upgradeToHttpsUrl,
} from '../data/sharedMedia';
import {
  LANGUAGES,
  type ArticleData,
  type LangCode,
  type MediaSlotId,
  type NewspaperEdition,
  type RubricSectionData,
} from '../data/types';
import {
  CURRENT_ISSUE_ISO_DATE,
  OG_LOCALES,
  getArticlePageFilename,
  getArticlePublicHttpsUrl,
  getArticleSeo,
  serializeJsonLd,
  stripLeadingDateline,
} from './articleSeo';
import { READER_UI_LABELS, buildArticleShareLinks, estimateReadingMinutes } from './readerTools';
import { READING_PREFS_LABELS, READING_PREFS_STORAGE_KEY } from './readingExperience';
import { SPEECH_LANG_TAGS, SPEECH_UI_LABELS, buildArticleSpeechText } from './speechReader';
import {
  buildConsentAdSlotHtml,
  buildDailyQuizHtml,
  buildPwaHeadTags,
  buildPwaModalAndOfflineBannerHtml,
  buildPwaTopBarButtonHtml,
  buildStaticExtrasCss,
  buildStaticExtrasRuntimeScript,
  buildSubscribeRssBoxHtml,
  buildThailandServiceBoxHtml,
} from './staticEditorialExtras';

export interface ArticlePageUiLabels {
  articlePageLinkLabel: string;
  backToEditionLabel: (issueNumber: number) => string;
  readFullEditionCta: (issueNumber: number) => string;
  prevArticleLabel: string;
  nextArticleLabel: string;
  moreInRubricHeading: (rubricTitle: string) => string;
  breadcrumbAriaLabel: string;
  articleNavAriaLabel: string;
  privacyLinkLabel: string;
  optionalPhotoToggleLabel: string;
  optionalPhotoHideLabel: string;
}

export const ARTICLE_PAGE_UI_LABELS: Record<LangCode, ArticlePageUiLabels> = {
  de: {
    articlePageLinkLabel: 'Artikelseite',
    backToEditionLabel: (num) => `Zur Ausgabe Nr. ${num}`,
    readFullEditionCta: (num) => `Komplette Ausgabe Nr. ${num} lesen`,
    prevArticleLabel: 'Vorheriger Artikel',
    nextArticleLabel: 'Nächster Artikel',
    moreInRubricHeading: (rubric) => `Mehr aus ${rubric}`,
    breadcrumbAriaLabel: 'Navigationspfad',
    articleNavAriaLabel: 'Artikel-Navigation',
    privacyLinkLabel: 'Datenschutz (DSGVO / TDDDG)',
    optionalPhotoToggleLabel: 'Optionales Artikelfoto · Nano-Banana-3-Prompt',
    optionalPhotoHideLabel: 'Bild-Prompt ausblenden',
  },
  th: {
    articlePageLinkLabel: 'หน้าบทความเดี่ยว',
    backToEditionLabel: (num) => `กลับสู่ฉบับที่ ${num}`,
    readFullEditionCta: (num) => `อ่านฉบับเต็ม ฉบับที่ ${num}`,
    prevArticleLabel: 'บทความก่อนหน้า',
    nextArticleLabel: 'บทความถัดไป',
    moreInRubricHeading: (rubric) => `ข่าวเพิ่มเติมในหมวด ${rubric}`,
    breadcrumbAriaLabel: 'เส้นทางนำทาง',
    articleNavAriaLabel: 'การนำทางระหว่างบทความ',
    privacyLinkLabel: 'ความเป็นส่วนตัว (GDPR / TDDDG)',
    optionalPhotoToggleLabel: 'ภาพประกอบเสริม · Nano Banana 3 Prompt',
    optionalPhotoHideLabel: 'ซ่อนพรอมต์ภาพ',
  },
  en: {
    articlePageLinkLabel: 'Article page',
    backToEditionLabel: (num) => `Back to Issue No. ${num}`,
    readFullEditionCta: (num) => `Read Full Issue No. ${num}`,
    prevArticleLabel: 'Previous article',
    nextArticleLabel: 'Next article',
    moreInRubricHeading: (rubric) => `More from ${rubric}`,
    breadcrumbAriaLabel: 'Breadcrumb',
    articleNavAriaLabel: 'Article navigation',
    privacyLinkLabel: 'Privacy Policy (GDPR / TDDDG)',
    optionalPhotoToggleLabel: 'Optional article photo · Nano Banana 3 prompt',
    optionalPhotoHideLabel: 'Hide image prompt',
  },
  ru: {
    articlePageLinkLabel: 'Страница статьи',
    backToEditionLabel: (num) => `К выпуску № ${num}`,
    readFullEditionCta: (num) => `Читать полный выпуск № ${num}`,
    prevArticleLabel: 'Предыдущая статья',
    nextArticleLabel: 'Следующая статья',
    moreInRubricHeading: (rubric) => `Ещё в рубрике «${rubric}»`,
    breadcrumbAriaLabel: 'Навигационная цепочка',
    articleNavAriaLabel: 'Навигация по статьям',
    privacyLinkLabel: 'Конфиденциальность (GDPR / TDDDG)',
    optionalPhotoToggleLabel: 'Дополнительное фото · промпт Nano Banana 3',
    optionalPhotoHideLabel: 'Скрыть промпт',
  },
  zh: {
    articlePageLinkLabel: '单篇报道页',
    backToEditionLabel: (num) => `返回第 ${num} 期完整版`,
    readFullEditionCta: (num) => `阅读第 ${num} 期完整报纸`,
    prevArticleLabel: '上一篇报道',
    nextArticleLabel: '下一篇报道',
    moreInRubricHeading: (rubric) => `更多「${rubric}」报道`,
    breadcrumbAriaLabel: '页面路径',
    articleNavAriaLabel: '报道导航',
    privacyLinkLabel: '隐私声明（GDPR / TDDDG）',
    optionalPhotoToggleLabel: '可选配图 · Nano Banana 3 提示词',
    optionalPhotoHideLabel: '收起提示词',
  },
  fr: {
    articlePageLinkLabel: 'Page article',
    backToEditionLabel: (num) => `Retour au numéro ${num}`,
    readFullEditionCta: (num) => `Lire l’édition complète n° ${num}`,
    prevArticleLabel: 'Article précédent',
    nextArticleLabel: 'Article suivant',
    moreInRubricHeading: (rubric) => `À lire aussi dans ${rubric}`,
    breadcrumbAriaLabel: 'Fil d’Ariane',
    articleNavAriaLabel: 'Navigation entre articles',
    privacyLinkLabel: 'Confidentialité (RGPD / TDDDG)',
    optionalPhotoToggleLabel: 'Photo facultative · Prompt Nano Banana 3',
    optionalPhotoHideLabel: 'Masquer le prompt',
  },
  es: {
    articlePageLinkLabel: 'Página del artículo',
    backToEditionLabel: (num) => `Volver al n.º ${num}`,
    readFullEditionCta: (num) => `Leer la edición completa n.º ${num}`,
    prevArticleLabel: 'Artículo anterior',
    nextArticleLabel: 'Artículo siguiente',
    moreInRubricHeading: (rubric) => `Más en ${rubric}`,
    breadcrumbAriaLabel: 'Ruta de navegación',
    articleNavAriaLabel: 'Navegación de artículos',
    privacyLinkLabel: 'Privacidad (RGPD / TDDDG)',
    optionalPhotoToggleLabel: 'Foto opcional · Prompt Nano Banana 3',
    optionalPhotoHideLabel: 'Ocultar prompt',
  },
  it: {
    articlePageLinkLabel: 'Pagina articolo',
    backToEditionLabel: (num) => `Torna all’edizione n. ${num}`,
    readFullEditionCta: (num) => `Leggi l’edizione completa n. ${num}`,
    prevArticleLabel: 'Articolo precedente',
    nextArticleLabel: 'Articolo successivo',
    moreInRubricHeading: (rubric) => `Altro da ${rubric}`,
    breadcrumbAriaLabel: 'Percorso di navigazione',
    articleNavAriaLabel: 'Navigazione articoli',
    privacyLinkLabel: 'Privacy (GDPR / TDDDG)',
    optionalPhotoToggleLabel: 'Foto articolo opzionale · Prompt Nano Banana 3',
    optionalPhotoHideLabel: 'Nascondi prompt immagine',
  },
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toNestedImgPath(rawPath: string): string {
  const trimmed = upgradeToHttpsUrl(rawPath);
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }
  const clean = trimmed.replace(/^\.?\//, '');
  return `../${clean}`;
}

export interface FlattenedArticleEntry {
  rubric: RubricSectionData;
  article: ArticleData;
  index: number;
  filename: string;
}

export function flattenEditionArticles(edition: NewspaperEdition): FlattenedArticleEntry[] {
  const entries: FlattenedArticleEntry[] = [];
  let index = 0;
  for (const rubric of edition.rubrics) {
    for (const article of rubric.articles) {
      entries.push({
        rubric,
        article,
        index,
        filename: getArticlePageFilename(article.id, edition.lang),
      });
      index += 1;
    }
  }
  return entries;
}

export interface StandaloneArticlePageOptions {
  issueNumber?: number;
  issueSlug?: string;
  datePublished?: string;
  siteBaseUrl?: string;
  /** Relative path to self-hosted local fonts stylesheet (zero third-party requests). */
  fontsHref?: string;
  /** Relative path prefix for PWA manifest, icons, RSS feeds and service worker (default '../../'). */
  pwaAssetPrefix?: string;
}

export interface GeneratedArticlePageFile {
  articleId: string;
  lang: LangCode;
  filename: string;
  html: string;
  publicUrl: string;
}

/**
 * Generates a complete, SEO-optimized, AdSense-ready, DSGVO/TDDDG-compliant standalone
 * HTML page for an individual article inside `<issueSlug>/artikel/<slug>-<lang>.html`.
 *
 * - Preserves the exact broadsheet aesthetic, reading preferences (Paper/Sepia/Dark & font size),
 *   and 8-language cross-linking of THAILAND AKTUELL.
 * - Never renders unfilled photo placeholders or Nano Banana 3 prompts in live output.
 * - Uses smart SEO image fallback (own photo -> rubric lead photo -> edition lead -> cartoon)
 *   for OpenGraph, Twitter Card, and NewsArticle JSON-LD.
 */
export function buildStandaloneArticleHtml(
  edition: NewspaperEdition,
  entry: FlattenedArticleEntry,
  allEntries: ReadonlyArray<FlattenedArticleEntry>,
  sharedImages: Partial<Record<MediaSlotId, string>> = {},
  options: StandaloneArticlePageOptions = {}
): string {
  const { article, rubric, index } = entry;
  const lang = edition.lang;
  const langMeta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
  const { ui } = edition;
  const pageLabels = ARTICLE_PAGE_UI_LABELS[lang];
  const readerLabels = READER_UI_LABELS[lang];
  const speechLabels = SPEECH_UI_LABELS[lang];
  const readingPrefsLabels = READING_PREFS_LABELS[lang];
  const privacyCopy = PRIVACY_COPY[lang];

  const issueNumber = options.issueNumber ?? CURRENT_ISSUE_NUMBER;
  const issueSlug = options.issueSlug ?? CURRENT_ISSUE_SLUG;
  const datePublished = options.datePublished ?? CURRENT_ISSUE_ISO_DATE;
  const siteBaseUrl = (options.siteBaseUrl ?? SITE_BASE_URL).replace(/\/+$/, '');
  const fontsHref = options.fontsHref ?? '../../fonts/fonts.css';
  const pwaAssetPrefix = options.pwaAssetPrefix ?? '../../';

  const seo = getArticleSeo(article, rubric.title, lang);
  const readingMinutes = estimateReadingMinutes(article, lang);
  const pageTitle = `${seo.metaTitle} — ${ui.mastheadTitle}`;
  const canonicalUrl = getArticlePublicHttpsUrl(article.id, lang, issueSlug, siteBaseUrl);
  const editionUrl = resolvePublicHttpsUrl(`thailand-aktuell-${lang}.html`, issueSlug, siteBaseUrl);
  const backToEditionHref = `../thailand-aktuell-${lang}.html#${seo.anchorId}`;
  const editionTopHref = `../thailand-aktuell-${lang}.html`;
  const rubricHref = `../thailand-aktuell-${lang}.html#${rubric.id}`;
  const privacyHref = `../thailand-aktuell-${lang}.html#datenschutz`;
  const rssFeedHref = `${pwaAssetPrefix}feed-${lang}.xml`;
  const swPath = `${pwaAssetPrefix}sw.js`;

  // Own uploaded photo (only rendered visually if actually uploaded for THIS article)
  const effectiveSlotId = getEffectivePhotoSlotId(article);
  const ownRawImage = effectiveSlotId ? sharedImages[effectiveSlotId]?.trim() : undefined;
  const ownDisplayImage = ownRawImage ? toNestedImgPath(ownRawImage) : undefined;

  // SEO / OpenGraph / JSON-LD image with clean rubric-lead fallback
  const seoRawImage = resolveArticleSeoImagePath(
    article,
    rubric.articles,
    sharedImages,
    STATIC_CARTOON_IMAGE_PATH
  );
  const seoHttpsImage = resolvePublicHttpsUrl(seoRawImage, issueSlug, siteBaseUrl);

  const prevEntry = index > 0 ? allEntries[index - 1] : null;
  const nextEntry = index < allEntries.length - 1 ? allEntries[index + 1] : null;
  const sameRubricOthers = rubric.articles.filter((a) => a.id !== article.id);

  const shareLinks = buildArticleShareLinks(canonicalUrl, article.headline, ui.mastheadTitle);
  const wordCount = [article.headline, article.subheadline ?? '', ...article.paragraphs]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const hreflangTags = [
    ...LANGUAGES.map(
      (alt) =>
        `  <link rel="alternate" hreflang="${alt.htmlLang}" href="${escapeHtml(
          getArticlePublicHttpsUrl(article.id, alt.code, issueSlug, siteBaseUrl)
        )}" />`
    ),
    `  <link rel="alternate" hreflang="x-default" href="${escapeHtml(
      getArticlePublicHttpsUrl(article.id, 'de', issueSlug, siteBaseUrl)
    )}" />`,
  ].join('\n');

  const jsonLdPayload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsMediaOrganization',
        '@id': `${siteBaseUrl}/#publisher`,
        name: ui.mastheadTitle,
        url: siteBaseUrl,
        email: 'stephan@trindo.de',
        telephone: '+49 15756867198',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Liebigstraße 29',
          postalCode: '30163',
          addressLocality: 'Hannover',
          addressCountry: 'DE',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: `${ui.mastheadTitle} (${ui.issueLine.split('·')[0].trim()})`,
            item: editionUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: rubric.title,
            item: `${editionUrl}#${rubric.id}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: seo.metaTitle,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'NewsArticle',
        '@id': `${canonicalUrl}#newsarticle`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        url: canonicalUrl,
        headline: seo.metaTitle,
        ...(article.headline.trim() !== seo.metaTitle ? { alternativeHeadline: article.headline.trim() } : {}),
        description: seo.metaDescription,
        articleSection: rubric.title,
        inLanguage: langMeta.htmlLang,
        datePublished,
        dateModified: datePublished,
        wordCount,
        author: {
          '@type': 'Organization',
          name: article.byline,
        },
        editor: {
          '@type': 'Person',
          name: 'Stephan Schmidt',
        },
        publisher: {
          '@id': `${siteBaseUrl}/#publisher`,
        },
        isPartOf: {
          '@type': 'PublicationIssue',
          issueNumber: String(issueNumber),
          datePublished,
          name: ui.issueLine,
          url: editionUrl,
        },
        contentLocation: {
          '@type': 'Place',
          name: article.location,
        },
        image: seoHttpsImage,
        isAccessibleForFree: true,
      },
    ],
  };

  const flagLinksHtml = LANGUAGES.map((l) => {
    const active = l.code === lang;
    const targetFile = getArticlePageFilename(article.id, l.code);
    return `<a href="${escapeHtml(targetFile)}" data-lang="${l.code}" hreflang="${l.htmlLang}" class="flag-link${
      active ? ' is-active' : ''
    }"${active ? ' aria-current="page"' : ''}><span class="flag-link-main"><img src="../img/flag-${l.code}.svg" alt="" class="flag-img" width="18" height="12" /><span>${escapeHtml(
      l.nativeLabel
    )}</span></span>${active ? '<span class="flag-check" aria-hidden="true">✓</span>' : ''}</a>`;
  }).join('\n            ');

  const photoHtml = ownDisplayImage
    ? `
      <figure class="article-photo">
        <div class="article-photo-frame">
          <img src="${escapeHtml(ownDisplayImage)}" alt="${escapeHtml(article.photoCaption || article.headline)}" />
        </div>
        <figcaption><em>${escapeHtml(article.photoCaption || article.headline)}</em> · <span class="ai-tag">${escapeHtml(
        ui.aiGeneratedCredit
      )}</span></figcaption>
      </figure>`
    : '';

  const paragraphsHtml = article.paragraphs
    .map(
      (p, idx) =>
        `<p${idx === 0 ? ' class="lead-para"' : ''}>${
          idx === 0 ? `<strong class="dateline">${escapeHtml(article.location)} —</strong> ` : ''
        }${escapeHtml(idx === 0 ? stripLeadingDateline(p) : p)}</p>`
    )
    .join('\n        ');

  const weatherDaysHtml = rubric.weather.days
    .map(
      (d) => `
          <div class="wday">
            <strong>${escapeHtml(d.dayLabel)}</strong>
            <div>${d.highC}° / ${d.lowC}°C</div>
            <div>${escapeHtml(d.conditionText)} (☂ ${d.rainPct}%)</div>
          </div>`
    )
    .join('');

  const moreArticlesHtml = sameRubricOthers
    .map((sibling) => {
      const siblingFile = getArticlePageFilename(sibling.id, lang);
      const siblingMins = estimateReadingMinutes(sibling, lang);
      return `
          <li>
            <a href="${escapeHtml(siblingFile)}">
              <span class="related-kicker">${escapeHtml(sibling.kicker)} · ${escapeHtml(sibling.location)}</span>
              <strong class="related-headline">${escapeHtml(sibling.headline)}</strong>
              <span class="related-meta">${escapeHtml(readerLabels.readingTimeLabel(siblingMins))}</span>
            </a>
          </li>`;
    })
    .join('');

  const speechTextJson = JSON.stringify(buildArticleSpeechText(article)).replace(/</g, '\\u003c');
  const speechLangTag = SPEECH_LANG_TAGS[lang];

  return `<!doctype html>
<html lang="${langMeta.htmlLang}" data-edition-lang="${lang}" data-article-page="${escapeHtml(article.id)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script>(function(){var h=location.hostname;var isLocal=!h||h==='localhost'||h==='127.0.0.1'||/^192\\.168\\.|^10\\./.test(h);if(!isLocal){if(location.protocol==='http:'){location.replace('https://'+location.host+location.pathname+location.search+location.hash);return;}var m=document.createElement('meta');m.httpEquiv='Content-Security-Policy';m.content='upgrade-insecure-requests';document.head.appendChild(m);}})();</script>
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(seo.metaDescription)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="article" />
  <meta property="article:published_time" content="${datePublished}" />
  <meta property="article:section" content="${escapeHtml(rubric.title)}" />
  <meta property="og:site_name" content="${escapeHtml(ui.mastheadTitle)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:locale" content="${OG_LOCALES[lang]}" />
  <meta property="og:title" content="${escapeHtml(pageTitle)}" />
  <meta property="og:description" content="${escapeHtml(seo.metaDescription)}" />
  <meta property="og:image" content="${escapeHtml(seoHttpsImage)}" />
  <meta property="og:image:secure_url" content="${escapeHtml(seoHttpsImage)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(seo.metaDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(seoHttpsImage)}" />
${hreflangTags}
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(edition.metaTitle)} (RSS)" href="${escapeHtml(rssFeedHref)}" />
  <script type="application/ld+json">${serializeJsonLd(jsonLdPayload)}</script>
  <link rel="stylesheet" href="${escapeHtml(fontsHref)}" />
  ${buildPwaHeadTags(pwaAssetPrefix)}
  <script>
    (function(){try{var raw=localStorage.getItem(${JSON.stringify(READING_PREFS_STORAGE_KEY)});if(!raw)return;var p=JSON.parse(raw);if(p&&(p.theme==='paper'||p.theme==='sepia'||p.theme==='dark')){document.documentElement.setAttribute('data-reading-theme',p.theme);}if(p&&(p.fontSize==='sm'||p.fontSize==='md'||p.fontSize==='lg'||p.fontSize==='xl')){document.documentElement.setAttribute('data-reading-size',p.fontSize);}}catch(e){}})();
  </script>
  <style>
    :root { --paper:#F8F5EE; --tint:#EFECE3; --ink:#161412; --muted:#524B42; --rule:#CBC4B6; --accent:#8B1E24; }
    html[data-reading-theme="sepia"] { --paper:#F2E7D3; --tint:#E6D6BC; --ink:#2B2118; --muted:#5E4D3A; --rule:#C9B698; --accent:#8F261F; }
    html[data-reading-theme="dark"] { --paper:#161513; --tint:#22201C; --ink:#ECE6DB; --muted:#ABA396; --rule:#3A352E; --accent:#E2746D; color-scheme:dark; }
    * { box-sizing:border-box; }
    body { margin:0; background:var(--paper); color:var(--ink); font-family:'Source Serif 4','Noto Serif Thai','Noto Serif SC',Georgia,serif; line-height:1.72; transition:background-color .2s,color .2s; }
    .topbar { border-bottom:1px solid var(--rule); background:var(--tint); padding:8px 16px; }
    .topbar-inner { max-width:960px; margin:0 auto; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px 14px; font-family:system-ui,-apple-system,sans-serif; font-size:12px; }
    .flags { position:relative; display:inline-block; }
    .lang-dropdown-btn { display:inline-flex; align-items:center; gap:6px; padding:5px 9px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); cursor:pointer; transition:background .15s,border-color .15s; }
    .lang-dropdown-btn:hover, .lang-dropdown-btn[aria-expanded="true"] { background:var(--tint); border-color:var(--accent); }
    .lang-dropdown-chevron { width:12px; height:12px; color:var(--muted); flex-shrink:0; transition:transform .15s ease,color .15s ease; }
    .lang-dropdown-btn[aria-expanded="true"] .lang-dropdown-chevron { transform:rotate(180deg); color:var(--accent); }
    .lang-dropdown-menu { position:absolute; top:calc(100% + 5px); left:0; z-index:60; min-width:184px; padding:4px 0; border:1px solid var(--ink); background:var(--paper); box-shadow:0 10px 24px rgba(22,20,18,.18); }
    .lang-dropdown-menu[hidden] { display:none !important; }
    .flag-link { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:7px 12px; text-decoration:none; color:var(--muted); border-left:2px solid transparent; white-space:nowrap; }
    .flag-link-main { display:inline-flex; align-items:center; gap:8px; }
    .flag-link:hover { color:var(--ink); background:var(--tint); }
    .flag-link.is-active { color:var(--ink); font-weight:700; border-left-color:var(--accent); background:var(--tint); }
    .flag-check { color:var(--accent); font-size:12px; font-weight:700; line-height:1; }
    .flag-img { display:block; object-fit:cover; border:1px solid rgba(22,20,18,.18); flex-shrink:0; }
    .flag-img-trigger { width:20px; height:14px; }
    .topbar-actions { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .prefs-inline { display:inline-flex; align-items:center; gap:4px; }
    .prefs-btn { padding:3px 7px; font-size:11px; font-weight:600; background:var(--paper); color:var(--ink); border:1px solid var(--rule); cursor:pointer; font-family:system-ui,-apple-system,sans-serif; }
    .prefs-btn.is-active { background:var(--ink); color:var(--paper); border-color:var(--ink); }
    .back-edition-btn { display:inline-flex; align-items:center; gap:6px; padding:5px 11px; background:var(--accent); color:#F8F5EE; text-decoration:none; font-size:12px; font-weight:700; border:1px solid var(--accent); white-space:nowrap; }
    .back-edition-btn:hover { opacity:.92; }
    .page-shell { max-width:960px; margin:0 auto; padding:22px 18px 52px; }
    .mini-masthead { text-align:center; padding-bottom:14px; border-bottom:3px double var(--ink); margin-bottom:16px; }
    .mini-masthead-title { display:inline-flex; align-items:center; justify-content:center; gap:10px; font-family:'Playfair Display',Georgia,serif; font-size:clamp(1.65rem,4.3vw,2.8rem); font-weight:900; letter-spacing:.04em; line-height:1.05; color:var(--ink); text-decoration:none; }
    .mini-masthead-emblem { width:36px; height:36px; border-radius:8px; flex-shrink:0; box-shadow:0 1px 4px rgba(22,20,18,.15); border:1px solid rgba(22,20,18,.14); }
    .mini-masthead-title:hover { color:var(--accent); }
    .mini-masthead-meta { display:flex; flex-wrap:wrap; justify-content:center; gap:6px 16px; margin-top:8px; font-family:'IBM Plex Mono',ui-monospace,monospace; font-size:11px; text-transform:uppercase; letter-spacing:.08em; color:var(--muted); }
    .breadcrumb { display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin:0 0 18px; font-family:system-ui,-apple-system,sans-serif; font-size:12px; color:var(--muted); }
    .breadcrumb a { color:var(--muted); text-decoration:none; }
    .breadcrumb a:hover { color:var(--accent); text-decoration:underline; }
    .breadcrumb .bc-current { color:var(--ink); font-weight:600; }
    .article-sheet { max-width:740px; margin:0 auto; }
    .article-meta { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; font-family:system-ui,-apple-system,sans-serif; font-size:12px; color:var(--muted); margin-bottom:10px; }
    .kicker { font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); }
    .reading-time { font-family:'IBM Plex Mono',ui-monospace,monospace; font-size:11px; }
    .speech-btn, .speech-stop-btn { display:inline-flex; align-items:center; gap:4px; padding:3px 9px; font-size:11px; font-weight:600; font-family:system-ui,-apple-system,sans-serif; background:var(--tint); color:var(--ink); border:1px solid var(--rule); cursor:pointer; }
    .speech-btn[hidden], .speech-stop-btn[hidden] { display:none !important; }
    .speech-btn.is-playing { background:var(--accent); color:#F8F5EE; border-color:var(--accent); }
    h1.article-headline { font-family:'Playfair Display','Noto Serif Thai','Noto Serif SC',Georgia,serif; font-size:clamp(1.85rem,4vw,2.65rem); font-weight:900; line-height:1.14; margin:0 0 14px; color:var(--ink); }
    .article-subhead { font-size:1.15rem; font-style:italic; color:var(--muted); line-height:1.45; margin:0 0 20px; }
    .article-photo { margin:20px 0 24px; }
    .article-photo-frame { border:1px solid var(--ink); background:var(--tint); overflow:hidden; }
    .article-photo-frame img { display:block; width:100%; height:auto; aspect-ratio:16/10; object-fit:cover; }
    .article-photo figcaption { margin-top:7px; padding-bottom:8px; border-bottom:1px solid var(--rule); font-size:12.5px; color:var(--muted); display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px 12px; }
    .ai-tag { font-family:system-ui,-apple-system,sans-serif; font-size:10.5px; letter-spacing:.05em; opacity:.9; }
    .pullquote { margin:24px 0; padding:14px 18px; border-top:1px solid var(--ink); border-bottom:1px solid var(--ink); text-align:center; font-family:'Playfair Display',Georgia,serif; font-style:italic; font-size:1.25rem; line-height:1.38; color:var(--ink); }
    .article-body { font-size:17px; line-height:1.78; color:var(--ink); text-align:justify; hyphens:auto; }
    html[data-reading-size="sm"] .article-body { font-size:15px; line-height:1.68; }
    html[data-reading-size="lg"] .article-body { font-size:19px; line-height:1.82; }
    html[data-reading-size="xl"] .article-body { font-size:21px; line-height:1.86; }
    .article-body p { margin:0 0 16px; }
    .article-body p.lead-para::first-letter { float:left; font-family:'Playfair Display',Georgia,serif; font-size:3.6rem; font-weight:700; line-height:.82; margin:4px 10px 0 0; color:var(--ink); }
    .dateline { font-family:system-ui,-apple-system,sans-serif; font-size:12px; text-transform:uppercase; letter-spacing:.07em; }
    .share-strip { margin-top:24px; padding-top:14px; border-top:1px solid var(--rule); display:flex; flex-wrap:wrap; align-items:center; gap:8px 12px; font-family:system-ui,-apple-system,sans-serif; font-size:12px; color:var(--muted); }
    .share-label { font-weight:700; text-transform:uppercase; letter-spacing:.09em; font-size:10.5px; }
    .share-strip a, .share-copy-btn { color:var(--ink); text-decoration:none; font-weight:600; background:none; border:none; padding:0; cursor:pointer; font:inherit; }
    .share-strip a:hover, .share-copy-btn:hover { color:var(--accent); text-decoration:underline; }
    .article-pager { margin-top:28px; padding-top:20px; border-top:2px solid var(--ink); display:grid; grid-template-columns:1fr 1fr; gap:12px; font-family:system-ui,-apple-system,sans-serif; }
    .pager-card { display:flex; flex-direction:column; gap:4px; padding:12px 14px; border:1px solid var(--rule); background:var(--tint); text-decoration:none; color:var(--ink); transition:border-color .15s; }
    .pager-card:hover { border-color:var(--accent); }
    .pager-card.is-next { text-align:right; }
    .pager-dir { font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--accent); }
    .pager-title { font-family:'Source Serif 4',Georgia,serif; font-size:14.5px; font-weight:700; line-height:1.3; }
    .full-edition-cta-wrap { margin-top:16px; text-align:center; }
    .full-edition-cta { display:inline-flex; align-items:center; gap:8px; padding:10px 20px; background:var(--ink); color:var(--paper); text-decoration:none; font-family:system-ui,-apple-system,sans-serif; font-size:13px; font-weight:700; border:1px solid var(--ink); }
    .full-edition-cta:hover { background:var(--accent); border-color:var(--accent); color:#F8F5EE; }
    .related-section { margin-top:34px; padding-top:20px; border-top:1px solid var(--rule); }
    .related-section h2 { font-family:'Playfair Display',Georgia,serif; font-size:1.35rem; margin:0 0 14px; }
    .related-list { list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
    .related-list li a { display:flex; flex-direction:column; gap:4px; height:100%; padding:12px 14px; border:1px solid var(--rule); background:var(--paper); text-decoration:none; color:var(--ink); }
    .related-list li a:hover { border-color:var(--accent); background:var(--tint); }
    .related-kicker { font-family:system-ui,-apple-system,sans-serif; font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--accent); }
    .related-headline { font-size:15px; line-height:1.32; }
    .related-meta { font-family:'IBM Plex Mono',ui-monospace,monospace; font-size:10.5px; color:var(--muted); margin-top:auto; }
    .rubric-weather { margin-top:28px; padding:14px 16px; border:1px solid var(--rule); background:var(--tint); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; font-family:system-ui,-apple-system,sans-serif; font-size:12px; }
    .rubric-weather p { margin:4px 0 0; color:var(--muted); max-width:340px; }
    .wday-grid { display:grid; grid-template-columns:repeat(3,minmax(95px,1fr)); gap:8px; }
    .wday { padding:7px 9px; border:1px solid var(--rule); background:var(--paper); font-size:11.5px; }
    .article-footer { margin-top:38px; padding-top:18px; border-top:3px double var(--ink); font-family:system-ui,-apple-system,sans-serif; font-size:12px; color:var(--muted); }
    .footer-ai-notice { padding:10px 14px; border-left:3px solid var(--accent); background:var(--tint); color:var(--ink); font-weight:600; margin:0 0 12px; }
    .footer-legal-row { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px 16px; }
    .footer-links { display:flex; flex-wrap:wrap; align-items:center; gap:12px; }
    .footer-links a, .cookie-link-btn { color:var(--ink); text-decoration:underline; background:none; border:none; padding:0; cursor:pointer; font:inherit; font-weight:600; }
    .consent-banner { position:fixed; left:0; right:0; bottom:0; z-index:999; background:var(--paper); border-top:2px solid var(--ink); box-shadow:0 -8px 28px rgba(22,20,18,.18); padding:16px; font-family:system-ui,-apple-system,sans-serif; font-size:12.5px; color:var(--ink); }
    .consent-banner[hidden] { display:none !important; }
    .consent-inner { max-width:960px; margin:0 auto; }
    .consent-title { font-family:'Playfair Display',Georgia,serif; font-size:17px; font-weight:700; margin:0 0 6px; }
    .consent-body { margin:0 0 12px; color:var(--muted); line-height:1.5; }
    .consent-actions { display:flex; flex-wrap:wrap; gap:8px; }
    .consent-btn { padding:8px 14px; font-size:12px; font-weight:700; border:1px solid var(--ink); cursor:pointer; font-family:system-ui,-apple-system,sans-serif; }
    .consent-btn-dark { background:var(--ink); color:var(--paper); }
    .consent-btn-light { background:var(--paper); color:var(--ink); }
    .consent-settings { margin-top:12px; padding-top:12px; border-top:1px solid var(--rule); display:grid; gap:8px; }
    .consent-settings[hidden] { display:none !important; }
    .consent-row { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:8px 10px; border:1px solid var(--rule); background:var(--tint); }
    @media (max-width:720px) {
      .article-pager, .related-list { grid-template-columns:1fr; }
      .pager-card.is-next { text-align:left; }
      .wday-grid { grid-template-columns:1fr; width:100%; }
      .article-body { text-align:left; }
    }
    @media print {
      .no-print, .topbar, .consent-banner { display:none !important; }
      body { background:#fff !important; color:#000 !important; }
      .page-shell { max-width:none; padding:0; }
    }
    ${buildStaticExtrasCss()}
  </style>
</head>
<body>
  <div class="topbar no-print">
    <div class="topbar-inner">
      <nav class="flags" aria-label="${escapeHtml(ui.languageBarLabel)}" data-lang-dropdown="true">
        <button type="button" class="lang-dropdown-btn" data-lang-dropdown-toggle="true" aria-haspopup="true" aria-expanded="false" aria-controls="article-lang-menu" aria-label="${escapeHtml(`${ui.languageBarLabel}: ${langMeta.nativeLabel}`)}" title="${escapeHtml(`${ui.languageBarLabel}: ${langMeta.nativeLabel}`)}">
          <img src="../img/flag-${lang}.svg" alt="" class="flag-img flag-img-trigger" width="20" height="14" />
          <svg class="lang-dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="lang-dropdown-menu" id="article-lang-menu" data-lang-dropdown-menu="true" hidden>
          ${flagLinksHtml}
        </div>
      </nav>
      <div class="topbar-actions">
        <div class="prefs-inline" role="group" aria-label="${escapeHtml(readingPrefsLabels.toolbarAriaLabel)}">
          <button type="button" class="prefs-btn" data-font-step="-1" aria-label="${escapeHtml(readingPrefsLabels.decreaseFontLabel)}">A−</button>
          <button type="button" class="prefs-btn" data-font-step="1" aria-label="${escapeHtml(readingPrefsLabels.increaseFontLabel)}">A+</button>
          <button type="button" class="prefs-btn" data-theme-choice="paper">${escapeHtml(readingPrefsLabels.themeLabels.paper)}</button>
          <button type="button" class="prefs-btn" data-theme-choice="sepia">${escapeHtml(readingPrefsLabels.themeLabels.sepia)}</button>
          <button type="button" class="prefs-btn" data-theme-choice="dark">${escapeHtml(readingPrefsLabels.themeLabels.dark)}</button>
        </div>
        <a class="back-edition-btn" href="${escapeHtml(backToEditionHref)}">← ${escapeHtml(pageLabels.backToEditionLabel(issueNumber))}</a>
        ${buildPwaTopBarButtonHtml(lang)}
      </div>
    </div>
  </div>

  <div class="page-shell">
    <header class="mini-masthead">
      <a class="mini-masthead-title" href="${escapeHtml(editionTopHref)}"><img src="../img/logo-emblem.png" alt="" class="mini-masthead-emblem" width="36" height="36" data-testid="masthead-logo-emblem" /><span>${escapeHtml(ui.mastheadTitle)}</span></a>
      <div class="mini-masthead-meta">
        <span>${escapeHtml(ui.issueLine)}</span>
        <span>${escapeHtml(ui.dateLine)}</span>
        <span>${escapeHtml(ui.editorInChiefLine)}</span>
      </div>
    </header>

    <nav class="breadcrumb" aria-label="${escapeHtml(pageLabels.breadcrumbAriaLabel)}">
      <a href="${escapeHtml(editionTopHref)}">${escapeHtml(ui.mastheadTitle)}</a>
      <span aria-hidden="true">›</span>
      <a href="${escapeHtml(rubricHref)}">${escapeHtml(rubric.title)}</a>
      <span aria-hidden="true">›</span>
      <span class="bc-current">${escapeHtml(article.kicker)}</span>
    </nav>

    <main class="article-sheet">
      <article itemscope itemtype="https://schema.org/NewsArticle">
        <meta itemprop="headline" content="${escapeHtml(seo.metaTitle)}" />
        <meta itemprop="description" content="${escapeHtml(seo.metaDescription)}" />
        <meta itemprop="articleSection" content="${escapeHtml(rubric.title)}" />
        <meta itemprop="inLanguage" content="${langMeta.htmlLang}" />
        <meta itemprop="datePublished" content="${datePublished}" />
        <meta itemprop="author" content="${escapeHtml(article.byline)}" />

        <div class="article-meta">
          <span class="kicker">${escapeHtml(article.kicker)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(article.location)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(article.byline)}</span>
          <span aria-hidden="true">·</span>
          <span class="reading-time">${escapeHtml(readerLabels.readingTimeLabel(readingMinutes))}</span>
          <button type="button" class="speech-btn no-print" id="article-speech-btn" aria-pressed="false" aria-label="${escapeHtml(
            speechLabels.readArticleAria(article.headline)
          )}">▶ ${escapeHtml(speechLabels.listenLabel)}</button>
          <button type="button" class="speech-stop-btn no-print" id="article-speech-stop" aria-label="${escapeHtml(
            `${speechLabels.stopLabel}: ${article.headline}`
          )}" hidden>■ ${escapeHtml(speechLabels.stopLabel)}</button>
        </div>

        <h1 class="article-headline" itemprop="name">${escapeHtml(article.headline)}</h1>
        ${article.subheadline ? `<p class="article-subhead">${escapeHtml(article.subheadline)}</p>` : ''}
        ${photoHtml}
        ${article.pullQuote ? `<blockquote class="pullquote">${escapeHtml(article.pullQuote)}</blockquote>` : ''}

        <div class="article-body" itemprop="articleBody">
        ${paragraphsHtml}
        </div>

        <div class="share-strip no-print" aria-label="${escapeHtml(readerLabels.shareLabel)}">
          <span class="share-label">${escapeHtml(readerLabels.shareLabel)}</span>
          <button type="button" class="share-copy-btn" data-copy-url="${escapeHtml(
            canonicalUrl
          )}" data-copy-default="${escapeHtml(readerLabels.copyLinkLabel)}" data-copy-done="${escapeHtml(
            readerLabels.copiedLabel
          )}">${escapeHtml(readerLabels.copyLinkLabel)}</button>
          <span aria-hidden="true">·</span>
          <a href="${escapeHtml(shareLinks.whatsapp)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
            readerLabels.whatsappLabel
          )}</a>
          <span aria-hidden="true">·</span>
          <a href="${escapeHtml(shareLinks.x)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
            readerLabels.xLabel
          )}</a>
          <span aria-hidden="true">·</span>
          <a href="${escapeHtml(shareLinks.email)}">${escapeHtml(readerLabels.emailLabel)}</a>
        </div>
      </article>

      <nav class="article-pager no-print" aria-label="${escapeHtml(pageLabels.articleNavAriaLabel)}">
        ${
          prevEntry
            ? `<a class="pager-card" href="${escapeHtml(prevEntry.filename)}">
          <span class="pager-dir">← ${escapeHtml(pageLabels.prevArticleLabel)}</span>
          <span class="pager-title">${escapeHtml(prevEntry.article.headline)}</span>
        </a>`
            : '<div></div>'
        }
        ${
          nextEntry
            ? `<a class="pager-card is-next" href="${escapeHtml(nextEntry.filename)}">
          <span class="pager-dir">${escapeHtml(pageLabels.nextArticleLabel)} →</span>
          <span class="pager-title">${escapeHtml(nextEntry.article.headline)}</span>
        </a>`
            : '<div></div>'
        }
      </nav>

      <div class="full-edition-cta-wrap no-print">
        <a class="full-edition-cta" href="${escapeHtml(backToEditionHref)}">${escapeHtml(
          pageLabels.readFullEditionCta(issueNumber)
        )}</a>
      </div>

      <section class="related-section no-print" aria-labelledby="more-rubric-heading">
        <h2 id="more-rubric-heading">${escapeHtml(pageLabels.moreInRubricHeading(rubric.title))}</h2>
        <ul class="related-list">${moreArticlesHtml}
        </ul>
      </section>

      <aside class="rubric-weather" aria-label="${escapeHtml(`${ui.forecastLabel} ${rubric.weather.regionName}`)}">
        <div>
          <strong>${escapeHtml(ui.forecastLabel)} · ${escapeHtml(rubric.weather.regionName)}</strong>
          <p>${escapeHtml(rubric.weather.summary)}</p>
        </div>
        <div class="wday-grid">${weatherDaysHtml}
        </div>
      </aside>

      ${buildConsentAdSlotHtml(lang, 'articleMid')}
      ${buildThailandServiceBoxHtml(lang, true)}
      ${buildDailyQuizHtml(lang, edition, { issueSlug, articleLinkBase: editionTopHref, compact: true })}
      ${buildSubscribeRssBoxHtml(lang, pwaAssetPrefix, true)}
    </main>

    <footer class="article-footer" id="impressum">
      <p class="footer-ai-notice">${escapeHtml(ui.impressumAiNotice)}</p>
      <div class="footer-legal-row">
        <div>
          <strong>${escapeHtml(ui.impressumHeading)}</strong> (§ 5 DDG / § 18 Abs. 2 MStV) · Stephan Schmidt, Liebigstraße 29, 30163 Hannover · <a href="mailto:stephan@trindo.de">stephan@trindo.de</a> · Tel.: <a href="tel:+4915756867198">+49 15756867198</a>
        </div>
        <div class="footer-links no-print">
          <a href="${escapeHtml(editionTopHref)}">${escapeHtml(pageLabels.backToEditionLabel(issueNumber))}</a>
          <a href="${escapeHtml(privacyHref)}">${escapeHtml(pageLabels.privacyLinkLabel)}</a>
          <button type="button" class="cookie-link-btn" data-open-consent="true">${escapeHtml(
            privacyCopy.cookieSettingsButton
          )}</button>
        </div>
      </div>
    </footer>
  </div>

  <div class="consent-banner no-print" id="consent-banner" role="dialog" aria-modal="false" aria-label="${escapeHtml(
    privacyCopy.bannerTitle
  )}" hidden>
    <div class="consent-inner">
      <h2 class="consent-title">${escapeHtml(privacyCopy.bannerTitle)}</h2>
      <p class="consent-body">${escapeHtml(privacyCopy.bannerBody)}</p>
      <div class="consent-actions">
        <button type="button" class="consent-btn consent-btn-dark" data-consent-accept-all="true">${escapeHtml(
          privacyCopy.acceptAllButton
        )}</button>
        <button type="button" class="consent-btn consent-btn-light" data-consent-necessary-only="true">${escapeHtml(
          privacyCopy.necessaryOnlyButton
        )}</button>
        <button type="button" class="consent-btn consent-btn-light" data-consent-toggle-settings="true">${escapeHtml(
          privacyCopy.settingsButton
        )}</button>
      </div>
      <div class="consent-settings" id="consent-settings-panel" hidden>
        <div class="consent-row">
          <div><strong>${escapeHtml(privacyCopy.catNecessaryTitle)}</strong> — ${escapeHtml(
            privacyCopy.catNecessaryDesc
          )}</div>
          <input type="checkbox" checked disabled aria-label="${escapeHtml(privacyCopy.catNecessaryTitle)}" />
        </div>
        <div class="consent-row">
          <div><strong>${escapeHtml(privacyCopy.catExternalMediaTitle)}</strong> — ${escapeHtml(
            privacyCopy.catExternalMediaDesc
          )}</div>
          <input type="checkbox" id="consent-chk-media" aria-label="${escapeHtml(privacyCopy.catExternalMediaTitle)}" />
        </div>
        <div class="consent-row">
          <div><strong>${escapeHtml(privacyCopy.catAnalyticsAdsTitle)}</strong> — ${escapeHtml(
            privacyCopy.catAnalyticsAdsDesc
          )}</div>
          <input type="checkbox" id="consent-chk-analytics" aria-label="${escapeHtml(privacyCopy.catAnalyticsAdsTitle)}" />
        </div>
        <div>
          <button type="button" class="consent-btn consent-btn-dark" data-consent-save="true">${escapeHtml(
            privacyCopy.saveSelectionButton
          )}</button>
        </div>
      </div>
    </div>
  </div>

  <script>
    (function(){
      var PREFS_KEY = ${JSON.stringify(READING_PREFS_STORAGE_KEY)};
      var SIZES = ['sm','md','lg','xl'];
      function loadPrefs(){
        try { var r = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}'); return { theme: r.theme || 'paper', fontSize: r.fontSize || 'md' }; }
        catch(e){ return { theme:'paper', fontSize:'md' }; }
      }
      function applyPrefs(p){
        document.documentElement.setAttribute('data-reading-theme', p.theme);
        document.documentElement.setAttribute('data-reading-size', p.fontSize);
        document.querySelectorAll('[data-theme-choice]').forEach(function(b){
          b.classList.toggle('is-active', b.getAttribute('data-theme-choice') === p.theme);
        });
      }
      var curPrefs = loadPrefs();
      applyPrefs(curPrefs);
      document.querySelectorAll('[data-theme-choice]').forEach(function(btn){
        btn.addEventListener('click', function(){
          curPrefs.theme = btn.getAttribute('data-theme-choice') || 'paper';
          try { localStorage.setItem(PREFS_KEY, JSON.stringify(curPrefs)); } catch(e){}
          applyPrefs(curPrefs);
        });
      });
      document.querySelectorAll('[data-font-step]').forEach(function(btn){
        btn.addEventListener('click', function(){
          var delta = Number(btn.getAttribute('data-font-step') || '0');
          var idx = Math.max(0, Math.min(SIZES.length - 1, SIZES.indexOf(curPrefs.fontSize) + delta));
          curPrefs.fontSize = SIZES[idx];
          try { localStorage.setItem(PREFS_KEY, JSON.stringify(curPrefs)); } catch(e){}
          applyPrefs(curPrefs);
        });
      });

      var copyBtn = document.querySelector('[data-copy-url]');
      if (copyBtn) {
        copyBtn.addEventListener('click', function(){
          var u = copyBtn.getAttribute('data-copy-url') || location.href;
          var done = copyBtn.getAttribute('data-copy-done') || 'Copied';
          var def = copyBtn.getAttribute('data-copy-default') || 'Copy';
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(u).then(function(){
              copyBtn.textContent = done;
              setTimeout(function(){ copyBtn.textContent = def; }, 2200);
            }).catch(function(){});
          }
        });
      }

      var speechBtn = document.getElementById('article-speech-btn');
      var speechStop = document.getElementById('article-speech-stop');
      var speechText = ${speechTextJson};
      var speechLang = ${JSON.stringify(speechLangTag)};
      var lblListen = ${JSON.stringify(`▶ ${speechLabels.listenLabel}`)};
      var lblPause = ${JSON.stringify(`⏸ ${speechLabels.pauseLabel}`)};
      if (speechBtn && ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance !== 'undefined') {
        var speaking = false;
        function resetSpeech(){
          speaking = false;
          speechBtn.textContent = lblListen;
          speechBtn.classList.remove('is-playing');
          speechBtn.setAttribute('aria-pressed', 'false');
          if (speechStop) speechStop.hidden = true;
        }
        speechBtn.addEventListener('click', function(){
          if (speaking) {
            window.speechSynthesis.cancel();
            resetSpeech();
            return;
          }
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(speechText);
          u.lang = speechLang;
          u.onend = resetSpeech;
          u.onerror = resetSpeech;
          speaking = true;
          speechBtn.textContent = lblPause;
          speechBtn.classList.add('is-playing');
          speechBtn.setAttribute('aria-pressed', 'true');
          if (speechStop) speechStop.hidden = false;
          window.speechSynthesis.speak(u);
        });
        if (speechStop) {
          speechStop.addEventListener('click', function(){
            window.speechSynthesis.cancel();
            resetSpeech();
          });
        }
      } else if (speechBtn) {
        speechBtn.hidden = true;
      }

      var CONSENT_KEY = ${JSON.stringify(CONSENT_STORAGE_KEY)};
      var CONSENT_VER = ${CONSENT_SCHEMA_VERSION};
      var banner = document.getElementById('consent-banner');
      var settingsPanel = document.getElementById('consent-settings-panel');
      var chkMedia = document.getElementById('consent-chk-media');
      var chkAnalytics = document.getElementById('consent-chk-analytics');
      function loadConsent(){
        try {
          var c = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
          return c && c.version === CONSENT_VER ? c : null;
        } catch(e){ return null; }
      }
      function saveConsent(extMedia, analyticsAds){
        var payload = { version: CONSENT_VER, necessary: true, externalMedia: Boolean(extMedia), analyticsAds: Boolean(analyticsAds), updatedAt: new Date().toISOString() };
        try { localStorage.setItem(CONSENT_KEY, JSON.stringify(payload)); } catch(e){}
        try { window.dispatchEvent(new CustomEvent('thailand-aktuell:consent', { detail: payload })); } catch(e){}
        if (banner) banner.hidden = true;
      }
      var existingConsent = loadConsent();
      if (!existingConsent && banner) { banner.hidden = false; }
      if (existingConsent) {
        if (chkMedia) chkMedia.checked = Boolean(existingConsent.externalMedia);
        if (chkAnalytics) chkAnalytics.checked = Boolean(existingConsent.analyticsAds);
      }
      var btnAll = document.querySelector('[data-consent-accept-all]');
      var btnNec = document.querySelector('[data-consent-necessary-only]');
      var btnTog = document.querySelector('[data-consent-toggle-settings]');
      var btnSave = document.querySelector('[data-consent-save]');
      if (btnAll) btnAll.addEventListener('click', function(){ saveConsent(true, true); });
      if (btnNec) btnNec.addEventListener('click', function(){ saveConsent(false, false); });
      if (btnTog && settingsPanel) btnTog.addEventListener('click', function(){ settingsPanel.hidden = !settingsPanel.hidden; });
      if (btnSave) btnSave.addEventListener('click', function(){ saveConsent(chkMedia && chkMedia.checked, chkAnalytics && chkAnalytics.checked); });
      document.querySelectorAll('[data-open-consent]').forEach(function(b){
        b.addEventListener('click', function(){
          if (banner) banner.hidden = false;
          if (settingsPanel) settingsPanel.hidden = false;
        });
      });

      var langWrap = document.querySelector('[data-lang-dropdown="true"]');
      var langToggle = langWrap && langWrap.querySelector('[data-lang-dropdown-toggle="true"]');
      var langMenu = langWrap && langWrap.querySelector('[data-lang-dropdown-menu="true"]');
      function closeLangMenu(){
        if (langToggle) langToggle.setAttribute('aria-expanded', 'false');
        if (langMenu) langMenu.hidden = true;
      }
      if (langToggle && langMenu) {
        langToggle.addEventListener('click', function(ev){
          ev.stopPropagation();
          var nextOpen = langMenu.hidden;
          langMenu.hidden = !nextOpen;
          langToggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        });
        document.addEventListener('click', function(ev){
          if (langWrap && !langWrap.contains(ev.target)) closeLangMenu();
        });
        document.addEventListener('keydown', function(ev){
          if (ev.key === 'Escape') closeLangMenu();
        });
      }
    })();
  </script>
  ${buildPwaModalAndOfflineBannerHtml(lang, '../img/logo-emblem.png')}
  ${buildStaticExtrasRuntimeScript(lang, { issueSlug, swPath })}
</body>
</html>
`;
}

/**
 * Generates all 40 standalone article HTML files for one language edition.
 */
export function buildAllStandaloneArticlePagesForEdition(
  edition: NewspaperEdition,
  sharedImages: Partial<Record<MediaSlotId, string>> = {},
  options: StandaloneArticlePageOptions = {}
): GeneratedArticlePageFile[] {
  const issueSlug = options.issueSlug ?? CURRENT_ISSUE_SLUG;
  const siteBaseUrl = options.siteBaseUrl ?? SITE_BASE_URL;
  const allEntries = flattenEditionArticles(edition);

  return allEntries.map((entry) => ({
    articleId: entry.article.id,
    lang: edition.lang,
    filename: entry.filename,
    publicUrl: getArticlePublicHttpsUrl(entry.article.id, edition.lang, issueSlug, siteBaseUrl),
    html: buildStandaloneArticleHtml(edition, entry, allEntries, sharedImages, options),
  }));
}
