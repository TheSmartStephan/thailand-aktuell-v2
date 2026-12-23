import {
  ADSENSE_CONFIG,
  ADSENSE_UI_COPY,
  DAILY_QUIZ_DATA,
  PWA_UI_LABELS,
  SUBSCRIBE_RSS_COPY,
  THAILAND_SERVICE_BOX,
  type AdSlotPlacement,
} from '../data/editorialExtras';
import { CONSENT_STORAGE_KEY } from '../data/privacyConsent';
import { LANGUAGES, type LangCode, type NewspaperEdition } from '../data/types';
import { getArticleSeo } from './articleSeo';
import {
  DAILY_QUIZ_STORAGE_KEY,
  buildRssFeedPublicUrl,
  buildSubscribeMailtoUrl,
} from './editorialExtrasLogic';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildPwaHeadTags(assetPrefix: string): string {
  return [
    `<meta name="theme-color" content="#161412" />`,
    `<meta name="mobile-web-app-capable" content="yes" />`,
    `<meta name="apple-mobile-web-app-capable" content="yes" />`,
    `<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />`,
    `<meta name="apple-mobile-web-app-title" content="TH Aktuell" />`,
    `<link rel="manifest" href="${esc(assetPrefix)}manifest.webmanifest" />`,
    `<link rel="apple-touch-icon" href="${esc(assetPrefix)}apple-touch-icon.png" />`,
    `<link rel="icon" type="image/svg+xml" href="${esc(assetPrefix)}icon.svg" />`,
  ].join('\n  ');
}

