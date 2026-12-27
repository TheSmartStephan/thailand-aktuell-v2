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
import { PWA_INSTALL_WIZARD_DATA, PWA_PLATFORMS } from '../data/pwaInstallGuide';
import { LANGUAGES, type LangCode, type NewspaperEdition } from '../data/types';
import { getArticleSeo } from './articleSeo';
import {
  DAILY_QUIZ_STORAGE_KEY,
  buildRssFeedPublicUrl,
  buildSubscribeMailtoUrl,
} from './editorialExtrasLogic';
import { renderPwaStepIllustrationSvg } from './pwaGuideVisuals';
import {
  DEFAULT_VISA_REFERENCE_DATE,
  VISA_CALC_LABELS,
  calculateThailandStayDeadlines,
  formatLocalizedIsoDate,
} from './visaCalculator';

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
    `<link rel="icon" type="image/png" sizes="64x64" href="${esc(assetPrefix)}favicon.png" />`,
    `<link rel="icon" type="image/svg+xml" href="${esc(assetPrefix)}icon.svg" />`,
  ].join('\n  ');
}

export function buildStaticExtrasCss(): string {
  return `
    /* PWA Install Button, Illustrated 4-Platform Wizard Modal & Offline Indicator */
    .ta-pwa-btn { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border: 1px solid #9a9184; background: #f8f5ee; color: #161412; font-family: var(--font-sans); font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; }
    .ta-pwa-btn:hover { background: #ffffff; border-color: #161412; }
    .ta-pwa-btn[hidden] { display: none !important; }
    .ta-pwa-modal { position: fixed; inset: 0; z-index: 1200; background: rgba(0,0,0,0.62); display: flex; align-items: center; justify-content: center; padding: 14px; overflow-y: auto; }
    .ta-pwa-modal[hidden] { display: none !important; }
    .ta-pwa-dialog { width: 100%; max-width: 900px; max-height: 92vh; overflow-y: auto; background: #f8f5ee; color: #161412; border: 2px solid #161412; padding: 24px; box-shadow: 0 24px 60px rgba(0,0,0,0.38); }
    .ta-pwa-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; padding-bottom: 14px; border-bottom: 2px solid #161412; }
    .ta-pwa-head-left { display: flex; align-items: flex-start; gap: 14px; min-width: 0; }
    .ta-pwa-emblem { width: 52px; height: 52px; border-radius: 10px; flex-shrink: 0; box-shadow: 0 2px 6px rgba(22,20,18,0.16); border: 1px solid rgba(22,20,18,0.14); }
    .ta-pwa-dialog h2 { margin: 2px 0 0; font-family: var(--font-display); font-size: 23px; line-height: 1.15; }
    .ta-pwa-sub { font-family: var(--font-serif); font-size: 13.5px; line-height: 1.5; color: #464038; margin: 5px 0 0; }
    .ta-pwa-close-x { background: transparent; border: 1px solid transparent; color: #524b42; font-size: 22px; line-height: 1; padding: 4px 8px; cursor: pointer; flex-shrink: 0; }
    .ta-pwa-close-x:hover { color: #161412; background: #efece3; }
    .ta-pwa-direct { margin-top: 14px; padding: 12px 14px; border: 1px solid #185a37; background: #e7f3ec; color: #123e26; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .ta-pwa-direct[hidden] { display: none !important; }
    .ta-pwa-direct-title { font-family: var(--font-sans); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin: 0; }
    .ta-pwa-direct-desc { font-family: var(--font-serif); font-size: 13px; margin: 3px 0 0; }
    .ta-pwa-direct-cta { padding: 9px 15px; background: #185a37; color: #f8f5ee; border: none; font-family: var(--font-sans); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; cursor: pointer; white-space: nowrap; }
    .ta-pwa-direct-cta:hover { background: #12452a; }
    .ta-pwa-tabs { margin-top: 16px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border: 1px solid #161412; background: #efece3; }
    .ta-pwa-tab { min-height: 44px; padding: 8px 10px; border: none; border-right: 1px solid #cbc4b6; background: transparent; color: #26221e; font-family: var(--font-sans); font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
    .ta-pwa-tab:last-child { border-right: none; }
    .ta-pwa-tab:hover { background: #ffffff; }
    .ta-pwa-tab.is-active { background: #161412; color: #f8f5ee; }
    .ta-pwa-detected { font-family: var(--font-mono); font-size: 9px; text-transform: uppercase; letter-spacing: 0.06em; color: #8b1e24; }
    .ta-pwa-tab.is-active .ta-pwa-detected { color: #e8c76a; }
    .ta-pwa-detected[hidden] { display: none !important; }
    .ta-pwa-panel { margin-top: 14px; }
    .ta-pwa-panel[hidden] { display: none !important; }
    .ta-pwa-browser-hint { font-family: var(--font-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.09em; color: #524b42; margin: 0 0 10px; }
    .ta-pwa-steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .ta-pwa-step { border: 1px solid #cbc4b6; background: #ffffff; display: flex; flex-direction: column; overflow: hidden; }
    .ta-pwa-stage { padding: 8px; background: rgba(239,236,227,0.75); border-bottom: 1px solid #d6d0c4; }
    .ta-pwa-step-body { padding: 12px 14px; flex: 1; }
    .ta-pwa-step-num { font-family: var(--font-mono); font-size: 10px; font-weight: 700; letter-spacing: 0.14em; color: #8b1e24; margin: 0; }
    .ta-pwa-step-title { font-family: var(--font-display); font-size: 15.5px; font-weight: 700; color: #161412; margin: 4px 0 0; line-height: 1.25; }
    .ta-pwa-step-desc { font-family: var(--font-serif); font-size: 13px; color: #3a352e; margin: 6px 0 0; line-height: 1.5; }
    .ta-pwa-footer { margin-top: 16px; padding-top: 12px; border-top: 1px solid #d6d0c4; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .ta-pwa-note { font-family: var(--font-sans); font-size: 12px; color: #524b42; margin: 0; max-width: 660px; line-height: 1.5; }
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
    .ta-visa-calc { margin-top: 22px; padding-top: 18px; border-top: 1px solid #cbc4b6; }
    .ta-visa-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 12px; margin-bottom: 12px; }
    .ta-visa-title { font-family: var(--font-sans); font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #8b1e24; margin: 0; }
    .ta-visa-sub { font-family: var(--font-serif); font-size: 12.5px; color: #524b42; margin: 0; }
    .ta-visa-controls { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 12px; }
    .ta-visa-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .ta-visa-label { font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: #524b42; }
    .ta-visa-input { width: 100%; min-height: 40px; padding: 6px 10px; border: 1px solid #cbc4b6; background: #f8f5ee; color: #161412; font-family: var(--font-sans); font-size: 12.5px; font-weight: 600; }
    .ta-visa-input[type="date"] { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
    .ta-visa-input:focus { outline: none; border-color: #161412; }
    .ta-visa-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; background: #d6d0c4; border: 1px solid #d6d0c4; }
    .ta-visa-grid.is-two-col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .ta-visa-card { background: #f8f5ee; padding: 10px 14px; min-width: 0; }
    .ta-visa-card[hidden] { display: none !important; }
    .ta-visa-card-label { font-family: var(--font-sans); font-size: 10.5px; font-weight: 600; color: #524b42; margin: 0; }
    .ta-visa-val { font-family: var(--font-display); font-size: 16px; font-weight: 700; color: #161412; margin: 3px 0 0; font-variant-numeric: tabular-nums; }
    .ta-visa-val-mono { font-family: var(--font-mono); font-size: 12px; font-weight: 600; color: #161412; margin: 5px 0 0; line-height: 1.45; font-variant-numeric: tabular-nums; }
    .ta-visa-status { font-family: var(--font-mono); font-size: 11px; font-weight: 600; margin: 3px 0 0; font-variant-numeric: tabular-nums; }
    .ta-visa-status.is-ok { color: #185a37; }
    .ta-visa-status.is-soon { color: #a15e14; }
    .ta-visa-status.is-urgent, .ta-visa-status.is-overdue { color: #8b1e24; }
    .ta-visa-error { font-family: var(--font-sans); font-size: 12px; font-weight: 600; color: #8b1e24; margin: 6px 0; }
    .ta-visa-error[hidden] { display: none !important; }
    .ta-visa-disclaimer { font-family: var(--font-mono); font-size: 10px; color: #6e665b; margin: 8px 0 0; line-height: 1.5; }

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
    html[data-reading-theme="sepia"] .ta-pwa-dialog,
    html[data-reading-theme="sepia"] .ta-pwa-step { background: #f2e7d3; border-color: #c9b698; color: #2b2118; }
    html[data-reading-theme="sepia"] .ta-pwa-tabs,
    html[data-reading-theme="sepia"] .ta-pwa-stage { background: #e6d6bc; border-color: #3a2d20; }
    html[data-reading-theme="sepia"] .ta-pwa-tab.is-active { background: #2b2118; color: #f6ecd9; }
    html[data-reading-theme="dark"] .ta-service-box,
    html[data-reading-theme="dark"] .ta-quiz-box,
    html[data-reading-theme="dark"] .ta-sub-box,
    html[data-reading-theme="dark"] .ta-service-compact,
    html[data-reading-theme="dark"] .ta-ad-slot { background: #1e1c19; border-color: #5b5348; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-quiz-card,
    html[data-reading-theme="dark"] .ta-pwa-dialog,
    html[data-reading-theme="dark"] .ta-pwa-step,
    html[data-reading-theme="dark"] .ta-quiz-score,
    html[data-reading-theme="dark"] .ta-pwa-btn,
    html[data-reading-theme="dark"] .ta-quiz-reset,
    html[data-reading-theme="dark"] .ta-sub-secondary { background: #26231f; border-color: #5b5348; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-pwa-tabs,
    html[data-reading-theme="dark"] .ta-pwa-stage { background: #1b1916; border-color: #4b453c; }
    html[data-reading-theme="dark"] .ta-pwa-tab { color: #ece6db; border-color: #3f3a33; }
    html[data-reading-theme="dark"] .ta-pwa-tab:hover { background: #2c2823; }
    html[data-reading-theme="dark"] .ta-pwa-tab.is-active { background: #9f2930; color: #f8f5ee; }
    html[data-reading-theme="dark"] .ta-box-title,
    html[data-reading-theme="dark"] .ta-service-col h3,
    html[data-reading-theme="dark"] .ta-service-label,
    html[data-reading-theme="dark"] .ta-quiz-q,
    html[data-reading-theme="dark"] .ta-quiz-fb strong,
    html[data-reading-theme="dark"] .ta-pwa-step-title,
    html[data-reading-theme="dark"] .ta-service-compact summary { color: #f4efe6; }
    html[data-reading-theme="dark"] .ta-box-sub,
    html[data-reading-theme="dark"] .ta-service-detail,
    html[data-reading-theme="dark"] .ta-quiz-fb,
    html[data-reading-theme="dark"] .ta-ad-note,
    html[data-reading-theme="dark"] .ta-ad-btn,
    html[data-reading-theme="dark"] .ta-pwa-sub,
    html[data-reading-theme="dark"] .ta-pwa-step-desc,
    html[data-reading-theme="dark"] .ta-pwa-browser-hint,
    html[data-reading-theme="dark"] .ta-pwa-note,
    html[data-reading-theme="dark"] .ta-sub-feeds { color: #c7bfb2; }
    html[data-reading-theme="dark"] .ta-quiz-opt { background: #1d1b18; border-color: #4b453c; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-quiz-opt.is-correct { background: #173624; border-color: #3da36c; color: #dcf5e6; }
    html[data-reading-theme="dark"] .ta-quiz-opt.is-wrong { background: #3c181b; border-color: #c94a52; color: #fce4e6; }
    html[data-reading-theme="dark"] .ta-service-tel,
    html[data-reading-theme="dark"] .ta-kicker,
    html[data-reading-theme="dark"] .ta-pwa-step-num,
    html[data-reading-theme="dark"] .ta-quiz-jump { color: #e26d74; }
    html[data-reading-theme="dark"] .ta-service-col,
    html[data-reading-theme="dark"] .ta-service-head,
    html[data-reading-theme="dark"] .ta-quiz-head,
    html[data-reading-theme="dark"] .ta-pwa-head,
    html[data-reading-theme="dark"] .ta-pwa-footer,
    html[data-reading-theme="dark"] .ta-service-list li,
    html[data-reading-theme="dark"] .ta-sub-feeds { border-color: #3f3a33; }

    html[data-reading-theme="sepia"] .ta-visa-card,
    html[data-reading-theme="sepia"] .ta-visa-input { background: #f2e7d3; border-color: #c9b698; color: #2b2118; }
    html[data-reading-theme="sepia"] .ta-visa-grid { background: #c9b698; border-color: #c9b698; }
    html[data-reading-theme="dark"] .ta-visa-calc { border-color: #3f3a33; }
    html[data-reading-theme="dark"] .ta-visa-card,
    html[data-reading-theme="dark"] .ta-visa-input { background: #26231f; border-color: #5b5348; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-visa-grid { background: #3f3a33; border-color: #3f3a33; }
    html[data-reading-theme="dark"] .ta-visa-val,
    html[data-reading-theme="dark"] .ta-visa-val-mono { color: #f4efe6; }
    html[data-reading-theme="dark"] .ta-visa-title { color: #e26d74; }
    html[data-reading-theme="dark"] .ta-visa-sub,
    html[data-reading-theme="dark"] .ta-visa-label,
    html[data-reading-theme="dark"] .ta-visa-card-label,
    html[data-reading-theme="dark"] .ta-visa-disclaimer { color: #c7bfb2; }
    html[data-reading-theme="dark"] .ta-visa-status.is-ok { color: #6cc897; }
    html[data-reading-theme="dark"] .ta-visa-status.is-soon { color: #eab05c; }
    html[data-reading-theme="dark"] .ta-visa-status.is-urgent,
    html[data-reading-theme="dark"] .ta-visa-status.is-overdue,
    html[data-reading-theme="dark"] .ta-visa-error { color: #e67871; }

    @media (max-width: 900px) {
      .ta-service-grid, .ta-quiz-grid, .ta-pwa-steps, .ta-visa-controls, .ta-visa-grid, .ta-visa-grid.is-two-col { grid-template-columns: 1fr; }
      .ta-service-col { border-left: none; padding-left: 0; border-top: 1px solid #cbc4b6; padding-top: 14px; }
      .ta-service-col:first-child { border-top: none; padding-top: 0; }
    }
    @media (max-width: 640px) {
      .ta-pwa-dialog { padding: 16px; }
      .ta-pwa-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ta-pwa-tab { border-bottom: 1px solid #cbc4b6; }
      .ta-pwa-detected { display: none !important; }
    }
    @media print {
      .ta-pwa-btn, .ta-pwa-modal, .ta-pwa-offline, .ta-quiz-box, .ta-ad-slot, .ta-sub-box, .ta-visa-calc { display: none !important; }
    }
  `;
}

