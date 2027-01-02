import {
  ADSENSE_CONFIG,
  ADSENSE_UI_COPY,
  DAILY_QUIZ_DATA,
  PWA_UI_LABELS,
  SUBSCRIBE_RSS_COPY,
  THAILAND_SERVICE_BOX,
  type AdSlotPlacement,
} from '../data/editorialExtras';
import { THAI_MARKET_DATA } from '../data/marketWeather';
import { CONSENT_STORAGE_KEY } from '../data/privacyConsent';
import { PWA_INSTALL_WIZARD_DATA, PWA_PLATFORMS } from '../data/pwaInstallGuide';
import { LANGUAGES, type LangCode, type NewspaperEdition } from '../data/types';
import { getArticleSeo } from './articleSeo';
import { parseFxRatesFromMarketData } from './readingExperience';
import {
  DAILY_QUIZ_STORAGE_KEY,
  buildRssFeedPublicUrl,
  buildSubscribeMailtoUrl,
} from './editorialExtrasLogic';
import { renderPwaStepIllustrationSvg } from './pwaGuideVisuals';
import {
  EMBASSY_CITY_IDS,
  EMBASSY_COUNTRY_CODES,
  EMBASSY_DIRECTORY_LABELS,
  EMBASSY_MISSIONS,
  EMBASSY_MISSION_TYPES,
  buildEmbassySearchCorpus,
} from './embassyDirectory';
import {
  PHRASE_CARD_LABELS,
  PHRASE_CATEGORIES,
  THAI_PHRASES,
} from './thaiPhraseCard';
import {
  BUDGET_CALC_LABELS,
  BUDGET_REGIONS,
  BUDGET_STYLE_BASES,
  SERVICE_DESK_TAB_LABELS,
  calculateThailandBudget,
  formatForeignWhole,
  formatThbWhole,
} from './thailandBudgetCalculator';
import {
  DEFAULT_VISA_REFERENCE_DATE,
  VISA_CALC_LABELS,
  addUtcDays,
  calculateThailandStayDeadlines,
  formatLocalizedIsoDate,
} from './visaCalculator';
import {
  DEFAULT_TDAC_REFERENCE_DATE,
  TDAC_GUIDE_LABELS,
  TDAC_OFFICIAL_HOST,
  TDAC_OFFICIAL_URL,
  TDAC_TRAVELER_TYPES,
  TDAC_WINDOW_DAYS_BEFORE,
  calculateTdacWindow,
  checkTdacRequirement,
} from './tdacEntryGuide';
import {
  DEFAULT_ZODIAC_SIGN,
  MAX_ZODIAC_YEAR,
  MIN_ZODIAC_YEAR,
  THAI_HOROSCOPE_UI_LABELS,
  THAI_ZODIAC_ORDER,
  THAI_ZODIAC_STORAGE_KEY,
  getThaiZodiacSign,
  renderThaiZodiacSvg,
} from './thaiZodiacHoroscope';
import { COLLAPSIBLE_WIDGET_LABELS } from './collapsibleWidgets';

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

    /* Collapsible Broadsheet Section Controls */
    .ta-collapse-btn { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border: 1px solid #9a9184; background: #f8f5ee; color: #161412; font-family: var(--font-sans); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; cursor: pointer; white-space: nowrap; transition: background 0.15s, border-color 0.15s, color 0.15s; }
    .ta-collapse-btn:hover { background: #161412; border-color: #161412; color: #f8f5ee; }
    .ta-collapse-chevron { display: inline-block; font-size: 10px; line-height: 1; transition: transform 0.18s ease; }
    .ta-collapse-btn[aria-expanded="true"] .ta-collapse-chevron { transform: rotate(180deg); }
    [data-collapsible-body][hidden],
    [data-collapsible-collapsed-summary][hidden] { display: none !important; }
    [data-collapsible-widget="servicebox"].is-collapsed .ta-service-head,
    [data-collapsible-widget="daily-quiz"].is-collapsed .ta-quiz-head { border-bottom: none; padding-bottom: 0; }
    .ta-service-collapsed-note { margin: 10px 0 0; padding-top: 10px; border-top: 1px solid #cbc4b6; font-family: var(--font-sans); font-size: 11.5px; color: #524b42; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; }
    .ta-service-head-right { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }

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

    /* 3-Tab Service Desk, Budget Calculator & Thai Phrase Card */
    .ta-desk-wrap { margin-top: 22px; padding-top: 18px; border-top: 1px solid #cbc4b6; }
    .ta-desk-tabs { display: flex; flex-wrap: wrap; border: 1px solid #161412; background: #f8f5ee; margin-bottom: 14px; }
    .ta-desk-tab { flex: 1 1 200px; padding: 9px 12px; border: none; border-right: 1px solid #cbc4b6; background: transparent; color: #26221e; font-family: var(--font-sans); font-size: 11.5px; font-weight: 700; cursor: pointer; text-align: center; transition: background 0.15s, color 0.15s; }
    .ta-desk-tab:last-child { border-right: none; }
    .ta-desk-tab:hover { background: #efece3; }
    .ta-desk-tab.is-active { background: #161412; color: #f8f5ee; }
    .ta-desk-panel[hidden] { display: none !important; }
    .ta-desk-panel .ta-visa-calc { margin-top: 0; padding-top: 0; border-top: none; }

    /* TDAC Digital Arrival Card Guide */
    .ta-tdac-desk { display: flex; flex-direction: column; gap: 16px; }
    .ta-tdac-banner { border: 1px solid #161412; background: #f8f5ee; padding: 14px 16px; }
    .ta-tdac-banner-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid #ddd7c9; }
    .ta-tdac-free { font-family: var(--font-mono); font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #185a37; margin: 0; }
    .ta-tdac-portal-line { font-family: var(--font-serif); font-size: 12.5px; color: #464038; margin: 4px 0 0; }
    .ta-tdac-host { font-family: var(--font-mono); font-weight: 600; color: #161412; }
    .ta-tdac-cta { display: inline-flex; align-items: center; justify-content: center; padding: 8px 14px; border: 1px solid #161412; background: #161412; color: #f8f5ee; font-family: var(--font-sans); font-size: 12px; font-weight: 600; text-decoration: none; white-space: nowrap; }
    .ta-tdac-cta:hover { background: #8b1e24; border-color: #8b1e24; }
    .ta-tdac-notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding-top: 12px; }
    .ta-tdac-warn { font-family: var(--font-serif); font-size: 12.5px; color: #8b1e24; line-height: 1.45; margin: 0; }
    .ta-tdac-tm6 { font-family: var(--font-serif); font-size: 12.5px; color: #464038; line-height: 1.45; margin: 0; border-left: 1px solid #ddd7c9; padding-left: 12px; }
    .ta-tdac-kicker { font-family: var(--font-mono); font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #524b42; margin: 0 0 8px; }
    .ta-tdac-steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: #d6d0c4; border: 1px solid #d6d0c4; }
    .ta-tdac-step { background: #f8f5ee; padding: 13px 14px; display: flex; flex-direction: column; }
    .ta-tdac-step-num { font-family: var(--font-mono); font-size: 10.5px; font-weight: 700; letter-spacing: 0.14em; color: #8b1e24; margin: 0; }
    .ta-tdac-step-title { font-family: var(--font-display); font-size: 14.5px; font-weight: 700; color: #161412; margin: 4px 0 0; line-height: 1.3; }
    .ta-tdac-step-desc { font-family: var(--font-serif); font-size: 12.5px; color: #464038; margin: 6px 0 0; line-height: 1.5; }
    .ta-tdac-tools { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .ta-tdac-tool-card { border: 1px solid #cbc4b6; background: #f8f5ee; padding: 14px 16px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
    .ta-tdac-tool-title { font-family: var(--font-sans); font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #161412; margin: 0 0 10px; }
    .ta-tdac-win-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: #d6d0c4; border: 1px solid #d6d0c4; margin-bottom: 8px; }
    .ta-tdac-win-cell { background: rgba(239,236,227,0.55); padding: 8px 11px; }
    .ta-tdac-win-val { font-family: var(--font-display); font-size: 15px; font-weight: 700; color: #161412; margin: 2px 0 0; font-variant-numeric: tabular-nums; }
    .ta-tdac-verdict { border: 1px solid rgba(139,30,36,0.4); background: rgba(139,30,36,0.05); padding: 10px 12px; }
    .ta-tdac-verdict.is-exempt { border-color: rgba(24,90,55,0.4); background: rgba(24,90,55,0.06); }
    .ta-tdac-verdict-badge { font-family: var(--font-mono); font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #8b1e24; margin: 0; }
    .ta-tdac-verdict.is-exempt .ta-tdac-verdict-badge { color: #185a37; }
    .ta-tdac-verdict-text { font-family: var(--font-serif); font-size: 12.5px; color: #2b2722; margin: 4px 0 0; line-height: 1.5; }
    .ta-tdac-checklist-wrap { border-top: 1px solid #cbc4b6; padding-top: 12px; }
    .ta-tdac-checklist { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px 20px; }
    .ta-tdac-check-item { display: flex; align-items: flex-start; gap: 7px; font-family: var(--font-serif); font-size: 12.5px; color: #2b2722; line-height: 1.45; }
    .ta-tdac-check-mark { flex-shrink: 0; font-family: var(--font-sans); font-weight: 700; color: #185a37; line-height: 1.35; }

    .ta-budget-controls { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
    .ta-budget-kpi-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: #d6d0c4; border: 1px solid #d6d0c4; margin-bottom: 10px; }
    .ta-budget-kpi { background: #f8f5ee; padding: 11px 14px; }
    .ta-budget-kpi-val { font-family: var(--font-display); font-size: 20px; font-weight: 900; color: #161412; margin: 3px 0 0; font-variant-numeric: tabular-nums; }
    .ta-budget-kpi-val.is-accent { color: #8b1e24; }
    .ta-budget-kpi-sub { font-family: var(--font-mono); font-size: 11.5px; font-weight: 600; color: #524b42; margin: 2px 0 0; font-variant-numeric: tabular-nums; }
    .ta-budget-breakdown { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: #d6d0c4; border: 1px solid #d6d0c4; }
    .ta-budget-cell { background: #f8f5ee; padding: 9px 12px; }
    .ta-budget-cell-label { font-family: var(--font-sans); font-size: 10px; font-weight: 600; color: #524b42; margin: 0; }
    .ta-budget-cell-day { font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: #161412; margin: 3px 0 0; font-variant-numeric: tabular-nums; }
    .ta-budget-cell-total { font-family: var(--font-mono); font-size: 10px; color: #6e665b; margin: 2px 0 0; font-variant-numeric: tabular-nums; }

    .ta-phrase-cats { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
    .ta-phrase-cat-btn { padding: 5px 10px; border: 1px solid #cbc4b6; background: #f8f5ee; color: #26221e; font-family: var(--font-sans); font-size: 11px; font-weight: 600; cursor: pointer; }
    .ta-phrase-cat-btn:hover { border-color: #161412; }
    .ta-phrase-cat-btn.is-active { border-color: #8b1e24; background: #8b1e24; color: #f8f5ee; }
    .ta-phrase-enlarged { margin-bottom: 12px; border: 2px solid #161412; background: #161412; color: #f8f5ee; padding: 14px 16px; }
    .ta-phrase-enlarged[hidden] { display: none !important; }
    .ta-phrase-enlarged-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
    .ta-phrase-enlarged-hint { font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: #d8b48a; margin: 0; }
    .ta-phrase-enlarged-close { padding: 3px 8px; border: 1px solid #524b42; background: transparent; color: #f8f5ee; font-family: var(--font-sans); font-size: 11px; font-weight: 600; cursor: pointer; }
    .ta-phrase-enlarged-close:hover { border-color: #f8f5ee; }
    .ta-phrase-enlarged-thai { font-family: 'Noto Serif Thai', var(--font-serif); font-size: 26px; font-weight: 700; line-height: 1.35; margin: 0; color: #f8f5ee; }
    .ta-phrase-enlarged-phonetic { font-family: var(--font-mono); font-size: 12.5px; color: #d8b48a; margin: 8px 0 0; }
    .ta-phrase-enlarged-meaning { font-family: var(--font-serif); font-size: 13.5px; color: #efece3; margin: 4px 0 0; }
    .ta-phrase-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .ta-phrase-card { background: #f8f5ee; border: 1px solid #cbc4b6; padding: 11px 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }
    .ta-phrase-card[hidden] { display: none !important; }
    .ta-phrase-thai { font-family: 'Noto Serif Thai', var(--font-serif); font-size: 15.5px; font-weight: 700; color: #161412; line-height: 1.4; margin: 0; }
    .ta-phrase-phonetic { font-family: var(--font-mono); font-size: 10.5px; color: #8b1e24; margin: 4px 0 0; line-height: 1.4; }
    .ta-phrase-meaning { font-family: var(--font-serif); font-size: 12.5px; color: #3a352e; margin: 5px 0 0; line-height: 1.45; }
    .ta-phrase-actions { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 8px; border-top: 1px solid #e2dccf; }
    .ta-phrase-btn { padding: 4px 8px; border: 1px solid #cbc4b6; background: #efece3; color: #161412; font-family: var(--font-sans); font-size: 10.5px; font-weight: 600; cursor: pointer; }
    .ta-phrase-btn:hover { border-color: #161412; }
    .ta-phrase-btn.is-speaking { border-color: #8b1e24; background: #8b1e24; color: #f8f5ee; }
    .ta-phrase-btn.is-secondary { background: #f8f5ee; }

    .ta-embassy-controls { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-bottom: 10px; }
    .ta-embassy-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 9px; margin-bottom: 12px; border-bottom: 1px solid #d6d0c4; }
    .ta-embassy-count { font-family: var(--font-mono); font-size: 11px; font-weight: 600; color: #524b42; margin: 0; }
    .ta-embassy-reset { padding: 4px 10px; border: 1px solid #161412; background: #f8f5ee; color: #161412; font-family: var(--font-sans); font-size: 11px; font-weight: 600; cursor: pointer; }
    .ta-embassy-reset:hover { background: #161412; color: #f8f5ee; }
    .ta-embassy-reset[hidden] { display: none !important; }
    .ta-embassy-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .ta-embassy-card { background: #f8f5ee; border: 1px solid #d6d0c4; padding: 12px 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }
    .ta-embassy-card[hidden] { display: none !important; }
    .ta-embassy-meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 4px; }
    .ta-embassy-loc { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #8b1e24; }
    .ta-embassy-code { padding: 1px 4px; border: 1px solid rgba(139,30,36,0.4); background: #efece3; color: #161412; }
    .ta-embassy-type { font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: #524b42; border: 1px solid #cbc4b6; padding: 1px 6px; background: rgba(239,236,227,0.6); }
    .ta-embassy-name { font-family: var(--font-display); font-size: 15px; font-weight: 700; color: #161412; margin: 0; line-height: 1.3; }
    .ta-embassy-addr { font-family: var(--font-serif); font-size: 12.5px; color: #2b2722; margin: 6px 0 0; line-height: 1.4; }
    .ta-embassy-hours { font-family: var(--font-mono); font-size: 10.5px; color: #524b42; margin: 4px 0 0; }
    .ta-embassy-svc { font-family: var(--font-serif); font-size: 11.5px; color: #464038; margin: 4px 0 0; line-height: 1.4; }
    .ta-embassy-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-top: 8px; border-top: 1px solid #e6e0d3; }
    .ta-embassy-phones { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    .ta-embassy-tel { font-family: var(--font-mono); font-size: 11.5px; font-weight: 600; color: #161412; text-decoration: none; }
    .ta-embassy-tel:hover { color: #8b1e24; text-decoration: underline; }
    .ta-embassy-tel.is-emergency { color: #8b1e24; font-size: 11px; }
    .ta-embassy-copy { padding: 4px 8px; border: 1px solid #cbc4b6; background: #efece3; color: #161412; font-family: var(--font-sans); font-size: 10.5px; font-weight: 600; cursor: pointer; }
    .ta-embassy-copy:hover { border-color: #161412; }
    .ta-embassy-copy.is-copied { border-color: #185a37; background: #185a37; color: #f8f5ee; }
    .ta-embassy-empty { border: 1px solid #cbc4b6; background: #f8f5ee; padding: 20px 16px; text-align: center; }
    .ta-embassy-empty[hidden] { display: none !important; }
    .ta-embassy-empty-title { font-family: var(--font-display); font-size: 16px; font-weight: 700; color: #161412; margin: 0 0 4px; }
    .ta-embassy-empty-body { font-family: var(--font-serif); font-size: 12.5px; color: #524b42; margin: 0 0 12px; }

    /* Thai Zodiac Daily Horoscope (Pi Naksat) */
    .ta-zodiac-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
    .ta-zodiac-date { font-family: var(--font-mono); font-size: 11px; font-weight: 600; color: #161412; font-variant-numeric: tabular-nums; }
    .ta-zodiac-form { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px; }
    .ta-zodiac-year-input { width: 122px; min-height: 36px; background: #f8f5ee; border: 1px solid #cbc4b6; padding: 6px 9px; font-family: var(--font-mono); font-size: 12px; font-weight: 600; color: #161412; font-variant-numeric: tabular-nums; }
    .ta-zodiac-year-input:focus { outline: none; border-color: #161412; }
    .ta-zodiac-submit { min-height: 36px; padding: 6px 12px; border: 1px solid #161412; background: #161412; color: #f8f5ee; font-family: var(--font-sans); font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; }
    .ta-zodiac-submit:hover { background: #8b1e24; border-color: #8b1e24; }
    .ta-zodiac-feedback { margin: 0 0 12px; padding: 8px 12px; border: 1px solid #cbc4b6; background: #f8f5ee; color: #161412; font-family: var(--font-sans); font-size: 12px; }
    .ta-zodiac-feedback.is-error { border-color: #8b1e24; color: #8b1e24; font-weight: 600; }
    .ta-zodiac-feedback[hidden] { display: none !important; }
    .ta-zodiac-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 1px; background: #d6d0c4; border: 1px solid #d6d0c4; margin-bottom: 14px; }
    .ta-zodiac-btn { display: flex; align-items: center; gap: 9px; padding: 8px 10px; border: none; background: #f8f5ee; color: #161412; text-align: left; cursor: pointer; transition: background 0.14s, color 0.14s; min-width: 0; }
    .ta-zodiac-btn:hover { background: #efece3; }
    .ta-zodiac-btn.is-active { background: #161412; color: #f8f5ee; }
    .ta-zodiac-btn-icon { flex-shrink: 0; display: inline-flex; color: #8b1e24; }
    .ta-zodiac-btn.is-active .ta-zodiac-btn-icon { color: #d8b48a; }
    .ta-zodiac-btn-text { min-width: 0; line-height: 1.25; }
    .ta-zodiac-btn-name { display: block; font-family: var(--font-sans); font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ta-zodiac-btn-thai { display: block; font-family: 'Noto Serif Thai', var(--font-serif); font-size: 11px; color: #6e665b; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ta-zodiac-btn.is-active .ta-zodiac-btn-thai { color: #d8b48a; }
    .ta-zodiac-card { background: #f8f5ee; border: 1px solid #cbc4b6; padding: 16px 18px; }
    .ta-zodiac-card-top { display: flex; align-items: center; gap: 14px; padding-bottom: 12px; border-bottom: 1px solid #d6d0c4; }
    .ta-zodiac-emblem { width: 48px; height: 48px; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #cbc4b6; background: #efece3; color: #8b1e24; }
    .ta-zodiac-title { font-family: var(--font-display); font-size: 22px; font-weight: 700; color: #161412; margin: 0; line-height: 1.2; }
    .ta-zodiac-title-thai { font-family: 'Noto Serif Thai', var(--font-serif); font-size: 16px; font-weight: 400; color: #8b1e24; margin-left: 8px; }
    .ta-zodiac-meta { font-family: var(--font-mono); font-size: 11px; color: #524b42; margin: 4px 0 0; line-height: 1.45; font-variant-numeric: tabular-nums; }
    .ta-zodiac-meta strong { color: #161412; font-weight: 600; }
    .ta-zodiac-body { padding: 14px 0; }
    .ta-zodiac-headline { font-family: var(--font-display); font-size: 17px; font-weight: 700; color: #161412; margin: 0; line-height: 1.3; }
    .ta-zodiac-forecast { font-family: var(--font-serif); font-size: 14px; color: #3a352e; line-height: 1.65; margin: 8px 0 0; }
    .ta-zodiac-pillars { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; background: #d6d0c4; border: 1px solid #d6d0c4; margin-bottom: 14px; }
    .ta-zodiac-pillar { background: #f8f5ee; padding: 11px 12px; }
    .ta-zodiac-pillar-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 6px; margin-bottom: 6px; border-bottom: 1px solid #e0d9cb; }
    .ta-zodiac-pillar-label { font-family: var(--font-sans); font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #161412; }
    .ta-zodiac-rating { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: 11px; font-weight: 600; color: #8b1e24; font-variant-numeric: tabular-nums; }
    .ta-zodiac-pips { display: inline-flex; gap: 2px; }
    .ta-zodiac-pip { display: inline-block; width: 6px; height: 6px; border: 1px solid #ada596; }
    .ta-zodiac-pip.is-on { background: #8b1e24; border-color: #8b1e24; }
    .ta-zodiac-pillar-text { font-family: var(--font-serif); font-size: 12.5px; color: #464038; line-height: 1.5; margin: 0; }
    .ta-zodiac-almanac-wrap { border-top: 1px solid #d6d0c4; padding-top: 12px; }
    .ta-zodiac-almanac-kicker { font-family: var(--font-mono); font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; color: #524b42; margin: 0 0 8px; }
    .ta-zodiac-almanac { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: #d6d0c4; border: 1px solid #d6d0c4; }
    .ta-zodiac-cell { background: #efece3; padding: 9px 11px; }
    .ta-zodiac-cell-lbl { font-family: var(--font-mono); font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.08em; color: #524b42; margin: 0; }
    .ta-zodiac-cell-val { display: flex; align-items: center; gap: 7px; font-family: var(--font-sans); font-size: 12px; font-weight: 700; color: #161412; margin: 4px 0 0; }
    .ta-zodiac-cell-val.is-mono { font-family: var(--font-mono); color: #8b1e24; font-variant-numeric: tabular-nums; }
    .ta-zodiac-swatch { display: inline-block; width: 13px; height: 13px; flex-shrink: 0; border: 1px solid rgba(22,20,18,0.4); }
    .ta-zodiac-compat-btn { background: none; border: none; padding: 0; margin: 4px 0 0; font-family: var(--font-sans); font-size: 12px; font-weight: 700; color: #8b1e24; cursor: pointer; text-align: left; }
    .ta-zodiac-compat-btn:hover { text-decoration: underline; }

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
    html[data-reading-theme="dark"] .ta-collapse-btn { background: #1d1b18; border-color: #5a5349; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-collapse-btn:hover { background: #9f2930; border-color: #9f2930; color: #f8f5ee; }
    html[data-reading-theme="dark"] .ta-service-collapsed-note { color: #aca497; border-color: #3f3a33; }
    html[data-reading-theme="dark"] .ta-service-col,
    html[data-reading-theme="dark"] .ta-service-head,
    html[data-reading-theme="dark"] .ta-quiz-head,
    html[data-reading-theme="dark"] .ta-pwa-head,
    html[data-reading-theme="dark"] .ta-pwa-footer,
    html[data-reading-theme="dark"] .ta-service-list li,
    html[data-reading-theme="dark"] .ta-sub-feeds { border-color: #3f3a33; }

    html[data-reading-theme="sepia"] .ta-visa-card,
    html[data-reading-theme="sepia"] .ta-visa-input,
    html[data-reading-theme="sepia"] .ta-desk-tabs,
    html[data-reading-theme="sepia"] .ta-budget-kpi,
    html[data-reading-theme="sepia"] .ta-budget-cell,
    html[data-reading-theme="sepia"] .ta-phrase-card,
    html[data-reading-theme="sepia"] .ta-phrase-cat-btn,
    html[data-reading-theme="sepia"] .ta-embassy-card,
    html[data-reading-theme="sepia"] .ta-embassy-empty,
    html[data-reading-theme="sepia"] .ta-embassy-reset,
    html[data-reading-theme="sepia"] .ta-embassy-copy,
    html[data-reading-theme="sepia"] .ta-zodiac-year-input,
    html[data-reading-theme="sepia"] .ta-zodiac-feedback,
    html[data-reading-theme="sepia"] .ta-zodiac-btn,
    html[data-reading-theme="sepia"] .ta-zodiac-card,
    html[data-reading-theme="sepia"] .ta-zodiac-pillar,
    html[data-reading-theme="sepia"] .ta-tdac-banner,
    html[data-reading-theme="sepia"] .ta-tdac-step,
    html[data-reading-theme="sepia"] .ta-tdac-tool-card { background: #f2e7d3; border-color: #c9b698; color: #2b2118; }
    html[data-reading-theme="sepia"] .ta-zodiac-emblem,
    html[data-reading-theme="sepia"] .ta-zodiac-cell,
    html[data-reading-theme="sepia"] .ta-tdac-win-cell { background: #e6d6bc; border-color: #c9b698; }
    html[data-reading-theme="sepia"] .ta-visa-grid,
    html[data-reading-theme="sepia"] .ta-budget-kpi-grid,
    html[data-reading-theme="sepia"] .ta-budget-breakdown,
    html[data-reading-theme="sepia"] .ta-zodiac-grid,
    html[data-reading-theme="sepia"] .ta-zodiac-pillars,
    html[data-reading-theme="sepia"] .ta-zodiac-almanac,
    html[data-reading-theme="sepia"] .ta-tdac-steps,
    html[data-reading-theme="sepia"] .ta-tdac-win-grid { background: #c9b698; border-color: #c9b698; }
    html[data-reading-theme="sepia"] .ta-desk-tab.is-active,
    html[data-reading-theme="sepia"] .ta-zodiac-btn.is-active,
    html[data-reading-theme="sepia"] .ta-zodiac-submit,
    html[data-reading-theme="sepia"] .ta-tdac-cta { background: #2b2118; border-color: #2b2118; color: #f6ecd9; }
    html[data-reading-theme="dark"] .ta-visa-calc,
    html[data-reading-theme="dark"] .ta-desk-wrap { border-color: #3f3a33; }
    html[data-reading-theme="dark"] .ta-desk-tabs { background: #26231f; border-color: #5b5348; }
    html[data-reading-theme="dark"] .ta-desk-tab { color: #ece6db; border-color: #3f3a33; }
    html[data-reading-theme="dark"] .ta-desk-tab:hover { background: #2c2823; }
    html[data-reading-theme="dark"] .ta-desk-tab.is-active { background: #9f2930; color: #f8f5ee; }
    html[data-reading-theme="dark"] .ta-visa-card,
    html[data-reading-theme="dark"] .ta-visa-input,
    html[data-reading-theme="dark"] .ta-budget-kpi,
    html[data-reading-theme="dark"] .ta-budget-cell,
    html[data-reading-theme="dark"] .ta-phrase-card,
    html[data-reading-theme="dark"] .ta-phrase-cat-btn,
    html[data-reading-theme="dark"] .ta-phrase-btn,
    html[data-reading-theme="dark"] .ta-embassy-card,
    html[data-reading-theme="dark"] .ta-embassy-empty,
    html[data-reading-theme="dark"] .ta-embassy-reset,
    html[data-reading-theme="dark"] .ta-embassy-copy,
    html[data-reading-theme="dark"] .ta-zodiac-year-input,
    html[data-reading-theme="dark"] .ta-zodiac-feedback,
    html[data-reading-theme="dark"] .ta-zodiac-btn,
    html[data-reading-theme="dark"] .ta-zodiac-card,
    html[data-reading-theme="dark"] .ta-zodiac-pillar,
    html[data-reading-theme="dark"] .ta-tdac-banner,
    html[data-reading-theme="dark"] .ta-tdac-step,
    html[data-reading-theme="dark"] .ta-tdac-tool-card { background: #26231f; border-color: #5b5348; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-zodiac-btn:hover { background: #2f2b26; }
    html[data-reading-theme="dark"] .ta-zodiac-btn.is-active { background: #9f2930; color: #f8f5ee; }
    html[data-reading-theme="dark"] .ta-zodiac-submit,
    html[data-reading-theme="dark"] .ta-tdac-cta { background: #9f2930; border-color: #9f2930; color: #f8f5ee; }
    html[data-reading-theme="dark"] .ta-zodiac-emblem,
    html[data-reading-theme="dark"] .ta-zodiac-cell,
    html[data-reading-theme="dark"] .ta-embassy-code,
    html[data-reading-theme="dark"] .ta-embassy-type,
    html[data-reading-theme="dark"] .ta-tdac-win-cell { background: #1d1b18; border-color: #5b5348; color: #ece6db; }
    html[data-reading-theme="dark"] .ta-phrase-cat-btn.is-active,
    html[data-reading-theme="dark"] .ta-phrase-btn.is-speaking { background: #9f2930; border-color: #9f2930; color: #f8f5ee; }
    html[data-reading-theme="dark"] .ta-visa-grid,
    html[data-reading-theme="dark"] .ta-budget-kpi-grid,
    html[data-reading-theme="dark"] .ta-budget-breakdown,
    html[data-reading-theme="dark"] .ta-zodiac-grid,
    html[data-reading-theme="dark"] .ta-zodiac-pillars,
    html[data-reading-theme="dark"] .ta-zodiac-almanac,
    html[data-reading-theme="dark"] .ta-tdac-steps,
    html[data-reading-theme="dark"] .ta-tdac-win-grid { background: #3f3a33; border-color: #3f3a33; }
    html[data-reading-theme="dark"] .ta-visa-val,
    html[data-reading-theme="dark"] .ta-visa-val-mono,
    html[data-reading-theme="dark"] .ta-budget-kpi-val,
    html[data-reading-theme="dark"] .ta-budget-cell-day,
    html[data-reading-theme="dark"] .ta-phrase-thai,
    html[data-reading-theme="dark"] .ta-embassy-name,
    html[data-reading-theme="dark"] .ta-embassy-addr,
    html[data-reading-theme="dark"] .ta-embassy-tel,
    html[data-reading-theme="dark"] .ta-embassy-empty-title,
    html[data-reading-theme="dark"] .ta-zodiac-date,
    html[data-reading-theme="dark"] .ta-zodiac-title,
    html[data-reading-theme="dark"] .ta-zodiac-meta strong,
    html[data-reading-theme="dark"] .ta-zodiac-headline,
    html[data-reading-theme="dark"] .ta-zodiac-pillar-label,
    html[data-reading-theme="dark"] .ta-zodiac-cell-val,
    html[data-reading-theme="dark"] .ta-tdac-host,
    html[data-reading-theme="dark"] .ta-tdac-step-title,
    html[data-reading-theme="dark"] .ta-tdac-tool-title,
    html[data-reading-theme="dark"] .ta-tdac-win-val,
    html[data-reading-theme="dark"] .ta-tdac-verdict-text,
    html[data-reading-theme="dark"] .ta-tdac-check-item { color: #f4efe6; }
    html[data-reading-theme="dark"] .ta-visa-title,
    html[data-reading-theme="dark"] .ta-budget-kpi-val.is-accent,
    html[data-reading-theme="dark"] .ta-phrase-phonetic,
    html[data-reading-theme="dark"] .ta-embassy-loc,
    html[data-reading-theme="dark"] .ta-embassy-tel.is-emergency,
    html[data-reading-theme="dark"] .ta-zodiac-btn-icon,
    html[data-reading-theme="dark"] .ta-zodiac-emblem,
    html[data-reading-theme="dark"] .ta-zodiac-title-thai,
    html[data-reading-theme="dark"] .ta-zodiac-rating,
    html[data-reading-theme="dark"] .ta-zodiac-cell-val.is-mono,
    html[data-reading-theme="dark"] .ta-zodiac-compat-btn,
    html[data-reading-theme="dark"] .ta-zodiac-feedback.is-error,
    html[data-reading-theme="dark"] .ta-tdac-warn,
    html[data-reading-theme="dark"] .ta-tdac-step-num,
    html[data-reading-theme="dark"] .ta-tdac-verdict-badge { color: #e26d74; }
    html[data-reading-theme="dark"] .ta-tdac-free,
    html[data-reading-theme="dark"] .ta-tdac-verdict.is-exempt .ta-tdac-verdict-badge,
    html[data-reading-theme="dark"] .ta-tdac-check-mark { color: #6cc897; }
    html[data-reading-theme="dark"] .ta-tdac-verdict { background: rgba(159,41,48,0.16); border-color: rgba(226,109,116,0.45); }
    html[data-reading-theme="dark"] .ta-tdac-verdict.is-exempt { background: rgba(24,90,55,0.2); border-color: rgba(108,200,151,0.45); }
    html[data-reading-theme="dark"] .ta-zodiac-pip.is-on { background: #e26d74; border-color: #e26d74; }
    html[data-reading-theme="dark"] .ta-visa-sub,
    html[data-reading-theme="dark"] .ta-visa-label,
    html[data-reading-theme="dark"] .ta-visa-card-label,
    html[data-reading-theme="dark"] .ta-visa-disclaimer,
    html[data-reading-theme="dark"] .ta-budget-kpi-sub,
    html[data-reading-theme="dark"] .ta-budget-cell-label,
    html[data-reading-theme="dark"] .ta-budget-cell-total,
    html[data-reading-theme="dark"] .ta-phrase-meaning,
    html[data-reading-theme="dark"] .ta-embassy-count,
    html[data-reading-theme="dark"] .ta-embassy-hours,
    html[data-reading-theme="dark"] .ta-embassy-svc,
    html[data-reading-theme="dark"] .ta-embassy-empty-body,
    html[data-reading-theme="dark"] .ta-zodiac-btn-thai,
    html[data-reading-theme="dark"] .ta-zodiac-meta,
    html[data-reading-theme="dark"] .ta-zodiac-forecast,
    html[data-reading-theme="dark"] .ta-zodiac-pillar-text,
    html[data-reading-theme="dark"] .ta-zodiac-almanac-kicker,
    html[data-reading-theme="dark"] .ta-zodiac-cell-lbl,
    html[data-reading-theme="dark"] .ta-tdac-portal-line,
    html[data-reading-theme="dark"] .ta-tdac-tm6,
    html[data-reading-theme="dark"] .ta-tdac-kicker,
    html[data-reading-theme="dark"] .ta-tdac-step-desc { color: #c7bfb2; }
    html[data-reading-theme="dark"] .ta-phrase-actions,
    html[data-reading-theme="dark"] .ta-embassy-bar,
    html[data-reading-theme="dark"] .ta-embassy-foot,
    html[data-reading-theme="dark"] .ta-zodiac-card-top,
    html[data-reading-theme="dark"] .ta-zodiac-pillar-head,
    html[data-reading-theme="dark"] .ta-zodiac-almanac-wrap,
    html[data-reading-theme="dark"] .ta-tdac-banner-top,
    html[data-reading-theme="dark"] .ta-tdac-tm6,
    html[data-reading-theme="dark"] .ta-tdac-checklist-wrap { border-color: #3f3a33; }
    html[data-reading-theme="dark"] .ta-visa-status.is-ok { color: #6cc897; }
    html[data-reading-theme="dark"] .ta-visa-status.is-soon { color: #eab05c; }
    html[data-reading-theme="dark"] .ta-visa-status.is-urgent,
    html[data-reading-theme="dark"] .ta-visa-status.is-overdue,
    html[data-reading-theme="dark"] .ta-visa-error { color: #e67871; }

    @media (max-width: 900px) {
      .ta-service-grid, .ta-quiz-grid, .ta-pwa-steps, .ta-visa-controls, .ta-visa-grid, .ta-visa-grid.is-two-col, .ta-budget-controls, .ta-budget-kpi-grid, .ta-budget-breakdown, .ta-phrase-grid, .ta-embassy-controls, .ta-embassy-grid, .ta-zodiac-pillars, .ta-tdac-notes, .ta-tdac-steps, .ta-tdac-tools, .ta-tdac-checklist { grid-template-columns: 1fr; }
      .ta-tdac-tm6 { border-left: none; padding-left: 0; border-top: 1px solid #ddd7c9; padding-top: 10px; }
      .ta-zodiac-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .ta-zodiac-almanac { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ta-service-col { border-left: none; padding-left: 0; border-top: 1px solid #cbc4b6; padding-top: 14px; }
      .ta-service-col:first-child { border-top: none; padding-top: 0; }
      .ta-desk-tab { flex: 1 1 100%; border-right: none; border-bottom: 1px solid #cbc4b6; }
      .ta-desk-tab:last-child { border-bottom: none; }
    }
    @media (max-width: 640px) {
      .ta-pwa-dialog { padding: 16px; }
      .ta-pwa-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ta-pwa-tab { border-bottom: 1px solid #cbc4b6; }
      .ta-pwa-detected { display: none !important; }
      .ta-zodiac-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ta-zodiac-almanac { grid-template-columns: 1fr; }
    }
    @media print {
      .ta-pwa-btn, .ta-pwa-modal, .ta-pwa-offline, .ta-quiz-box, .ta-ad-slot, .ta-sub-box, .ta-visa-calc, .ta-desk-wrap { display: none !important; }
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

export function buildThailandServiceBoxHtml(
  lang: LangCode,
  compact: boolean = false,
  weatherStudioHtml: string = ''
): string {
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

  const tabCopy = SERVICE_DESK_TAB_LABELS[lang];
  const budgetCopy = BUDGET_CALC_LABELS[lang];
  const phraseCopy = PHRASE_CARD_LABELS[lang];
  const fxRates = parseFxRatesFromMarketData(THAI_MARKET_DATA.fx);
  const initialBudget = calculateThailandBudget({
    region: 'bangkok',
    style: 'midrange',
    days: 14,
    persons: 2,
    currency: 'EUR',
    fxRates,
  });

  const budgetRegionOptionsHtml = BUDGET_REGIONS.map(
    (r) =>
      `<option value="${r.id}"${r.id === 'bangkok' ? ' selected' : ''}>${esc(r.labels[lang])}</option>`
  ).join('');
  const budgetStyleOptionsHtml = (
    ['budget', 'midrange', 'boutique', 'expat_monthly'] as const
  )
    .map(
      (s) =>
        `<option value="${s}"${s === 'midrange' ? ' selected' : ''}>${esc(budgetCopy.styles[s])}</option>`
    )
    .join('');
  const budgetCurrencyOptionsHtml = fxRates
    .map(
      (r) =>
        `<option value="${r.code}"${r.code === 'EUR' ? ' selected' : ''}>${r.code}</option>`
    )
    .join('');

  const budgetCalcHtml = `<div class="ta-budget-calc" data-testid="budget-calculator-panel" data-budget-calc="true">
      <div class="ta-visa-head">
        <h3 class="ta-visa-title">${esc(budgetCopy.heading)}</h3>
        <p class="ta-visa-sub">${esc(budgetCopy.subtitle)}</p>
      </div>
      <div class="ta-budget-controls">
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(budgetCopy.regionLabel)}</span>
          <select class="ta-visa-input" data-testid="budget-region-select" data-budget-region="true">${budgetRegionOptionsHtml}</select>
        </label>
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(budgetCopy.styleLabel)}</span>
          <select class="ta-visa-input" data-testid="budget-style-select" data-budget-style="true">${budgetStyleOptionsHtml}</select>
        </label>
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(budgetCopy.daysLabel)}</span>
          <input type="number" min="1" max="90" value="14" class="ta-visa-input" data-testid="budget-days-input" data-budget-days="true" />
        </label>
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(budgetCopy.personsLabel)}</span>
          <input type="number" min="1" max="6" value="2" class="ta-visa-input" data-testid="budget-persons-input" data-budget-persons="true" />
        </label>
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(budgetCopy.currencyLabel)}</span>
          <select class="ta-visa-input" data-testid="budget-currency-select" data-budget-currency="true">${budgetCurrencyOptionsHtml}</select>
        </label>
      </div>
      <div class="ta-budget-kpi-grid" aria-live="polite" data-testid="budget-calc-output">
        <div class="ta-budget-kpi">
          <p class="ta-visa-card-label">${esc(budgetCopy.dailyTotalLabel)}</p>
          <p class="ta-budget-kpi-val" data-testid="budget-daily-thb" data-budget-daily-thb="true">${esc(
            formatThbWhole(initialBudget.dailyTotalThb, lang)
          )}</p>
          <p class="ta-budget-kpi-sub" data-testid="budget-daily-foreign" data-budget-daily-foreign="true">≈ ${esc(
            formatForeignWhole(initialBudget.dailyTotalForeign, initialBudget.currency, lang)
          )}</p>
        </div>
        <div class="ta-budget-kpi">
          <p class="ta-visa-card-label" data-budget-total-label="true">${esc(
            budgetCopy.grandTotalLabel(initialBudget.days, initialBudget.persons)
          )}</p>
          <p class="ta-budget-kpi-val is-accent" data-testid="budget-total-thb" data-budget-total-thb="true">${esc(
            formatThbWhole(initialBudget.totalThb, lang)
          )}</p>
          <p class="ta-budget-kpi-sub" data-testid="budget-total-foreign" data-budget-total-foreign="true">≈ ${esc(
            formatForeignWhole(initialBudget.totalForeign, initialBudget.currency, lang)
          )}</p>
        </div>
      </div>
      <div class="ta-budget-breakdown">
        <div class="ta-budget-cell">
          <p class="ta-budget-cell-label">${esc(budgetCopy.categories.accommodation)}</p>
          <p class="ta-budget-cell-day" data-budget-acc-day="true">${esc(
            formatThbWhole(initialBudget.dailyAccommodationThb, lang)
          )} /d</p>
          <p class="ta-budget-cell-total" data-budget-acc-total="true">${esc(
            formatThbWhole(initialBudget.accommodationTotalThb, lang)
          )}</p>
        </div>
        <div class="ta-budget-cell">
          <p class="ta-budget-cell-label">${esc(budgetCopy.categories.food)}</p>
          <p class="ta-budget-cell-day" data-budget-food-day="true">${esc(
            formatThbWhole(initialBudget.dailyFoodThb, lang)
          )} /d</p>
          <p class="ta-budget-cell-total" data-budget-food-total="true">${esc(
            formatThbWhole(initialBudget.foodTotalThb, lang)
          )}</p>
        </div>
        <div class="ta-budget-cell">
          <p class="ta-budget-cell-label">${esc(budgetCopy.categories.transport)}</p>
          <p class="ta-budget-cell-day" data-budget-trans-day="true">${esc(
            formatThbWhole(initialBudget.dailyTransportThb, lang)
          )} /d</p>
          <p class="ta-budget-cell-total" data-budget-trans-total="true">${esc(
            formatThbWhole(initialBudget.transportTotalThb, lang)
          )}</p>
        </div>
        <div class="ta-budget-cell">
          <p class="ta-budget-cell-label">${esc(budgetCopy.categories.leisure)}</p>
          <p class="ta-budget-cell-day" data-budget-leis-day="true">${esc(
            formatThbWhole(initialBudget.dailyLeisureThb, lang)
          )} /d</p>
          <p class="ta-budget-cell-total" data-budget-leis-total="true">${esc(
            formatThbWhole(initialBudget.leisureTotalThb, lang)
          )}</p>
        </div>
      </div>
      <p class="ta-visa-disclaimer"><strong>${esc(budgetCopy.benchmarksTitle)}</strong> ${esc(
        budgetCopy.benchmarks.join(' · ')
      )}</p>
      <p class="ta-visa-disclaimer">${esc(budgetCopy.disclaimer)}</p>
    </div>`;

  const phraseCatButtonsHtml = [
    `<button type="button" class="ta-phrase-cat-btn is-active" aria-pressed="true" data-phrase-cat="all" data-testid="phrase-cat-all">${esc(
      phraseCopy.allLabel
    )}</button>`,
    ...PHRASE_CATEGORIES.map(
      (cat) =>
        `<button type="button" class="ta-phrase-cat-btn" aria-pressed="false" data-phrase-cat="${cat}" data-testid="phrase-cat-${cat}">${esc(
          phraseCopy.categories[cat]
        )}</button>`
    ),
  ].join('');

  const phraseCardsHtml = THAI_PHRASES.map(
    (entry) => `<article class="ta-phrase-card" data-phrase-item="${entry.id}" data-phrase-item-cat="${entry.category}" data-testid="phrase-card-${entry.id}">
        <div>
          <p class="ta-phrase-thai" lang="th">${esc(entry.thai)}</p>
          <p class="ta-phrase-phonetic">${esc(entry.phonetic)}</p>
          <p class="ta-phrase-meaning">${esc(entry.meaning[lang])}</p>
        </div>
        <div class="ta-phrase-actions">
          <button type="button" class="ta-phrase-btn" data-phrase-speak="${entry.id}" data-phrase-thai="${esc(entry.thai)}" data-testid="phrase-speak-${entry.id}">🔊 ${esc(
            phraseCopy.speakLabel
          )}</button>
          <button type="button" class="ta-phrase-btn is-secondary" data-phrase-enlarge="${entry.id}" data-phrase-thai="${esc(entry.thai)}" data-phrase-phonetic="${esc(entry.phonetic)}" data-phrase-meaning="${esc(entry.meaning[lang])}" data-testid="phrase-enlarge-${entry.id}">⛶ ${esc(
            phraseCopy.showBigLabel
          )}</button>
        </div>
      </article>`
  ).join('');

  const phraseCardHtml = `<div class="ta-phrase-desk" data-testid="thai-phrase-card-panel" data-phrase-card="true">
      <div class="ta-visa-head">
        <h3 class="ta-visa-title">${esc(phraseCopy.heading)}</h3>
        <p class="ta-visa-sub">${esc(phraseCopy.subtitle)}</p>
      </div>
      <div class="ta-phrase-cats" role="group" aria-label="${esc(phraseCopy.heading)}">${phraseCatButtonsHtml}</div>
      <div class="ta-phrase-enlarged" data-testid="phrase-enlarged-card" data-phrase-enlarged="true" hidden>
        <div class="ta-phrase-enlarged-top">
          <p class="ta-phrase-enlarged-hint">${esc(phraseCopy.showScreenHint)}</p>
          <button type="button" class="ta-phrase-enlarged-close" data-phrase-enlarged-close="true">${esc(phraseCopy.closeBigLabel)} ×</button>
        </div>
        <p class="ta-phrase-enlarged-thai" lang="th" data-phrase-enlarged-thai="true"></p>
        <p class="ta-phrase-enlarged-phonetic" data-phrase-enlarged-phonetic="true"></p>
        <p class="ta-phrase-enlarged-meaning" data-phrase-enlarged-meaning="true"></p>
      </div>
      <div class="ta-phrase-grid">${phraseCardsHtml}</div>
      <p class="ta-visa-disclaimer" data-phrase-unsupported="true" hidden>${esc(phraseCopy.unsupportedSpeechHint)}</p>
    </div>`;

  const embassyCopy = EMBASSY_DIRECTORY_LABELS[lang];
  const embassyCountryOptionsHtml = [
    `<option value="all" selected>${esc(embassyCopy.allCountriesLabel)}</option>`,
    ...EMBASSY_COUNTRY_CODES.map(
      (code) => `<option value="${code}">${esc(embassyCopy.countries[code])} (${code})</option>`
    ),
  ].join('');
  const embassyCityOptionsHtml = [
    `<option value="all" selected>${esc(embassyCopy.allCitiesLabel)}</option>`,
    ...EMBASSY_CITY_IDS.map(
      (cityId) => `<option value="${cityId}">${esc(embassyCopy.cities[cityId])}</option>`
    ),
  ].join('');
  const embassyTypeOptionsHtml = [
    `<option value="all" selected>${esc(embassyCopy.allTypesLabel)}</option>`,
    ...EMBASSY_MISSION_TYPES.map(
      (typeId) => `<option value="${typeId}">${esc(embassyCopy.types[typeId])}</option>`
    ),
  ].join('');

  const embassyCardsHtml = EMBASSY_MISSIONS.map((m) => {
    const corpus = buildEmbassySearchCorpus(m, lang);
    const emergencyHtml =
      m.emergencyPhone && m.emergencyPhoneHref
        ? `<a class="ta-embassy-tel is-emergency" href="tel:${esc(m.emergencyPhoneHref)}">${esc(
            embassyCopy.emergencyLabel
          )}: ${esc(m.emergencyPhone)}</a>`
        : '';
    return `<article class="ta-embassy-card" data-testid="embassy-card-${m.id}" data-embassy-card="${m.id}" data-embassy-country="${m.country}" data-embassy-city="${m.city}" data-embassy-type="${m.type}" data-embassy-search="${esc(corpus)}">
        <div>
          <div class="ta-embassy-meta">
            <span class="ta-embassy-loc"><span class="ta-embassy-code">${m.country}</span><span>${esc(
              embassyCopy.countries[m.country]
            )} · ${esc(embassyCopy.cities[m.city])}</span></span>
            <span class="ta-embassy-type">${esc(embassyCopy.types[m.type])}</span>
          </div>
          <h4 class="ta-embassy-name">${esc(m.names[lang])}</h4>
          <p class="ta-embassy-addr">📍 ${esc(m.address)}</p>
          <p class="ta-embassy-hours">${esc(m.hours[lang])}</p>
          <p class="ta-embassy-svc">${esc(m.services[lang])}</p>
        </div>
        <div class="ta-embassy-foot">
          <div class="ta-embassy-phones">
            <a class="ta-embassy-tel" href="tel:${esc(m.phoneHref)}">☎ ${esc(m.phone)}</a>
            ${emergencyHtml}
          </div>
          <button type="button" class="ta-embassy-copy" data-testid="embassy-copy-${m.id}" data-embassy-copy="${esc(
            m.address
          )}">${esc(embassyCopy.copyAddressLabel)}</button>
        </div>
      </article>`;
  }).join('');

  const embassyDirectoryHtml = `<div class="ta-embassy-desk" data-testid="embassy-directory-panel" data-embassy-dir="true">
      <div class="ta-visa-head">
        <h3 class="ta-visa-title">${esc(embassyCopy.heading)}</h3>
        <p class="ta-visa-sub">${esc(embassyCopy.subtitle)}</p>
      </div>
      <div class="ta-embassy-controls">
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(embassyCopy.countryFilterLabel)}</span>
          <select class="ta-visa-input" data-testid="embassy-filter-country" data-embassy-country-filter="true">${embassyCountryOptionsHtml}</select>
        </label>
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(embassyCopy.cityFilterLabel)}</span>
          <select class="ta-visa-input" data-testid="embassy-filter-city" data-embassy-city-filter="true">${embassyCityOptionsHtml}</select>
        </label>
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(embassyCopy.typeFilterLabel)}</span>
          <select class="ta-visa-input" data-testid="embassy-filter-type" data-embassy-type-filter="true">${embassyTypeOptionsHtml}</select>
        </label>
        <label class="ta-visa-field">
          <span class="ta-visa-label">${esc(embassyCopy.searchLabel)}</span>
          <input type="search" class="ta-visa-input" placeholder="${esc(embassyCopy.searchPlaceholder)}" data-testid="embassy-filter-search" data-embassy-search-input="true" />
        </label>
      </div>
      <div class="ta-embassy-bar">
        <p class="ta-embassy-count" aria-live="polite" data-testid="embassy-result-count" data-embassy-count="true">${esc(
          embassyCopy.resultCountLabel(EMBASSY_MISSIONS.length, EMBASSY_MISSIONS.length)
        )}</p>
        <button type="button" class="ta-embassy-reset" data-testid="embassy-filter-reset" data-embassy-reset="true" hidden>${esc(
          embassyCopy.resetLabel
        )}</button>
      </div>
      <div class="ta-embassy-empty" data-testid="embassy-empty-state" data-embassy-empty="true" hidden>
        <p class="ta-embassy-empty-title">${esc(embassyCopy.emptyHeading)}</p>
        <p class="ta-embassy-empty-body">${esc(embassyCopy.emptyBody)}</p>
        <button type="button" class="ta-embassy-reset" data-embassy-reset="true">${esc(
          embassyCopy.resetLabel
        )}</button>
      </div>
      <div class="ta-embassy-grid">${embassyCardsHtml}</div>
      <p class="ta-visa-disclaimer">${esc(embassyCopy.disclaimer)}</p>
    </div>`;

  const zodiacCopy = THAI_HOROSCOPE_UI_LABELS[lang];
  const initialSign = getThaiZodiacSign(DEFAULT_ZODIAC_SIGN);
  const initialReading = initialSign.readings[lang];
  const initialCompat = getThaiZodiacSign(initialSign.compatibleWith);
  const renderPipsHtml = (score: number): string => {
    let pips = '';
    for (let s = 1; s <= 5; s++) {
      pips += `<span class="ta-zodiac-pip${s <= score ? ' is-on' : ''}"></span>`;
    }
    return `<span class="ta-zodiac-pips" aria-hidden="true">${pips}</span><span>${score}/5</span>`;
  };
  const zodiacGridButtonsHtml = THAI_ZODIAC_ORDER.map((signId) => {
    const sign = getThaiZodiacSign(signId);
    const active = signId === DEFAULT_ZODIAC_SIGN;
    return `<button type="button" class="ta-zodiac-btn${active ? ' is-active' : ''}" aria-pressed="${active ? 'true' : 'false'}" data-zodiac-sign="${signId}" data-testid="zodiac-sign-${signId}"><span class="ta-zodiac-btn-icon">${renderThaiZodiacSvg(
      signId,
      24
    )}</span><span class="ta-zodiac-btn-text"><span class="ta-zodiac-btn-name">${esc(
      sign.names[lang]
    )}</span><span class="ta-zodiac-btn-thai" lang="th">${esc(sign.thaiName)}</span></span></button>`;
  }).join('');

  const zodiacHoroscopeHtml = `<div class="ta-zodiac-desk" data-testid="thai-zodiac-horoscope-panel" data-zodiac-desk="true">
      <div class="ta-zodiac-head">
        <div>
          <h3 class="ta-visa-title">${esc(zodiacCopy.heading)}</h3>
          <p class="ta-visa-sub">${esc(zodiacCopy.subtitle)} · <span class="ta-zodiac-date">${esc(
            zodiacCopy.issueDateBadge
          )}</span></p>
        </div>
        <form class="ta-zodiac-form" data-zodiac-form="true" data-testid="zodiac-birthyear-form" novalidate>
          <label class="ta-visa-field">
            <span class="ta-visa-label">${esc(zodiacCopy.birthYearLabel)}</span>
            <input type="number" inputmode="numeric" min="${MIN_ZODIAC_YEAR}" max="${MAX_ZODIAC_YEAR}" placeholder="${esc(
              zodiacCopy.birthYearPlaceholder
            )}" class="ta-zodiac-year-input" data-zodiac-year-input="true" data-testid="zodiac-birthyear-input" />
          </label>
          <button type="submit" class="ta-zodiac-submit" data-testid="zodiac-birthyear-submit">${esc(
            zodiacCopy.birthYearAction
          )}</button>
        </form>
      </div>
      <div class="ta-zodiac-feedback" role="status" aria-live="polite" data-zodiac-feedback="true" data-testid="zodiac-birthyear-feedback" hidden></div>
      <div class="ta-zodiac-grid" role="group" aria-label="${esc(zodiacCopy.heading)}" data-testid="zodiac-sign-grid">${zodiacGridButtonsHtml}</div>
      <article class="ta-zodiac-card" aria-live="polite" data-zodiac-card="true" data-zodiac-active="${initialSign.id}" data-testid="zodiac-reading-card">
        <div class="ta-zodiac-card-top">
          <div class="ta-zodiac-emblem" data-zodiac-emblem="true">${renderThaiZodiacSvg(initialSign.id, 34)}</div>
          <div>
            <h4 class="ta-zodiac-title" data-testid="zodiac-active-title"><span data-zodiac-name="true">${esc(
              initialSign.names[lang]
            )}</span><span class="ta-zodiac-title-thai" lang="th" data-zodiac-thai="true">${esc(
              initialSign.thaiName
            )}</span></h4>
            <p class="ta-zodiac-meta"><span data-zodiac-phonetic="true">${esc(
              initialSign.phonetic
            )}</span> · ${esc(zodiacCopy.elementLabel)}: <strong data-zodiac-element="true">${esc(
              zodiacCopy.elements[initialSign.element]
            )}</strong> · ${esc(zodiacCopy.yearsLabel)}: <span data-zodiac-years="true">${esc(
              initialSign.sampleYears.join(', ')
            )}</span></p>
          </div>
        </div>
        <div class="ta-zodiac-body">
          <h5 class="ta-zodiac-headline" data-zodiac-headline="true" data-testid="zodiac-reading-headline">${esc(
            initialReading.headline
          )}</h5>
          <p class="ta-zodiac-forecast" data-zodiac-forecast="true" data-testid="zodiac-reading-forecast">${esc(
            initialReading.forecast
          )}</p>
        </div>
        <div class="ta-zodiac-pillars">
          <div class="ta-zodiac-pillar">
            <div class="ta-zodiac-pillar-head">
              <span class="ta-zodiac-pillar-label">${esc(zodiacCopy.pillars.love)}</span>
              <span class="ta-zodiac-rating" data-zodiac-rating-love="true">${renderPipsHtml(
                initialSign.ratings.love
              )}</span>
            </div>
            <p class="ta-zodiac-pillar-text" data-zodiac-text-love="true">${esc(initialReading.love)}</p>
          </div>
          <div class="ta-zodiac-pillar">
            <div class="ta-zodiac-pillar-head">
              <span class="ta-zodiac-pillar-label">${esc(zodiacCopy.pillars.work)}</span>
              <span class="ta-zodiac-rating" data-zodiac-rating-work="true">${renderPipsHtml(
                initialSign.ratings.work
              )}</span>
            </div>
            <p class="ta-zodiac-pillar-text" data-zodiac-text-work="true">${esc(initialReading.work)}</p>
          </div>
          <div class="ta-zodiac-pillar">
            <div class="ta-zodiac-pillar-head">
              <span class="ta-zodiac-pillar-label">${esc(zodiacCopy.pillars.wellbeing)}</span>
              <span class="ta-zodiac-rating" data-zodiac-rating-wellbeing="true">${renderPipsHtml(
                initialSign.ratings.wellbeing
              )}</span>
            </div>
            <p class="ta-zodiac-pillar-text" data-zodiac-text-wellbeing="true">${esc(initialReading.wellbeing)}</p>
          </div>
        </div>
        <div class="ta-zodiac-almanac-wrap">
          <p class="ta-zodiac-almanac-kicker">${esc(zodiacCopy.auspiciousHeading)}</p>
          <div class="ta-zodiac-almanac">
            <div class="ta-zodiac-cell">
              <p class="ta-zodiac-cell-lbl">${esc(zodiacCopy.luckyColorLabel)}</p>
              <p class="ta-zodiac-cell-val"><span class="ta-zodiac-swatch" data-zodiac-swatch="true" style="background-color:${esc(
                initialSign.luckyColorHex
              )};" aria-hidden="true"></span><span data-zodiac-color="true">${esc(
                initialReading.luckyColor
              )}</span></p>
            </div>
            <div class="ta-zodiac-cell">
              <p class="ta-zodiac-cell-lbl">${esc(zodiacCopy.luckyNumbersLabel)}</p>
              <p class="ta-zodiac-cell-val is-mono" data-zodiac-numbers="true">${esc(
                initialSign.luckyNumbers.join(' · ')
              )}</p>
            </div>
            <div class="ta-zodiac-cell">
              <p class="ta-zodiac-cell-lbl">${esc(zodiacCopy.directionLabel)}</p>
              <p class="ta-zodiac-cell-val" data-zodiac-direction="true">${esc(initialReading.direction)}</p>
            </div>
            <div class="ta-zodiac-cell">
              <p class="ta-zodiac-cell-lbl">${esc(zodiacCopy.compatibleLabel)}</p>
              <button type="button" class="ta-zodiac-compat-btn" data-zodiac-compat-jump="${
                initialCompat.id
              }" data-testid="zodiac-compatible-jump">${esc(initialCompat.names[lang])} (${esc(
                initialCompat.thaiName
              )}) →</button>
            </div>
          </div>
        </div>
      </article>
      <p class="ta-visa-disclaimer">${esc(zodiacCopy.disclaimer)}</p>
    </div>`;

  const tdacCopy = TDAC_GUIDE_LABELS[lang];
  const defaultTdacArrival = addUtcDays(DEFAULT_TDAC_REFERENCE_DATE, 5) ?? DEFAULT_TDAC_REFERENCE_DATE;
  const initialTdacWindow = calculateTdacWindow(defaultTdacArrival, DEFAULT_TDAC_REFERENCE_DATE)!;
  const initialTdacHint =
    initialTdacWindow.status === 'too_early'
      ? tdacCopy.statusHints.tooEarly(initialTdacWindow.daysUntilWindowOpens)
      : initialTdacWindow.status === 'open_now'
        ? tdacCopy.statusHints.openNow(initialTdacWindow.daysUntilArrival)
        : initialTdacWindow.status === 'arrival_today'
          ? tdacCopy.statusHints.arrivalToday
          : tdacCopy.statusHints.past;
  const initialTdacStatusTone =
    initialTdacWindow.status === 'open_now' || initialTdacWindow.status === 'arrival_today'
      ? 'is-ok'
      : initialTdacWindow.status === 'too_early'
        ? 'is-soon'
        : 'is-overdue';
  const initialTdacVerdict = checkTdacRequirement('tourist_visa_exempt');

  const tdacStepsHtml = tdacCopy.steps
    .map(
      (step) => `<li class="ta-tdac-step">
          <p class="ta-tdac-step-num">${esc(step.num)} / 04</p>
          <h5 class="ta-tdac-step-title">${esc(step.title)}</h5>
          <p class="ta-tdac-step-desc">${esc(step.detail)}</p>
        </li>`
    )
    .join('');

  const tdacTravelerOptionsHtml = TDAC_TRAVELER_TYPES.map(
    (type, idx) =>
      `<option value="${type}"${idx === 0 ? ' selected' : ''}>${esc(tdacCopy.travelerOptions[type])}</option>`
  ).join('');

  const tdacChecklistHtml = tdacCopy.checklist
    .map(
      (item) =>
        `<li class="ta-tdac-check-item"><span class="ta-tdac-check-mark" aria-hidden="true">✓</span><span>${esc(
          item
        )}</span></li>`
    )
    .join('');

  const tdacGuideHtml = `<div class="ta-tdac-desk" data-testid="tdac-entry-guide-panel" data-tdac-calc="true" data-tdac-ref="${DEFAULT_TDAC_REFERENCE_DATE}">
      <div class="ta-visa-head" style="margin-bottom:0;">
        <h3 class="ta-visa-title">${esc(tdacCopy.heading)}</h3>
        <p class="ta-visa-sub">${esc(tdacCopy.subtitle)}</p>
      </div>
      <div class="ta-tdac-banner">
        <div class="ta-tdac-banner-top">
          <div>
            <p class="ta-tdac-free">${esc(tdacCopy.freeBadge)}</p>
            <p class="ta-tdac-portal-line">${esc(tdacCopy.portalLabel)} <span class="ta-tdac-host">${esc(
              TDAC_OFFICIAL_HOST
            )}</span></p>
          </div>
          <a class="ta-tdac-cta" href="${esc(TDAC_OFFICIAL_URL)}" target="_blank" rel="noopener noreferrer" data-testid="tdac-official-portal-link">${esc(
            tdacCopy.portalButton
          )}</a>
        </div>
        <div class="ta-tdac-notes">
          <p class="ta-tdac-warn">⚠ ${esc(tdacCopy.scamWarning)}</p>
          <p class="ta-tdac-tm6">${esc(tdacCopy.replacesTm6Note)}</p>
        </div>
      </div>
      <div>
        <h4 class="ta-tdac-kicker">${esc(tdacCopy.stepsHeading)}</h4>
        <ol class="ta-tdac-steps" data-testid="tdac-steps-list">${tdacStepsHtml}</ol>
      </div>
      <div class="ta-tdac-tools">
        <div class="ta-tdac-tool-card" data-testid="tdac-window-calculator">
          <div>
            <h4 class="ta-tdac-tool-title">${esc(tdacCopy.calcHeading)}</h4>
            <label class="ta-visa-field" style="margin-bottom:10px;">
              <span class="ta-visa-label">${esc(tdacCopy.arrivalDateLabel)}</span>
              <input type="date" class="ta-visa-input" value="${defaultTdacArrival}" data-testid="tdac-arrival-date-input" data-tdac-arrival-date="true" />
            </label>
          </div>
          <div aria-live="polite" data-testid="tdac-window-output" data-tdac-window-output="true">
            <div class="ta-tdac-win-grid">
              <div class="ta-tdac-win-cell">
                <p class="ta-visa-card-label">${esc(tdacCopy.windowOpensLabel)}</p>
                <p class="ta-tdac-win-val" data-testid="tdac-window-start-date" data-tdac-window-start="true">${esc(
                  formatLocalizedIsoDate(initialTdacWindow.windowStartIsoDate, lang)
                )}</p>
              </div>
              <div class="ta-tdac-win-cell">
                <p class="ta-visa-card-label">${esc(tdacCopy.arrivalLabel)}</p>
                <p class="ta-tdac-win-val" data-testid="tdac-window-arrival-date" data-tdac-window-arrival="true">${esc(
                  formatLocalizedIsoDate(initialTdacWindow.arrivalIsoDate, lang)
                )}</p>
              </div>
            </div>
            <p class="ta-visa-status ${initialTdacStatusTone}" data-testid="tdac-window-status" data-tdac-window-status="true">${esc(
              `${tdacCopy.statusLabels[initialTdacWindow.status]} · ${initialTdacHint}`
            )}</p>
          </div>
          <p class="ta-visa-error" role="alert" data-tdac-window-error="true" hidden>${esc(
            tdacCopy.invalidDateError
          )}</p>
        </div>
        <div class="ta-tdac-tool-card" data-testid="tdac-eligibility-checker">
          <div>
            <h4 class="ta-tdac-tool-title">${esc(tdacCopy.checkerHeading)}</h4>
            <label class="ta-visa-field" style="margin-bottom:10px;">
              <span class="ta-visa-label">${esc(tdacCopy.travelerTypeLabel)}</span>
              <select class="ta-visa-input" data-testid="tdac-traveler-type-select" data-tdac-traveler-type="true">${tdacTravelerOptionsHtml}</select>
            </label>
          </div>
          <div class="ta-tdac-verdict${initialTdacVerdict.required ? '' : ' is-exempt'}" aria-live="polite" data-testid="tdac-verdict-box" data-tdac-verdict-box="true" data-tdac-required="${
            initialTdacVerdict.required ? 'true' : 'false'
          }">
            <p class="ta-tdac-verdict-badge" data-testid="tdac-verdict-badge" data-tdac-verdict-badge="true">${esc(
              initialTdacVerdict.required ? tdacCopy.requiredBadge : tdacCopy.exemptBadge
            )}</p>
            <p class="ta-tdac-verdict-text" data-testid="tdac-verdict-text" data-tdac-verdict-text="true">${esc(
              tdacCopy.travelerVerdicts.tourist_visa_exempt
            )}</p>
          </div>
        </div>
      </div>
      <div class="ta-tdac-checklist-wrap">
        <h4 class="ta-tdac-kicker">${esc(tdacCopy.checklistHeading)}</h4>
        <ul class="ta-tdac-checklist">${tdacChecklistHtml}</ul>
      </div>
      <p class="ta-visa-disclaimer" style="margin-top:0;">${esc(tdacCopy.disclaimer)}</p>
    </div>`;

  const hasWeatherTab = !compact && weatherStudioHtml.trim().length > 0;
  const serviceDeskHtml = `<div class="ta-desk-wrap no-print" data-service-desk="true">
      <div class="ta-desk-tabs" role="tablist" aria-label="${esc(data.heading)}" data-testid="service-desk-tabs">
        <button type="button" role="tab" aria-selected="true" class="ta-desk-tab is-active" data-service-tab="visa" data-testid="service-tab-visa">${esc(tabCopy.visaTab)}</button>
        <button type="button" role="tab" aria-selected="false" class="ta-desk-tab" data-service-tab="tdac" data-testid="service-tab-tdac">${esc(tabCopy.tdacTab)}</button>
        <button type="button" role="tab" aria-selected="false" class="ta-desk-tab" data-service-tab="budget" data-testid="service-tab-budget">${esc(tabCopy.budgetTab)}</button>
        <button type="button" role="tab" aria-selected="false" class="ta-desk-tab" data-service-tab="phrases" data-testid="service-tab-phrases">${esc(tabCopy.phrasesTab)}</button>
        <button type="button" role="tab" aria-selected="false" class="ta-desk-tab" data-service-tab="embassies" data-testid="service-tab-embassies">${esc(tabCopy.embassiesTab)}</button>
        ${hasWeatherTab ? `<button type="button" role="tab" aria-selected="false" class="ta-desk-tab" data-service-tab="weather" data-testid="service-tab-weather">🛰 ${esc(tabCopy.weatherTab)}</button>` : ''}
        <button type="button" role="tab" aria-selected="false" class="ta-desk-tab" data-service-tab="horoscope" data-testid="service-tab-horoscope">${esc(tabCopy.horoscopeTab)}</button>
      </div>
      <div class="ta-desk-panel" role="tabpanel" data-service-panel="visa">${visaCalcHtml}</div>
      <div class="ta-desk-panel" role="tabpanel" data-service-panel="tdac" hidden>${tdacGuideHtml}</div>
      <div class="ta-desk-panel" role="tabpanel" data-service-panel="budget" hidden>${budgetCalcHtml}</div>
      <div class="ta-desk-panel" role="tabpanel" data-service-panel="phrases" hidden>${phraseCardHtml}</div>
      <div class="ta-desk-panel" role="tabpanel" data-service-panel="embassies" hidden>${embassyDirectoryHtml}</div>
      ${hasWeatherTab ? `<div class="ta-desk-panel" role="tabpanel" data-service-panel="weather" data-testid="weather-studio-panel" hidden>${weatherStudioHtml}</div>` : ''}
      <div class="ta-desk-panel" role="tabpanel" data-service-panel="horoscope" hidden>${zodiacHoroscopeHtml}</div>
    </div>`;

  const collapseLabels = COLLAPSIBLE_WIDGET_LABELS[lang];
  const serviceSummaryItems = [
    tabCopy.visaTab,
    tabCopy.tdacTab,
    tabCopy.budgetTab,
    tabCopy.phrasesTab,
    tabCopy.embassiesTab,
    ...(hasWeatherTab ? [tabCopy.weatherTab] : []),
    tabCopy.horoscopeTab,
  ].join(' · ');

  return `<section class="ta-service-box is-collapsed" id="servicebox" aria-labelledby="servicebox-heading" data-testid="thailand-service-box" data-collapsible-widget="servicebox">
    <div class="ta-service-head">
      <div>
        <p class="ta-kicker">${esc(data.kicker)}</p>
        <h2 id="servicebox-heading" class="ta-box-title">${esc(data.heading)}</h2>
        <p class="ta-box-sub">${esc(data.subtitle)}</p>
      </div>
      <div class="ta-service-head-right no-print">
        <button type="button" class="ta-collapse-btn" data-collapsible-toggle="servicebox" data-testid="servicebox-toggle" aria-expanded="false" aria-controls="servicebox-collapsible-body"><span data-collapsible-label="servicebox">${esc(collapseLabels.expandLabel)}</span><span class="ta-collapse-chevron" aria-hidden="true">▾</span></button>
      </div>
    </div>
    <p class="ta-service-collapsed-note no-print" data-collapsible-collapsed-summary="servicebox">${esc(serviceSummaryItems)}</p>
    <div id="servicebox-collapsible-body" data-collapsible-body="servicebox" data-testid="servicebox-body" hidden>
      ${gridHtml}
      ${serviceDeskHtml}
    </div>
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

  const collapseLabels = COLLAPSIBLE_WIDGET_LABELS[lang];
  return `<section class="ta-quiz-box no-print is-collapsed" id="tages-quiz" aria-labelledby="daily-quiz-heading" data-testid="daily-quiz-section" data-collapsible-widget="daily-quiz" data-quiz-issue="${esc(options.issueSlug)}" data-quiz-total="${questionsToRender.length}">
    <div class="ta-quiz-head">
      <div>
        <p class="ta-kicker">${esc(quiz.kicker)}</p>
        <h2 id="daily-quiz-heading" class="ta-box-title">${esc(quiz.heading)}</h2>
        <p class="ta-box-sub">${esc(quiz.subtitle)}</p>
      </div>
      <div class="ta-quiz-meta">
        <div class="ta-quiz-score" id="ta-quiz-score" data-testid="daily-quiz-score">${esc(quiz.scoreLabel)}: 0/${questionsToRender.length} · 0/${questionsToRender.length} ${esc(quiz.answeredLabel)}</div>
        <button type="button" class="ta-quiz-reset" id="ta-quiz-reset" data-testid="daily-quiz-reset" hidden>${esc(quiz.resetButton)}</button>
        <button type="button" class="ta-collapse-btn" data-collapsible-toggle="daily-quiz" data-testid="daily-quiz-toggle" aria-expanded="false" aria-controls="daily-quiz-collapsible-body"><span data-collapsible-label="daily-quiz">${esc(collapseLabels.expandLabel)}</span><span class="ta-collapse-chevron" aria-hidden="true">▾</span></button>
      </div>
    </div>
    <div id="daily-quiz-collapsible-body" data-collapsible-body="daily-quiz" data-testid="daily-quiz-body" hidden>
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
    it: 'it-IT',
  };
  const budgetCopy = BUDGET_CALC_LABELS[lang];
  const phraseCopy = PHRASE_CARD_LABELS[lang];
  const fxRates = parseFxRatesFromMarketData(THAI_MARKET_DATA.fx);
  const budgetScriptConfig = {
    locale: visaLocaleMap[lang],
    regions: BUDGET_REGIONS.reduce<Record<string, number>>((acc, r) => {
      acc[r.id] = r.multiplier;
      return acc;
    }, {}),
    styles: BUDGET_STYLE_BASES,
    fx: fxRates.reduce<Record<string, number>>((acc, r) => {
      acc[r.code] = r.thbPerUnit;
      return acc;
    }, {}),
    totalTemplate: budgetCopy
      .grandTotalLabel(777, 888)
      .replace('777', '__D__')
      .replace('888', '__P__'),
  };
  const phraseScriptConfig = {
    speakLabel: phraseCopy.speakLabel,
    speakingLabel: phraseCopy.speakingLabel,
  };
  const embassyCopy = EMBASSY_DIRECTORY_LABELS[lang];
  const embassyScriptConfig = {
    total: EMBASSY_MISSIONS.length,
    countTemplate: embassyCopy
      .resultCountLabel(777, 888)
      .replace('777', '__V__')
      .replace('888', '__T__'),
    copyLabel: embassyCopy.copyAddressLabel,
    copiedLabel: embassyCopy.copiedAddressLabel,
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
  const tdacCopy = TDAC_GUIDE_LABELS[lang];
  const tdacScriptConfig = {
    locale: visaLocaleMap[lang],
    windowDaysBefore: TDAC_WINDOW_DAYS_BEFORE,
    statusLabels: tdacCopy.statusLabels,
    tooEarlyOne: tdacCopy.statusHints.tooEarly(1),
    tooEarlyMany: tdacCopy.statusHints.tooEarly(999),
    openNowOne: tdacCopy.statusHints.openNow(1),
    openNowMany: tdacCopy.statusHints.openNow(999),
    arrivalToday: tdacCopy.statusHints.arrivalToday,
    past: tdacCopy.statusHints.past,
    requiredBadge: tdacCopy.requiredBadge,
    exemptBadge: tdacCopy.exemptBadge,
    requiredTypes: TDAC_TRAVELER_TYPES.reduce<Record<string, boolean>>((acc, t) => {
      acc[t] = checkTdacRequirement(t).required;
      return acc;
    }, {}),
    verdicts: tdacCopy.travelerVerdicts,
  };
  const zodiacCopy = THAI_HOROSCOPE_UI_LABELS[lang];
  const zodiacScriptConfig = {
    storageKey: THAI_ZODIAC_STORAGE_KEY,
    defaultSign: DEFAULT_ZODIAC_SIGN,
    minYear: MIN_ZODIAC_YEAR,
    maxYear: MAX_ZODIAC_YEAR,
    order: THAI_ZODIAC_ORDER,
    resultTemplate: zodiacCopy
      .birthYearResult(7777, '__SIGN__')
      .replace('7777', '__YEAR__'),
    errorLabel: zodiacCopy.birthYearError,
    signs: THAI_ZODIAC_ORDER.reduce<
      Record<
        string,
        {
          id: string;
          name: string;
          thaiName: string;
          phonetic: string;
          element: string;
          years: string;
          svg: string;
          headline: string;
          forecast: string;
          love: string;
          work: string;
          wellbeing: string;
          ratings: { love: number; work: number; wellbeing: number };
          luckyColor: string;
          luckyColorHex: string;
          luckyNumbers: string;
          direction: string;
          compatibleId: string;
          compatibleLabel: string;
        }
      >
    >((acc, signId) => {
      const s = getThaiZodiacSign(signId);
      const r = s.readings[lang];
      const compat = getThaiZodiacSign(s.compatibleWith);
      acc[signId] = {
        id: s.id,
        name: s.names[lang],
        thaiName: s.thaiName,
        phonetic: s.phonetic,
        element: zodiacCopy.elements[s.element],
        years: s.sampleYears.join(', '),
        svg: renderThaiZodiacSvg(s.id, 34),
        headline: r.headline,
        forecast: r.forecast,
        love: r.love,
        work: r.work,
        wellbeing: r.wellbeing,
        ratings: s.ratings,
        luckyColor: r.luckyColor,
        luckyColorHex: s.luckyColorHex,
        luckyNumbers: s.luckyNumbers.join(' · '),
        direction: r.direction,
        compatibleId: compat.id,
        compatibleLabel: `${compat.names[lang]} (${compat.thaiName}) →`,
      };
      return acc;
    }, {}),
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

      // 6b. Interactive TDAC Digital Arrival Card (72-Hour Window & Eligibility Checker)
      var tdacRoots = document.querySelectorAll('[data-tdac-calc="true"]');
      if (tdacRoots.length > 0) {
        var tc = ${JSON.stringify(tdacScriptConfig)};
        function parseTdacIso(iso) {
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
        function addTdacDays(iso, delta) {
          var dt = parseTdacIso(iso);
          if (!dt) return null;
          dt.setUTCDate(dt.getUTCDate() + delta);
          return dt.getUTCFullYear() + '-' + String(dt.getUTCMonth() + 1).padStart(2, '0') + '-' + String(dt.getUTCDate()).padStart(2, '0');
        }
        function diffTdacDays(fromIso, toIso) {
          var a = parseTdacIso(fromIso);
          var b = parseTdacIso(toIso);
          if (!a || !b) return null;
          return Math.round((b.getTime() - a.getTime()) / 86400000);
        }
        function fmtTdacDate(iso) {
          var dt = parseTdacIso(iso);
          if (!dt) return iso;
          try {
            return new Intl.DateTimeFormat(tc.locale, {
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
        tdacRoots.forEach(function (root) {
          var dateInput = root.querySelector('[data-tdac-arrival-date]');
          var outWrap = root.querySelector('[data-tdac-window-output]');
          var errEl = root.querySelector('[data-tdac-window-error]');
          var startEl = root.querySelector('[data-tdac-window-start]');
          var arrivalEl = root.querySelector('[data-tdac-window-arrival]');
          var statusEl = root.querySelector('[data-tdac-window-status]');
          var travelerSelect = root.querySelector('[data-tdac-traveler-type]');
          var verdictBox = root.querySelector('[data-tdac-verdict-box]');
          var verdictBadge = root.querySelector('[data-tdac-verdict-badge]');
          var verdictText = root.querySelector('[data-tdac-verdict-text]');
          var refIso = root.getAttribute('data-tdac-ref') || ${JSON.stringify(DEFAULT_TDAC_REFERENCE_DATE)};

          function recalcTdacWindow() {
            if (!dateInput) return;
            var arrivalIso = (dateInput.value || '').trim();
            if (!parseTdacIso(arrivalIso)) {
              if (outWrap) outWrap.hidden = true;
              if (errEl) errEl.hidden = false;
              return;
            }
            if (outWrap) outWrap.hidden = false;
            if (errEl) errEl.hidden = true;
            var winStart = addTdacDays(arrivalIso, -tc.windowDaysBefore);
            var daysUntilOpen = diffTdacDays(refIso, winStart);
            var daysUntilArrival = diffTdacDays(refIso, arrivalIso);
            var status = 'open_now';
            var hint = '';
            var toneClass = 'is-ok';
            if (daysUntilArrival < 0) {
              status = 'past';
              hint = tc.past;
              toneClass = 'is-overdue';
            } else if (daysUntilArrival === 0) {
              status = 'arrival_today';
              hint = tc.arrivalToday;
              toneClass = 'is-ok';
            } else if (daysUntilOpen > 0) {
              status = 'too_early';
              hint = daysUntilOpen === 1 ? tc.tooEarlyOne : tc.tooEarlyMany.replace('999', String(daysUntilOpen));
              toneClass = 'is-soon';
            } else {
              status = 'open_now';
              hint = daysUntilArrival === 1 ? tc.openNowOne : tc.openNowMany.replace('999', String(daysUntilArrival));
              toneClass = 'is-ok';
            }
            if (startEl) startEl.textContent = fmtTdacDate(winStart);
            if (arrivalEl) arrivalEl.textContent = fmtTdacDate(arrivalIso);
            if (statusEl) {
              statusEl.className = 'ta-visa-status ' + toneClass;
              statusEl.textContent = (tc.statusLabels[status] || '') + ' · ' + hint;
            }
          }

          function updateTdacVerdict() {
            if (!travelerSelect) return;
            var key = travelerSelect.value || 'tourist_visa_exempt';
            var required = tc.requiredTypes[key] !== false;
            if (verdictBox) {
              verdictBox.classList.toggle('is-exempt', !required);
              verdictBox.setAttribute('data-tdac-required', required ? 'true' : 'false');
            }
            if (verdictBadge) verdictBadge.textContent = required ? tc.requiredBadge : tc.exemptBadge;
            if (verdictText) verdictText.textContent = tc.verdicts[key] || '';
          }

          if (dateInput) {
            dateInput.addEventListener('input', recalcTdacWindow);
            dateInput.addEventListener('change', recalcTdacWindow);
          }
          if (travelerSelect) {
            travelerSelect.addEventListener('change', updateTdacVerdict);
          }
          recalcTdacWindow();
          updateTdacVerdict();
        });
      }

      // 7. Interactive 3-Tab Service Desk, Thailand Trip & Living Cost Calculator & Thai Phrase Card
      document.querySelectorAll('[data-service-desk="true"]').forEach(function (desk) {
        var tabs = desk.querySelectorAll('[data-service-tab]');
        var panels = desk.querySelectorAll('[data-service-panel]');
        function selectDeskTab(key) {
          tabs.forEach(function (t) {
            var active = t.getAttribute('data-service-tab') === key;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panels.forEach(function (p) {
            p.hidden = p.getAttribute('data-service-panel') !== key;
          });
        }
        tabs.forEach(function (tab) {
          tab.addEventListener('click', function () {
            var key = tab.getAttribute('data-service-tab');
            if (key) selectDeskTab(key);
          });
        });
        document.querySelectorAll('[data-open-service-tab]').forEach(function (trigger) {
          trigger.addEventListener('click', function () {
            var key = trigger.getAttribute('data-open-service-tab');
            try {
              window.dispatchEvent(new CustomEvent('thailand-aktuell:open-widget', { detail: 'servicebox' }));
            } catch (e) {}
            if (key) selectDeskTab(key);
          });
        });
      });

      var budgetRoots = document.querySelectorAll('[data-budget-calc="true"]');
      if (budgetRoots.length > 0) {
        var bc = ${JSON.stringify(budgetScriptConfig)};
        function fmtInt(n) {
          try {
            return new Intl.NumberFormat(bc.locale, { maximumFractionDigits: 0 }).format(Math.round(n));
          } catch (e) {
            return String(Math.round(n));
          }
        }
        budgetRoots.forEach(function (root) {
          var regionEl = root.querySelector('[data-budget-region]');
          var styleEl = root.querySelector('[data-budget-style]');
          var daysEl = root.querySelector('[data-budget-days]');
          var personsEl = root.querySelector('[data-budget-persons]');
          var currencyEl = root.querySelector('[data-budget-currency]');
          var dailyThbEl = root.querySelector('[data-budget-daily-thb]');
          var dailyForEl = root.querySelector('[data-budget-daily-foreign]');
          var totalLblEl = root.querySelector('[data-budget-total-label]');
          var totalThbEl = root.querySelector('[data-budget-total-thb]');
          var totalForEl = root.querySelector('[data-budget-total-foreign]');
          var accDayEl = root.querySelector('[data-budget-acc-day]');
          var accTotEl = root.querySelector('[data-budget-acc-total]');
          var foodDayEl = root.querySelector('[data-budget-food-day]');
          var foodTotEl = root.querySelector('[data-budget-food-total]');
          var transDayEl = root.querySelector('[data-budget-trans-day]');
          var transTotEl = root.querySelector('[data-budget-trans-total]');
          var leisDayEl = root.querySelector('[data-budget-leis-day]');
          var leisTotEl = root.querySelector('[data-budget-leis-total]');

          function recalcBudget() {
            var regionKey = (regionEl && regionEl.value) || 'bangkok';
            var styleKey = (styleEl && styleEl.value) || 'midrange';
            var days = Math.max(1, Math.min(90, Math.round(Number((daysEl && daysEl.value) || 14)) || 1));
            var persons = Math.max(1, Math.min(6, Math.round(Number((personsEl && personsEl.value) || 2)) || 1));
            var cur = (currencyEl && currencyEl.value) || 'EUR';
            var mult = bc.regions[regionKey] || 1.0;
            var base = bc.styles[styleKey] || bc.styles.midrange;
            var rooms = Math.ceil(persons / 2);
            var dAcc = Math.round(base.accommodationPerRoom * rooms * mult);
            var dFood = Math.round(base.foodPerPerson * persons * mult);
            var dTrans = Math.round(base.transportPerPerson * persons * mult);
            var dLeis = Math.round(base.leisurePerPerson * persons * mult);
            var dTot = dAcc + dFood + dTrans + dLeis;
            var totThb = dTot * days;
            var rate = bc.fx[cur] || 36.34;
            var dFor = dTot / rate;
            var totFor = totThb / rate;

            if (dailyThbEl) dailyThbEl.textContent = fmtInt(dTot) + ' ฿';
            if (dailyForEl) dailyForEl.textContent = '≈ ' + fmtInt(dFor) + ' ' + cur;
            if (totalLblEl) totalLblEl.textContent = bc.totalTemplate.replace('__D__', String(days)).replace('__P__', String(persons));
            if (totalThbEl) totalThbEl.textContent = fmtInt(totThb) + ' ฿';
            if (totalForEl) totalForEl.textContent = '≈ ' + fmtInt(totFor) + ' ' + cur;
            if (accDayEl) accDayEl.textContent = fmtInt(dAcc) + ' ฿ /d';
            if (accTotEl) accTotEl.textContent = fmtInt(dAcc * days) + ' ฿';
            if (foodDayEl) foodDayEl.textContent = fmtInt(dFood) + ' ฿ /d';
            if (foodTotEl) foodTotEl.textContent = fmtInt(dFood * days) + ' ฿';
            if (transDayEl) transDayEl.textContent = fmtInt(dTrans) + ' ฿ /d';
            if (transTotEl) transTotEl.textContent = fmtInt(dTrans * days) + ' ฿';
            if (leisDayEl) leisDayEl.textContent = fmtInt(dLeis) + ' ฿ /d';
            if (leisTotEl) leisTotEl.textContent = fmtInt(dLeis * days) + ' ฿';
          }

          if (styleEl) {
            styleEl.addEventListener('change', function () {
              if (daysEl && styleEl.value === 'expat_monthly') daysEl.value = '30';
              else if (daysEl && Number(daysEl.value) === 30) daysEl.value = '14';
              recalcBudget();
            });
          }
          [regionEl, daysEl, personsEl, currencyEl].forEach(function (el) {
            if (!el) return;
            el.addEventListener('input', recalcBudget);
            el.addEventListener('change', recalcBudget);
          });
          recalcBudget();
        });
      }

      var phraseRoots = document.querySelectorAll('[data-phrase-card="true"]');
      if (phraseRoots.length > 0) {
        var pc = ${JSON.stringify(phraseScriptConfig)};
        phraseRoots.forEach(function (root) {
          var catBtns = root.querySelectorAll('[data-phrase-cat]');
          var items = root.querySelectorAll('[data-phrase-item]');
          var enlargedBox = root.querySelector('[data-phrase-enlarged]');
          var enlargedThai = root.querySelector('[data-phrase-enlarged-thai]');
          var enlargedPhonetic = root.querySelector('[data-phrase-enlarged-phonetic]');
          var enlargedMeaning = root.querySelector('[data-phrase-enlarged-meaning]');
          var enlargedClose = root.querySelector('[data-phrase-enlarged-close]');
          var unsupportedEl = root.querySelector('[data-phrase-unsupported]');

          catBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
              var cat = btn.getAttribute('data-phrase-cat') || 'all';
              catBtns.forEach(function (b) {
                var active = b === btn;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-pressed', active ? 'true' : 'false');
              });
              items.forEach(function (card) {
                var itemCat = card.getAttribute('data-phrase-item-cat') || '';
                card.hidden = cat !== 'all' && itemCat !== cat;
              });
            });
          });

          if (enlargedClose && enlargedBox) {
            enlargedClose.addEventListener('click', function () {
              enlargedBox.hidden = true;
            });
          }

          root.addEventListener('click', function (e) {
            var target = e.target;
            if (!target || !target.closest) return;
            var speakBtn = target.closest('[data-phrase-speak]');
            if (speakBtn) {
              var thaiText = speakBtn.getAttribute('data-phrase-thai') || '';
              if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') {
                if (unsupportedEl) unsupportedEl.hidden = false;
                return;
              }
              try {
                window.speechSynthesis.cancel();
                root.querySelectorAll('[data-phrase-speak]').forEach(function (b) {
                  b.classList.remove('is-speaking');
                  b.textContent = '🔊 ' + pc.speakLabel;
                });
                var u = new window.SpeechSynthesisUtterance(thaiText);
                u.lang = 'th-TH';
                u.rate = 0.92;
                var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
                var thVoice = null;
                for (var vi = 0; vi < voices.length; vi++) {
                  if (voices[vi].lang && voices[vi].lang.toLowerCase().indexOf('th') === 0) {
                    thVoice = voices[vi];
                    if (voices[vi].localService) break;
                  }
                }
                if (thVoice) u.voice = thVoice;
                speakBtn.classList.add('is-speaking');
                speakBtn.textContent = '🔊 ' + pc.speakingLabel;
                var resetSpeak = function () {
                  speakBtn.classList.remove('is-speaking');
                  speakBtn.textContent = '🔊 ' + pc.speakLabel;
                };
                u.onend = resetSpeak;
                u.onerror = resetSpeak;
                window.speechSynthesis.speak(u);
              } catch (err) {
                if (unsupportedEl) unsupportedEl.hidden = false;
              }
              return;
            }
            var bigBtn = target.closest('[data-phrase-enlarge]');
            if (bigBtn && enlargedBox) {
              if (enlargedThai) enlargedThai.textContent = bigBtn.getAttribute('data-phrase-thai') || '';
              if (enlargedPhonetic) enlargedPhonetic.textContent = bigBtn.getAttribute('data-phrase-phonetic') || '';
              if (enlargedMeaning) enlargedMeaning.textContent = bigBtn.getAttribute('data-phrase-meaning') || '';
              enlargedBox.hidden = false;
            }
          });
        });
      }

      var embassyRoots = document.querySelectorAll('[data-embassy-dir="true"]');
      if (embassyRoots.length > 0) {
        var ec = ${JSON.stringify(embassyScriptConfig)};
        embassyRoots.forEach(function (root) {
          var countryEl = root.querySelector('[data-embassy-country-filter]');
          var cityEl = root.querySelector('[data-embassy-city-filter]');
          var typeEl = root.querySelector('[data-embassy-type-filter]');
          var searchEl = root.querySelector('[data-embassy-search-input]');
          var countEl = root.querySelector('[data-embassy-count]');
          var emptyEl = root.querySelector('[data-embassy-empty]');
          var barResetBtn = root.querySelector('.ta-embassy-bar [data-embassy-reset]');
          var resetBtns = root.querySelectorAll('[data-embassy-reset]');
          var cards = root.querySelectorAll('[data-embassy-card]');

          function applyEmbassyFilter() {
            var cVal = (countryEl && countryEl.value) || 'all';
            var cityVal = (cityEl && cityEl.value) || 'all';
            var tVal = (typeEl && typeEl.value) || 'all';
            var rawQ = (searchEl && searchEl.value) || '';
            var tokens = rawQ.trim().toLowerCase().split(/\\s+/).filter(Boolean);
            var visible = 0;

            cards.forEach(function (card) {
              var ok = true;
              if (cVal !== 'all' && card.getAttribute('data-embassy-country') !== cVal) ok = false;
              if (ok && cityVal !== 'all' && card.getAttribute('data-embassy-city') !== cityVal) ok = false;
              if (ok && tVal !== 'all' && card.getAttribute('data-embassy-type') !== tVal) ok = false;
              if (ok && tokens.length > 0) {
                var corpus = (card.getAttribute('data-embassy-search') || '').toLowerCase();
                for (var ti = 0; ti < tokens.length; ti++) {
                  if (corpus.indexOf(tokens[ti]) === -1) {
                    ok = false;
                    break;
                  }
                }
              }
              card.hidden = !ok;
              if (ok) visible++;
            });

            if (countEl) {
              countEl.textContent = ec.countTemplate
                .replace('__V__', String(visible))
                .replace('__T__', String(ec.total));
            }
            var hasFilter = cVal !== 'all' || cityVal !== 'all' || tVal !== 'all' || tokens.length > 0;
            if (barResetBtn) barResetBtn.hidden = !hasFilter;
            if (emptyEl) emptyEl.hidden = visible > 0;
          }

          function resetEmbassyFilter() {
            if (countryEl) countryEl.value = 'all';
            if (cityEl) cityEl.value = 'all';
            if (typeEl) typeEl.value = 'all';
            if (searchEl) searchEl.value = '';
            applyEmbassyFilter();
          }

          [countryEl, cityEl, typeEl].forEach(function (el) {
            if (el) el.addEventListener('change', applyEmbassyFilter);
          });
          if (searchEl) {
            searchEl.addEventListener('input', applyEmbassyFilter);
            searchEl.addEventListener('change', applyEmbassyFilter);
          }
          resetBtns.forEach(function (btn) {
            btn.addEventListener('click', resetEmbassyFilter);
          });

          root.addEventListener('click', function (e) {
            var target = e.target;
            if (!target || !target.closest) return;
            var copyBtn = target.closest('[data-embassy-copy]');
            if (!copyBtn) return;
            var addr = copyBtn.getAttribute('data-embassy-copy') || '';
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(addr).catch(function () {});
            }
            copyBtn.classList.add('is-copied');
            copyBtn.textContent = ec.copiedLabel;
            window.setTimeout(function () {
              copyBtn.classList.remove('is-copied');
              copyBtn.textContent = ec.copyLabel;
            }, 1800);
          });

          applyEmbassyFilter();
        });
      }

      // 8. Interactive Thai Zodiac Daily Horoscope (Pi Naksat)
      var zodiacRoots = document.querySelectorAll('[data-zodiac-desk="true"]');
      if (zodiacRoots.length > 0) {
        var zc = ${JSON.stringify(zodiacScriptConfig).replace(/</g, '\\u003c')};
        function renderRatingHtml(score) {
          var pips = '';
          for (var i = 1; i <= 5; i++) {
            pips += '<span class="ta-zodiac-pip' + (i <= score ? ' is-on' : '') + '"></span>';
          }
          return '<span class="ta-zodiac-pips" aria-hidden="true">' + pips + '</span><span>' + score + '/5</span>';
        }
        function loadSavedZodiac() {
          try {
            var v = localStorage.getItem(zc.storageKey);
            if (v && zc.signs[v]) return v;
          } catch (e) {}
          return zc.defaultSign;
        }
        function saveZodiac(id) {
          try { localStorage.setItem(zc.storageKey, id); } catch (e) {}
        }
        zodiacRoots.forEach(function (root) {
          var formEl = root.querySelector('[data-zodiac-form]');
          var yearInput = root.querySelector('[data-zodiac-year-input]');
          var feedbackEl = root.querySelector('[data-zodiac-feedback]');
          var signBtns = root.querySelectorAll('[data-zodiac-sign]');
          var cardEl = root.querySelector('[data-zodiac-card]');
          var emblemEl = root.querySelector('[data-zodiac-emblem]');
          var nameEl = root.querySelector('[data-zodiac-name]');
          var thaiEl = root.querySelector('[data-zodiac-thai]');
          var phoneticEl = root.querySelector('[data-zodiac-phonetic]');
          var elementEl = root.querySelector('[data-zodiac-element]');
          var yearsEl = root.querySelector('[data-zodiac-years]');
          var headlineEl = root.querySelector('[data-zodiac-headline]');
          var forecastEl = root.querySelector('[data-zodiac-forecast]');
          var rLoveEl = root.querySelector('[data-zodiac-rating-love]');
          var tLoveEl = root.querySelector('[data-zodiac-text-love]');
          var rWorkEl = root.querySelector('[data-zodiac-rating-work]');
          var tWorkEl = root.querySelector('[data-zodiac-text-work]');
          var rWellEl = root.querySelector('[data-zodiac-rating-wellbeing]');
          var tWellEl = root.querySelector('[data-zodiac-text-wellbeing]');
          var swatchEl = root.querySelector('[data-zodiac-swatch]');
          var colorEl = root.querySelector('[data-zodiac-color]');
          var numbersEl = root.querySelector('[data-zodiac-numbers]');
          var dirEl = root.querySelector('[data-zodiac-direction]');
          var compatBtn = root.querySelector('[data-zodiac-compat-jump]');

          function renderSign(signId, persist) {
            var item = zc.signs[signId] || zc.signs[zc.defaultSign];
            if (!item) return;
            if (persist) saveZodiac(item.id);
            signBtns.forEach(function (btn) {
              var active = btn.getAttribute('data-zodiac-sign') === item.id;
              btn.classList.toggle('is-active', active);
              btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            if (cardEl) cardEl.setAttribute('data-zodiac-active', item.id);
            if (emblemEl) emblemEl.innerHTML = item.svg;
            if (nameEl) nameEl.textContent = item.name;
            if (thaiEl) thaiEl.textContent = item.thaiName;
            if (phoneticEl) phoneticEl.textContent = item.phonetic;
            if (elementEl) elementEl.textContent = item.element;
            if (yearsEl) yearsEl.textContent = item.years;
            if (headlineEl) headlineEl.textContent = item.headline;
            if (forecastEl) forecastEl.textContent = item.forecast;
            if (rLoveEl) rLoveEl.innerHTML = renderRatingHtml(item.ratings.love);
            if (tLoveEl) tLoveEl.textContent = item.love;
            if (rWorkEl) rWorkEl.innerHTML = renderRatingHtml(item.ratings.work);
            if (tWorkEl) tWorkEl.textContent = item.work;
            if (rWellEl) rWellEl.innerHTML = renderRatingHtml(item.ratings.wellbeing);
            if (tWellEl) tWellEl.textContent = item.wellbeing;
            if (swatchEl) swatchEl.style.backgroundColor = item.luckyColorHex;
            if (colorEl) colorEl.textContent = item.luckyColor;
            if (numbersEl) numbersEl.textContent = item.luckyNumbers;
            if (dirEl) dirEl.textContent = item.direction;
            if (compatBtn) {
              compatBtn.setAttribute('data-zodiac-compat-jump', item.compatibleId);
              compatBtn.textContent = item.compatibleLabel;
            }
          }

          signBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
              var id = btn.getAttribute('data-zodiac-sign');
              if (!id) return;
              renderSign(id, true);
              if (feedbackEl) feedbackEl.hidden = true;
            });
          });

          if (compatBtn) {
            compatBtn.addEventListener('click', function () {
              var targetId = compatBtn.getAttribute('data-zodiac-compat-jump');
              if (!targetId) return;
              renderSign(targetId, true);
              if (feedbackEl) feedbackEl.hidden = true;
            });
          }

          if (formEl && yearInput) {
            yearInput.addEventListener('input', function () {
              if (feedbackEl && feedbackEl.classList.contains('is-error')) {
                feedbackEl.hidden = true;
              }
            });
            formEl.addEventListener('submit', function (e) {
              e.preventDefault();
              var raw = (yearInput.value || '').trim();
              var validFmt = /^\\d{4}$/.test(raw);
              var y = validFmt ? Number(raw) : NaN;
              if (!validFmt || y < zc.minYear || y > zc.maxYear) {
                if (feedbackEl) {
                  feedbackEl.setAttribute('role', 'alert');
                  feedbackEl.classList.add('is-error');
                  feedbackEl.textContent = zc.errorLabel;
                  feedbackEl.hidden = false;
                }
                return;
              }
              var idx = (((y - 4) % 12) + 12) % 12;
              var resolvedId = zc.order[idx] || zc.defaultSign;
              renderSign(resolvedId, true);
              var item = zc.signs[resolvedId];
              if (feedbackEl && item) {
                feedbackEl.setAttribute('role', 'status');
                feedbackEl.classList.remove('is-error');
                feedbackEl.textContent = zc.resultTemplate
                  .replace('__YEAR__', String(y))
                  .replace('__SIGN__', item.name + ' (' + item.thaiName + ')');
                feedbackEl.hidden = false;
              }
            });
          }

          renderSign(loadSavedZodiac(), false);
        });
      }
    })();
  </script>`;
}