export function buildStaticExtrasCss(): string {
  return `
    /* PWA Install Button, Modal & Offline Indicator */
    .ta-pwa-btn { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border: 1px solid #9a9184; background: #f8f5ee; color: #161412; font-family: var(--font-sans); font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; }
    .ta-pwa-btn:hover { background: #ffffff; border-color: #161412; }
    .ta-pwa-btn[hidden] { display: none !important; }
    .ta-pwa-modal { position: fixed; inset: 0; z-index: 90; background: rgba(0,0,0,0.58); display: flex; align-items: center; justify-content: center; padding: 16px; }
    .ta-pwa-modal[hidden] { display: none !important; }
    .ta-pwa-dialog { width: 100%; max-width: 440px; background: #f8f5ee; color: #161412; border: 2px solid #161412; padding: 22px; box-shadow: 0 20px 50px rgba(0,0,0,0.35); }
    .ta-pwa-dialog h2 { margin: 4px 0 0; font-family: var(--font-display); font-size: 20px; }
    .ta-pwa-dialog p { font-family: var(--font-serif); font-size: 14px; line-height: 1.55; margin: 10px 0 0; }
    .ta-pwa-offline { position: fixed; bottom: 16px; left: 16px; z-index: 85; border: 1px solid #161412; background: #8b1e24; color: #f8f5ee; padding: 8px 14px; font-family: var(--font-sans); font-size: 12px; font-weight: 600; box-shadow: 0 6px 20px rgba(0,0,0,0.28); }
    .ta-pwa-offline[hidden] { display: none !important; }

    /* Thailand Service Box */
    .ta-service-box { margin: 36px 0; scroll-margin-top: 72px; border-top: 3px solid #161412; border-bottom: 1px solid #161412; background: rgba(239,236,227,0.72); padding: 22px; }
    .ta-service-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 10px; padding-bottom: 14px; border-bottom: 1px solid #cbc4b6; }
    .ta-kicker { font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.16em; color: #8b1e24; font-weight: 600; margin: 0; }
    .ta-box-title { font-family: var(--font-display); font-size: 24px; font-weight: 700; margin: 4px 0 0; color: #161412; }
    .ta-box-sub { font-family: var(--font-serif); font-size: 13.5px; color: #524b42; margin: 4px 0 0; max-width: 480px; }
    .ta-service-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; padding-top: 18px; }
    .ta-service-col { border-left: 1px solid #cbc4b6; padding-left: 18px; }
    .ta-service-col:first-child { border-left: none; padding-left: 0; }
    .ta-service-col h3 { font-family: var(--font-sans); font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; margin: 0 0 12px; color: #161412; }
    .ta-service-list { list-style: none; padding: 0; margin: 0; }
    .ta-service-list li { border-bottom: 1px solid #ddd7c9; padding: 8px 0; }
    .ta-service-list li:first-child { padding-top: 0; }
    .ta-service-list li:last-child { border-bottom: none; padding-bottom: 0; }
    .ta-service-label { font-family: var(--font-sans); font-size: 12px; font-weight: 700; color: #161412; margin: 0; }
    .ta-service-detail { font-family: var(--font-serif); font-size: 12.5px; color: #464038; margin: 3px 0 0; line-height: 1.45; }
    .ta-service-tel { display: inline-block; font-family: var(--font-mono); font-size: 12px; font-weight: 600; color: #8b1e24; text-decoration: none; margin-top: 3px; }
    .ta-service-tel:hover { text-decoration: underline; }
    .ta-service-compact { margin: 24px 0; scroll-margin-top: 72px; border: 1px solid #cbc4b6; border-top: 2px solid #161412; background: rgba(239,236,227,0.7); padding: 14px 16px; }
    .ta-service-compact summary { font-family: var(--font-sans); font-size: 12.5px; font-weight: 700; color: #161412; cursor: pointer; }

    /* Daily Quiz */
    .ta-quiz-box { margin: 36px 0; scroll-margin-top: 72px; border-top: 3px solid #161412; border-bottom: 1px solid #161412; background: #f4f1e9; padding: 22px; }
    .ta-quiz-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid #cbc4b6; }
    .ta-quiz-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    .ta-quiz-score { border: 1px solid #161412; background: #f8f5ee; padding: 6px 12px; font-family: var(--font-mono); font-size: 12px; font-weight: 600; color: #161412; }
    .ta-quiz-reset { border: 1px solid #9a9184; background: #f8f5ee; color: #161412; padding: 6px 12px; font-family: var(--font-sans); font-size: 12px; font-weight: 600; cursor: pointer; }
    .ta-quiz-reset:hover { background: #ffffff; border-color: #161412; }
    .ta-quiz-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; padding-top: 18px; }
    .ta-quiz-card { border: 1px solid #cbc4b6; background: #f8f5ee; padding: 15px; display: flex; flex-direction: column; justify-content: space-between; }
    .ta-quiz-num { font-family: var(--font-mono); font-size: 10px; color: #6e665b; letter-spacing: 0.14em; margin: 0 0 6px; }
    .ta-quiz-q { font-family: var(--font-serif); font-size: 14px; font-weight: 600; line-height: 1.4; color: #161412; margin: 0 0 12px; }
    .ta-quiz-opts { display: flex; flex-direction: column; gap: 6px; }
    .ta-quiz-opt { width: 100%; text-align: left; padding: 8px 10px; border: 1px solid #cbc4b6; background: #f4f1e9; color: #161412; font-family: var(--font-sans); font-size: 12px; cursor: pointer; }
    .ta-quiz-opt:hover:not(:disabled) { background: #efece3; border-color: #161412; }
    .ta-quiz-opt:disabled { cursor: default; }
    .ta-quiz-opt.is-correct { border-color: #185a37; background: #e7f3ec; color: #123e26; font-weight: 700; }
    .ta-quiz-opt.is-wrong { border-color: #8b1e24; background: #f7e6e7; color: #6e161b; font-weight: 700; }
    .ta-quiz-opt.is-dim { opacity: 0.68; }
    .ta-quiz-fb { margin-top: 10px; padding-top: 10px; border-top: 1px solid #ddd7c9; font-family: var(--font-serif); font-size: 12.5px; color: #464038; line-height: 1.45; }
    .ta-quiz-fb[hidden] { display: none !important; }
    .ta-quiz-fb strong { display: block; font-family: var(--font-sans); color: #161412; margin-bottom: 2px; }
    .ta-quiz-jump { display: inline-block; margin-top: 6px; font-family: var(--font-sans); font-size: 11px; font-weight: 700; color: #8b1e24; text-decoration: none; }
    .ta-quiz-jump:hover { text-decoration: underline; }
    .ta-quiz-summary { border: 2px solid #161412; background: #161412; color: #f8f5ee; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; }
    .ta-quiz-summary[hidden] { display: none !important; }

    /* Consent-Gated AdSense Slot */
    .ta-ad-slot { margin: 24px 0; border-top: 1px solid #cbc4b6; border-bottom: 1px solid #cbc4b6; background: rgba(239,236,227,0.6); padding: 12px 16px; }
    .ta-ad-slot[hidden] { display: none !important; }
    .ta-ad-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; }
    .ta-ad-badge { font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.16em; color: #6e665b; font-weight: 600; }
    .ta-ad-btn { background: none; border: none; padding: 0; font-family: var(--font-sans); font-size: 11px; color: #524b42; text-decoration: underline; cursor: pointer; }
    .ta-ad-btn:hover { color: #8b1e24; }
    .ta-ad-note { font-family: var(--font-sans); font-size: 12px; color: #524b42; margin: 0; }

    /* Subscribe & RSS Box */
    .ta-sub-box { margin: 36px 0; scroll-margin-top: 72px; border: 2px solid #161412; background: #f8f5ee; padding: 22px; }
    .ta-sub-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 18px; }
    .ta-sub-actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .ta-sub-primary { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; background: #161412; color: #f8f5ee; text-decoration: none; font-family: var(--font-sans); font-size: 12px; font-weight: 600; }
    .ta-sub-primary:hover { background: #8b1e24; }
    .ta-sub-secondary { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border: 1px solid #161412; background: #efece3; color: #161412; font-family: var(--font-sans); font-size: 12px; font-weight: 600; cursor: pointer; text-decoration: none; }
    .ta-sub-secondary:hover { background: #ffffff; }
    .ta-sub-mail { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border: 1px solid #8b1e24; color: #8b1e24; text-decoration: none; font-family: var(--font-sans); font-size: 12px; font-weight: 600; }
    .ta-sub-mail:hover { background: #8b1e24; color: #f8f5ee; }
    .ta-sub-feeds { margin-top: 14px; padding-top: 12px; border-top: 1px solid #d6d0c4; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; font-family: var(--font-sans); font-size: 11px; color: #524b42; }
    .ta-sub-feed-links { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .ta-sub-feed-links a { padding: 2px 6px; border: 1px solid #cbc4b6; color: #464038; text-decoration: none; font-weight: 600; }
    .ta-sub-feed-links a.is-active { border-color: #8b1e24; background: #efece3; color: #161412; }

    /* Sepia & Dark theme harmonization */
    html[data-reading-theme="sepia"] .ta-service-box,
    html[data-reading-theme="sepia"] .ta-quiz-box,
    html[data-reading-theme="sepia"] .ta-sub-box,
    html[data-reading-theme="sepia"] .ta-service-compact,
    html[data-reading-theme="sepia"] .ta-ad-slot { background: #ecdfc9; border-color: #3a2d20; }
    html[data-reading-theme="sepia"] .ta-quiz-card,
    html[data-reading-theme="sepia"] .ta-pwa-dialog { background: #f2e7d3; border-color: #c9b698; color: #2b2118; }
    html[data-reading-theme="dark"] .ta-service-box,
    html[data-reading-theme="dark"] .ta-quiz-box,
    html[data-reading-theme="dark"] .ta-sub-box,
    html[data-reading-theme="dark"] .ta-service-compact,
    html[data-reading-theme="dark"] .ta-ad-slot { background: #1e1c19; border-color: #5b5348; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-quiz-card,
    html[data-reading-theme="dark"] .ta-pwa-dialog,
    html[data-reading-theme="dark"] .ta-quiz-score,
    html[data-reading-theme="dark"] .ta-pwa-btn,
    html[data-reading-theme="dark"] .ta-quiz-reset,
    html[data-reading-theme="dark"] .ta-sub-secondary { background: #26231f; border-color: #5b5348; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-box-title,
    html[data-reading-theme="dark"] .ta-service-col h3,
    html[data-reading-theme="dark"] .ta-service-label,
    html[data-reading-theme="dark"] .ta-quiz-q,
    html[data-reading-theme="dark"] .ta-quiz-fb strong,
    html[data-reading-theme="dark"] .ta-service-compact summary { color: #f4efe6; }
    html[data-reading-theme="dark"] .ta-box-sub,
    html[data-reading-theme="dark"] .ta-service-detail,
    html[data-reading-theme="dark"] .ta-quiz-fb,
    html[data-reading-theme="dark"] .ta-ad-note,
    html[data-reading-theme="dark"] .ta-ad-btn,
    html[data-reading-theme="dark"] .ta-sub-feeds { color: #c7bfb2; }
    html[data-reading-theme="dark"] .ta-quiz-opt { background: #1d1b18; border-color: #4b453c; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-quiz-opt.is-correct { background: #173624; border-color: #3da36c; color: #dcf5e6; }
    html[data-reading-theme="dark"] .ta-quiz-opt.is-wrong { background: #3c181b; border-color: #c94a52; color: #fce4e6; }
    html[data-reading-theme="dark"] .ta-service-tel,
    html[data-reading-theme="dark"] .ta-kicker,
    html[data-reading-theme="dark"] .ta-quiz-jump { color: #e26d74; }
    html[data-reading-theme="dark"] .ta-service-col,
    html[data-reading-theme="dark"] .ta-service-head,
    html[data-reading-theme="dark"] .ta-quiz-head,
    html[data-reading-theme="dark"] .ta-service-list li,
    html[data-reading-theme="dark"] .ta-sub-feeds { border-color: #3f3a33; }

    @media (max-width: 900px) {
      .ta-service-grid, .ta-quiz-grid { grid-template-columns: 1fr; }
      .ta-service-col { border-left: none; padding-left: 0; border-top: 1px solid #cbc4b6; padding-top: 14px; }
      .ta-service-col:first-child { border-top: none; padding-top: 0; }
    }
    @media print {
      .ta-pwa-btn, .ta-pwa-modal, .ta-pwa-offline, .ta-quiz-box, .ta-ad-slot, .ta-sub-box { display: none !important; }
    }
  `;
}