export function buildPwaTopBarButtonHtml(lang: LangCode): string {
  const labels = PWA_UI_LABELS[lang];
  return `<button type="button" id="ta-pwa-install-btn" data-testid="pwa-install-button" class="ta-pwa-btn no-print" title="${esc(labels.offlineReadyNote)}">${esc(labels.offlineAppButton)}</button>`;
}

export function buildPwaModalAndOfflineBannerHtml(
  lang: LangCode,
  logoHref: string = 'img/logo-emblem.png'
): string {
  const labels = PWA_UI_LABELS[lang];
  const wizard = PWA_INSTALL_WIZARD_DATA[lang];

  const tabsHtml = PWA_PLATFORMS.map((platform, idx) => {
    const pData = wizard.platforms[platform];
    const isDefault = idx === 0;
    return `<button type="button" role="tab" id="ta-pwa-tab-${platform}" class="ta-pwa-tab${isDefault ? ' is-active' : ''}" aria-selected="${isDefault ? 'true' : 'false'}" aria-controls="ta-pwa-panel-${platform}" data-pwa-tab="${platform}" data-testid="pwa-tab-${platform}"><span>${esc(pData.tabLabel)}</span><span class="ta-pwa-detected" data-pwa-detected="${platform}" hidden>· ${esc(wizard.detectedSuffix)}</span></button>`;
  }).join('');

  const panelsHtml = PWA_PLATFORMS.map((platform, idx) => {
    const pData = wizard.platforms[platform];
    const isDefault = idx === 0;
    const stepsHtml = pData.steps
      .map((step, stepIdx) => {
        const svg = renderPwaStepIllustrationSvg(platform, stepIdx as 0 | 1 | 2, logoHref, step.callout);
        return `<li class="ta-pwa-step">
          <div class="ta-pwa-stage">${svg}</div>
          <div class="ta-pwa-step-body">
            <p class="ta-pwa-step-num">0${stepIdx + 1} / 03</p>
            <h3 class="ta-pwa-step-title">${esc(step.title)}</h3>
            <p class="ta-pwa-step-desc">${esc(step.description)}</p>
          </div>
        </li>`;
      })
      .join('');
    return `<div role="tabpanel" id="ta-pwa-panel-${platform}" aria-labelledby="ta-pwa-tab-${platform}" class="ta-pwa-panel" data-pwa-panel="${platform}" data-testid="pwa-panel-${platform}"${isDefault ? '' : ' hidden'}>
      <p class="ta-pwa-browser-hint">${esc(pData.browserHint)}</p>
      <ol class="ta-pwa-steps">${stepsHtml}</ol>
    </div>`;
  }).join('');

  return `
  <div id="ta-pwa-modal" class="ta-pwa-modal no-print" role="dialog" aria-modal="true" aria-labelledby="ta-pwa-modal-title" data-testid="pwa-install-modal" hidden>
    <div class="ta-pwa-dialog">
      <div class="ta-pwa-head">
        <div class="ta-pwa-head-left">
          <img src="${esc(logoHref)}" alt="" class="ta-pwa-emblem" width="52" height="52" data-testid="pwa-wizard-emblem" />
          <div>
            <p class="ta-kicker">${esc(wizard.kicker)}</p>
            <h2 id="ta-pwa-modal-title">${esc(wizard.modalTitle)}</h2>
            <p class="ta-pwa-sub">${esc(wizard.modalSubtitle)}</p>
          </div>
        </div>
        <button type="button" id="ta-pwa-modal-close-x" class="ta-pwa-close-x" aria-label="${esc(wizard.closeLabel)}" data-testid="pwa-wizard-close">×</button>
      </div>
      <div id="ta-pwa-direct-banner" class="ta-pwa-direct" data-testid="pwa-direct-install-banner" hidden>
        <div>
          <p class="ta-pwa-direct-title">${esc(wizard.directInstallTitle)}</p>
          <p class="ta-pwa-direct-desc">${esc(wizard.directInstallDesc)}</p>
        </div>
        <button type="button" id="ta-pwa-direct-cta" class="ta-pwa-direct-cta" data-testid="pwa-direct-install-cta">${esc(wizard.directInstallCta)}</button>
      </div>
      <div class="ta-pwa-tabs" role="tablist" aria-label="${esc(wizard.tabsAriaLabel)}">${tabsHtml}</div>
      ${panelsHtml}
      <div class="ta-pwa-footer">
        <p class="ta-pwa-note">${esc(wizard.offlineNote)}</p>
        <button type="button" id="ta-pwa-modal-close" class="ta-sub-primary" style="border:none;cursor:pointer;">${esc(wizard.closeLabel)}</button>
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

  const visaCopy = VISA_CALC_LABELS[lang];
  const initialVisa = calculateThailandStayDeadlines(
    DEFAULT_VISA_REFERENCE_DATE,
    'visa_exempt_30',
    DEFAULT_VISA_REFERENCE_DATE
  )!;
  const initialCountdown =
    initialVisa.daysUntilPrimary > 0
      ? visaCopy.daysLeftLabel(initialVisa.daysUntilPrimary)
      : initialVisa.daysUntilPrimary === 0
      ? visaCopy.dueTodayLabel
      : visaCopy.overdueLabel(Math.abs(initialVisa.daysUntilPrimary));

  const visaCalcHtml = `<div class="ta-visa-calc no-print" data-testid="visa-deadline-calculator" data-visa-calc="true" data-visa-ref="${DEFAULT_VISA_REFERENCE_DATE}">
      <div class="ta-visa-head">
        <h3 class="ta-visa-title">${esc(visaCopy.heading)}</h3>
        <p class="ta-visa-sub">${esc(visaCopy.subtitle)}</p>
      </div>
      <div class="ta-visa-controls">
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(visaCopy.modeLabel)}</span>
          <select class="ta-visa-input" data-testid="visa-calc-mode" data-visa-calc-mode="true">
            <option value="visa_exempt_30" selected>${esc(visaCopy.modes.visa_exempt_30)}</option>
            <option value="tm47_90day">${esc(visaCopy.modes.tm47_90day)}</option>
            <option value="tourist_tr_60">${esc(visaCopy.modes.tourist_tr_60)}</option>
          </select>
        </label>
        <label class="ta-visa-field">
          <span class="ta-visa-label" data-visa-date-label="true">${esc(visaCopy.dateLabelEntry)}</span>
          <input type="date" class="ta-visa-input" value="${DEFAULT_VISA_REFERENCE_DATE}" data-testid="visa-calc-date" data-visa-calc-date="true" />
        </label>
      </div>
      <div class="ta-visa-grid" aria-live="polite" data-testid="visa-calc-output" data-visa-calc-output="true">
        <div class="ta-visa-card">
          <p class="ta-visa-card-label" data-visa-primary-label="true">${esc(visaCopy.primaryDueLabels.visa_exempt_30)}</p>
          <p class="ta-visa-val" data-testid="visa-calc-primary-date" data-visa-primary-date="true">${esc(
            formatLocalizedIsoDate(initialVisa.primaryDueIsoDate, lang)
          )}</p>
          <p class="ta-visa-status is-${initialVisa.urgency}" data-visa-status="true">${esc(
            `${visaCopy.statusLabels[initialVisa.urgency]} · ${initialCountdown}`
          )}</p>
        </div>
        <div class="ta-visa-card">
          <p class="ta-visa-card-label" data-visa-window-label="true">${esc(visaCopy.windowLabels.visa_exempt_30)}</p>
          <p class="ta-visa-val-mono" data-testid="visa-calc-window" data-visa-window="true">${esc(
            `${formatLocalizedIsoDate(initialVisa.windowStartIsoDate, lang)} — ${formatLocalizedIsoDate(
              initialVisa.windowEndIsoDate,
              lang
            )}`
          )}</p>
        </div>
        <div class="ta-visa-card" data-visa-ext-card="true">
          <p class="ta-visa-card-label" data-visa-ext-label="true">${esc(visaCopy.extensionLabels.visa_exempt_30)}</p>
          <p class="ta-visa-val" data-testid="visa-calc-extension-date" data-visa-ext-date="true">${esc(
            initialVisa.extendedMaxIsoDate ? formatLocalizedIsoDate(initialVisa.extendedMaxIsoDate, lang) : ''
          )}</p>
        </div>
      </div>
      <p class="ta-visa-error" role="alert" data-visa-calc-error="true" hidden>${esc(visaCopy.invalidDateError)}</p>
      <p class="ta-visa-disclaimer">${esc(visaCopy.disclaimer)}</p>
    </div>`;

  return `<section class="ta-service-box" id="servicebox" aria-labelledby="servicebox-heading" data-testid="thailand-service-box">
    <div class="ta-service-head">
      <div>
        <p class="ta-kicker">${esc(data.kicker)}</p>
        <h2 id="servicebox-heading" class="ta-box-title">${esc(data.heading)}</h2>
      </div>
      <p class="ta-box-sub">${esc(data.subtitle)}</p>
    </div>
    ${gridHtml}
    ${visaCalcHtml}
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
  const wizardCopy = PWA_INSTALL_WIZARD_DATA[lang];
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
        <button type="button" class="ta-sub-secondary" data-open-pwa-wizard="true" data-testid="subscribe-open-pwa-guide">${esc(wizardCopy.subscribeBoxButtonLabel)}</button>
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
  const visaCopy = VISA_CALC_LABELS[lang];
  const visaLocaleMap: Record<LangCode, string> = {
    de: 'de-DE',
    th: 'th-TH',
    en: 'en-GB',
    ru: 'ru-RU',
    zh: 'zh-CN',
    fr: 'fr-FR',
    es: 'es-ES',
  };
  const visaScriptCopy = {
    locale: visaLocaleMap[lang],
    dateLabelEntry: visaCopy.dateLabelEntry,
    dateLabelReport: visaCopy.dateLabelReport,
    primaryDueLabels: visaCopy.primaryDueLabels,
    windowLabels: visaCopy.windowLabels,
    extensionLabels: visaCopy.extensionLabels,
    statusLabels: visaCopy.statusLabels,
    dueTodayLabel: visaCopy.dueTodayLabel,
    daysLeftOne: visaCopy.daysLeftLabel(1),
    daysLeftMany: visaCopy.daysLeftLabel(999),
    overdueOne: visaCopy.overdueLabel(1),
    overdueMany: visaCopy.overdueLabel(999),
  };

  return `
  <script>
    (function () {
      // 1. Offline Service Worker registration (same-origin, zero third-party requests)
      if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        window.addEventListener('load', function () {
          navigator.serviceWorker.register(${JSON.stringify(options.swPath)}).catch(function () {});
        });
      }

      // 2. Illustrated 4-Platform PWA Install Assistant & Offline Indicator
      var pwaBtn = document.getElementById('ta-pwa-install-btn');
      var pwaModal = document.getElementById('ta-pwa-modal');
      var pwaClose = document.getElementById('ta-pwa-modal-close');
      var pwaCloseX = document.getElementById('ta-pwa-modal-close-x');
      var pwaDirectBanner = document.getElementById('ta-pwa-direct-banner');
      var pwaDirectCta = document.getElementById('ta-pwa-direct-cta');
      var offlineBanner = document.getElementById('ta-offline-banner');
      var deferredPrompt = null;
      var isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;

      function detectClientPlatform() {
        var ua = (navigator.userAgent || '').toLowerCase();
        var plat = (navigator.platform || '').toLowerCase();
        if (/iphone|ipad|ipod/.test(ua) || (/macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
        if (/android/.test(ua)) return 'android';
        if (/macintosh|mac os x|macintel|macarm/.test(ua) || /mac/.test(plat)) return 'mac';
        return 'windows';
      }
      var detectedPlatform = detectClientPlatform();

      function selectPwaTab(platform) {
        if (!pwaModal) return;
        pwaModal.querySelectorAll('[data-pwa-tab]').forEach(function (tab) {
          var active = tab.getAttribute('data-pwa-tab') === platform;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        pwaModal.querySelectorAll('[data-pwa-panel]').forEach(function (panel) {
          panel.hidden = panel.getAttribute('data-pwa-panel') !== platform;
        });
      }

      function openPwaWizard() {
        if (!pwaModal) return;
        selectPwaTab(detectedPlatform);
        if (pwaDirectBanner) pwaDirectBanner.hidden = !deferredPrompt;
        pwaModal.hidden = false;
      }

      if (pwaModal) {
        pwaModal.querySelectorAll('[data-pwa-detected]').forEach(function (badge) {
          badge.hidden = badge.getAttribute('data-pwa-detected') !== detectedPlatform;
        });
        pwaModal.querySelectorAll('[data-pwa-tab]').forEach(function (tab) {
          tab.addEventListener('click', function () {
            var target = tab.getAttribute('data-pwa-tab');
            if (target) selectPwaTab(target);
          });
        });
        selectPwaTab(detectedPlatform);
      }

      if (pwaBtn) {
        if (isStandalone) {
          pwaBtn.hidden = true;
        } else if (detectedPlatform === 'ios') {
          pwaBtn.textContent = ${JSON.stringify(pwa.iosButton)};
        }
        pwaBtn.addEventListener('click', openPwaWizard);
      }
      document.querySelectorAll('[data-open-pwa-wizard="true"]').forEach(function (trigger) {
        trigger.addEventListener('click', openPwaWizard);
      });

      if (pwaDirectCta) {
        pwaDirectCta.addEventListener('click', function () {
          if (!deferredPrompt) return;
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function (choice) {
            if (choice && choice.outcome === 'accepted') {
              if (pwaBtn) pwaBtn.hidden = true;
              if (pwaModal) pwaModal.hidden = true;
            }
            deferredPrompt = null;
            if (pwaDirectBanner) pwaDirectBanner.hidden = true;
          }).catch(function () {});
        });
      }

      function closePwaModal() {
        if (pwaModal) pwaModal.hidden = true;
      }
      if (pwaClose) pwaClose.addEventListener('click', closePwaModal);
      if (pwaCloseX) pwaCloseX.addEventListener('click', closePwaModal);
      if (pwaModal) {
        pwaModal.addEventListener('click', function (e) { if (e.target === pwaModal) closePwaModal(); });
      }
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && pwaModal && !pwaModal.hidden) closePwaModal();
      });

      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredPrompt = e;
        if (pwaBtn && !isStandalone) {
          pwaBtn.textContent = ${JSON.stringify(pwa.installButton)};
          pwaBtn.hidden = false;
        }
        if (pwaDirectBanner) pwaDirectBanner.hidden = false;
      });
      window.addEventListener('appinstalled', function () {
        deferredPrompt = null;
        if (pwaBtn) pwaBtn.hidden = true;
        if (pwaDirectBanner) pwaDirectBanner.hidden = true;
        closePwaModal();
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

      // 6. Interactive 90-Day & Visa Deadline Calculator
      var visaRoots = document.querySelectorAll('[data-visa-calc="true"]');
      if (visaRoots.length > 0) {
        var vc = ${JSON.stringify(visaScriptCopy)};
        function parseIsoUtc(iso) {
          if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(iso || '')) return null;
          var parts = iso.split('-');
          var y = Number(parts[0]);
          var m = Number(parts[1]);
          var d = Number(parts[2]);
          var dt = new Date(Date.UTC(y, m - 1, d));
          if (isNaN(dt.getTime()) || dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
            return null;
          }
          return dt;
        }
        function addIsoDays(iso, delta) {
          var dt = parseIsoUtc(iso);
          if (!dt) return null;
          dt.setUTCDate(dt.getUTCDate() + delta);
          var y = dt.getUTCFullYear();
          var m = String(dt.getUTCMonth() + 1).padStart(2, '0');
          var d = String(dt.getUTCDate()).padStart(2, '0');
          return y + '-' + m + '-' + d;
        }
        function diffIsoDays(fromIso, toIso) {
          var a = parseIsoUtc(fromIso);
          var b = parseIsoUtc(toIso);
          if (!a || !b) return null;
          return Math.round((b.getTime() - a.getTime()) / 86400000);
        }
        function fmtIsoDate(iso) {
          var dt = parseIsoUtc(iso);
          if (!dt) return iso;
          try {
            return new Intl.DateTimeFormat(vc.locale, {
              weekday: 'short',
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              timeZone: 'UTC',
            }).format(dt);
          } catch (e) {
            return iso;
          }
        }
        function fmtCountdown(days) {
          if (days > 0) return days === 1 ? vc.daysLeftOne : vc.daysLeftMany.replace('999', String(days));
          if (days === 0) return vc.dueTodayLabel;
          var absD = Math.abs(days);
          return absD === 1 ? vc.overdueOne : vc.overdueMany.replace('999', String(absD));
        }

        visaRoots.forEach(function (root) {
          var modeEl = root.querySelector('[data-visa-calc-mode]');
          var dateEl = root.querySelector('[data-visa-calc-date]');
          var dateLabelEl = root.querySelector('[data-visa-date-label]');
          var outEl = root.querySelector('[data-visa-calc-output]');
          var errEl = root.querySelector('[data-visa-calc-error]');
          var primaryLabelEl = root.querySelector('[data-visa-primary-label]');
          var primaryDateEl = root.querySelector('[data-visa-primary-date]');
          var statusEl = root.querySelector('[data-visa-status]');
          var windowLabelEl = root.querySelector('[data-visa-window-label]');
          var windowEl = root.querySelector('[data-visa-window]');
          var extCardEl = root.querySelector('[data-visa-ext-card]');
          var extLabelEl = root.querySelector('[data-visa-ext-label]');
          var extDateEl = root.querySelector('[data-visa-ext-date]');
          var refIso = root.getAttribute('data-visa-ref') || ${JSON.stringify(DEFAULT_VISA_REFERENCE_DATE)};

          function recalcVisa() {
            if (!modeEl || !dateEl) return;
            var mode = modeEl.value || 'visa_exempt_30';
            var startIso = (dateEl.value || '').trim();
            if (dateLabelEl) {
              dateLabelEl.textContent = mode === 'tm47_90day' ? vc.dateLabelReport : vc.dateLabelEntry;
            }
            var startDt = parseIsoUtc(startIso);
            if (!startDt) {
              if (outEl) outEl.hidden = true;
              if (errEl) errEl.hidden = false;
              return;
            }
            if (outEl) outEl.hidden = false;
            if (errEl) errEl.hidden = true;

            var primaryDue, winStart, winEnd, extMax = null;
            if (mode === 'tm47_90day') {
              primaryDue = addIsoDays(startIso, 89);
              winStart = addIsoDays(primaryDue, -15);
              winEnd = addIsoDays(primaryDue, 7);
            } else if (mode === 'visa_exempt_30') {
              primaryDue = addIsoDays(startIso, 29);
              winStart = addIsoDays(primaryDue, -10);
              winEnd = addIsoDays(primaryDue, -2);
              extMax = addIsoDays(startIso, 59);
            } else {
              primaryDue = addIsoDays(startIso, 59);
              winStart = addIsoDays(primaryDue, -14);
              winEnd = addIsoDays(primaryDue, -2);
              extMax = addIsoDays(startIso, 89);
            }
            var daysUntil = diffIsoDays(refIso, primaryDue);
            var urgency = daysUntil < 0 ? 'overdue' : daysUntil <= 7 ? 'urgent' : daysUntil <= 15 ? 'soon' : 'ok';

            if (primaryLabelEl) primaryLabelEl.textContent = vc.primaryDueLabels[mode] || '';
            if (primaryDateEl) primaryDateEl.textContent = fmtIsoDate(primaryDue);
            if (statusEl) {
              statusEl.className = 'ta-visa-status is-' + urgency;
              statusEl.textContent = (vc.statusLabels[urgency] || '') + ' · ' + fmtCountdown(daysUntil);
            }
            if (windowLabelEl) windowLabelEl.textContent = vc.windowLabels[mode] || '';
            if (windowEl) windowEl.textContent = fmtIsoDate(winStart) + ' — ' + fmtIsoDate(winEnd);
            if (extCardEl) extCardEl.hidden = !extMax;
            if (extLabelEl && extMax) extLabelEl.textContent = (vc.extensionLabels && vc.extensionLabels[mode]) || '';
            if (extDateEl) extDateEl.textContent = extMax ? fmtIsoDate(extMax) : '';
            if (outEl) outEl.classList.toggle('is-two-col', !extMax);
          }

          if (modeEl) modeEl.addEventListener('change', recalcVisa);
          if (dateEl) {
            dateEl.addEventListener('input', recalcVisa);
            dateEl.addEventListener('change', recalcVisa);
          }
          recalcVisa();
        });
      }
    })();
  </script>`;
}