export function buildPwaTopBarButtonHtml(lang: LangCode): string {
  const labels = PWA_UI_LABELS[lang];
  return `<button type="button" id="ta-pwa-install-btn" data-testid="pwa-install-button" class="ta-pwa-btn no-print" title="${esc(labels.offlineReadyNote)}">${esc(labels.offlineAppButton)}</button>`;
}

export function buildPwaModalAndOfflineBannerHtml(lang: LangCode): string {
  const labels = PWA_UI_LABELS[lang];
  return `
  <div id="ta-pwa-modal" class="ta-pwa-modal no-print" role="dialog" aria-modal="true" aria-labelledby="ta-pwa-modal-title" hidden>
    <div class="ta-pwa-dialog">
      <p class="ta-kicker">PWA · Offline</p>
      <h2 id="ta-pwa-modal-title">${esc(labels.iosModalTitle)}</h2>
      <div id="ta-pwa-ios-steps" hidden>
        <p>${esc(labels.iosStep1)}</p>
        <p>${esc(labels.iosStep2)}</p>
      </div>
      <p id="ta-pwa-desktop-hint">${esc(labels.desktopHint)}</p>
      <p style="font-family:var(--font-sans);font-size:12px;color:#524b42;border-top:1px solid #d6d0c4;padding-top:10px;margin-top:14px;">${esc(labels.offlineReadyNote)}</p>
      <div style="margin-top:16px;text-align:right;">
        <button type="button" id="ta-pwa-modal-close" class="ta-sub-primary" style="border:none;cursor:pointer;">${esc(labels.closeLabel)}</button>
      </div>
    </div>
  </div>
  <div id="ta-offline-banner" class="ta-pwa-offline no-print" role="status" aria-live="polite" hidden>${esc(labels.offlineBanner)}</div>`;
}

export function buildThailandServiceBoxHtml(lang: LangCode, compact: boolean = false): string {
  const data = THAILAND_SERVICE_BOX[lang];
  const renderList = (items: typeof data.holidays) =>
    `<ul class="ta-service-list">${items
      .map(
        (item) => `<li>
          <p class="ta-service-label">${esc(item.label)}</p>
          ${
            item.tel
              ? `<a class="ta-service-tel" href="tel:${esc(item.tel)}">${esc(item.detail)}</a>`
              : `<p class="ta-service-detail">${esc(item.detail)}</p>`
          }
        </li>`
      )
      .join('')}</ul>`;

  const gridHtml = `<div class="ta-service-grid">
      <div class="ta-service-col">
        <h3>${esc(data.holidaysTitle)}</h3>
        ${renderList(data.holidays)}
      </div>
      <div class="ta-service-col">
        <h3>${esc(data.visaTitle)}</h3>
        ${renderList(data.visa)}
      </div>
      <div class="ta-service-col">
        <h3>${esc(data.emergencyTitle)}</h3>
        ${renderList(data.emergency)}
      </div>
    </div>`;

  if (compact) {
    return `<details class="ta-service-compact" id="servicebox" data-testid="thailand-service-box">
      <summary>${esc(data.compactToggleLabel)}</summary>
      ${gridHtml}
    </details>`;
  }

  return `<section class="ta-service-box" id="servicebox" aria-labelledby="servicebox-heading" data-testid="thailand-service-box">
    <div class="ta-service-head">
      <div>
        <p class="ta-kicker">${esc(data.kicker)}</p>
        <h2 id="servicebox-heading" class="ta-box-title">${esc(data.heading)}</h2>
      </div>
      <p class="ta-box-sub">${esc(data.subtitle)}</p>
    </div>
    ${gridHtml}
  </section>`;
}

export function buildDailyQuizHtml(
  lang: LangCode,
  edition: NewspaperEdition,
  options: {
    issueSlug: string;
    articleLinkBase?: string;
    compact?: boolean;
  }
): string {
  const quiz = DAILY_QUIZ_DATA[lang];
  const anchorByArticleId = new Map<string, string>();
  for (const rubric of edition.rubrics) {
    for (const article of rubric.articles) {
      anchorByArticleId.set(article.id, getArticleSeo(article, rubric.title, lang).anchorId);
    }
  }

  const questionsToRender = options.compact ? quiz.questions.slice(0, 3) : quiz.questions;

  const cardsHtml = questionsToRender
    .map((q, idx) => {
      const anchorId = anchorByArticleId.get(q.articleId) ?? '';
      const jumpHref = anchorId
        ? options.articleLinkBase
          ? `${options.articleLinkBase}#${anchorId}`
          : `#${anchorId}`
        : '';
      const optsHtml = q.options
        .map(
          (opt, optIdx) =>
            `<button type="button" class="ta-quiz-opt" data-quiz-q="${esc(q.id)}" data-quiz-opt="${optIdx}" data-quiz-correct="${q.correctIndex}">${esc(opt)}</button>`
        )
        .join('');
      return `<article class="ta-quiz-card" data-quiz-card="${esc(q.id)}">
        <div>
          <p class="ta-quiz-num">0${idx + 1} / 0${questionsToRender.length}</p>
          <h3 class="ta-quiz-q">${esc(q.prompt)}</h3>
          <div class="ta-quiz-opts">${optsHtml}</div>
        </div>
        <div class="ta-quiz-fb" data-quiz-fb="${esc(q.id)}" hidden>
          <strong data-quiz-fb-title="${esc(q.id)}"></strong>
          <span>${esc(q.explanation)}</span>
          ${jumpHref ? `<br /><a class="ta-quiz-jump" href="${esc(jumpHref)}">${esc(quiz.jumpToArticleLabel)} ↗</a>` : ''}
        </div>
      </article>`;
    })
    .join('');

  return `<section class="ta-quiz-box no-print" id="tages-quiz" aria-labelledby="daily-quiz-heading" data-testid="daily-quiz-section" data-quiz-issue="${esc(options.issueSlug)}" data-quiz-total="${questionsToRender.length}">
    <div class="ta-quiz-head">
      <div>
        <p class="ta-kicker">${esc(quiz.kicker)}</p>
        <h2 id="daily-quiz-heading" class="ta-box-title">${esc(quiz.heading)}</h2>
        <p class="ta-box-sub">${esc(quiz.subtitle)}</p>
      </div>
      <div class="ta-quiz-meta">
        <div class="ta-quiz-score" id="ta-quiz-score" data-testid="daily-quiz-score">${esc(quiz.scoreLabel)}: 0/${questionsToRender.length} · 0/${questionsToRender.length} ${esc(quiz.answeredLabel)}</div>
        <button type="button" class="ta-quiz-reset" id="ta-quiz-reset" data-testid="daily-quiz-reset" hidden>${esc(quiz.resetButton)}</button>
      </div>
    </div>
    <div class="ta-quiz-grid">
      ${cardsHtml}
      <div class="ta-quiz-summary" id="ta-quiz-summary" hidden>
        <div>
          <p class="ta-kicker" style="color:#cbc4b6;">${esc(quiz.scoreLabel)}</p>
          <p id="ta-quiz-final-score" style="font-family:var(--font-display);font-size:32px;font-weight:900;margin:6px 0 0;"></p>
          <p id="ta-quiz-final-verdict" style="font-family:var(--font-serif);font-size:14px;color:#efece3;margin:10px 0 0;line-height:1.5;"></p>
        </div>
      </div>
    </div>
  </section>`;
}

export function buildConsentAdSlotHtml(lang: LangCode, placement: AdSlotPlacement): string {
  const copy = ADSENSE_UI_COPY[lang];
  const slotId = ADSENSE_CONFIG.slots[placement];
  return `<aside class="ta-ad-slot no-print" aria-label="${esc(copy.adBadge)}" data-testid="consent-ad-slot-${esc(placement)}" data-ta-ad-slot="${esc(placement)}" data-ta-ad-client="${esc(ADSENSE_CONFIG.publisherId)}" data-ta-ad-unit="${esc(slotId)}">
    <div class="ta-ad-bar">
      <span class="ta-ad-badge">${esc(copy.adBadge)}</span>
      <button type="button" class="ta-ad-btn" data-open-consent="true">${esc(copy.openConsentButton)}</button>
    </div>
    <p class="ta-ad-note" data-ta-ad-note="true">${esc(copy.consentBlockedText)}</p>
    <div data-ta-ad-mount="true"></div>
  </aside>`;
}

export function buildSubscribeRssBoxHtml(
  lang: LangCode,
  feedPrefix: string,
  compact: boolean = false
): string {
  const copy = SUBSCRIBE_RSS_COPY[lang];
  const currentFeedHref = `${feedPrefix}feed-${lang}.xml`;
  const publicFeedUrl = buildRssFeedPublicUrl(lang);
  const mailtoHref = buildSubscribeMailtoUrl(lang);

  const feedLinksHtml = LANGUAGES.map(
    (l) =>
      `<a href="${esc(feedPrefix)}feed-${l.code}.xml" class="${l.code === lang ? 'is-active' : ''}">${l.code.toUpperCase()}</a>`
  ).join('');

  return `<section class="ta-sub-box no-print" id="abo-rss" aria-labelledby="subscribe-rss-heading" data-testid="subscribe-rss-box">
    <div class="ta-sub-row">
      <div style="max-width:640px;">
        <p class="ta-kicker">${esc(copy.kicker)}</p>
        <h2 id="subscribe-rss-heading" class="ta-box-title" style="${compact ? 'font-size:20px;' : ''}">${esc(copy.heading)}</h2>
        ${compact ? '' : `<p class="ta-box-sub">${esc(copy.body)}</p>`}
      </div>
      <div class="ta-sub-actions">
        <a class="ta-sub-primary" href="${esc(currentFeedHref)}">${esc(copy.rssButtonLabel)}</a>
        <button type="button" class="ta-sub-secondary" id="ta-copy-rss-btn" data-testid="copy-rss-url-button" data-rss-url="${esc(publicFeedUrl)}" data-label-default="${esc(copy.copyRssLabel)}" data-label-copied="${esc(copy.copiedRssLabel)}">${esc(copy.copyRssLabel)}</button>
        <a class="ta-sub-mail" href="${esc(mailtoHref)}">${esc(copy.emailButtonLabel)}</a>
      </div>
    </div>
    <div class="ta-sub-feeds">
      <div class="ta-sub-feed-links">
        <span>${esc(copy.allFeedsLabel)}:</span>
        ${feedLinksHtml}
      </div>
      <span>${esc(copy.privacyNote)}</span>
    </div>
  </section>`;
}

export function buildStaticExtrasRuntimeScript(
  lang: LangCode,
  options: { issueSlug: string; swPath: string }
): string {
  const pwa = PWA_UI_LABELS[lang];
  const quiz = DAILY_QUIZ_DATA[lang];
  const adCopy = ADSENSE_UI_COPY[lang];

  return `
  <script>
    (function () {
      // 1. Offline Service Worker registration (same-origin, zero third-party requests)
      if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        window.addEventListener('load', function () {
          navigator.serviceWorker.register(${JSON.stringify(options.swPath)}).catch(function () {});
        });
      }

      // 2. PWA Install Prompt & Offline Indicator
      var pwaBtn = document.getElementById('ta-pwa-install-btn');
      var pwaModal = document.getElementById('ta-pwa-modal');
      var pwaClose = document.getElementById('ta-pwa-modal-close');
      var pwaIosSteps = document.getElementById('ta-pwa-ios-steps');
      var pwaDesktopHint = document.getElementById('ta-pwa-desktop-hint');
      var offlineBanner = document.getElementById('ta-offline-banner');
      var deferredPrompt = null;
      var isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
      var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent || '');

      if (pwaBtn) {
        if (isStandalone) {
          pwaBtn.hidden = true;
        } else if (isIOS) {
          pwaBtn.textContent = ${JSON.stringify(pwa.iosButton)};
        }
        pwaBtn.addEventListener('click', function () {
          if (deferredPrompt) {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then(function (choice) {
              if (choice && choice.outcome === 'accepted') {
                pwaBtn.hidden = true;
              }
              deferredPrompt = null;
            }).catch(function () {});
            return;
          }
          if (pwaModal) {
            if (pwaIosSteps) pwaIosSteps.hidden = !isIOS;
            if (pwaDesktopHint) pwaDesktopHint.hidden = isIOS;
            pwaModal.hidden = false;
          }
        });
      }
      if (pwaClose && pwaModal) {
        pwaClose.addEventListener('click', function () { pwaModal.hidden = true; });
        pwaModal.addEventListener('click', function (e) { if (e.target === pwaModal) pwaModal.hidden = true; });
      }
      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredPrompt = e;
        if (pwaBtn && !isStandalone) {
          pwaBtn.textContent = ${JSON.stringify(pwa.installButton)};
          pwaBtn.hidden = false;
        }
      });
      window.addEventListener('appinstalled', function () {
        deferredPrompt = null;
        if (pwaBtn) pwaBtn.hidden = true;
      });

      function syncOnlineState() {
        if (!offlineBanner) return;
        offlineBanner.hidden = navigator.onLine !== false;
      }
      syncOnlineState();
      window.addEventListener('online', syncOnlineState);
      window.addEventListener('offline', syncOnlineState);

      // 3. Interactive Daily Quiz with per-issue localStorage persistence
      var quizSection = document.getElementById('tages-quiz');
      if (quizSection) {
        var quizStorageKey = ${JSON.stringify(DAILY_QUIZ_STORAGE_KEY)};
        var quizIssueSlug = quizSection.getAttribute('data-quiz-issue') || ${JSON.stringify(options.issueSlug)};
        var quizTotal = Number(quizSection.getAttribute('data-quiz-total') || '5');
        var scoreEl = document.getElementById('ta-quiz-score');
        var resetBtn = document.getElementById('ta-quiz-reset');
        var summaryBox = document.getElementById('ta-quiz-summary');
        var finalScoreEl = document.getElementById('ta-quiz-final-score');
        var finalVerdictEl = document.getElementById('ta-quiz-final-verdict');

        function loadQuizBucket() {
          try {
            var raw = localStorage.getItem(quizStorageKey);
            var parsed = raw ? JSON.parse(raw) : {};
            return parsed && typeof parsed === 'object' && parsed[quizIssueSlug] ? parsed[quizIssueSlug] : {};
          } catch (e) { return {}; }
        }
        function saveQuizBucket(bucket) {
          try {
            var raw = localStorage.getItem(quizStorageKey);
            var parsed = raw ? JSON.parse(raw) : {};
            if (!parsed || typeof parsed !== 'object') parsed = {};
            parsed[quizIssueSlug] = bucket;
            localStorage.setItem(quizStorageKey, JSON.stringify(parsed));
          } catch (e) {}
        }

        var answers = loadQuizBucket();
        function renderQuizState() {
          var cards = quizSection.querySelectorAll('[data-quiz-card]');
          var answeredCount = 0;
          var correctCount = 0;
          cards.forEach(function (card) {
            var qId = card.getAttribute('data-quiz-card');
            var picked = typeof answers[qId] === 'number' ? answers[qId] : -1;
            var opts = card.querySelectorAll('[data-quiz-opt]');
            var fb = card.querySelector('[data-quiz-fb="' + qId + '"]');
            var fbTitle = card.querySelector('[data-quiz-fb-title="' + qId + '"]');
            var correctIdx = opts.length > 0 ? Number(opts[0].getAttribute('data-quiz-correct')) : -1;
            if (picked >= 0) {
              answeredCount += 1;
              if (picked === correctIdx) correctCount += 1;
            }
            opts.forEach(function (btn) {
              var idx = Number(btn.getAttribute('data-quiz-opt'));
              btn.classList.remove('is-correct', 'is-wrong', 'is-dim');
              btn.disabled = picked >= 0;
              if (picked >= 0) {
                if (idx === correctIdx) btn.classList.add('is-correct');
                else if (idx === picked) btn.classList.add('is-wrong');
                else btn.classList.add('is-dim');
              }
            });
            if (fb) {
              fb.hidden = picked < 0;
              if (fbTitle && picked >= 0) {
                fbTitle.textContent = picked === correctIdx
                  ? ${JSON.stringify(quiz.correctFeedback)}
                  : ${JSON.stringify(quiz.wrongFeedback)};
              }
            }
          });
          if (scoreEl) {
            scoreEl.textContent = ${JSON.stringify(quiz.scoreLabel)} + ': ' + correctCount + '/' + quizTotal + ' · ' + answeredCount + '/' + quizTotal + ' ' + ${JSON.stringify(quiz.answeredLabel)};
          }
          if (resetBtn) resetBtn.hidden = answeredCount === 0;
          if (summaryBox) {
            var completed = answeredCount === quizTotal && quizTotal > 0;
            summaryBox.hidden = !completed;
            if (completed) {
              if (finalScoreEl) finalScoreEl.textContent = correctCount + ' / ' + quizTotal;
              if (finalVerdictEl) {
                finalVerdictEl.textContent = correctCount === quizTotal
                  ? ${JSON.stringify(quiz.perfectMessage)}
                  : correctCount >= Math.ceil(quizTotal * 0.6)
                    ? ${JSON.stringify(quiz.goodMessage)}
                    : ${JSON.stringify(quiz.keepReadingMessage)};
              }
            }
          }
        }
        quizSection.addEventListener('click', function (e) {
          var target = e.target && e.target.closest ? e.target.closest('[data-quiz-opt]') : null;
          if (!target) return;
          var qId = target.getAttribute('data-quiz-q');
          var optIdx = Number(target.getAttribute('data-quiz-opt'));
          if (qId && typeof answers[qId] !== 'number') {
            answers[qId] = optIdx;
            saveQuizBucket(answers);
            renderQuizState();
          }
        });
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            answers = {};
            saveQuizBucket(answers);
            renderQuizState();
          });
        }
        renderQuizState();
      }

      // 4. RSS URL Copy Button
      var copyRssBtn = document.getElementById('ta-copy-rss-btn');
      if (copyRssBtn) {
        copyRssBtn.addEventListener('click', function () {
          var url = copyRssBtn.getAttribute('data-rss-url') || '';
          var defLabel = copyRssBtn.getAttribute('data-label-default') || '';
          var copiedLabel = copyRssBtn.getAttribute('data-label-copied') || '';
          if (navigator.clipboard && url) {
            navigator.clipboard.writeText(url).then(function () {
              copyRssBtn.textContent = copiedLabel;
              setTimeout(function () { copyRssBtn.textContent = defLabel; }, 2000);
            }).catch(function () {});
          }
        });
      }

      // 5. Strict GDPR/TDDDG AdSense Consent Gate (ZERO external requests before explicit analyticsAds consent)
      function readAdsConsent() {
        try {
          var raw = localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});
          if (!raw) return false;
          var parsed = JSON.parse(raw);
          return Boolean(parsed && parsed.analyticsAds === true);
        } catch (e) { return false; }
      }
      function syncConsentAdSlots() {
        var granted = readAdsConsent();
        var slots = document.querySelectorAll('[data-ta-ad-slot]');
        slots.forEach(function (slot) {
          var client = (slot.getAttribute('data-ta-ad-client') || '').trim();
          var unit = (slot.getAttribute('data-ta-ad-unit') || '').trim();
          var validConfig = /^ca-pub-\\d{10,20}$/.test(client) && /^\\d{5,20}$/.test(unit);
          var noteEl = slot.querySelector('[data-ta-ad-note]');
          var mountEl = slot.querySelector('[data-ta-ad-mount]');
          slot.setAttribute('data-ad-consent', granted ? 'granted' : 'blocked');

          if (!granted) {
            slot.hidden = false;
            if (noteEl) {
              noteEl.hidden = false;
              noteEl.textContent = ${JSON.stringify(adCopy.consentBlockedText)};
            }
            return;
          }
          if (!validConfig) {
            // Keep live reader view completely clean once consented if no AdSense ID is configured yet
            slot.hidden = true;
            return;
          }
          slot.hidden = false;
          if (noteEl) noteEl.hidden = true;
          if (mountEl && !mountEl.getAttribute('data-loaded')) {
            mountEl.setAttribute('data-loaded', '1');
            if (!document.getElementById('thailand-aktuell-adsense-script')) {
              var s = document.createElement('script');
              s.id = 'thailand-aktuell-adsense-script';
              s.async = true;
              s.crossOrigin = 'anonymous';
              s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
              document.head.appendChild(s);
            }
            var ins = document.createElement('ins');
            ins.className = 'adsbygoogle';
            ins.style.display = 'block';
            ins.setAttribute('data-ad-client', client);
            ins.setAttribute('data-ad-slot', unit);
            ins.setAttribute('data-ad-format', 'auto');
            ins.setAttribute('data-full-width-responsive', 'true');
            mountEl.appendChild(ins);
            try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
          }
        });
      }
      syncConsentAdSlots();
      window.addEventListener('thailand-aktuell:consent', syncConsentAdSlots);
      window.addEventListener('storage', function (e) {
        if (!e || !e.key || e.key === ${JSON.stringify(CONSENT_STORAGE_KEY)}) syncConsentAdSlots();
      });
    })();
  </script>`;
}
