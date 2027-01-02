import {
  ARCHIVE_LABELS,
  ARCHIVE_RUBRIC_IDS,
  ARCHIVE_RUBRIC_LABELS,
  PUBLISHED_ISSUES_FALLBACK,
  formatIsoDateForDisplay,
  getIssueIsoDate,
  getLocalizedIssueSummary,
  isCurrentPublishedIssue,
  resolveArchiveOverviewHref,
  resolveIssueHref,
  type ArchiveLinkContext,
  type PublishedIssueEntry,
} from '../data/archiveCatalog';
import { getLocalizedMarketLabel, THAI_MARKET_DATA, type MarketRow } from '../data/marketWeather';
import {
  CONSENT_SCHEMA_VERSION,
  CONSENT_STORAGE_KEY,
  PRIVACY_COPY,
} from '../data/privacyConsent';
import {
  CURRENT_ISSUE_NUMBER,
  CURRENT_ISSUE_SLUG,
  NANO_BANANA_PROMPTS,
  SHARED_MEDIA_STORAGE_KEY,
  SHARED_VIDEO_STORAGE_KEY,
  SITE_BASE_URL,
  STATIC_CARTOON_IMAGE_PATH,
  getEffectivePhotoSlotId,
  normalizeEmbedVideoUrl,
  resolvePublicHttpsUrl,
  upgradeToHttpsUrl,
} from '../data/sharedMedia';
import { LANGUAGES, type LangCode, type MediaSlotId, type NewspaperEdition } from '../data/types';
import { ARTICLE_PAGE_UI_LABELS } from './articlePages';
import {
  CURRENT_ISSUE_ISO_DATE,
  OG_LOCALES,
  buildEditionJsonLd,
  getArticlePageHref,
  stripLeadingDateline,
  getArticlePublicHttpsUrl,
  getArticleSeo,
  serializeJsonLd,
} from './articleSeo';
import { BOOKMARKS_STORAGE_KEY, BOOKMARK_UI_LABELS } from './bookmarks';
import {
  MY_THAILAND_LABELS,
  MY_THAILAND_STORAGE_KEY,
  VALID_RUBRIC_IDS,
} from './myThailandFilter';
import { FOCUS_READER_UI_LABELS, READ_ARTICLES_STORAGE_KEY } from './focusReader';
import { FRONT_DIGEST_LABELS, extractFrontPageDigest } from './frontPageDigest';
import { extractFrontPageCityForecasts } from './frontWeatherForecast';
import {
  MARKET_TREND_LABELS,
  SEVEN_DAY_CHART_LABELS,
  buildMarketTrendSeries,
  buildSevenDayChartGeometry,
  buildSevenDayMarketSeries,
  formatSignedTrendAbs,
  formatTrendNumber,
  formatTrendPct,
  renderStaticSevenDayDetailSvg,
  renderStaticSevenDayMiniSvg,
  renderStaticSparklineSvg,
} from './marketHistory';
import {
  READER_UI_LABELS,
  buildArticleShareLinks,
  estimateReadingMinutes,
} from './readerTools';
import {
  CONVERTER_UI_LABELS,
  NUMBER_LOCALES,
  READING_PREFS_LABELS,
  READING_PREFS_STORAGE_KEY,
  READING_THEMES,
  convertBahtAmount,
  getDefaultCurrencyForLang,
  parseFxRatesFromMarketData,
} from './readingExperience';
import {
  BRIEFING_PLAYBACK_RATES,
  BRIEFING_UI_LABELS,
  MINI_WAVEFORM_BAR_COUNT,
  SPEECH_RATE_STORAGE_KEY,
  WAVEFORM_BAR_COUNT,
  buildAllEditionAudioItems,
  buildDailyBriefingItems,
  buildWaveformBars,
  estimateQueueMinutes,
  formatPlaybackRate,
} from './audioBriefing';
import { SPEECH_LANG_TAGS, SPEECH_UI_LABELS } from './speechReader';
import {
  THAILAND_ISLAND_PATHS,
  THAILAND_MAINLAND_PATH,
  THAILAND_MAP_UI_LABELS,
  THAILAND_MAP_VIEWBOX,
  buildThailandMapRegions,
  resolveMapRegion,
} from './thailandMap';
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
import {
  buildWeatherSatelliteHtml,
  buildWeatherSatelliteRuntimeScript,
  buildWeatherSatelliteStyles,
} from './staticWeatherSatellite';
import {
  AIR_QUALITY_UI_LABELS,
  DEFAULT_AIR_QUALITY_READINGS,
  buildAirQualityAdvisory,
  buildOpenMeteoAirQualityUrl,
  classifyPm25Tier,
  classifyUvTier,
  computePm25MeterPct,
  computeUvMeterPct,
  summarizeAirQualityNational,
} from './airQualityUv';
import {
  COLLAPSIBLE_WIDGET_LABELS,
  COLLAPSIBLE_WIDGET_STORAGE_KEY,
  DEFAULT_COLLAPSIBLE_STATE,
} from './collapsibleWidgets';
import {
  getDefaultBreakingTickerConfig,
  sanitizeBreakingTickerConfig,
  type BreakingTickerConfig,
} from './breakingNewsTicker';
import {
  buildBreakingTickerCss,
  buildBreakingTickerHtml,
  buildBreakingTickerRuntimeScript,
} from './staticBreakingTicker';
import { SERVICE_DESK_TAB_LABELS } from './thailandBudgetCalculator';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getFlagImagePath(code: LangCode): string {
  return `img/flag-${code}.svg`;
}

/**
 * Generates the central `shared-media.js` registry referenced by all 7 static HTML files.
 * Entering a photo path once (e.g. 'img/photo_nat_cremation.jpg') automatically renders
 * that photo in all 7 language editions and hides the Nano Banana 3 prompt.
 */
export function buildSharedMediaScript(
  sharedImages: Partial<Record<MediaSlotId, string>> = {},
  sharedVideoUrl = '',
  breakingTicker?: BreakingTickerConfig
): string {
  const allSlotIds = Object.keys(NANO_BANANA_PROMPTS) as MediaSlotId[];
  const imageEntries = allSlotIds
    .map((slotId) => {
      const value = sharedImages[slotId] ? upgradeToHttpsUrl(sharedImages[slotId]!) : '';
      return `    ${slotId}: ${JSON.stringify(value)}, // z. B. "img/${slotId}.jpg"`;
    })
    .join('\n');
  const safeSharedVideoUrl = sharedVideoUrl ? upgradeToHttpsUrl(sharedVideoUrl) : '';
  const safeTicker = sanitizeBreakingTickerConfig(breakingTicker ?? getDefaultBreakingTickerConfig());

  return `/**
 * Zentrale Medien-Konfiguration für alle 8 statischen HTML-Ausgaben von THAILAND AKTUELL.
 *
 * EINMALIG EINTRAGEN — ÜBERALL ANZEIGEN:
 * 1. Speichern Sie Ihre Nano-Banana-3-Bilder im Ordner /img/ (z. B. img/photo_nat_cremation.jpg).
 * 2. Tragen Sie hier den relativen Dateipfad einmalig ein.
 * 3. Sobald ein Bildpfad gesetzt ist, verschwindet der Bild-Prompt automatisch und das Foto
 *    erscheint gleichzeitig in allen 8 Sprachausgaben (DE, TH, EN, RU, ZH, FR, ES, IT).
 */
window.THAILAND_AKTUELL_MEDIA = {
  images: {
${imageEntries}
  },
  // Video-Link für die Rubrik THAILAND ÜBERREGIONAL (YouTube, Vimeo oder MP4-Datei)
  videoUrl: ${JSON.stringify(safeSharedVideoUrl)},
  // Redaktionelle Eilmeldungen & Unwetter-Ticker-Konfiguration für alle 8 Sprachausgaben
  breakingTicker: /* BREAKING_TICKER_JSON_START */ ${JSON.stringify(safeTicker)} /* BREAKING_TICKER_JSON_END */,
};
`;
}

/**
 * Generates a complete, self-contained, immediately renderable classical daily newspaper HTML document
 * for any of the 7 editions, complete with:
 * - Linked SVG flags in `/img/flag-<lang>.svg` and easy-to-edit `data-active-lang` highlight in source
 * - Linked filenames (`thailand-aktuell-de.html`, `thailand-aktuell-th.html`, ...)
 * - Cartoon linked from `img/cartoon.jpg`
 * - Shared media config (`shared-media.js` + localStorage) so inserting an image once in DE
 *   propagates across all 7 standalone HTML pages and automatically hides the Nano Banana 3 prompt
 * - Print-optimized CSS (`@media print`) for crisp PDF export
 */
export interface StandaloneHtmlOptions {
  archivedIssues?: PublishedIssueEntry[];
  linkContext?: ArchiveLinkContext;
  currentIssueSlug?: string;
  currentIssueNumber?: number;
  /**
   * When true (default for live static pages), omits any unfilled photo/video placeholders
   * and all Nano Banana 3 prompts from the exported HTML.
   * Inserted photo/video slots ALWAYS omit their placeholders and prompts regardless of this flag.
   */
  stripUnfilledPlaceholders?: boolean;
  /** Relative path to self-hosted local fonts stylesheet (zero third-party requests). */
  fontsHref?: string;
  /** Relative path prefix for PWA manifest, icons and service worker (e.g. '../' or ''). */
  pwaAssetPrefix?: string;
  /** Optional editorial breaking news ticker configuration synced across all 7 languages. */
  breakingTicker?: BreakingTickerConfig;
}

export function buildStandaloneEditionHtml(
  edition: NewspaperEdition,
  sharedImages: Partial<Record<MediaSlotId, string>>,
  sharedVideoUrl: string,
  options: StandaloneHtmlOptions = {}
): string {
  const breakingTickerConfig = sanitizeBreakingTickerConfig(
    options.breakingTicker ?? getDefaultBreakingTickerConfig()
  );
  const langMeta = LANGUAGES.find((l) => l.code === edition.lang) || LANGUAGES[0];
  const { ui } = edition;
  const archiveLabels = ARCHIVE_LABELS[edition.lang];
  const privacyCopy = PRIVACY_COPY[edition.lang];
  const readerLabels = READER_UI_LABELS[edition.lang];
  const articlePageLabels = ARTICLE_PAGE_UI_LABELS[edition.lang];
  const bookmarkLabels = BOOKMARK_UI_LABELS[edition.lang];
  const focusLabels = FOCUS_READER_UI_LABELS[edition.lang];
  const speechLabels = SPEECH_UI_LABELS[edition.lang];
  const readingPrefsLabels = READING_PREFS_LABELS[edition.lang];
  const converterLabels = CONVERTER_UI_LABELS[edition.lang];
  const fxRates = parseFxRatesFromMarketData(THAI_MARKET_DATA.fx);
  const defaultFxCurrency = getDefaultCurrencyForLang(edition.lang);
  const initialFxConversion = convertBahtAmount(100, defaultFxCurrency, 'to-thb', fxRates, edition.lang);
  const archiveLinkContext: ArchiveLinkContext = options.linkContext ?? 'root-static';
  const currentIssueSlug = options.currentIssueSlug ?? CURRENT_ISSUE_SLUG;
  const currentIssueNumber = options.currentIssueNumber ?? CURRENT_ISSUE_NUMBER;
  const stripUnfilledPlaceholders = options.stripUnfilledPlaceholders ?? true;
  const fontsHref =
    options.fontsHref ??
    (archiveLinkContext === 'archive-issue' ? '../fonts/fonts.css' : 'ausgaben/fonts/fonts.css');
  const pwaAssetPrefix =
    options.pwaAssetPrefix ??
    (archiveLinkContext === 'archive-issue' ? '../' : '');
  const feedPrefix =
    options.pwaAssetPrefix !== undefined
      ? options.pwaAssetPrefix
      : archiveLinkContext === 'archive-issue'
        ? '../'
        : '';
  const rssFeedHref = `${feedPrefix}feed-${edition.lang}.xml`;
  const swPath = `${pwaAssetPrefix}sw.js`;
  const totalArticlesCount = edition.rubrics.reduce((sum, r) => sum + r.articles.length, 0);
  const archivedIssues =
    options.archivedIssues && options.archivedIssues.length > 0
      ? options.archivedIssues
      : PUBLISHED_ISSUES_FALLBACK;
  const httpsSharedImages: Partial<Record<MediaSlotId, string>> = {};
  for (const [k, v] of Object.entries(sharedImages)) {
    if (v && v.trim()) {
      httpsSharedImages[k as MediaSlotId] = upgradeToHttpsUrl(v);
    }
  }
  const normalizedStaticVideoUrl = sharedVideoUrl
    ? upgradeToHttpsUrl(sharedVideoUrl).replace(/^\/img\//i, 'img/').replace(/^\.\/img\//i, 'img/')
    : '';
  const normalizedVideo = normalizedStaticVideoUrl ? normalizeEmbedVideoUrl(normalizedStaticVideoUrl) : null;
  let hasDraftPhotoPlaceholder = false;
  let hasDraftVideoPlaceholder = false;

  const activeLangMeta = LANGUAGES.find((l) => l.code === edition.lang) ?? LANGUAGES[0];
  const flagLinksHtml = LANGUAGES.map((l) => {
    const active = l.code === edition.lang;
    return `<a href="thailand-aktuell-${l.code}.html" data-lang="${l.code}" hreflang="${l.htmlLang}" class="flag-link${
      active ? ' is-active' : ''
    }"${active ? ' aria-current="page"' : ''}><span class="flag-link-main"><img src="${getFlagImagePath(l.code)}" alt="" class="flag-img" width="18" height="12" /><span>${escapeHtml(
      l.nativeLabel
    )}</span></span>${active ? '<span class="flag-check" aria-hidden="true">✓</span>' : ''}</a>`;
  }).join('\n          ');

  const footerFlagLinksHtml = LANGUAGES.map((l) => {
    const active = l.code === edition.lang;
    return `<a href="thailand-aktuell-${l.code}.html" class="footer-lang-link${
      active ? ' is-active' : ''
    }"${active ? ' aria-current="page"' : ''}><img src="${getFlagImagePath(l.code)}" alt="" class="footer-flag-img" width="14" height="10" /><span>${l.code.toUpperCase()}</span></a>`;
  }).join('\n          ');

  const rubricNavHtml = edition.rubrics
    .map(
      (r, idx) =>
        `${idx > 0 ? '<span class="nav-sep" aria-hidden="true">·</span>' : ''}<a href="#${r.id}">${escapeHtml(
          r.title
        )}</a>`
    )
    .join('');

  const frontDigestLabels = FRONT_DIGEST_LABELS[edition.lang];
  const frontDigestItems = extractFrontPageDigest(edition);
  const frontDigestHtml =
    frontDigestItems.length > 0
      ? `
    <section class="front-digest" aria-label="${escapeHtml(frontDigestLabels.heading)}" data-testid="front-page-digest" data-front-page-digest="true">
      <div class="front-digest-head">
        <div class="front-digest-head-left">
          <span class="front-digest-kicker">${escapeHtml(frontDigestLabels.kicker)}</span>
          <span class="nav-sep" aria-hidden="true">·</span>
          <h2 class="front-digest-title">${escapeHtml(frontDigestLabels.heading)}</h2>
        </div>
        <span class="front-digest-sub">${escapeHtml(frontDigestLabels.subtitle)}</span>
      </div>
      <ol class="front-digest-grid">
        ${frontDigestItems
          .map(
            (item) => `
        <li class="front-digest-item" data-testid="front-digest-item-${item.rank}" data-front-digest-item="${item.rank}">
          <a href="#${escapeHtml(item.anchorId)}" class="front-digest-link" aria-label="${escapeHtml(
              `${frontDigestLabels.jumpAriaPrefix}: ${item.headline}`
            )}">
            <div class="front-digest-top">
              <span class="front-digest-num">0${item.rank}</span>
              <span class="front-digest-rubric">${escapeHtml(item.rubricTitle)}</span>
              <span class="front-digest-min">${item.readingMinutes} ${escapeHtml(frontDigestLabels.minShort)}</span>
            </div>
            <p class="front-digest-headline">${escapeHtml(item.headline)}</p>
          </a>
        </li>`
          )
          .join('')}
      </ol>
    </section>`
      : '';

  const frontWeatherHtml = edition.frontWeatherCities
    .map(
      (c) => `
      <div class="weather-cell">
        <div class="weather-city">${escapeHtml(c.city)}</div>
        <div class="weather-temp">${c.highC}° / ${c.lowC}°C</div>
        <div class="weather-desc">${escapeHtml(c.conditionText)}</div>
      </div>`
    )
    .join('');

  const weatherGlyphSvg = (conditionKey: 'sun' | 'partly-cloudy' | 'rain' | 'cool-clear' | 'storm'): string => {
    switch (conditionKey) {
      case 'sun':
        return '<svg class="wf-icon wf-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
      case 'partly-cloudy':
        return '<svg class="wf-icon wf-cloud" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>';
      case 'rain':
        return '<svg class="wf-icon wf-rain" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6M8 14v6m4-4v6"/></svg>';
      case 'storm':
        return '<svg class="wf-icon wf-storm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/></svg>';
      case 'cool-clear':
        return '<svg class="wf-icon wf-wind" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/></svg>';
    }
  };

  const frontCityForecasts = extractFrontPageCityForecasts(edition);
  const frontForecastHtml =
    frontCityForecasts.length > 0
      ? `
      <div class="front-forecast-band" data-front-weather-forecast="true">
        <div class="front-forecast-head">
          <span class="front-forecast-kicker">${escapeHtml(ui.forecastLabel)}</span>
          <span class="nav-sep" aria-hidden="true">·</span>
          <span class="front-forecast-cities">${escapeHtml(frontCityForecasts.map((f) => f.cityName).join(' · '))}</span>
        </div>
        <div class="front-forecast-grid">
          ${frontCityForecasts
            .map(
              (item) => `
          <div class="front-forecast-card" data-front-forecast-city="${escapeHtml(item.rubricId)}">
            <div class="front-forecast-card-head">
              <a href="#${escapeHtml(item.rubricId)}" class="front-forecast-city-link">${escapeHtml(item.cityName)}</a>
              <span class="front-forecast-region">${escapeHtml(item.regionName)}</span>
            </div>
            <div class="front-forecast-days">
              ${item.days
                .map(
                  (d) => `
              <div class="front-forecast-day" data-front-forecast-day="true">
                <span class="ff-day">${escapeHtml(d.dayLabel)}</span>
                <span class="ff-cond" title="${escapeHtml(d.conditionText)}">${weatherGlyphSvg(d.conditionKey)}<span class="ff-cond-text">${escapeHtml(d.conditionText)}</span></span>
                <span class="ff-temp">${d.highC}°<span class="ff-low">/${d.lowC}°C</span></span>
                <span class="ff-rain">☂ ${d.rainPct}%</span>
              </div>`
                )
                .join('')}
            </div>
          </div>`
            )
            .join('')}
        </div>
      </div>`
      : '';

  const renderMarketRows = (rows: MarketRow[]) =>
    rows
      .map(
        (r) => `
        <div class="market-row">
          <div><span class="mono-sym">${escapeHtml(r.symbol)}</span> ${escapeHtml(getLocalizedMarketLabel(r, edition.lang))}</div>
          <div class="market-val"><strong>${escapeHtml(r.value)}</strong><br><span class="delta-${r.direction}">${escapeHtml(
          r.change
        )}</span></div>
        </div>`
      )
      .join('');

  const marketTrendLabels = MARKET_TREND_LABELS[edition.lang];
  const marketTrendSeries = buildMarketTrendSeries(THAI_MARKET_DATA);
  const marketTrendsHtml = `
      <div class="mkt-trends" data-testid="markets-archive-trends" data-markets-archive-trends="true">
        <div class="mkt-trends-head">
          <span class="mkt-trends-kicker">${escapeHtml(marketTrendLabels.heading)}</span>
          <span class="mkt-trends-sub">${escapeHtml(marketTrendLabels.subtitle)}</span>
        </div>
        <div class="mkt-trend-grid">
          ${marketTrendSeries
            .map((series) => {
              const slug = series.id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              const firstPt = series.points[0];
              const lastPt = series.points[series.points.length - 1];
              const unitSuffix = series.unit ? ` ${series.unit}` : '';
              const deltaClass =
                series.direction === 'up'
                  ? 'delta-up'
                  : series.direction === 'down'
                  ? 'delta-down'
                  : 'meta-mono';
              return `
          <div class="mkt-trend-card" data-testid="market-trend-${slug}" data-market-trend="${escapeHtml(series.id)}">
            <div class="mkt-trend-top">
              <div class="mkt-trend-id">
                <span class="mono-sym">${escapeHtml(series.id)}</span>
                <span class="mkt-trend-name">${escapeHtml(marketTrendLabels.metricLabels[series.id])}</span>
              </div>
              <span class="mkt-trend-delta ${deltaClass}">${escapeHtml(formatTrendPct(series.pctChange, edition.lang))}</span>
            </div>
            <div class="mkt-trend-val-row">
              <strong class="mkt-trend-val">${escapeHtml(
                formatTrendNumber(series.latestValue, series.decimals, edition.lang)
              )}${escapeHtml(unitSuffix)}</strong>
              <span class="mkt-trend-range">${escapeHtml(marketTrendLabels.rangeLabel)}: ${escapeHtml(
                formatTrendNumber(series.minValue, series.decimals, edition.lang)
              )}–${escapeHtml(formatTrendNumber(series.maxValue, series.decimals, edition.lang))}</span>
            </div>
            ${renderStaticSparklineSvg(series)}
            <div class="mkt-trend-foot">
              <span>${escapeHtml(marketTrendLabels.issuePrefix)} ${firstPt.issueNumber} (${escapeHtml(
                firstPt.shortDate
              )}): ${escapeHtml(formatTrendNumber(firstPt.value, series.decimals, edition.lang))}</span>
              <span>${escapeHtml(marketTrendLabels.issuePrefix)} ${lastPt.issueNumber} (${escapeHtml(
                lastPt.shortDate
              )})</span>
            </div>
          </div>`;
            })
            .join('')}
        </div>
      </div>`;

  const sevenDayLabels = SEVEN_DAY_CHART_LABELS[edition.lang];
  const sevenDaySeries = buildSevenDayMarketSeries(THAI_MARKET_DATA);
  const defaultSevenDay = sevenDaySeries[0];
  const defaultSevenDayLastIdx = defaultSevenDay.points.length - 1;
  const defaultSevenDayLastPt = defaultSevenDay.points[defaultSevenDayLastIdx];
  const defaultSevenDaySuffix = defaultSevenDay.unit ? ` ${defaultSevenDay.unit}` : '';
  const defaultSevenDayArrow =
    defaultSevenDay.direction === 'up' ? '▲' : defaultSevenDay.direction === 'down' ? '▼' : '–';
  const defaultSevenDayDeltaClass =
    defaultSevenDay.direction === 'up'
      ? 'delta-up'
      : defaultSevenDay.direction === 'down'
      ? 'delta-down'
      : 'meta-mono';

  const sevenDayClientPayload = sevenDaySeries.map((s) => {
    const g = buildSevenDayChartGeometry(s, edition.lang, 540, 188);
    const suffix = s.unit ? ` ${s.unit}` : '';
    return {
      symbol: s.symbol,
      name: sevenDayLabels.symbolLabels[s.symbol],
      category: s.category,
      direction: s.direction,
      arrow: s.direction === 'up' ? '▲' : s.direction === 'down' ? '▼' : '–',
      highStr: `${formatTrendNumber(s.maxValue, s.decimals, edition.lang)}${suffix}`,
      lowStr: `${formatTrendNumber(s.minValue, s.decimals, edition.lang)}${suffix}`,
      avgStr: `${formatTrendNumber(s.avgValue, s.decimals, edition.lang)}${suffix}`,
      sevenDayDeltaStr: `${formatSignedTrendAbs(s.absChange, s.decimals, edition.lang, s.unit)} (${formatTrendPct(s.pctChange, edition.lang)})`,
      geom: {
        width: g.width,
        height: g.height,
        baselineY: g.baselineY,
        plotLeft: g.plotLeft,
        plotRight: g.plotRight,
        polylinePoints: g.polylinePoints,
        areaPoints: g.areaPoints,
        gridLines: g.gridLines.map((gl) => ({ y: gl.y, label: gl.label })),
        points: g.points.map((pt) => ({ x: pt.x, y: pt.y, shortDate: pt.shortDate })),
      },
      points: s.points.map((pt) => ({
        shortDate: pt.shortDate,
        valueStr: `${formatTrendNumber(pt.value, s.decimals, edition.lang)}${suffix}`,
        compactVal: formatTrendNumber(pt.value, s.decimals, edition.lang),
        dayDirection: pt.dayDirection,
        dayArrow: pt.dayDirection === 'up' ? '▲' : pt.dayDirection === 'down' ? '▼' : '–',
        dayDeltaStr:
          pt.prevDiff !== null && pt.prevPct !== null
            ? `${formatSignedTrendAbs(pt.prevDiff, s.decimals, edition.lang, s.unit)} (${formatTrendPct(pt.prevPct, edition.lang)})`
            : null,
      })),
    };
  });

  const renderSevenDayGroupRows = (category: 'indices' | 'currencies', groupLabel: string) => {
    const items = sevenDaySeries.filter((s) => s.category === category);
    return `
      <div class="m7-group" data-m7-group="${category}">
        <div class="m7-group-head">
          <span>${escapeHtml(groupLabel)}</span>
          <span class="meta-mono">${escapeHtml(sevenDayLabels.sevenDayChangeLabel)}</span>
        </div>
        ${items
          .map((s) => {
            const isSel = s.symbol === defaultSevenDay.symbol;
            const slug = s.symbol.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            const suffix = s.unit ? ` ${s.unit}` : '';
            const arrow = s.direction === 'up' ? '▲' : s.direction === 'down' ? '▼' : '–';
            const dClass =
              s.direction === 'up' ? 'delta-up' : s.direction === 'down' ? 'delta-down' : 'meta-mono';
            return `
        <button type="button" class="m7-row${isSel ? ' is-selected' : ''}" data-m7-symbol="${escapeHtml(
              s.symbol
            )}" data-m7-category="${s.category}" data-testid="m7-row-${slug}" aria-pressed="${
              isSel ? 'true' : 'false'
            }">
          <span class="m7-row-id">
            <span class="m7-row-sym">${escapeHtml(s.symbol)}</span>
            <span class="m7-row-name">${escapeHtml(sevenDayLabels.symbolLabels[s.symbol])}</span>
          </span>
          ${renderStaticSevenDayMiniSvg(s)}
          <span class="m7-row-nums">
            <strong class="m7-row-val">${escapeHtml(
              formatTrendNumber(s.latestValue, s.decimals, edition.lang)
            )}${escapeHtml(suffix)}</strong>
            <span class="m7-row-pct ${dClass}">${arrow} ${escapeHtml(
              formatTrendPct(s.pctChange, edition.lang)
            )}</span>
          </span>
        </button>`;
          })
          .join('')}
      </div>`;
  };

  const sevenDayChartsHtml = `
      <section class="m7-section" data-market-7day-charts="true" data-testid="markets-7day-charts" aria-label="${escapeHtml(
        sevenDayLabels.heading
      )}">
        <div class="m7-head">
          <div>
            <h4 class="m7-heading">${escapeHtml(sevenDayLabels.heading)}</h4>
            <p class="m7-sub">${escapeHtml(sevenDayLabels.subtitle)}</p>
          </div>
          <div class="m7-filters no-print" role="group" aria-label="${escapeHtml(sevenDayLabels.heading)}">
            <button type="button" class="m7-filter-btn is-active" data-m7-filter="all" aria-pressed="true">${escapeHtml(
              sevenDayLabels.allFilterLabel
            )}</button>
            <button type="button" class="m7-filter-btn" data-m7-filter="indices" aria-pressed="false">${escapeHtml(
              sevenDayLabels.indicesFilterLabel
            )}</button>
            <button type="button" class="m7-filter-btn" data-m7-filter="currencies" aria-pressed="false">${escapeHtml(
              sevenDayLabels.currenciesFilterLabel
            )}</button>
          </div>
        </div>

        <div class="m7-grid">
          <div class="m7-detail-card" data-testid="m7-detail-card">
            <div>
              <div class="m7-detail-top">
                <div class="m7-detail-meta">
                  <div class="m7-detail-title">
                    <span class="m7-detail-sym" data-m7-detail-sym="true">${escapeHtml(defaultSevenDay.symbol)}</span>
                    <span class="m7-detail-name" data-m7-detail-name="true">${escapeHtml(
                      sevenDayLabels.symbolLabels[defaultSevenDay.symbol]
                    )}</span>
                  </div>
                  <div class="m7-detail-kpis">
                    <span>${escapeHtml(sevenDayLabels.highLabel)}: <strong data-m7-high="true">${escapeHtml(
                      formatTrendNumber(defaultSevenDay.maxValue, defaultSevenDay.decimals, edition.lang)
                    )}${escapeHtml(defaultSevenDaySuffix)}</strong></span>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(sevenDayLabels.lowLabel)}: <strong data-m7-low="true">${escapeHtml(
                      formatTrendNumber(defaultSevenDay.minValue, defaultSevenDay.decimals, edition.lang)
                    )}${escapeHtml(defaultSevenDaySuffix)}</strong></span>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(sevenDayLabels.avgLabel)}: <strong data-m7-avg="true">${escapeHtml(
                      formatTrendNumber(defaultSevenDay.avgValue, defaultSevenDay.decimals, edition.lang)
                    )}${escapeHtml(defaultSevenDaySuffix)}</strong></span>
                  </div>
                </div>
                <div class="m7-detail-readout">
                  <div class="m7-active-val" data-m7-active-val="true">${escapeHtml(
                    formatTrendNumber(defaultSevenDayLastPt.value, defaultSevenDay.decimals, edition.lang)
                  )}${escapeHtml(defaultSevenDaySuffix)}</div>
                  <div class="m7-delta-line">
                    <span data-m7-active-date="true">${escapeHtml(defaultSevenDayLastPt.shortDate)}</span>
                    <span aria-hidden="true">·</span>
                    <span class="${defaultSevenDayDeltaClass}" data-m7-7day-delta="true">${defaultSevenDayArrow} ${escapeHtml(
                      formatSignedTrendAbs(
                        defaultSevenDay.absChange,
                        defaultSevenDay.decimals,
                        edition.lang,
                        defaultSevenDay.unit
                      )
                    )} (${escapeHtml(formatTrendPct(defaultSevenDay.pctChange, edition.lang))})</span>
                  </div>
                  <div class="m7-day-delta-line" data-m7-day-delta="true">${
                    defaultSevenDayLastPt.prevDiff !== null && defaultSevenDayLastPt.prevPct !== null
                      ? `${escapeHtml(sevenDayLabels.dayChangeLabel)}: <span class="${
                          defaultSevenDayLastPt.dayDirection === 'up'
                            ? 'delta-up'
                            : defaultSevenDayLastPt.dayDirection === 'down'
                            ? 'delta-down'
                            : 'meta-mono'
                        }">${
                          defaultSevenDayLastPt.dayDirection === 'up'
                            ? '▲'
                            : defaultSevenDayLastPt.dayDirection === 'down'
                            ? '▼'
                            : '–'
                        } ${escapeHtml(
                          formatSignedTrendAbs(
                            defaultSevenDayLastPt.prevDiff,
                            defaultSevenDay.decimals,
                            edition.lang,
                            defaultSevenDay.unit
                          )
                        )} (${escapeHtml(formatTrendPct(defaultSevenDayLastPt.prevPct, edition.lang))})</span>`
                      : `${escapeHtml(sevenDayLabels.dayStartLabel)} · ${escapeHtml(defaultSevenDayLastPt.shortDate)}`
                  }</div>
                </div>
              </div>

              <div class="m7-svg-wrap" data-m7-svg-host="true">
                ${renderStaticSevenDayDetailSvg(defaultSevenDay, edition.lang, defaultSevenDayLastIdx)}
              </div>
            </div>

            <div class="m7-day-strip" data-m7-day-strip="true">
              ${defaultSevenDay.points
                .map(
                  (pt, idx) => `
              <button type="button" class="m7-day-btn${idx === defaultSevenDayLastIdx ? ' is-active' : ''}" data-m7-day="${idx}" aria-pressed="${
                    idx === defaultSevenDayLastIdx ? 'true' : 'false'
                  }">
                <span class="m7-day-btn-date">${escapeHtml(pt.shortDate)}</span>
                <span class="m7-day-btn-val">${escapeHtml(
                  formatTrendNumber(pt.value, defaultSevenDay.decimals, edition.lang)
                )}</span>
              </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="m7-matrix" data-m7-matrix="true">
            ${renderSevenDayGroupRows('indices', sevenDayLabels.indicesGroupLabel)}
            ${renderSevenDayGroupRows('currencies', sevenDayLabels.currenciesGroupLabel)}
          </div>
        </div>
      </section>`;

  const collapseLabels = COLLAPSIBLE_WIDGET_LABELS[edition.lang];
  const airLabels = AIR_QUALITY_UI_LABELS[edition.lang];
  const airSummary = summarizeAirQualityNational(DEFAULT_AIR_QUALITY_READINGS);
  const airAdvisory = buildAirQualityAdvisory(airSummary, edition.lang);
  const airOpenMeteoUrl = buildOpenMeteoAirQualityUrl(DEFAULT_AIR_QUALITY_READINGS);
  const airRegionCardsHtml = DEFAULT_AIR_QUALITY_READINGS.map((r) => {
    const pmTier = classifyPm25Tier(r.pm25);
    const uvTier = classifyUvTier(r.uvIndex);
    const pmPct = computePm25MeterPct(r.pm25);
    const uvPct = computeUvMeterPct(r.uvIndex);
    const regionLabel = airLabels.regionNames[r.id];
    const titleHtml = r.rubricId
      ? `<a href="#${r.rubricId}" class="air-region-link">${escapeHtml(regionLabel)}</a>`
      : `<span class="air-region-name">${escapeHtml(regionLabel)}</span>`;
    return `
          <div class="air-region-card" data-air-region="${r.id}" data-testid="air-quality-region-${r.id}">
            <div class="air-region-top">
              ${titleHtml}
              <span class="air-aqi-pill air-pm-${pmTier}" data-air-aqi-badge="${r.id}">${escapeHtml(airLabels.aqiLabel)} ${r.usAqi}</span>
            </div>
            <div class="air-metric">
              <div class="air-metric-row">
                <span class="air-metric-label">${escapeHtml(airLabels.pm25Label)}</span>
                <span class="air-metric-val air-pm-text-${pmTier}" data-air-pm-val="${r.id}">${r.pm25} ${escapeHtml(airLabels.pm25Unit)}</span>
              </div>
              <div class="air-bar-track"><div class="air-bar-fill air-pm-bg-${pmTier}" data-air-pm-bar="${r.id}" style="width:${pmPct}%"></div></div>
              <div class="air-tier-label air-pm-text-${pmTier}" data-air-pm-tier="${r.id}">${escapeHtml(airLabels.pm25Tiers[pmTier])}</div>
            </div>
            <div class="air-metric">
              <div class="air-metric-row">
                <span class="air-metric-label">${escapeHtml(airLabels.uvLabel)}</span>
                <span class="air-metric-val air-uv-text-${uvTier}" data-air-uv-val="${r.id}">${r.uvIndex}</span>
              </div>
              <div class="air-bar-track"><div class="air-bar-fill air-uv-bg-${uvTier}" data-air-uv-bar="${r.id}" style="width:${uvPct}%"></div></div>
              <div class="air-tier-label air-uv-text-${uvTier}" data-air-uv-tier="${r.id}">${escapeHtml(airLabels.uvTiers[uvTier])}</div>
            </div>
          </div>`;
  }).join('');

  const hotspotPmTier = classifyPm25Tier(airSummary.hotspotRegion.pm25);
  const peakUvTier = classifyUvTier(airSummary.peakUvRegion.uvIndex);
  const airQualityStripHtml = `
    <section id="air-quality-uv" class="air-uv-strip is-collapsed" data-collapsible-widget="air-uv" data-air-quality-uv="true" data-testid="air-quality-uv-strip" aria-label="${escapeHtml(airLabels.heading)}">
      <div class="air-uv-head" data-testid="air-quality-summary-bar">
        <div class="air-uv-head-left">
          <span class="air-uv-kicker">${escapeHtml(airLabels.kicker)}</span>
          <span class="air-uv-summary-line" data-air-summary="true">
            <span>${escapeHtml(airLabels.hotspotLabel)}: <strong class="air-pm-text-${hotspotPmTier}" data-air-hotspot="true">${escapeHtml(airLabels.regionNames[airSummary.hotspotRegion.id])} ${airSummary.hotspotRegion.pm25} ${escapeHtml(airLabels.pm25Unit)} (${airLabels.aqiLabel} ${airSummary.hotspotRegion.usAqi})</strong></span>
            <span class="air-uv-sep" aria-hidden="true">·</span>
            <span>${escapeHtml(airLabels.cleanestLabel)}: <strong class="air-pm-text-good" data-air-cleanest="true">${escapeHtml(airLabels.regionNames[airSummary.cleanestRegion.id])} ${airSummary.cleanestRegion.pm25}</strong></span>
            <span class="air-uv-sep" aria-hidden="true">·</span>
            <span>${escapeHtml(airLabels.peakUvLabel)}: <strong class="air-uv-text-${peakUvTier}" data-air-peak-uv="true">${escapeHtml(airLabels.regionNames[airSummary.peakUvRegion.id])} UV ${airSummary.peakUvRegion.uvIndex}</strong></span>
          </span>
        </div>
        <div class="air-uv-head-right no-print">
          <span class="air-source-badge" data-air-source-badge="true" data-testid="air-quality-source-badge">${escapeHtml(airLabels.sourceEditorialBadge)}</span>
          <button type="button" class="ta-collapse-btn" data-collapsible-toggle="air-uv" data-testid="air-quality-uv-toggle" aria-expanded="false" aria-controls="air-uv-collapsible-body"><span data-collapsible-label="air-uv">${escapeHtml(airLabels.expandAllLabel)}</span><span class="ta-collapse-chevron" aria-hidden="true">▾</span></button>
        </div>
      </div>
      <div id="air-uv-collapsible-body" class="air-uv-body" data-collapsible-body="air-uv" data-testid="air-quality-uv-body" hidden>
        <div class="air-uv-toolbar">
          <div>
            <h3 class="air-uv-title">${escapeHtml(airLabels.heading)}</h3>
            <p class="air-uv-sub">${escapeHtml(airLabels.subtitle)}</p>
          </div>
          <div class="air-uv-toolbar-actions no-print">
            <span class="air-uv-elevated meta-mono" data-air-elevated="true">${escapeHtml(airLabels.elevatedSummaryLabel(airSummary.elevatedCount, airSummary.totalRegions))}</span>
            <button type="button" class="air-refresh-btn" data-air-refresh="true" data-testid="air-quality-refresh-btn">${escapeHtml(airLabels.refreshButtonLabel)}</button>
          </div>
        </div>
        <p class="air-error-msg no-print" data-air-error="true" hidden>${escapeHtml(airLabels.refreshErrorLabel)}</p>
        <div class="air-uv-grid">${airRegionCardsHtml}</div>
        <p class="air-advisory"><strong>${escapeHtml(airLabels.advisoryPrefix)}:</strong> <span data-air-advisory="true">${escapeHtml(airAdvisory)}</span></p>
      </div>
    </section>`;

  const frontWeatherCollapsedSummary = edition.frontWeatherCities
    .slice(0, 3)
    .map((c) => `${c.city} ${c.highC}°/${c.lowC}°C`)
    .join(' · ');

  const setStockRow = THAI_MARKET_DATA.stocks[0];
  const eurFxRow = THAI_MARKET_DATA.fx.find((r) => r.symbol.includes('EUR'));
  const usdFxRow = THAI_MARKET_DATA.fx.find((r) => r.symbol.includes('USD'));
  const marketsChartsInlineSummary = [
    setStockRow ? `${setStockRow.symbol} ${setStockRow.value}` : '',
    eurFxRow ? `${eurFxRow.symbol} ${eurFxRow.value}` : '',
    usdFxRow ? `${usdFxRow.symbol} ${usdFxRow.value}` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  const marketsHtml = `
    <aside class="markets-banner" aria-label="${escapeHtml(ui.marketsHeading)}">
      <div class="markets-head">
        <h3>${escapeHtml(ui.marketsHeading)}</h3>
        <p class="meta-mono">${escapeHtml(ui.marketsSubheading)}</p>
      </div>
      <div class="markets-cols">
        <div class="markets-col">
          <h4>${escapeHtml(ui.stockSectionLabel)}</h4>
          ${renderMarketRows(THAI_MARKET_DATA.stocks)}
          <h4 class="markets-sub-h4">${escapeHtml(ui.commoditiesSectionLabel)}</h4>
          ${renderMarketRows(THAI_MARKET_DATA.commodities)}
        </div>
        <div class="markets-col markets-col-fx">
          <div>
            <h4>${escapeHtml(ui.fxSectionLabel)}</h4>
            ${renderMarketRows(THAI_MARKET_DATA.fx)}
          </div>
          <div class="fx-converter no-print" data-fx-converter="true">
            <div class="fx-conv-head">
              <span class="fx-conv-title">${escapeHtml(converterLabels.heading)}</span>
              <span class="meta-mono" data-fx-direction="true">${escapeHtml(defaultFxCurrency)} → THB</span>
            </div>
            <div class="fx-conv-controls">
              <input type="text" inputmode="decimal" value="100" data-fx-amount="true" aria-label="${escapeHtml(converterLabels.amountLabel)}" />
              <select data-fx-currency="true" aria-label="${escapeHtml(converterLabels.currencyLabel)}">
                ${fxRates
                  .map(
                    (r) =>
                      `<option value="${r.code}"${r.code === defaultFxCurrency ? ' selected' : ''}>${r.code}</option>`
                  )
                  .join('')}
              </select>
              <button type="button" class="fx-swap-btn" data-fx-swap="true" aria-label="${escapeHtml(converterLabels.swapAriaLabel)}" title="${escapeHtml(converterLabels.swapAriaLabel)}">⇄</button>
            </div>
            <div class="fx-conv-result" data-fx-result="true" aria-live="polite">${escapeHtml(
              initialFxConversion ? `= ${initialFxConversion.formattedOutput}` : converterLabels.invalidAmountText
            )}</div>
            <p class="fx-rate-note" data-fx-rate-note="true">${escapeHtml(
              initialFxConversion ? converterLabels.rateNote(defaultFxCurrency, initialFxConversion.rateFormatted) : ''
            )}</p>
          </div>
        </div>
        <div class="markets-col markets-col-fuel">
          <div>
            <h4>${escapeHtml(ui.fuelSectionLabel)}</h4>
            ${renderMarketRows(THAI_MARKET_DATA.fuel)}
          </div>
          <p class="markets-note">${escapeHtml(ui.marketsSubheading)}</p>
        </div>
      </div>
      <div class="markets-charts-wrap is-collapsed" id="markets-charts" data-collapsible-widget="markets-charts" data-testid="markets-charts-collapsible">
        <div class="markets-charts-head">
          <div class="markets-charts-head-left">
            <span class="markets-charts-kicker">${escapeHtml(collapseLabels.marketsChartsSummaryLabel)}</span>
            <span class="markets-charts-inline meta-mono" data-collapsible-collapsed-summary="markets-charts">${escapeHtml(marketsChartsInlineSummary)}</span>
          </div>
          <button type="button" class="ta-collapse-btn no-print" data-collapsible-toggle="markets-charts" data-testid="markets-charts-toggle" aria-expanded="false" aria-controls="markets-charts-body"><span data-collapsible-label="markets-charts">${escapeHtml(collapseLabels.expandLabel)}</span><span class="ta-collapse-chevron" aria-hidden="true">▾</span></button>
        </div>
        <div id="markets-charts-body" data-collapsible-body="markets-charts" data-testid="markets-charts-body" hidden>
          ${sevenDayChartsHtml}
          ${marketTrendsHtml}
        </div>
      </div>
    </aside>`;

  const cartoonHtml = `
    <figure class="cartoon-box">
      <div class="cartoon-head">
        <span class="box-kicker">${escapeHtml(ui.cartoonHeading)}</span>
        <span class="meta-mono">${escapeHtml(ui.aiGeneratedCredit)}</span>
      </div>
      <h3>${escapeHtml(ui.cartoonTitle)}</h3>
      <div class="cartoon-frame">
        <img src="${STATIC_CARTOON_IMAGE_PATH}" alt="${escapeHtml(ui.cartoonTitle)}" />
      </div>
      <figcaption><em>${escapeHtml(ui.cartoonCaption)}</em> <span class="ai-tag">(${escapeHtml(ui.aiGeneratedCredit)})</span></figcaption>
    </figure>`;

  const rubricsHtml = edition.rubrics
    .map((rubric, rIdx) => {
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

      const renderArticleHtml = (art: NewspaperEdition['rubrics'][number]['articles'][number]) => {
        const slotId = getEffectivePhotoSlotId(art);
        const insertedUrl = slotId && sharedImages[slotId]?.trim() ? upgradeToHttpsUrl(sharedImages[slotId]!) : undefined;
        const prompt = slotId ? NANO_BANANA_PROMPTS[slotId] : '';

        let photoHtml = '';
        if (slotId && insertedUrl) {
          photoHtml = `
            <figure class="photo-slot" data-slot-id="${slotId}">
              <div class="photo-live">
                <img src="${escapeHtml(insertedUrl)}" alt="${escapeHtml(art.photoCaption || art.headline)}" />
              </div>
              <figcaption><em>${escapeHtml(art.photoCaption || art.headline)}</em> · <span class="ai-tag">${escapeHtml(
            ui.aiGeneratedCredit
          )}</span></figcaption>
            </figure>`;
        } else if (slotId && art.photoSlotId && !stripUnfilledPlaceholders) {
          hasDraftPhotoPlaceholder = true;
          photoHtml = `
            <figure class="photo-slot" data-slot-id="${slotId}">
              <div class="photo-live" style="display:none">
                <img src="" alt="${escapeHtml(art.photoCaption || art.headline)}" />
              </div>
              <div class="photo-placeholder">
                <div class="ph-frame">
                  <strong>${escapeHtml(ui.photoPlaceholderBadge)}</strong>
                  <p>${escapeHtml(art.photoCaption || art.headline)}</p>
                  <p class="ph-path">Zieldatei: <code>img/${slotId}.jpg</code></p>
                </div>
                <div class="prompt-box">
                  <div class="prompt-label">${escapeHtml(ui.nanoBananaPromptLabel)}</div>
                  <code>${escapeHtml(prompt)}</code>
                </div>
              </div>
              <figcaption><em>${escapeHtml(art.photoCaption || art.headline)}</em> · <span class="ai-tag">${escapeHtml(
            ui.aiGeneratedCredit
          )}</span></figcaption>
            </figure>`;
        }

        const parasHtml = art.paragraphs
          .map(
            (p, i) =>
              `<p>${i === 0 ? `<strong class="dateline">${escapeHtml(art.location)} —</strong> ` : ''}${escapeHtml(i === 0 ? stripLeadingDateline(p) : p)}</p>`
          )
          .join('\n');
        const seo = getArticleSeo(art, rubric.title, edition.lang);
        const readingMinutes = estimateReadingMinutes(art, edition.lang);
        const canonicalArticleUrl = getArticlePublicHttpsUrl(
          art.id,
          edition.lang,
          currentIssueSlug,
          SITE_BASE_URL
        );
        const articlePageHref = getArticlePageHref(
          art.id,
          edition.lang,
          archiveLinkContext,
          currentIssueSlug
        );
        const shareLinks = buildArticleShareLinks(canonicalArticleUrl, art.headline, ui.mastheadTitle);

        return `
            <article id="${escapeHtml(seo.anchorId)}" class="article${art.spanTwoColumns ? ' span-2' : ''}" itemscope itemtype="https://schema.org/NewsArticle" data-searchable-article="true" data-article-id="${escapeHtml(
          art.id
        )}" data-article-read="false" data-reading-time-text="${escapeHtml(
          readerLabels.readingTimeLabel(readingMinutes)
        )}" data-rubric-title="${escapeHtml(
          rubric.title
        )}" data-meta-title="${escapeHtml(
          seo.metaTitle
        )}" data-meta-description="${escapeHtml(seo.metaDescription)}">
              <meta itemprop="headline" content="${escapeHtml(seo.metaTitle)}" />
              <meta itemprop="description" content="${escapeHtml(seo.metaDescription)}" />
              <meta itemprop="articleSection" content="${escapeHtml(rubric.title)}" />
              <meta itemprop="inLanguage" content="${langMeta.htmlLang}" />
              <meta itemprop="datePublished" content="${CURRENT_ISSUE_ISO_DATE}" />
              <meta itemprop="author" content="${escapeHtml(art.byline)}" />
              <div class="article-meta"><span class="kicker">${escapeHtml(art.kicker)}</span> <span aria-hidden="true">·</span> <span data-article-location="true">${escapeHtml(
          art.location
        )}</span> <span aria-hidden="true">·</span> <span data-article-byline="true">${escapeHtml(art.byline)}</span> <span aria-hidden="true">·</span> <span class="reading-time" data-reading-time="true">${escapeHtml(
          readerLabels.readingTimeLabel(readingMinutes)
        )}</span><span class="article-speech-controls no-print" data-speech-controls="true"><button type="button" class="speech-btn" data-speech-toggle="${escapeHtml(
          art.id
        )}" data-speech-state="idle" aria-pressed="false" aria-label="${escapeHtml(
          speechLabels.readArticleAria(art.headline)
        )}">▶ ${escapeHtml(speechLabels.listenLabel)}</button><button type="button" class="speech-stop-btn" data-speech-stop="${escapeHtml(
          art.id
        )}" aria-label="${escapeHtml(`${speechLabels.stopLabel}: ${art.headline}`)}" hidden>■ ${escapeHtml(
          speechLabels.stopLabel
        )}</button></span><button type="button" class="bookmark-btn no-print" data-bookmark-toggle="${escapeHtml(
          art.id
        )}" data-bookmarked="false" aria-pressed="false" aria-label="${escapeHtml(
          bookmarkLabels.bookmarkArticleAria(art.headline, false)
        )}"><svg class="bm-ico" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg><span data-bookmark-label="true">${escapeHtml(
          bookmarkLabels.bookmarkLabel
        )}</span></button><button type="button" class="focus-open-btn no-print" data-focus-open-btn="${escapeHtml(
          art.id
        )}" aria-label="${escapeHtml(focusLabels.openFocusAria(art.headline))}"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span>${escapeHtml(
          focusLabels.openFocusButtonLabel
        )}</span></button><button type="button" class="read-badge-btn no-print" data-read-badge-btn="${escapeHtml(
          art.id
        )}" aria-pressed="false" aria-label="${escapeHtml(
          focusLabels.markUnreadAria(art.headline)
        )}" hidden>✓ <span>${escapeHtml(focusLabels.readBadgeLabel)}</span></button></div>
              <h3 itemprop="name">${escapeHtml(art.headline)}</h3>
              ${art.subheadline ? `<p class="subhead">${escapeHtml(art.subheadline)}</p>` : ''}
              ${photoHtml}
              ${art.pullQuote ? `<blockquote class="pullquote">${escapeHtml(art.pullQuote)}</blockquote>` : ''}
              <div class="article-body${art.spanTwoColumns ? ' two-col-text' : ''}" itemprop="articleBody">${parasHtml}</div>
              <div class="article-share-bar no-print" aria-label="${escapeHtml(readerLabels.shareLabel)}">
                <a class="article-permalink-link" data-article-page-link="true" href="${escapeHtml(
          articlePageHref
        )}">${escapeHtml(articlePageLabels.articlePageLinkLabel)} ↗</a>
                <span class="nav-sep" aria-hidden="true">·</span>
                <span class="share-label">${escapeHtml(readerLabels.shareLabel)}</span>
                <button type="button" class="share-copy-btn" data-copy-article-url="${escapeHtml(
          canonicalArticleUrl
        )}" data-copy-default="${escapeHtml(readerLabels.copyLinkLabel)}" data-copy-done="${escapeHtml(
          readerLabels.copiedLabel
        )}">${escapeHtml(readerLabels.copyLinkLabel)}</button>
                <span class="nav-sep" aria-hidden="true">·</span>
                <a href="${escapeHtml(shareLinks.whatsapp)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          readerLabels.whatsappLabel
        )}</a>
                <span class="nav-sep" aria-hidden="true">·</span>
                <a href="${escapeHtml(shareLinks.x)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          readerLabels.xLabel
        )}</a>
                <span class="nav-sep" aria-hidden="true">·</span>
                <a href="${escapeHtml(shareLinks.email)}">${escapeHtml(readerLabels.emailLabel)}</a>
              </div>
            </article>`;
      };

      const topArticlesHtml = rubric.articles.slice(0, 2).map(renderArticleHtml).join('\n');
      const bottomArticlesHtml = rubric.articles.slice(2).map(renderArticleHtml).join('\n');

      let videoHtml = '';
      if (rubric.includeVideoPlaceholder && normalizedVideo) {
        const mediaEmbedHtml =
          normalizedVideo.kind === 'video'
            ? `<video src="${escapeHtml(normalizedVideo.src)}" controls playsinline preload="metadata"></video>`
            : `<div class="video-consent-gate" data-video-embed-src="${escapeHtml(
                normalizedVideo.src
              )}" data-video-title="${escapeHtml(ui.videoHeading)}">
                <strong>${escapeHtml(privacyCopy.videoGateTitle)}</strong>
                <p>${escapeHtml(privacyCopy.videoGateBody)}</p>
                <div class="video-consent-actions no-print">
                  <button type="button" class="consent-btn consent-btn-dark" data-allow-external-media="true">${escapeHtml(
                    privacyCopy.videoGateAllowButton
                  )}</button>
                  <button type="button" class="consent-btn consent-btn-light" data-open-consent="true">${escapeHtml(
                    privacyCopy.cookieSettingsButton
                  )}</button>
                </div>
              </div>`;

        videoHtml = `
          <section class="video-slot" data-video-slot="true" aria-label="${escapeHtml(ui.videoHeading)}">
            <div class="video-live">${mediaEmbedHtml}</div>
          </section>`;
      } else if (rubric.includeVideoPlaceholder && !stripUnfilledPlaceholders) {
        hasDraftVideoPlaceholder = true;
        videoHtml = `
          <section class="video-slot" data-video-slot="true" aria-label="${escapeHtml(ui.videoHeading)}">
            <div class="video-live" style="display:none"></div>
            <div class="video-placeholder">
              <strong>16:9 · Video-Platzhalter</strong>
            </div>
          </section>`;
      }

      const mediaSatireRowHtml =
        rIdx === 0
          ? `
          <div class="media-satire-row${videoHtml ? '' : ' is-cartoon-only'}">
            ${videoHtml}
            ${cartoonHtml}
          </div>`
          : videoHtml;

      return `
        <section id="${rubric.id}" class="rubric">
          <div class="rubric-head">
            <div>
              <h2>${escapeHtml(rubric.title)}</h2>
              <p class="rubric-sub">${escapeHtml(rubric.subtitle)}</p>
            </div>
            <span class="meta-mono">${escapeHtml(rubric.editionPage)}</span>
          </div>
          <div class="rubric-weather">
            <div><strong>${escapeHtml(ui.forecastLabel)} · ${escapeHtml(rubric.weather.regionName)}</strong><p>${escapeHtml(
        rubric.weather.summary
      )}</p></div>
            <div class="wday-grid">${weatherDaysHtml}</div>
          </div>
          <div class="broadsheet-grid broadsheet-top">
            ${topArticlesHtml}
          </div>
          ${rIdx === 0 ? marketsHtml : ''}
          <div class="broadsheet-grid broadsheet-bottom">
            ${bottomArticlesHtml}
          </div>
          ${mediaSatireRowHtml}
        </section>${rIdx === 3 ? `\n        ${buildConsentAdSlotHtml(edition.lang, 'editionMid')}` : ''}`;
    })
    .join('\n');

  const rubricLabelsForLang = ARCHIVE_RUBRIC_LABELS[edition.lang];
  const uniqueArchiveDates = Array.from(
    new Set(archivedIssues.map((i) => getIssueIsoDate(i)).filter(Boolean))
  ).sort((a, b) => b.localeCompare(a));

  const archiveDateOptionsHtml = uniqueArchiveDates
    .map(
      (iso) =>
        `<option value="${escapeHtml(iso)}">${escapeHtml(formatIsoDateForDisplay(iso, edition.lang))}</option>`
    )
    .join('\n            ');

  const archiveRubricOptionsHtml = ARCHIVE_RUBRIC_IDS.map(
    (rId) => `<option value="${rId}">${escapeHtml(rubricLabelsForLang[rId])}</option>`
  ).join('\n            ');

  const archiveClientIndex = archivedIssues.map((issue) => {
    const summary = getLocalizedIssueSummary(issue, edition.lang);
    const isoDate = getIssueIsoDate(issue);
    const availableLangs = LANGUAGES.filter((l) => issue.languages.includes(l.code));
    const primaryLang: LangCode = issue.languages.includes(edition.lang)
      ? edition.lang
      : (availableLangs[0]?.code ?? 'de');
    const primaryHrefBase = resolveIssueHref(issue.slug, primaryLang, archiveLinkContext, currentIssueSlug);
    return {
      slug: issue.slug,
      issueNumber: issue.issueNumber,
      issueLabel: summary.issueLabel,
      dateLine: summary.dateLine,
      isoDate,
      displayDate: formatIsoDateForDisplay(isoDate, edition.lang),
      leadHeadline: summary.leadHeadline,
      hrefBase: primaryHrefBase,
      rubricHeadlines: summary.rubricHeadlines ?? {},
    };
  });

  const archiveRowsHtml = archivedIssues
    .map((issue) => {
      const summary = getLocalizedIssueSummary(issue, edition.lang);
      const isoDate = getIssueIsoDate(issue);
      const isCurrent = isCurrentPublishedIssue(issue, currentIssueNumber);
      const availableLangs = LANGUAGES.filter((l) => issue.languages.includes(l.code));
      const primaryLang: LangCode = issue.languages.includes(edition.lang)
        ? edition.lang
        : (availableLangs[0]?.code ?? 'de');
      const primaryHref = resolveIssueHref(issue.slug, primaryLang, archiveLinkContext, currentIssueSlug);

      const langChipsHtml = availableLangs
        .map((l) => {
          const isActiveLang = l.code === edition.lang;
          const href = resolveIssueHref(issue.slug, l.code, archiveLinkContext, currentIssueSlug);
          return `<a href="${href}" data-archive-lang-link="true" data-base-href="${href}" hreflang="${l.htmlLang}" class="archive-lang-link${
            isActiveLang ? ' is-active' : ''
          }"${isCurrent && isActiveLang ? ' aria-current="page"' : ''}><img src="${getFlagImagePath(
            l.code
          )}" alt="" class="archive-flag-img" width="16" height="11" /><span>${escapeHtml(l.nativeLabel)}</span></a>`;
        })
        .join('\n              ');

      return `
        <article class="archive-item" data-archive-slug="${escapeHtml(issue.slug)}" data-archive-date="${escapeHtml(isoDate)}">
          <div class="archive-item-meta">
            <div class="archive-item-meta-left">
              <span class="archive-issue-num">${escapeHtml(summary.issueLabel)}</span>
              <span class="nav-sep" aria-hidden="true">·</span>
              <span class="meta-mono">${escapeHtml(summary.dateLine)}</span>
            </div>
            ${isCurrent ? `<span class="archive-current-tag">${escapeHtml(archiveLabels.currentBadge)}</span>` : ''}
          </div>
          <h3 class="archive-item-title"><a data-archive-primary-link="true" data-base-href="${primaryHref}" href="${primaryHref}">${escapeHtml(summary.leadHeadline)}</a></h3>
          <div class="archive-matches" data-archive-matches="true" style="display:none"></div>
          <div class="archive-lang-row no-print">
            <span class="archive-lang-label">${escapeHtml(archiveLabels.languagesLabel)}:</span>
            ${langChipsHtml}
          </div>
        </article>`;
    })
    .join('\n');

  const archiveSectionHtml = `
    <section id="archiv" class="archive-section is-collapsed" data-collapsible-widget="archive" aria-labelledby="archiv-heading">
      <div class="archive-head">
        <div>
          <h2 id="archiv-heading">${escapeHtml(archiveLabels.heading)}</h2>
          <p class="archive-sub">${escapeHtml(archiveLabels.subheading)}</p>
        </div>
        <div class="archive-head-right">
          <span class="meta-mono" data-archive-count="true">${escapeHtml(archiveLabels.issueCountLabel(archivedIssues.length))}</span>
          <a href="${resolveArchiveOverviewHref(archiveLinkContext, edition.lang)}" class="archive-all-link no-print">${escapeHtml(
    archiveLabels.allArchiveLink
  )} →</a>
          <button type="button" class="ta-collapse-btn no-print" data-collapsible-toggle="archive" data-testid="archive-toggle" aria-expanded="false" aria-controls="archive-collapsible-body"><span data-collapsible-label="archive">${escapeHtml(collapseLabels.expandLabel)}</span><span class="ta-collapse-chevron" aria-hidden="true">▾</span></button>
        </div>
      </div>
      <div id="archive-collapsible-body" data-collapsible-body="archive" data-testid="archive-body" hidden>
        <div class="archive-filter-bar no-print" role="search" aria-label="${escapeHtml(archiveLabels.searchLabel)}">
          <div class="archive-filter-field">
            <label for="static-archive-search">${escapeHtml(archiveLabels.searchLabel)}</label>
            <input id="static-archive-search" type="search" data-archive-search="true" placeholder="${escapeHtml(archiveLabels.searchPlaceholder)}" />
          </div>
          <div class="archive-filter-field">
            <label for="static-archive-date">${escapeHtml(archiveLabels.dateFilterLabel)}</label>
            <select id="static-archive-date" data-archive-date-filter="true">
              <option value="">${escapeHtml(archiveLabels.allDatesOption)}</option>
              ${archiveDateOptionsHtml}
            </select>
          </div>
          <div class="archive-filter-field">
            <label for="static-archive-rubric">${escapeHtml(archiveLabels.rubricFilterLabel)}</label>
            <select id="static-archive-rubric" data-archive-rubric-filter="true">
              <option value="">${escapeHtml(archiveLabels.allRubricsOption)}</option>
              ${archiveRubricOptionsHtml}
            </select>
          </div>
          <button type="button" class="archive-filter-reset" data-archive-reset="true" style="display:none">${escapeHtml(archiveLabels.resetFiltersLabel)}</button>
        </div>
        <div class="archive-list">
          ${archiveRowsHtml}
          <div class="archive-empty" data-archive-empty="true" style="display:none">
            <h3>${escapeHtml(archiveLabels.noResultsHeading)}</h3>
            <p>${escapeHtml(archiveLabels.noResultsBody)}</p>
            <button type="button" class="archive-filter-reset" data-archive-reset="true">${escapeHtml(archiveLabels.resetFiltersLabel)}</button>
          </div>
        </div>
      </div>
    </section>`;

  const privacyClausesHtml = privacyCopy.clauses
    .map(
      (clause) => `
        <div class="privacy-col">
          <h3>${escapeHtml(clause.title)}</h3>
          <p>${escapeHtml(clause.body)}</p>
        </div>`
    )
    .join('\n');

  const privacySectionHtml = `
    <section id="datenschutz" class="privacy-section" aria-labelledby="datenschutz-heading">
      <div class="privacy-head">
        <div>
          <h2 id="datenschutz-heading">${escapeHtml(privacyCopy.sectionHeading)}</h2>
          <p class="privacy-sub">${escapeHtml(privacyCopy.sectionSubtitle)}</p>
        </div>
        <button type="button" class="cookie-settings-btn no-print" data-open-consent="true">${escapeHtml(
          privacyCopy.cookieSettingsButton
        )}</button>
      </div>
      <div class="consent-status-bar no-print">
        <div>
          <span class="consent-status-label">${escapeHtml(privacyCopy.statusLabel)}:</span>
          <strong data-consent-status="true">${escapeHtml(privacyCopy.statusNotSet)}</strong>
        </div>
        <button type="button" class="cookie-link-btn" data-open-consent="true">${escapeHtml(
          privacyCopy.cookieSettingsButton
        )}</button>
      </div>
      <div class="privacy-grid">
        ${privacyClausesHtml}
      </div>
    </section>`;

  const consentBannerAndModalHtml = `
  <aside class="consent-banner no-print" data-consent-banner="true" role="region" aria-label="${escapeHtml(
    privacyCopy.bannerKicker
  )}" style="display:none">
    <div class="consent-banner-inner">
      <div class="consent-banner-copy">
        <div class="consent-kicker">
          <span>${escapeHtml(privacyCopy.bannerKicker)}</span>
          <span aria-hidden="true">·</span>
          <a href="#datenschutz">${escapeHtml(privacyCopy.privacyLinkLabel)}</a>
          <span aria-hidden="true">·</span>
          <a href="#impressum">${escapeHtml(privacyCopy.impressumLinkLabel)}</a>
        </div>
        <div class="consent-title">${escapeHtml(privacyCopy.bannerTitle)}</div>
        <p class="consent-desc">${escapeHtml(privacyCopy.bannerBody)}</p>
      </div>
      <div class="consent-actions">
        <button type="button" class="consent-btn consent-btn-light" data-consent-action="necessary">${escapeHtml(
          privacyCopy.necessaryOnlyButton
        )}</button>
        <button type="button" class="consent-btn consent-btn-outline" data-open-consent="true">${escapeHtml(
          privacyCopy.settingsButton
        )}</button>
        <button type="button" class="consent-btn consent-btn-dark" data-consent-action="all">${escapeHtml(
          privacyCopy.acceptAllButton
        )}</button>
      </div>
    </div>
  </aside>

  <div class="consent-modal-backdrop no-print" data-consent-modal="true" style="display:none">
    <div class="consent-modal" role="dialog" aria-modal="true" aria-labelledby="static-consent-modal-title">
      <div class="consent-modal-head">
        <div>
          <div class="consent-kicker">${escapeHtml(privacyCopy.bannerKicker)}</div>
          <h2 id="static-consent-modal-title">${escapeHtml(privacyCopy.modalTitle)}</h2>
        </div>
        <button type="button" class="consent-close-btn" data-close-consent="true" aria-label="${escapeHtml(
          privacyCopy.closeButton
        )}">×</button>
      </div>
      <div class="consent-modal-body">
        <p class="consent-desc">${escapeHtml(privacyCopy.modalIntro)}</p>
        <div class="consent-cat is-locked">
          <div class="consent-cat-row">
            <strong>${escapeHtml(privacyCopy.catNecessaryTitle)}</strong>
            <span class="meta-mono">${escapeHtml(privacyCopy.alwaysActiveLabel)}</span>
          </div>
          <p>${escapeHtml(privacyCopy.catNecessaryDesc)}</p>
        </div>
        <label class="consent-cat" for="static-consent-external-media">
          <div class="consent-cat-row">
            <strong>${escapeHtml(privacyCopy.catExternalMediaTitle)}</strong>
            <input id="static-consent-external-media" type="checkbox" />
          </div>
          <p>${escapeHtml(privacyCopy.catExternalMediaDesc)}</p>
        </label>
        <label class="consent-cat" for="static-consent-analytics-ads">
          <div class="consent-cat-row">
            <strong>${escapeHtml(privacyCopy.catAnalyticsAdsTitle)}</strong>
            <input id="static-consent-analytics-ads" type="checkbox" />
          </div>
          <p>${escapeHtml(privacyCopy.catAnalyticsAdsDesc)}</p>
        </label>
        <div class="consent-modal-foot">
          <div class="consent-modal-links">
            <a href="#datenschutz" data-close-consent="true">${escapeHtml(privacyCopy.privacyLinkLabel)}</a>
            <a href="#impressum" data-close-consent="true">${escapeHtml(privacyCopy.impressumLinkLabel)}</a>
          </div>
          <div class="consent-actions">
            <button type="button" class="consent-btn consent-btn-light" data-consent-action="necessary">${escapeHtml(
              privacyCopy.necessaryOnlyButton
            )}</button>
            <button type="button" class="consent-btn consent-btn-accent" data-consent-action="save">${escapeHtml(
              privacyCopy.saveSelectionButton
            )}</button>
            <button type="button" class="consent-btn consent-btn-dark" data-consent-action="all">${escapeHtml(
              privacyCopy.acceptAllButton
            )}</button>
          </div>
        </div>
      </div>
    </div>
  </div>`;

  const serializedImages = JSON.stringify(httpsSharedImages).replace(/</g, '\\u003c');
  const serializedVideo = JSON.stringify(normalizedStaticVideoUrl || '').replace(/</g, '\\u003c');
  const serializedConsentText = JSON.stringify({
    notSet: privacyCopy.statusNotSet,
    necessaryOnly: privacyCopy.statusNecessaryOnly,
    allAccepted: privacyCopy.statusAllAccepted,
    custom: privacyCopy.statusCustom,
    videoGateTitle: privacyCopy.videoGateTitle,
    videoGateBody: privacyCopy.videoGateBody,
    videoGateAllowButton: privacyCopy.videoGateAllowButton,
    cookieSettingsButton: privacyCopy.cookieSettingsButton,
    videoHeading: ui.videoHeading,
  }).replace(/</g, '\\u003c');
  const serializedArchiveIndex = JSON.stringify(archiveClientIndex).replace(/</g, '\\u003c');
  const serializedArchiveRubrics = JSON.stringify(rubricLabelsForLang).replace(/</g, '\\u003c');
  const serializedArchiveUi = JSON.stringify({
    totalLabel: archiveLabels.issueCountLabel(archivedIssues.length),
    filteredSample: archiveLabels.filteredCountLabel(0, archivedIssues.length),
    matchingArticlesHeading: archiveLabels.matchingArticlesHeading,
    rubricPrefix: archiveLabels.rubricArticlesHeading('__RUBRIC__'),
  }).replace(/</g, '\\u003c');
  const serializedReaderUi = JSON.stringify({
    totalLabel: readerLabels.matchCountLabel(totalArticlesCount, totalArticlesCount),
    filteredTemplate: readerLabels.matchCountLabel(0, totalArticlesCount).replace('0', '__V__'),
    totalCount: totalArticlesCount,
    noMatchHeading: readerLabels.noMatchHeading,
    noMatchBody: readerLabels.noMatchBody,
    resetSearchLabel: readerLabels.resetSearchLabel,
    sectionIds: [...edition.rubrics.map((r) => r.id), 'servicebox', 'archiv', 'impressum'],
  }).replace(/</g, '\\u003c');
  const serializedBookmarksUi = JSON.stringify({
    storageKey: BOOKMARKS_STORAGE_KEY,
    issueSlug: currentIssueSlug,
    bookmarkLabel: bookmarkLabels.bookmarkLabel,
    bookmarkedLabel: bookmarkLabels.bookmarkedLabel,
    filterOnlyLabel: bookmarkLabels.filterOnlyLabel,
    showAllLabel: bookmarkLabels.showAllLabel,
    removeLabel: bookmarkLabels.removeLabel,
    emptyFilterHeading: bookmarkLabels.emptyFilterHeading,
    emptyFilterBody: bookmarkLabels.emptyFilterBody,
    savedOneLabel: bookmarkLabels.savedCountLabel(1),
    savedManyTemplate: bookmarkLabels.savedCountLabel(99).replace('99', '__N__'),
    savedZeroLabel: bookmarkLabels.savedCountLabel(0),
  }).replace(/</g, '\\u003c');
  const myThLabels = MY_THAILAND_LABELS[edition.lang];
  const serializedMyThailandUi = JSON.stringify({
    storageKey: MY_THAILAND_STORAGE_KEY,
    validRubrics: VALID_RUBRIC_IDS,
    totalRubrics: edition.rubrics.length,
    rubricTitles: edition.rubrics.reduce<Record<string, string>>((acc, r) => {
      acc[r.id] = r.title;
      return acc;
    }, {}),
    applyFilterLabel: myThLabels.applyFilterLabel,
    showAllLabel: myThLabels.showAllLabel,
    selectedTemplate: myThLabels
      .selectedCountLabel(111, 222)
      .replace('111', '__S__')
      .replace('222', '__T__'),
    activeSummaryTemplate: myThLabels
      .activeSummaryLabel(111, 222)
      .replace('111', '__S__')
      .replace('222', '__T__'),
  }).replace(/</g, '\\u003c');
  const serializedFocusUi = JSON.stringify({
    storageKey: READ_ARTICLES_STORAGE_KEY,
    issueSlug: currentIssueSlug,
    totalCount: totalArticlesCount,
    progressTemplate: focusLabels
      .toolbarProgressLabel(1111, 2222)
      .replace('1111', '__R__')
      .replace('2222', '__T__'),
    articlePositionTemplate: focusLabels
      .articleCounterLabel(1111, 2222)
      .replace('1111', '__I__')
      .replace('2222', '__T__'),
    continueUnreadLabel: focusLabels.toolbarOpenFocusTitle,
    allReadLabel: focusLabels.allReadMessage,
    markReadLabel: focusLabels.markReadLabel,
    markUnreadLabel: focusLabels.markedReadLabel,
    readBadgeLabel: focusLabels.readBadgeLabel,
    prevArticleLabel: focusLabels.prevArticleLabel,
    nextArticleLabel: focusLabels.nextArticleLabel,
    jumpToPaperLabel: focusLabels.jumpToPaperLabel,
    closeLabel: focusLabels.closeLabel,
    shortcutsHint: focusLabels.keyboardHint,
    shareLabel: readerLabels.shareLabel,
    copyLinkLabel: readerLabels.copyLinkLabel,
    copiedLabel: readerLabels.copiedLabel,
    whatsappLabel: readerLabels.whatsappLabel,
    xLabel: readerLabels.xLabel,
    emailLabel: readerLabels.emailLabel,
  }).replace(/</g, '\\u003c');
  const serializedSpeechUi = JSON.stringify({
    langTag: SPEECH_LANG_TAGS[edition.lang],
    langCode: edition.lang,
    listenLabel: speechLabels.listenLabel,
    pauseLabel: speechLabels.pauseLabel,
    resumeLabel: speechLabels.resumeLabel,
    stopLabel: speechLabels.stopLabel,
  }).replace(/</g, '\\u003c');

  const mapLabels = THAILAND_MAP_UI_LABELS[edition.lang];
  const mapRegions = buildThailandMapRegions(edition);
  const initialMapRegion = resolveMapRegion(mapRegions, 'bangkok');
  const serializedMapPayload = JSON.stringify({
    regions: mapRegions.map((r) => ({
      rubricId: r.rubricId,
      title: r.title,
      shortLabel: r.shortLabel,
      subtitle: r.subtitle,
      editionPage: r.editionPage,
      currentC: r.currentC,
      weatherSummary: r.weatherSummary,
      days: r.days,
      articleCount: r.articleCount,
      articleCountText: mapLabels.articleCountLabel(r.articleCount),
      jumpText: mapLabels.jumpToRubricLabel(r.shortLabel),
      articles: r.articles.map((a) => ({
        id: a.id,
        anchorId: a.anchorId,
        kicker: a.kicker,
        location: a.location,
        headline: a.headline,
        readingTimeText: readerLabels.readingTimeLabel(a.readingMinutes),
      })),
    })),
    rainChanceShort: mapLabels.rainChanceShort,
    initialRegionId: initialMapRegion.rubricId,
  }).replace(/</g, '\\u003c');

  const staticMapTabsHtml = mapRegions
    .map((region) => {
      const isActive = region.rubricId === initialMapRegion.rubricId;
      return `<button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" class="th-map-tab${
        isActive ? ' is-active' : ''
      }" data-map-region-tab="${region.rubricId}"><span>${escapeHtml(region.shortLabel)}</span><span class="th-map-tab-temp">${
        region.currentC
      }°</span></button>`;
    })
    .join('');

  const staticMapIslandsHtml = (
    Object.entries(THAILAND_ISLAND_PATHS) as Array<['phuket' | 'koh-samui' | 'koh-chang', string]>
  )
    .map(
      ([islandId, d]) =>
        `<path d="${d}" class="th-map-land" data-map-island="${islandId}" stroke-width="1.2" />`
    )
    .join('');

  const staticMapPinsHtml = mapRegions
    .filter((region) => region.pin !== null)
    .map((region) => {
      const pin = region.pin!;
      const isActive = region.rubricId === initialMapRegion.rubricId;
      return `<g transform="translate(${pin.x}, ${pin.y})" role="button" tabindex="0" aria-label="${escapeHtml(
        `${region.title} — ${region.currentC}°C`
      )}" aria-pressed="${isActive ? 'true' : 'false'}" class="th-map-pin${
        isActive ? ' is-active' : ''
      }" data-map-pin="${region.rubricId}"><circle cx="0" cy="0" r="15" fill="transparent" /><circle cx="0" cy="0" r="10.5" fill="none" class="th-map-pin-halo" stroke-width="1.5" /><circle cx="0" cy="0" r="${
        isActive ? '5.8' : '4.4'
      }" class="th-map-pin-dot" stroke-width="1.6" /><text x="${pin.labelDx}" y="${
        pin.labelDy
      }" text-anchor="${pin.labelAnchor}" font-size="${
        isActive ? '11' : '10.2'
      }" font-weight="${
        isActive ? '700' : '600'
      }" font-family="'Public Sans','Noto Sans Thai','Noto Sans SC',system-ui,sans-serif" class="th-map-pin-label">${escapeHtml(
        `${region.shortLabel} ${region.currentC}°`
      )}</text></g>`;
    })
    .join('');

  const staticMapInitialDaysHtml = initialMapRegion.days
    .map(
      (day) => `<div class="th-map-day"><div class="th-map-day-top"><strong>${escapeHtml(
        day.dayLabel
      )}</strong><span class="th-map-day-temp">${day.highC}° / ${
        day.lowC
      }°</span></div><div class="th-map-day-sub"><span>${escapeHtml(
        day.conditionText
      )}</span><span class="th-map-day-rain">${escapeHtml(mapLabels.rainChanceShort)} ${
        day.rainPct
      }%</span></div></div>`
    )
    .join('');

  const staticMapInitialArticlesHtml = initialMapRegion.articles
    .map(
      (art) => `<li class="th-map-art-item"><div class="th-map-art-meta"><span class="th-map-art-kicker">${escapeHtml(
        art.kicker
      )}</span><span>·</span><span>${escapeHtml(art.location)}</span><span>·</span><span class="meta-mono">${escapeHtml(
        readerLabels.readingTimeLabel(art.readingMinutes)
      )}</span></div><a href="#${escapeHtml(art.anchorId)}" class="th-map-art-link" data-map-jump-link="true">${escapeHtml(
        art.headline
      )}</a></li>`
    )
    .join('');
  const briefingLabels = BRIEFING_UI_LABELS[edition.lang];
  const dailyBriefingItems = buildDailyBriefingItems(edition);
  const allEditionAudioItems = buildAllEditionAudioItems(edition);
  const initialBriefingApproxMin = estimateQueueMinutes(dailyBriefingItems, 'briefing', 1);
  const initialBriefingTrack = dailyBriefingItems[0];

  const serializedBriefingData = JSON.stringify({
    storageKey: SPEECH_RATE_STORAGE_KEY,
    presets: [...BRIEFING_PLAYBACK_RATES],
    labels: {
      toolbarButtonLabel: briefingLabels.toolbarButtonLabel,
      playQueueLabel: briefingLabels.playQueueLabel,
      playBriefingLabel: briefingLabels.playBriefingLabel,
      pauseLabel: briefingLabels.pauseLabel,
      resumeLabel: briefingLabels.resumeLabel,
      stopLabel: briefingLabels.stopLabel,
      prevTrackLabel: briefingLabels.prevTrackLabel,
      nextTrackLabel: briefingLabels.nextTrackLabel,
      speedLabel: briefingLabels.speedLabel,
      decreaseSpeedLabel: briefingLabels.decreaseSpeedLabel,
      increaseSpeedLabel: briefingLabels.increaseSpeedLabel,
      cycleSpeedLabel: briefingLabels.cycleSpeedLabel,
      speedResetLabel: briefingLabels.speedResetLabel,
      waveformAriaLabel: briefingLabels.waveformAriaLabel,
      readyStatusLabel: briefingLabels.readyStatusLabel,
      playingStatusLabel: briefingLabels.playingStatusLabel,
      pausedStatusLabel: briefingLabels.pausedStatusLabel,
      playFromHereLabel: briefingLabels.playFromHereLabel,
      readArticleLabel: briefingLabels.readArticleLabel,
      openDrawerLabel: briefingLabels.openDrawerLabel,
      emptyBookmarksHeading: briefingLabels.emptyBookmarksHeading,
      emptyBookmarksBody: briefingLabels.emptyBookmarksBody,
      modeBriefingTemplate: briefingLabels.modeBriefingLabel(999).replace('999', '__N__'),
      modeBookmarksTemplate: briefingLabels.modeBookmarksLabel(999).replace('999', '__N__'),
      modeEditionTemplate: briefingLabels.modeEditionLabel(999).replace('999', '__N__'),
      trackProgressTemplate: briefingLabels
        .trackProgressLabel(111, 222)
        .replace('111', '__C__')
        .replace('222', '__T__'),
      durationOneLabel: briefingLabels.durationApproxLabel(1),
      durationManyTemplate: briefingLabels.durationApproxLabel(999).replace('999', '__M__'),
    },
    briefingItems: dailyBriefingItems.map((item) => ({
      id: item.id,
      anchorId: item.anchorId,
      rubricTitle: item.rubricTitle,
      location: item.location,
      headline: item.headline,
      summary: item.summary,
      briefingSpeechText: item.briefingSpeechText,
      readingMinutes: item.readingMinutes,
      readingTimeText: readerLabels.readingTimeLabel(item.readingMinutes),
    })),
    editionItems: allEditionAudioItems.map((item) => ({
      id: item.id,
      anchorId: item.anchorId,
      rubricTitle: item.rubricTitle,
      headline: item.headline,
      readingMinutes: item.readingMinutes,
      readingTimeText: readerLabels.readingTimeLabel(item.readingMinutes),
    })),
  }).replace(/</g, '\\u003c');

  const staticBriefingDigestHtml = dailyBriefingItems
    .map(
      (item, idx) => `<li class="briefing-card" data-briefing-item="${idx}" data-article-id="${escapeHtml(
        item.id
      )}" data-active-track="false"><div class="briefing-card-top"><span class="briefing-card-meta"><span class="briefing-num">${String(
        idx + 1
      ).padStart(2, '0')}</span><span class="briefing-rubric">${escapeHtml(
        item.rubricTitle
      )}</span></span><span class="meta-mono">${escapeHtml(
        item.location
      )}</span></div><h3 class="briefing-card-headline"><a href="#${escapeHtml(
        item.anchorId
      )}" data-briefing-jump-link="true">${escapeHtml(item.headline)}</a></h3><p class="briefing-card-sum">${escapeHtml(
        item.summary
      )}</p><div class="briefing-card-foot"><button type="button" class="briefing-item-play" data-briefing-play-item="${idx}">▶ ${escapeHtml(
        briefingLabels.playFromHereLabel
      )}</button><a href="#${escapeHtml(
        item.anchorId
      )}" class="briefing-card-read" data-briefing-jump-link="true">${escapeHtml(
        briefingLabels.readArticleLabel
      )} →</a></div></li>`
    )
    .join('');

  const staticBriefingRatesHtml = BRIEFING_PLAYBACK_RATES.map(
    (r) =>
      `<button type="button" class="briefing-rate-btn${r === 1 ? ' is-active' : ''}" data-briefing-rate="${r}" aria-pressed="${
        r === 1 ? 'true' : 'false'
      }">${formatPlaybackRate(r)}</button>`
  ).join('');

  const initialWaveBars = buildWaveformBars(initialBriefingTrack?.id ?? 'briefing-default', WAVEFORM_BAR_COUNT);
  const staticBriefingWaveformHtml = initialWaveBars
    .map((b) => {
      const mid = Math.round(((b.minScale + b.maxScale) / 2) * 100) / 100;
      return `<span class="briefing-wave-bar" style="--ta-wave-base:${b.baseScale};--ta-wave-min:${b.minScale};--ta-wave-mid:${mid};--ta-wave-max:${b.maxScale};--ta-wave-dur:${b.durationMs}ms;--ta-wave-delay:${b.delayMs}ms"></span>`;
    })
    .join('');

  const initialMiniWaveBars = buildWaveformBars(
    initialBriefingTrack?.id ?? 'briefing-default',
    MINI_WAVEFORM_BAR_COUNT
  );
  const staticBriefingMiniWaveHtml = initialMiniWaveBars
    .map((b) => {
      const mid = Math.round(((b.minScale + b.maxScale) / 2) * 100) / 100;
      return `<span class="briefing-mini-wave-bar" style="--ta-wave-base:${b.baseScale};--ta-wave-min:${b.minScale};--ta-wave-mid:${mid};--ta-wave-max:${b.maxScale};--ta-wave-dur:${b.durationMs}ms;--ta-wave-delay:${b.delayMs}ms"></span>`;
    })
    .join('');

  const floatingNavOptionsHtml = [
    ...edition.rubrics.map((r) => `<option value="${r.id}">${escapeHtml(r.title)}</option>`),
    `<option value="servicebox">${escapeHtml(readerLabels.serviceOptionLabel)}</option>`,
    `<option value="archiv">${escapeHtml(archiveLabels.heading)}</option>`,
    `<option value="impressum">${escapeHtml(ui.impressumHeading)}</option>`,
  ].join('');

  const canonicalPageUrl = resolvePublicHttpsUrl(
    `thailand-aktuell-${edition.lang}.html`,
    currentIssueSlug,
    SITE_BASE_URL
  );
  const hreflangLinksHtml = [
    ...LANGUAGES.map(
      (l) =>
        `  <link rel="alternate" hreflang="${l.htmlLang}" href="${escapeHtml(
          resolvePublicHttpsUrl(`thailand-aktuell-${l.code}.html`, currentIssueSlug, SITE_BASE_URL)
        )}" />`
    ),
    `  <link rel="alternate" hreflang="x-default" href="${escapeHtml(
      resolvePublicHttpsUrl('thailand-aktuell-de.html', currentIssueSlug, SITE_BASE_URL)
    )}" />`,
  ].join('\n');
  const rawLeadOgImage =
    sharedImages.photo_nat_cremation ||
    Object.values(sharedImages).find((v) => Boolean(v && v.trim())) ||
    STATIC_CARTOON_IMAGE_PATH;
  const leadOgImage = resolvePublicHttpsUrl(rawLeadOgImage, currentIssueSlug, SITE_BASE_URL);
  const serializedJsonLd = serializeJsonLd(
    buildEditionJsonLd(edition, sharedImages, {
      issueNumber: currentIssueNumber,
      issueSlug: currentIssueSlug,
      siteBaseUrl: SITE_BASE_URL,
      datePublished: CURRENT_ISSUE_ISO_DATE,
      pageUrl: canonicalPageUrl,
    })
  );

  return `<!doctype html>
<html lang="${langMeta.htmlLang}" data-edition-lang="${edition.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script>(function(){var h=location.hostname;var isLocal=!h||h==='localhost'||h==='127.0.0.1'||/^192\\.168\\.|^10\\./.test(h);if(!isLocal){if(location.protocol==='http:'){location.replace('https://'+location.host+location.pathname+location.search+location.hash);return;}var m=document.createElement('meta');m.httpEquiv='Content-Security-Policy';m.content='upgrade-insecure-requests';document.head.appendChild(m);}})();</script>
  <title>${escapeHtml(edition.metaTitle)}</title>
  <meta name="description" content="${escapeHtml(edition.metaDescription)}" />
  <link rel="canonical" href="${escapeHtml(canonicalPageUrl)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(ui.mastheadTitle)}" />
  <meta property="og:url" content="${escapeHtml(canonicalPageUrl)}" />
  <meta property="og:locale" content="${OG_LOCALES[edition.lang]}" />
  <meta property="og:title" content="${escapeHtml(edition.metaTitle)}" />
  <meta property="og:description" content="${escapeHtml(edition.metaDescription)}" />
  <meta property="og:image" content="${escapeHtml(leadOgImage)}" />
  <meta property="og:image:secure_url" content="${escapeHtml(leadOgImage)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(edition.metaTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(edition.metaDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(leadOgImage)}" />
${hreflangLinksHtml}
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(edition.metaTitle)} (RSS)" href="${escapeHtml(rssFeedHref)}" />
  <script type="application/ld+json">${serializedJsonLd}</script>
  <link rel="stylesheet" href="${escapeHtml(fontsHref)}" />
  ${buildPwaHeadTags(pwaAssetPrefix)}
  <script>
    (function(){try{var raw=localStorage.getItem(${JSON.stringify(READING_PREFS_STORAGE_KEY)});if(!raw)return;var p=JSON.parse(raw);if(p&& (p.theme==='paper'||p.theme==='sepia'||p.theme==='dark')){document.documentElement.setAttribute('data-reading-theme',p.theme);}if(p&&(p.fontSize==='sm'||p.fontSize==='md'||p.fontSize==='lg'||p.fontSize==='xl')){document.documentElement.setAttribute('data-reading-size',p.fontSize);}}catch(e){}})();
  </script>
  <style>
    :root { --paper:#F8F5EE; --tint:#EFECE3; --ink:#161412; --muted:#524B42; --rule:#CBC4B6; --accent:#8B1E24; --up:#185A37; --down:#8B1E24; }
    html[data-reading-theme="sepia"] { --paper:#F2E7D3; --tint:#E6D6BC; --ink:#2B2118; --muted:#5E4D3A; --rule:#C9B698; --accent:#8F261F; --up:#1F5A38; --down:#8F261F; }
    html[data-reading-theme="dark"] { --paper:#161513; --tint:#22201C; --ink:#ECE6DB; --muted:#ABA396; --rule:#3A352E; --accent:#E2746D; --up:#6CC897; --down:#E67871; color-scheme:dark; }
    * { box-sizing:border-box; }
    html, body { overflow-x:clip; }
    body { margin:0; background:var(--paper); color:var(--ink); font-family:'Source Serif 4','Noto Serif Thai','Noto Serif SC',Georgia,serif; line-height:1.65; transition:background-color .2s,color .2s; }
    html[data-reading-theme="dark"] .archive-return-primary, html[data-reading-theme="dark"] .archive-return-badge, html[data-reading-theme="dark"] .speech-btn.is-playing, html[data-reading-theme="dark"] .prefs-btn.is-active { background:#9F2930; color:#F8F5EE; border-color:#9F2930; }
    html[data-reading-theme="dark"] .edition-search-bar { background:var(--tint); }
    html[data-reading-theme="dark"] .speech-btn, html[data-reading-theme="dark"] .speech-stop-btn, html[data-reading-theme="dark"] .share-copy-btn, html[data-reading-theme="dark"] .article-share-bar a, html[data-reading-theme="dark"] .cartoon-box figcaption { color:var(--ink); }
    html[data-reading-theme="dark"] .speech-btn { background:var(--tint); border-color:var(--rule); }
    html[data-reading-theme="dark"] .article-share-bar, html[data-reading-theme="dark"] .market-row, html[data-reading-theme="dark"] .markets-banner h4.markets-sub-h4, html[data-reading-theme="dark"] .markets-note, html[data-reading-theme="dark"] .cartoon-box figcaption { border-color:var(--rule); }
    html[data-reading-theme="dark"] img { opacity:.94; }
    html[data-reading-size="sm"] .article-body, html[data-reading-size="sm"] .focus-article-body { font-size:13.5px; line-height:1.62; }
    html[data-reading-size="sm"] .subhead, html[data-reading-size="sm"] .focus-subhead { font-size:14px; }
    html[data-reading-size="lg"] .article-body, html[data-reading-size="lg"] .focus-article-body { font-size:17px; line-height:1.74; }
    html[data-reading-size="lg"] .subhead, html[data-reading-size="lg"] .focus-subhead { font-size:17px; }
    html[data-reading-size="lg"] .pullquote, html[data-reading-size="lg"] .focus-pullquote { font-size:20px; }
    html[data-reading-size="xl"] .article-body, html[data-reading-size="xl"] .focus-article-body { font-size:19.5px; line-height:1.78; }
    html[data-reading-size="xl"] .subhead, html[data-reading-size="xl"] .focus-subhead { font-size:19px; }
    html[data-reading-size="xl"] .pullquote, html[data-reading-size="xl"] .focus-pullquote { font-size:22px; }
    .page { max-width:1360px; margin:0 auto; padding:16px 24px 48px; }
    .flag-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding:10px 0; border-bottom:1px solid var(--rule); font-family:system-ui,sans-serif; font-size:12px; }
    .lang-dropdown { position:relative; display:inline-block; }
    .lang-dropdown-btn { display:inline-flex; align-items:center; gap:6px; padding:6px 10px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); cursor:pointer; transition:background .15s,border-color .15s; }
    .lang-dropdown-btn:hover, .lang-dropdown-btn[aria-expanded="true"] { background:var(--tint); border-color:var(--accent); }
    .lang-dropdown-chevron { width:12px; height:12px; color:var(--muted); flex-shrink:0; transition:transform .15s ease,color .15s ease; }
    .lang-dropdown-btn[aria-expanded="true"] .lang-dropdown-chevron { transform:rotate(180deg); color:var(--accent); }
    .lang-dropdown-menu { position:absolute; top:calc(100% + 5px); left:0; z-index:60; min-width:184px; padding:4px 0; border:1px solid var(--ink); background:var(--paper); box-shadow:0 10px 24px rgba(22,20,18,.18); }
    .lang-dropdown-menu[hidden] { display:none !important; }
    .flag-link { display:flex; align-items:center; justify-content:space-between; gap:10px; text-decoration:none; color:var(--muted); padding:7px 12px; border-left:2px solid transparent; transition:background .15s,color .15s; white-space:nowrap; }
    .flag-link-main { display:inline-flex; align-items:center; gap:8px; }
    .flag-link:hover { background:var(--tint); color:var(--ink); }
    .flag-link.is-active { border-left-color:var(--accent); background:var(--tint); color:var(--ink); font-weight:700; }
    .flag-check { color:var(--accent); font-size:12px; font-weight:700; line-height:1; }
    .flag-img { width:18px; height:12px; display:block; object-fit:cover; box-shadow:0 0 0 1px rgba(0,0,0,.15); flex-shrink:0; }
    .flag-img-trigger { width:20px; height:14px; }
    .bar-actions { display:flex; align-items:center; gap:8px; }
    .archive-return-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px 16px; padding:10px 14px; margin:12px 0 0; background:var(--tint); border:1px solid var(--rule); border-left:4px solid var(--accent); font-family:system-ui,-apple-system,sans-serif; font-size:12px; color:var(--ink); }
    .archive-return-bar[hidden] { display:none !important; }
    .archive-return-bar.is-footer-return { margin:28px 0 0; }
    .archive-return-info { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .archive-return-badge { display:inline-block; padding:2px 7px; background:var(--accent); color:var(--paper); font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; }
    .archive-return-meta { font-family:'IBM Plex Mono',ui-monospace,monospace; font-size:11px; color:var(--muted); }
    .archive-return-actions { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .archive-return-primary { display:inline-flex; align-items:center; gap:6px; padding:6px 12px; background:var(--accent); color:var(--paper); text-decoration:none; font-weight:700; font-size:12px; border:1px solid var(--accent); transition:background .15s; }
    .archive-return-primary:hover { background:#6E161B; color:var(--paper); }
    .archive-return-secondary { display:inline-flex; align-items:center; gap:6px; padding:6px 11px; background:var(--paper); color:var(--ink); text-decoration:none; font-weight:600; font-size:12px; border:1px solid var(--ink); transition:background .15s,color .15s; }
    .archive-return-secondary:hover { background:var(--ink); color:var(--paper); }
    .masthead { text-align:center; padding:20px 0 14px; border-bottom:3px solid var(--ink); }
    .masthead-meta { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); text-transform:uppercase; }
    .masthead-title-row { display:inline-flex; align-items:center; justify-content:center; gap:16px; max-width:100%; margin:8px 0 4px; }
    .masthead-emblem { width:58px; height:58px; border-radius:10px; flex-shrink:0; box-shadow:0 2px 6px rgba(22,20,18,.16); border:1px solid rgba(22,20,18,.14); }
    .masthead h1 { font-family:'Playfair Display',Georgia,serif; font-size:clamp(1.38rem,5.1vw,4.3rem); margin:0; letter-spacing:.04em; line-height:1; white-space:nowrap; }
    @media (max-width:600px) { .masthead-title-row { gap:10px; } .masthead-emblem { width:38px; height:38px; border-radius:8px; } .masthead h1 { letter-spacing:.025em; } }
    .masthead-sub { font-family:system-ui,sans-serif; font-size:11px; letter-spacing:.2em; color:var(--accent); font-weight:700; text-transform:uppercase; margin-top:6px; }
    .rubric-nav { display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:8px 12px; padding:10px 4px; border-bottom:1px solid var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; }
    .rubric-nav a { text-decoration:none; color:var(--ink); }
    .rubric-nav a:hover { color:var(--accent); text-decoration:underline; }
    .rubric-nav-map-btn { display:inline-flex; align-items:center; gap:4px; border:0; background:transparent; padding:0; font-family:inherit; font-size:inherit; font-weight:700; text-transform:uppercase; letter-spacing:inherit; color:var(--accent); cursor:pointer; }
    .rubric-nav-map-btn:hover, .rubric-nav-map-btn.is-drawer-open { text-decoration:underline; text-underline-offset:4px; }
    .nav-sep { color:#ADA596; font-weight:400; }
    .front-digest { margin:14px 0 0; padding:11px 16px 13px; background:var(--paper); border-top:2px solid var(--ink); border-bottom:1px solid var(--rule); }
    .front-digest-head { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:6px 12px; padding-bottom:8px; margin-bottom:10px; border-bottom:1px solid var(--rule); }
    .front-digest-head-left { display:flex; flex-wrap:wrap; align-items:baseline; gap:6px; }
    .front-digest-kicker { font-family:system-ui,sans-serif; font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.14em; color:var(--accent); }
    .front-digest-title { font-family:'Playfair Display',Georgia,serif; font-size:15.5px; font-weight:700; margin:0; color:var(--ink); }
    .front-digest-sub { font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); }
    .front-digest-grid { list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:1px; background:var(--rule); }
    .front-digest-item { background:var(--paper); min-width:0; }
    .front-digest-link { display:flex; flex-direction:column; gap:5px; height:100%; padding:9px 11px; text-decoration:none; color:var(--ink); transition:background-color .15s; }
    .front-digest-link:hover { background:var(--tint); }
    .front-digest-top { display:flex; align-items:center; gap:6px; font-family:system-ui,sans-serif; font-size:10px; min-width:0; }
    .front-digest-num { font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:700; color:var(--accent); flex-shrink:0; }
    .front-digest-rubric { font-weight:700; text-transform:uppercase; letter-spacing:.07em; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; min-width:0; flex:1; }
    .front-digest-min { font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); white-space:nowrap; flex-shrink:0; }
    .front-digest-headline { margin:0; font-family:'Playfair Display',Georgia,serif; font-size:13.5px; font-weight:700; line-height:1.32; color:var(--ink); display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
    .front-digest-link:hover .front-digest-headline { color:var(--accent); text-decoration:underline; text-underline-offset:2px; }
    .front-weather { padding:12px 16px; margin:14px 0 0; background:var(--tint); border-top:1px solid var(--ink); }
    .front-weather-head { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-bottom:8px; margin-bottom:10px; border-bottom:1px solid var(--rule); }
    .front-weather.is-collapsed .front-weather-head { border-bottom:0; margin-bottom:0; padding-bottom:0; }
    .front-weather-head-left { display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 10px; }
    .front-weather-head-right { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .front-weather-collapsed-summary { font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); font-variant-numeric:tabular-nums; }
    .front-weather-head h2 { font-family:'Playfair Display',Georgia,serif; font-size:16px; margin:0; }
    .front-weather-studio-cta { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border:1px solid rgba(139,30,36,0.5); background:var(--paper); color:var(--accent); font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-decoration:none; }
    .front-weather-studio-cta:hover { background:var(--accent); border-color:var(--accent); color:#F8F5EE; }
    .front-weather-grid { display:grid; grid-template-columns:repeat(6,1fr); gap:1px; background:var(--rule); }
    /* Live PM2.5 Air Quality & UV Index Strip (flush beneath front-weather) */
    .air-uv-strip { padding:10px 16px; margin:0 0 24px; background:var(--paper); border-top:1px solid var(--rule); border-bottom:1px solid var(--ink); scroll-margin-top:72px; }
    .air-uv-head { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px 12px; }
    .air-uv-head-left { display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 10px; min-width:0; }
    .air-uv-kicker { font-family:system-ui,sans-serif; font-size:10.5px; font-weight:800; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); white-space:nowrap; }
    .air-uv-summary-line { display:inline-flex; flex-wrap:wrap; align-items:baseline; gap:4px 8px; font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); font-variant-numeric:tabular-nums; }
    .air-uv-sep { color:var(--rule); }
    .air-uv-head-right { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .air-source-badge { font-family:'IBM Plex Mono',monospace; font-size:10px; padding:3px 7px; border:1px solid var(--rule); background:var(--tint); color:var(--muted); white-space:nowrap; }
    .air-source-badge.is-live { border-color:#185A37; color:#185A37; }
    .air-uv-body { margin-top:12px; padding-top:12px; border-top:1px solid var(--rule); }
    .air-uv-toolbar { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px 12px; margin-bottom:10px; }
    .air-uv-title { font-family:'Playfair Display',Georgia,serif; font-size:16px; margin:0; }
    .air-uv-sub { font-size:12px; color:var(--muted); margin:2px 0 0; }
    .air-uv-toolbar-actions { display:flex; flex-wrap:wrap; align-items:center; gap:10px; }
    .air-refresh-btn { padding:5px 11px; border:1px solid var(--ink); background:var(--ink); color:var(--paper); font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; cursor:pointer; }
    .air-refresh-btn:hover { background:var(--accent); border-color:var(--accent); color:#F8F5EE; }
    .air-refresh-btn:disabled { opacity:.55; cursor:wait; }
    .air-error-msg { margin:0 0 10px; padding:6px 10px; border:1px solid var(--accent); background:var(--tint); font-family:system-ui,sans-serif; font-size:11.5px; color:var(--accent); }
    .air-uv-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:1px; background:var(--rule); border:1px solid var(--rule); }
    .air-region-card { background:var(--paper); padding:10px 11px; display:flex; flex-direction:column; gap:8px; }
    .air-region-top { display:flex; align-items:center; justify-content:space-between; gap:6px; border-bottom:1px solid var(--rule); padding-bottom:6px; }
    .air-region-link, .air-region-name { font-family:'Playfair Display',Georgia,serif; font-size:13.5px; font-weight:700; color:var(--ink); text-decoration:none; }
    .air-region-link:hover { color:var(--accent); text-decoration:underline; }
    .air-aqi-pill { font-family:'IBM Plex Mono',monospace; font-size:10px; font-weight:700; padding:2px 5px; border:1px solid currentColor; white-space:nowrap; font-variant-numeric:tabular-nums; }
    .air-metric { display:flex; flex-direction:column; gap:3px; }
    .air-metric-row { display:flex; justify-content:space-between; align-items:baseline; gap:6px; font-size:11px; }
    .air-metric-label { font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--muted); }
    .air-metric-val { font-family:'IBM Plex Mono',monospace; font-size:11.5px; font-weight:700; font-variant-numeric:tabular-nums; }
    .air-bar-track { height:5px; width:100%; background:#E5DFD2; overflow:hidden; }
    .air-bar-fill { height:100%; transition:width .25s ease; }
    .air-tier-label { font-family:system-ui,sans-serif; font-size:10.5px; font-weight:600; }
    .air-advisory { margin:10px 0 0; padding:8px 10px; background:var(--tint); border-left:2px solid var(--accent); font-size:12px; color:var(--ink); line-height:1.45; }
    .air-pm-good, .air-pm-text-good, .air-uv-text-low { color:#185A37; }
    .air-pm-moderate, .air-pm-text-moderate, .air-uv-text-moderate { color:#A15E14; }
    .air-pm-sensitive, .air-pm-text-sensitive, .air-uv-text-high { color:#B84A1B; }
    .air-pm-unhealthy, .air-pm-text-unhealthy, .air-uv-text-very-high { color:#8B1E24; }
    .air-pm-very-unhealthy, .air-pm-text-very-unhealthy, .air-uv-text-extreme { color:#6A1B4D; }
    .air-pm-bg-good, .air-uv-bg-low { background:#185A37; }
    .air-pm-bg-moderate, .air-uv-bg-moderate { background:#A15E14; }
    .air-pm-bg-sensitive, .air-uv-bg-high { background:#B84A1B; }
    .air-pm-bg-unhealthy, .air-uv-bg-very-high { background:#8B1E24; }
    .air-pm-bg-very-unhealthy, .air-uv-bg-extreme { background:#6A1B4D; }
    html[data-reading-theme="sepia"] .air-bar-track { background:#d7cab4; }
    html[data-reading-theme="dark"] .air-bar-track { background:#332f29; }
    html[data-reading-theme="dark"] .air-pm-good, html[data-reading-theme="dark"] .air-pm-text-good, html[data-reading-theme="dark"] .air-uv-text-low, html[data-reading-theme="dark"] .air-source-badge.is-live { color:#6cc897; border-color:#6cc897; }
    html[data-reading-theme="dark"] .air-pm-moderate, html[data-reading-theme="dark"] .air-pm-text-moderate, html[data-reading-theme="dark"] .air-uv-text-moderate { color:#eab05c; }
    html[data-reading-theme="dark"] .air-pm-sensitive, html[data-reading-theme="dark"] .air-pm-text-sensitive, html[data-reading-theme="dark"] .air-uv-text-high { color:#f08e59; }
    html[data-reading-theme="dark"] .air-pm-unhealthy, html[data-reading-theme="dark"] .air-pm-text-unhealthy, html[data-reading-theme="dark"] .air-uv-text-very-high { color:#e67871; }
    html[data-reading-theme="dark"] .air-pm-very-unhealthy, html[data-reading-theme="dark"] .air-pm-text-very-unhealthy, html[data-reading-theme="dark"] .air-uv-text-extreme { color:#db89bd; }
    html[data-reading-theme="dark"] .air-pm-bg-good, html[data-reading-theme="dark"] .air-uv-bg-low { background:#389666; }
    html[data-reading-theme="dark"] .air-pm-bg-moderate, html[data-reading-theme="dark"] .air-uv-bg-moderate { background:#c8872c; }
    html[data-reading-theme="dark"] .air-pm-bg-sensitive, html[data-reading-theme="dark"] .air-uv-bg-high { background:#d96c36; }
    html[data-reading-theme="dark"] .air-pm-bg-unhealthy, html[data-reading-theme="dark"] .air-uv-bg-very-high { background:#b43a40; }
    html[data-reading-theme="dark"] .air-pm-bg-very-unhealthy, html[data-reading-theme="dark"] .air-uv-bg-extreme { background:#a54a84; }
    .markets-charts-wrap { margin-top:16px; padding-top:12px; border-top:1px solid var(--ink); }
    .markets-charts-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px 12px; }
    .markets-charts-head-left { display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 12px; }
    .markets-charts-kicker { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--accent); }
    .markets-charts-inline { font-size:11px; color:var(--muted); }
    .archive-section.is-collapsed .archive-head { margin-bottom:0; border-bottom:0; padding-bottom:0; }
    .weather-cell { background:var(--tint); padding:8px 10px; display:flex; flex-direction:column; justify-content:space-between; }
    .weather-city { font-weight:700; font-size:12.5px; }
    .weather-temp { font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:600; margin-top:3px; }
    .weather-desc { font-size:11px; color:var(--muted); line-height:1.3; margin-top:2px; }
    .front-forecast-band { margin-top:12px; padding-top:10px; border-top:1px solid var(--rule); }
    .ta-desk-panel .front-forecast-band { margin-top:12px; margin-bottom:12px; padding-top:0; border-top:0; }
    .front-forecast-head { display:flex; flex-wrap:wrap; align-items:baseline; gap:6px; margin-bottom:8px; }
    .front-forecast-kicker { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); }
    .front-forecast-cities { font-size:12px; font-weight:600; color:var(--ink); }
    .front-forecast-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:var(--rule); }
    .front-forecast-card { background:var(--paper); padding:9px 11px; display:flex; flex-direction:column; }
    .front-forecast-card-head { display:flex; align-items:baseline; justify-content:space-between; gap:8px; padding-bottom:6px; margin-bottom:5px; border-bottom:1px solid var(--rule); }
    .front-forecast-city-link { font-weight:700; font-size:12.5px; color:var(--ink); text-decoration:none; }
    .front-forecast-city-link:hover { color:var(--accent); text-decoration:underline; text-underline-offset:2px; }
    .front-forecast-region { font-size:11px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .front-forecast-days { display:flex; flex-direction:column; }
    .front-forecast-day { display:grid; grid-template-columns:auto minmax(0,1fr) auto auto; align-items:center; gap:8px; padding:5px 0; border-top:1px solid var(--rule); font-size:11px; }
    .front-forecast-day:first-child { border-top:0; padding-top:0; }
    .front-forecast-day:last-child { padding-bottom:0; }
    .ff-day { font-family:'IBM Plex Mono',monospace; font-weight:600; color:var(--ink); white-space:nowrap; font-variant-numeric:tabular-nums; }
    .ff-cond { display:flex; align-items:center; gap:5px; min-width:0; color:var(--muted); }
    .ff-cond-text { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .wf-icon { width:13px; height:13px; flex-shrink:0; }
    .wf-sun { color:#A15E14; }
    .wf-cloud { color:var(--muted); }
    .wf-rain { color:#294D6E; }
    .wf-storm { color:var(--accent); }
    .wf-wind { color:#2D5E4C; }
    html[data-reading-theme="dark"] .wf-sun { color:#eab05c; }
    html[data-reading-theme="dark"] .wf-rain { color:#7eb5e6; }
    html[data-reading-theme="dark"] .wf-wind { color:#6cc897; }
    .ff-temp { font-family:'IBM Plex Mono',monospace; font-weight:600; color:var(--ink); white-space:nowrap; font-variant-numeric:tabular-nums; }
    .ff-low { font-weight:400; color:var(--muted); }
    .ff-rain { font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); white-space:nowrap; text-align:right; min-width:34px; font-variant-numeric:tabular-nums; }
    .rubric { border-top:3px solid var(--ink); padding-top:24px; margin-top:32px; }
    .rubric-head { display:flex; justify-content:space-between; align-items:baseline; border-bottom:1px solid var(--ink); padding-bottom:8px; margin-bottom:14px; }
    .rubric-head h2 { font-family:'Playfair Display',serif; font-size:28px; margin:0; }
    .rubric-sub { font-style:italic; font-size:13px; color:var(--muted); margin:2px 0 0; }
    .rubric-weather { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; padding:12px; background:var(--tint); border:1px solid var(--rule); margin-bottom:18px; font-size:12px; }
    .rubric-weather p { margin:4px 0 0; color:var(--muted); }
    .wday-grid { display:grid; grid-template-columns:repeat(3,minmax(110px,1fr)); gap:10px; font-family:'IBM Plex Mono',monospace; font-size:11px; }
    .broadsheet-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
    .broadsheet-bottom { margin-top:24px; padding-top:24px; border-top:1px solid var(--rule); }
    .article { border-bottom:1px solid var(--rule); padding-bottom:18px; }
    .broadsheet-top .article, .broadsheet-bottom .article { border-bottom:0; padding-bottom:6px; }
    .article.span-2 { grid-column:span 2; }
    .article-meta { display:flex; flex-wrap:wrap; align-items:center; gap:3px 6px; font-family:system-ui,sans-serif; font-size:11px; color:var(--muted); margin-bottom:6px; }
    .reading-time { font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); white-space:nowrap; }
    .article-speech-controls { display:inline-flex; align-items:center; gap:4px; margin-left:2px; }
    .speech-btn, .speech-stop-btn { display:inline-flex; align-items:center; gap:4px; padding:1px 6px; border:1px solid var(--rule); background:rgba(239,236,227,.85); color:#3A352E; font-family:system-ui,sans-serif; font-size:10.5px; font-weight:600; line-height:1.45; cursor:pointer; transition:background .15s,border-color .15s,color .15s; }
    .speech-btn:hover { border-color:var(--accent); color:var(--accent); }
    .speech-btn.is-playing { border-color:var(--accent); background:var(--accent); color:var(--paper); }
    .speech-btn.is-paused { border-color:var(--ink); background:var(--ink); color:var(--paper); }
    .speech-stop-btn { background:var(--paper); }
    .speech-stop-btn:hover { border-color:var(--ink); color:var(--ink); }
    .speech-stop-btn[hidden] { display:none !important; }
    .bookmark-btn { display:inline-flex; align-items:center; gap:4px; margin-left:4px; padding:1px 7px; border:1px solid var(--rule); background:var(--tint); color:var(--ink); font-family:system-ui,sans-serif; font-size:10.5px; font-weight:600; line-height:1.4; cursor:pointer; transition:border-color .15s,color .15s,background .15s; }
    .bookmark-btn:hover { border-color:var(--accent); color:var(--accent); }
    .bookmark-btn.is-bookmarked { border-color:var(--accent); background:var(--accent); color:var(--paper); }
    .bookmark-btn.is-bookmarked .bm-ico { fill:currentColor; }
    .bm-ico { display:inline-block; vertical-align:-1px; flex-shrink:0; }
    .focus-open-btn { display:inline-flex; align-items:center; gap:4px; padding:1px 7px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:10.5px; font-weight:600; line-height:1.4; cursor:pointer; transition:border-color .15s,color .15s,background .15s; }
    .focus-open-btn:hover { border-color:var(--accent); color:var(--accent); background:var(--tint); }
    .read-badge-btn { display:inline-flex; align-items:center; gap:3px; padding:1px 6px; border:1px solid rgba(24,90,55,.4); background:rgba(24,90,55,.09); color:var(--up); font-family:system-ui,sans-serif; font-size:10.5px; font-weight:600; line-height:1.4; cursor:pointer; transition:border-color .15s,background .15s; }
    .read-badge-btn:hover { border-color:var(--up); background:rgba(24,90,55,.16); }
    .read-badge-btn[hidden] { display:none !important; }
    html[data-reading-theme="dark"] .read-badge-btn { border-color:rgba(108,200,151,.45); background:rgba(108,200,151,.12); color:#6CC897; }
    .focus-progress-btn { display:inline-flex; flex-direction:column; gap:3px; padding:4px 9px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:'IBM Plex Mono',monospace; font-size:11px; line-height:1.2; cursor:pointer; transition:border-color .15s,background .15s; white-space:nowrap; }
    .focus-progress-btn:hover { border-color:var(--accent); background:var(--tint); }
    .focus-progress-btn[hidden] { display:none !important; }
    .focus-progress-row { display:inline-flex; align-items:center; gap:5px; }
    .focus-progress-track { display:block; width:100%; height:2px; background:var(--rule); overflow:hidden; }
    .focus-progress-fill { display:block; height:100%; background:var(--accent); transition:width .25s ease; }
    .focus-modal-backdrop { position:fixed; inset:0; z-index:940; background:rgba(22,20,18,.68); display:flex; align-items:center; justify-content:center; padding:18px; }
    .focus-modal-backdrop[hidden] { display:none !important; }
    .focus-modal-shell { width:100%; max-width:780px; max-height:92vh; display:flex; flex-direction:column; background:var(--paper); color:var(--ink); border:2px solid var(--ink); box-shadow:0 24px 60px rgba(0,0,0,.4); overflow:hidden; }
    .focus-scroll-track { height:3px; width:100%; background:var(--rule); flex-shrink:0; }
    .focus-scroll-bar { height:100%; width:0%; background:var(--accent); transition:width .1s linear; }
    .focus-modal-top { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px 12px; padding:10px 18px; background:var(--tint); border-bottom:1px solid var(--rule); font-family:system-ui,sans-serif; flex-shrink:0; }
    .focus-top-meta { display:flex; flex-wrap:wrap; align-items:center; gap:6px; font-size:11px; color:var(--muted); }
    .focus-top-rubric { font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--accent); }
    .focus-top-actions { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
    .focus-ctrl-btn { display:inline-flex; align-items:center; gap:4px; padding:4px 8px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:600; line-height:1.3; cursor:pointer; transition:border-color .15s,background .15s,color .15s; }
    .focus-ctrl-btn:hover { border-color:var(--accent); color:var(--accent); }
    .focus-ctrl-btn.is-active { border-color:var(--accent); background:var(--accent); color:#F8F5EE; }
    .focus-ctrl-btn.is-read { border-color:var(--up); background:rgba(24,90,55,.12); color:var(--up); }
    .focus-ctrl-btn[hidden] { display:none !important; }
    html[data-reading-theme="dark"] .focus-ctrl-btn.is-read { border-color:rgba(108,200,151,.5); background:rgba(108,200,151,.15); color:#6CC897; }
    html[data-reading-theme="dark"] .focus-ctrl-btn.is-active { background:#9F2930; border-color:#9F2930; color:#F8F5EE; }
    .focus-close-btn { border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:16px; line-height:1; padding:3px 9px; cursor:pointer; }
    .focus-close-btn:hover { border-color:var(--accent); color:var(--accent); }
    .focus-modal-scroll { flex:1 1 auto; overflow-y:auto; padding:26px 28px 28px; }
    .focus-modal-article { max-width:650px; margin:0 auto; }
    .focus-meta-line { display:flex; flex-wrap:wrap; align-items:center; gap:5px 7px; font-family:system-ui,sans-serif; font-size:11.5px; color:var(--muted); margin-bottom:10px; }
    .focus-headline { font-family:'Playfair Display',Georgia,serif; font-size:clamp(1.65rem,3.2vw,2.25rem); line-height:1.16; margin:0 0 12px; color:var(--ink); }
    .focus-subhead { font-family:'Source Serif 4',Georgia,serif; font-style:italic; font-size:16px; line-height:1.5; color:var(--muted); margin:0 0 18px; }
    .focus-figure { margin:0 0 20px; border:1px solid var(--rule); background:var(--tint); }
    .focus-figure[hidden] { display:none !important; }
    .focus-figure img { display:block; width:100%; height:auto; max-height:380px; object-fit:cover; }
    .focus-figure figcaption { padding:8px 12px; font-family:system-ui,sans-serif; font-size:11.5px; color:var(--muted); border-top:1px solid var(--rule); line-height:1.45; }
    .focus-pullquote { margin:0 0 20px; padding:12px 16px; border-left:3px solid var(--accent); background:var(--tint); font-family:'Playfair Display',Georgia,serif; font-style:italic; font-size:18px; line-height:1.45; color:var(--ink); }
    .focus-pullquote[hidden] { display:none !important; }
    .focus-article-body { font-size:16px; line-height:1.74; color:var(--ink); }
    .focus-article-body p { margin:0 0 14px; }
    .focus-article-body p:first-child::first-letter { float:left; font-family:'Playfair Display',Georgia,serif; font-size:3.1em; line-height:.84; padding:4px 8px 0 0; font-weight:700; color:var(--accent); }
    html[data-edition-lang="th"] .focus-article-body p:first-child::first-letter, html[data-edition-lang="zh"] .focus-article-body p:first-child::first-letter { float:none; font-size:inherit; line-height:inherit; padding:0; font-weight:inherit; color:inherit; }
    .focus-article-foot { margin-top:22px; padding-top:14px; border-top:1px solid var(--rule); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; font-family:system-ui,sans-serif; font-size:11.5px; }
    .focus-share-links { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; color:var(--muted); }
    .focus-share-links a, .focus-share-links button { color:var(--ink); background:transparent; border:0; padding:0; font:inherit; font-weight:600; text-decoration:none; cursor:pointer; }
    .focus-share-links a:hover, .focus-share-links button:hover { color:var(--accent); text-decoration:underline; }
    .focus-jump-btn { border:1px solid var(--rule); background:var(--tint); color:var(--ink); font-family:system-ui,sans-serif; font-size:11.5px; font-weight:600; padding:5px 10px; cursor:pointer; }
    .focus-jump-btn:hover { border-color:var(--ink); background:var(--ink); color:var(--paper); }
    .focus-modal-pager { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:10px; padding:10px 18px; background:var(--tint); border-top:1px solid var(--rule); font-family:system-ui,sans-serif; flex-shrink:0; }
    .focus-pager-btn { display:flex; flex-direction:column; gap:2px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); padding:7px 10px; cursor:pointer; text-align:left; min-width:0; transition:border-color .15s,background .15s; }
    .focus-pager-btn.is-next { text-align:right; align-items:flex-end; }
    .focus-pager-btn:hover:not(:disabled) { border-color:var(--accent); }
    .focus-pager-btn:disabled { opacity:.42; cursor:not-allowed; }
    .focus-pager-dir { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--accent); }
    .focus-pager-title { font-family:'Playfair Display',Georgia,serif; font-size:12.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
    .focus-pager-hint { font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); white-space:nowrap; text-align:center; }
    @media (max-width: 720px) {
      .focus-modal-backdrop { padding:0; }
      .focus-modal-shell { max-width:none; max-height:100vh; height:100vh; border:0; }
      .focus-modal-top { padding:8px 12px; }
      .focus-modal-scroll { padding:18px 16px 22px; }
      .focus-modal-pager { grid-template-columns:1fr 1fr; padding:8px 12px; }
      .focus-pager-hint { display:none; }
    }
    .kicker { color:var(--accent); font-weight:700; text-transform:uppercase; letter-spacing:.08em; }
    .article h3 { font-family:'Playfair Display',serif; font-size:22px; line-height:1.18; margin:0 0 8px; }
    .article.span-2 h3 { font-size:30px; }
    .subhead { font-style:italic; color:var(--muted); margin:0 0 10px; }
    .article-body { font-size:15px; text-align:justify; }
    .article-body.two-col-text { columns:2; column-gap:26px; column-rule:1px solid var(--rule); }
    .article-share-bar { margin-top:14px; padding-top:9px; border-top:1px solid #E0D9CB; display:flex; flex-wrap:wrap; align-items:center; gap:5px 9px; font-family:system-ui,sans-serif; font-size:11px; color:#5C554B; }
    .share-label { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:#6E665B; }
    .share-copy-btn { background:transparent; border:0; padding:0; font-family:inherit; font-size:11px; font-weight:600; color:#3A352E; cursor:pointer; }
    .share-copy-btn:hover, .share-copy-btn.is-copied { color:var(--accent); }
    .article-share-bar a { color:#3A352E; text-decoration:none; font-weight:500; }
    .article-share-bar a.article-permalink-link { color:var(--accent); font-weight:700; }
    .article-share-bar a:hover { color:var(--accent); text-decoration:underline; }
    .edition-search-bar { display:flex; flex-wrap:wrap; align-items:center; gap:10px 14px; padding:10px 14px; margin:14px 0 0; background:rgba(239,236,227,.75); border-top:1px solid var(--rule); border-bottom:1px solid var(--rule); font-family:system-ui,sans-serif; }
    .edition-search-input-wrap { flex:1 1 220px; display:flex; align-items:center; background:var(--paper); border:1px solid var(--rule); }
    .edition-search-input-wrap:focus-within { border-color:var(--ink); }
    .edition-search-icon { padding-left:10px; color:#6E665B; font-size:15px; line-height:1; }
    .edition-search-input-wrap input { flex:1; min-width:0; border:0; background:transparent; padding:7px 8px; font-family:system-ui,sans-serif; font-size:13.5px; color:var(--ink); }
    .edition-search-input-wrap input:focus { outline:none; }
    .edition-search-clear { border:0; background:transparent; color:#5C554B; font-size:17px; line-height:1; padding:4px 9px; cursor:pointer; }
    .edition-search-clear:hover { color:var(--accent); }
    .edition-search-count { white-space:nowrap; }
    .edition-search-count.is-filtered { color:var(--accent); font-weight:700; }
    .search-bar-right { display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; margin-left:auto; }
    .search-bar-sep { color:var(--rule); }
    .reading-prefs-bar { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
    .prefs-group { display:inline-flex; align-items:center; border:1px solid var(--rule); background:var(--paper); }
    .prefs-btn { display:inline-flex; align-items:center; gap:5px; border:0; border-left:1px solid var(--rule); background:transparent; color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:600; padding:4px 8px; cursor:pointer; line-height:1.3; transition:background .15s,color .15s; }
    .prefs-btn:first-child { border-left:0; }
    .prefs-btn:hover:not(:disabled):not(.is-active):not(.is-drawer-open) { background:var(--tint); }
    .prefs-btn:disabled { opacity:.4; cursor:not-allowed; }
    .prefs-btn.is-active { background:var(--accent); color:var(--paper); }
    .prefs-btn.is-drawer-open { background:var(--ink); color:var(--paper); }
    .prefs-font-btn { font-family:'Source Serif 4',Georgia,serif; font-size:12px; font-weight:700; }
    .bm-count-badge { display:inline-block; font-family:'IBM Plex Mono',monospace; font-size:10px; padding:1px 4px; border:1px solid var(--rule); color:var(--muted); line-height:1.1; }
    .bm-count-badge.has-items { border-color:var(--accent); background:var(--accent); color:var(--paper); }
    .prefs-btn.is-drawer-open .bm-count-badge { border-color:var(--rule); background:transparent; color:var(--paper); }
    .bookmarks-drawer { border:1px solid var(--rule); border-top:0; background:var(--tint); padding:12px 16px; font-family:system-ui,sans-serif; }
    .bookmarks-drawer[hidden] { display:none !important; }
    .bookmarks-drawer-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding-bottom:10px; border-bottom:1px solid var(--rule); }
    .bookmarks-drawer-title { display:flex; flex-wrap:wrap; align-items:baseline; gap:8px; }
    .bookmarks-drawer-title h2 { font-family:'Playfair Display',serif; font-size:17px; margin:0; color:var(--ink); }
    .bookmarks-drawer-actions { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
    .bookmarks-drawer-btn { border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:600; padding:4px 9px; cursor:pointer; }
    .bookmarks-drawer-btn:hover { border-color:var(--accent); color:var(--accent); }
    .bookmarks-drawer-btn.is-active { border-color:var(--accent); background:var(--accent); color:var(--paper); }
    .bookmarks-drawer-empty { margin:10px 0 2px; font-family:'Source Serif 4',Georgia,serif; font-size:14px; color:var(--muted); }
    .bookmarks-drawer-list { list-style:none; margin:8px 0 0; padding:0; max-height:260px; overflow-y:auto; }
    .bookmarks-drawer-list[hidden] { display:none !important; }
    .bookmarks-drawer-item { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:8px 0; border-top:1px solid var(--rule); }
    .bookmarks-drawer-item:first-child { border-top:0; }
    .bookmarks-drawer-meta { font-size:10.5px; color:var(--muted); display:flex; flex-wrap:wrap; gap:6px; align-items:center; }
    .bookmarks-drawer-rubric { font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--accent); }
    .bookmarks-drawer-link { display:block; margin-top:2px; font-family:'Playfair Display',serif; font-size:14.5px; font-weight:700; color:var(--ink); text-decoration:none; line-height:1.3; }
    .bookmarks-drawer-link:hover { color:var(--accent); text-decoration:underline; }
    .bookmarks-drawer-remove { flex-shrink:0; border:1px solid var(--rule); background:var(--paper); color:var(--muted); font-size:13px; line-height:1; padding:3px 7px; cursor:pointer; }
    .bookmarks-drawer-remove:hover { border-color:var(--accent); color:var(--accent); }
    .my-th-active-strip { border:1px solid var(--rule); border-top:0; background:var(--tint); padding:6px 14px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; font-family:system-ui,sans-serif; font-size:11.5px; }
    .my-th-active-strip[hidden] { display:none !important; }
    .my-th-active-info { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; min-width:0; }
    .my-th-active-badge { font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--accent); font-size:11px; }
    .my-th-active-list { font-family:'Source Serif 4',Georgia,serif; color:var(--ink); font-size:12px; }
    .my-th-active-actions { display:flex; align-items:center; gap:6px; flex-shrink:0; }
    .my-th-drawer { border:1px solid var(--rule); border-top:0; background:var(--tint); padding:13px 16px; font-family:system-ui,sans-serif; }
    .my-th-drawer[hidden] { display:none !important; }
    .my-th-sub { margin:4px 0 0; font-family:'Source Serif 4',Georgia,serif; font-size:12.5px; color:var(--muted); }
    .my-th-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; margin-top:12px; }
    .my-th-chip { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; cursor:pointer; text-align:left; transition:border-color .15s,background .15s,color .15s; }
    .my-th-chip:hover { border-color:var(--accent); }
    .my-th-chip.is-selected { border-color:var(--ink); background:var(--ink); color:var(--paper); }
    .my-th-chip-meta { font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); flex-shrink:0; }
    .my-th-chip.is-selected .my-th-chip-meta { color:#D8B48A; }
    .my-th-hint { margin:10px 0 0; font-family:'Source Serif 4',Georgia,serif; font-style:italic; font-size:12px; color:var(--muted); }
    .my-th-hint[hidden] { display:none !important; }
    @media (max-width: 720px) { .my-th-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    .th-map-drawer { border:1px solid var(--rule); border-top:0; background:var(--tint); padding:16px 20px; font-family:system-ui,sans-serif; }
    .th-map-drawer[hidden] { display:none !important; }
    .th-map-head { display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:10px; padding-bottom:10px; border-bottom:1px solid var(--rule); }
    .th-map-head-title { display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 10px; }
    .th-map-head-title h2 { font-family:'Playfair Display',serif; font-size:19px; margin:0; color:var(--ink); }
    .th-map-head-sub { font-size:12px; color:var(--muted); }
    .th-map-tabs { display:flex; flex-wrap:wrap; gap:6px; margin-top:12px; }
    .th-map-tab { display:inline-flex; align-items:center; gap:6px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:600; padding:4px 10px; cursor:pointer; transition:background .15s,border-color .15s,color .15s; }
    .th-map-tab:hover { border-color:var(--ink); background:var(--tint); }
    .th-map-tab.is-active { border-color:var(--accent); background:var(--accent); color:var(--paper); }
    .th-map-tab-temp { font-family:'IBM Plex Mono',monospace; font-size:10.5px; opacity:.85; }
    .th-map-grid { display:grid; grid-template-columns:minmax(270px,345px) 1fr; gap:18px; margin-top:14px; align-items:start; }
    .th-map-card, .th-map-dossier { border:1px solid var(--rule); background:var(--paper); padding:14px; }
    .th-map-stage { max-width:320px; margin:0 auto; }
    .th-map-svg { width:100%; height:auto; display:block; user-select:none; }
    .th-map-hint { margin:10px 0 0; padding-top:8px; border-top:1px solid var(--rule); font-size:11px; color:var(--muted); line-height:1.4; }
    .th-map-sea { fill:#F3EFE6; }
    .th-map-graticule { stroke:#D7D0C2; }
    .th-map-coord, .th-map-sea-label { fill:#787064; }
    .th-map-compass { stroke:#524B42; fill:#524B42; }
    .th-map-compass-needle { fill:#8B1E24; stroke:none; }
    .th-map-land { fill:#E7E1D4; stroke:#5C554B; cursor:pointer; transition:fill .15s,stroke .15s; }
    .th-map-land:hover { fill:#DED6C6; }
    .th-map-land.is-national-active { fill:#E3D6C8; stroke:#8B1E24; stroke-width:1.8; }
    .th-map-pin { cursor:pointer; outline:none; }
    .th-map-pin-halo { stroke:#8B1E24; opacity:0; transition:opacity .15s; }
    .th-map-pin.is-active .th-map-pin-halo { opacity:.45; }
    .th-map-pin-dot { fill:#161412; stroke:#F8F5EE; transition:fill .15s; }
    .th-map-pin-label { fill:#161412; paint-order:stroke; stroke:#F8F5EE; stroke-width:3px; stroke-linejoin:round; transition:fill .15s; }
    .th-map-pin:hover .th-map-pin-dot, .th-map-pin.is-active .th-map-pin-dot { fill:#8B1E24; }
    .th-map-pin:hover .th-map-pin-label, .th-map-pin.is-active .th-map-pin-label { fill:#8B1E24; }
    html[data-reading-theme="sepia"] .th-map-sea { fill:#ECDFC9; }
    html[data-reading-theme="sepia"] .th-map-graticule { stroke:#D2BFA0; }
    html[data-reading-theme="sepia"] .th-map-coord, html[data-reading-theme="sepia"] .th-map-sea-label { fill:#6C5741; }
    html[data-reading-theme="sepia"] .th-map-land { fill:#E2CFA9; stroke:#5E4D3A; }
    html[data-reading-theme="sepia"] .th-map-land.is-national-active { fill:#DCC29A; stroke:#8F261F; }
    html[data-reading-theme="sepia"] .th-map-pin-dot { fill:#2B2118; stroke:#F2E7D3; }
    html[data-reading-theme="sepia"] .th-map-pin-label { fill:#2B2118; stroke:#F2E7D3; }
    html[data-reading-theme="dark"] .th-map-sea { fill:#1B1916; }
    html[data-reading-theme="dark"] .th-map-graticule { stroke:#332F29; }
    html[data-reading-theme="dark"] .th-map-coord, html[data-reading-theme="dark"] .th-map-sea-label { fill:#989082; }
    html[data-reading-theme="dark"] .th-map-compass { stroke:#ACA497; fill:#ACA497; }
    html[data-reading-theme="dark"] .th-map-compass-needle { fill:#E2746D; }
    html[data-reading-theme="dark"] .th-map-land { fill:#2B2722; stroke:#7A7266; }
    html[data-reading-theme="dark"] .th-map-land.is-national-active { fill:#392927; stroke:#E2746D; }
    html[data-reading-theme="dark"] .th-map-pin-dot { fill:#ECE6DB; stroke:#1B1916; }
    html[data-reading-theme="dark"] .th-map-pin-label { fill:#ECE6DB; stroke:#1B1916; }
    html[data-reading-theme="dark"] .th-map-pin:hover .th-map-pin-dot, html[data-reading-theme="dark"] .th-map-pin.is-active .th-map-pin-dot { fill:#E2746D; }
    html[data-reading-theme="dark"] .th-map-pin:hover .th-map-pin-label, html[data-reading-theme="dark"] .th-map-pin.is-active .th-map-pin-label { fill:#E2746D; }
    html[data-reading-theme="dark"] .th-map-pin-halo { stroke:#E2746D; }
    html[data-reading-theme="dark"] .th-map-tab.is-active { background:#9F2930; border-color:#9F2930; color:#F8F5EE; }
    .th-map-dossier-head { display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:12px; padding-bottom:12px; border-bottom:1px solid var(--rule); }
    .th-map-dossier-meta { font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); display:flex; flex-wrap:wrap; gap:6px; align-items:center; }
    .th-map-dossier-page { color:var(--accent); font-weight:700; text-transform:uppercase; letter-spacing:.08em; }
    .th-map-dossier-title { font-family:'Playfair Display',serif; font-size:23px; margin:4px 0 3px; line-height:1.15; color:var(--ink); }
    .th-map-dossier-sub { margin:0; font-family:'Source Serif 4',Georgia,serif; font-size:13.5px; color:var(--muted); }
    .th-map-jump-btn { display:inline-flex; align-items:center; gap:6px; background:var(--ink); color:var(--paper); text-decoration:none; font-size:11.5px; font-weight:700; padding:8px 13px; white-space:nowrap; transition:background .15s; }
    .th-map-jump-btn:hover { background:var(--accent); color:var(--paper); }
    .th-map-weather-box { margin-top:14px; border:1px solid var(--rule); background:var(--tint); padding:12px; }
    .th-map-weather-top { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:8px; padding-bottom:8px; border-bottom:1px solid var(--rule); }
    .th-map-weather-now { display:flex; flex-wrap:wrap; align-items:baseline; gap:8px; }
    .th-map-temp-big { font-family:'IBM Plex Mono',monospace; font-size:18px; font-weight:700; color:var(--ink); }
    .th-map-weather-sum { font-family:'Source Serif 4',Georgia,serif; font-size:13.5px; color:var(--ink); }
    .th-map-forecast-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:10px; }
    .th-map-day { border:1px solid var(--rule); background:var(--paper); padding:7px 9px; font-size:11.5px; }
    .th-map-day-top { display:flex; justify-content:space-between; align-items:center; gap:6px; }
    .th-map-day-temp { font-family:'IBM Plex Mono',monospace; font-weight:700; }
    .th-map-day-sub { display:flex; justify-content:space-between; align-items:center; gap:6px; margin-top:4px; font-size:10.5px; color:var(--muted); }
    .th-map-day-rain { font-family:'IBM Plex Mono',monospace; white-space:nowrap; }
    .th-map-articles-head { font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--muted); margin:14px 0 8px; }
    .th-map-articles { list-style:none; margin:0; padding:0; }
    .th-map-art-item { padding:8px 0; border-top:1px solid var(--rule); }
    .th-map-art-item:first-child { border-top:0; padding-top:0; }
    .th-map-art-meta { font-size:10.5px; color:var(--muted); display:flex; flex-wrap:wrap; gap:5px; align-items:center; }
    .th-map-art-kicker { color:var(--accent); font-weight:700; text-transform:uppercase; letter-spacing:.08em; }
    .th-map-art-link { display:block; margin-top:2px; font-family:'Playfair Display',serif; font-size:14.5px; font-weight:700; color:var(--ink); text-decoration:none; line-height:1.3; }
    .th-map-art-link:hover { color:var(--accent); text-decoration:underline; }
    @media (max-width: 900px) { .th-map-grid { grid-template-columns:1fr; } .th-map-forecast-grid { grid-template-columns:1fr; } }
    .briefing-mini-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px 12px; padding:8px 14px; border:1px solid var(--rule); border-top:0; background:var(--ink); color:var(--paper); font-family:system-ui,sans-serif; font-size:12px; }
    .briefing-mini-bar[hidden] { display:none !important; }
    .briefing-mini-info { min-width:0; flex:1; display:flex; align-items:center; gap:8px; overflow:hidden; }
    .briefing-mini-count { font-family:'IBM Plex Mono',monospace; font-size:11px; color:#D8B48A; white-space:nowrap; }
    .briefing-mini-rubric { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:#CBC4B6; white-space:nowrap; }
    .briefing-mini-headline { font-family:'Source Serif 4',Georgia,serif; font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .briefing-mini-actions { display:flex; align-items:center; gap:6px; flex-shrink:0; }
    .briefing-mini-btn { border:1px solid #474139; background:transparent; color:var(--paper); font-family:system-ui,sans-serif; font-size:11px; font-weight:600; padding:4px 8px; cursor:pointer; }
    .briefing-mini-btn:hover { border-color:#D8B48A; }
    .briefing-mini-btn:disabled { opacity:.4; cursor:not-allowed; }
    .briefing-mini-btn.is-primary { border-color:var(--accent); background:var(--accent); color:#F8F5EE; }
    .briefing-drawer { border:1px solid var(--rule); border-top:0; background:var(--tint); padding:14px 18px 18px; font-family:system-ui,sans-serif; }
    .briefing-drawer[hidden] { display:none !important; }
    .briefing-head { display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:10px; padding-bottom:12px; border-bottom:1px solid var(--rule); }
    .briefing-head-title { display:flex; flex-wrap:wrap; align-items:baseline; gap:8px 10px; }
    .briefing-head-title h2 { font-family:'Playfair Display',serif; font-size:18px; margin:0; color:var(--ink); display:inline-flex; align-items:center; gap:6px; }
    .briefing-head-sub { font-family:'Source Serif 4',Georgia,serif; font-style:italic; font-size:12.5px; color:var(--muted); }
    .briefing-head-right { display:flex; align-items:center; gap:8px; }
    .briefing-dur-badge { border:1px solid var(--rule); background:var(--paper); padding:3px 8px; font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); }
    .briefing-player { margin-top:12px; padding:12px 14px; border:1px solid var(--rule); background:var(--paper); display:flex; flex-direction:column; gap:10px; }
    .briefing-player-top { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; }
    .briefing-player-meta { min-width:220px; flex:1; }
    .briefing-player-badges { display:flex; flex-wrap:wrap; align-items:center; gap:7px; font-size:10.5px; color:var(--muted); }
    .briefing-status-pill { border:1px solid var(--rule); background:var(--tint); padding:2px 6px; font-family:'IBM Plex Mono',monospace; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--muted); }
    .briefing-status-pill.is-playing { border-color:var(--accent); background:var(--accent); color:#F8F5EE; }
    .briefing-status-pill.is-paused { border-color:var(--ink); background:var(--ink); color:var(--paper); }
    .briefing-player-rubric { font-weight:700; text-transform:uppercase; letter-spacing:.09em; color:var(--accent); }
    .briefing-player-headline { margin:5px 0 0; font-family:'Playfair Display',serif; font-size:15px; font-weight:700; color:var(--ink); line-height:1.3; }
    .briefing-player-controls { display:flex; flex-wrap:wrap; align-items:center; gap:8px; flex-shrink:0; }
    .briefing-transport { display:inline-flex; align-items:center; border:1px solid var(--rule); background:var(--tint); }
    .briefing-ctrl-btn { border:0; background:transparent; color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:700; padding:6px 10px; cursor:pointer; white-space:nowrap; }
    .briefing-ctrl-btn:hover:not(:disabled) { background:var(--paper); color:var(--accent); }
    .briefing-ctrl-btn:disabled { opacity:.35; cursor:not-allowed; }
    .briefing-ctrl-btn.is-primary { background:var(--accent); color:#F8F5EE; border-left:1px solid var(--accent); border-right:1px solid var(--accent); text-transform:uppercase; letter-spacing:.05em; padding:6px 12px; }
    .briefing-ctrl-btn.is-primary:hover:not(:disabled) { background:#6E161B; color:#F8F5EE; }
    .briefing-ctrl-btn.is-stop { border-left:1px solid var(--rule); color:var(--muted); }
    .briefing-player-wave-row { padding-top:10px; border-top:1px solid var(--rule); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px 14px; }
    .briefing-wave-wrap { display:flex; align-items:center; gap:10px; flex:1 1 220px; min-width:0; }
    @keyframes ta-static-wave-pulse { 0%,100% { transform:scaleY(var(--ta-wave-min,.2)); } 45% { transform:scaleY(var(--ta-wave-max,.92)); } 72% { transform:scaleY(var(--ta-wave-mid,.54)); } }
    .briefing-waveform { position:relative; display:flex; align-items:center; justify-content:space-between; gap:2px; height:30px; flex:1; min-width:120px; }
    .briefing-waveform::before { content:''; position:absolute; left:0; right:0; top:50%; height:1px; background:var(--rule); opacity:.65; pointer-events:none; }
    .briefing-wave-bar { position:relative; z-index:1; flex:0 0 3.5px; width:3.5px; height:100%; border-radius:1px; background:#B7AFA0; transform-origin:center center; transform:scaleY(var(--ta-wave-base,.35)); transition:background-color .18s ease, opacity .18s ease; will-change:transform; }
    .briefing-wave-bar.is-elapsed { background:var(--accent); }
    .briefing-waveform[data-wave-state="playing"] .briefing-wave-bar { animation:ta-static-wave-pulse var(--ta-wave-dur,680ms) cubic-bezier(.37,0,.63,1) var(--ta-wave-delay,0ms) infinite; }
    .briefing-waveform[data-wave-state="paused"] .briefing-wave-bar { animation:ta-static-wave-pulse var(--ta-wave-dur,680ms) cubic-bezier(.37,0,.63,1) var(--ta-wave-delay,0ms) infinite; animation-play-state:paused; opacity:.78; }
    .briefing-wave-stats { display:inline-flex; align-items:center; gap:6px; font-family:'IBM Plex Mono',monospace; font-variant-numeric:tabular-nums; font-size:10.5px; color:var(--muted); white-space:nowrap; flex-shrink:0; }
    .briefing-wave-rate-val { font-weight:700; color:var(--ink); }
    .briefing-mini-wave { display:inline-flex; align-items:center; gap:2px; height:16px; flex-shrink:0; }
    .briefing-mini-wave-bar { width:2.5px; height:100%; border-radius:1px; background:#D8B48A; transform-origin:center center; transform:scaleY(var(--ta-wave-base,.4)); will-change:transform; }
    .briefing-mini-wave[data-wave-state="playing"] .briefing-mini-wave-bar { animation:ta-static-wave-pulse var(--ta-wave-dur,640ms) cubic-bezier(.37,0,.63,1) var(--ta-wave-delay,0ms) infinite; }
    .briefing-mini-wave[data-wave-state="paused"] .briefing-mini-wave-bar { opacity:.55; }
    .briefing-mini-rate { border:1px solid #474139; background:transparent; color:#D8B48A; font-family:'IBM Plex Mono',monospace; font-variant-numeric:tabular-nums; font-size:10.5px; font-weight:700; padding:4px 7px; cursor:pointer; white-space:nowrap; }
    .briefing-mini-rate:hover { border-color:#D8B48A; color:#F8F5EE; }
    .briefing-speed-wrap { display:flex; flex-wrap:wrap; align-items:center; gap:6px; flex-shrink:0; max-width:100%; }
    .briefing-speed-label { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--muted); white-space:nowrap; }
    .briefing-rates { display:inline-flex; align-items:center; border:1px solid var(--rule); background:var(--paper); overflow-x:auto; max-width:100%; }
    .briefing-rate-step { border:0; background:transparent; color:var(--ink); font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:700; padding:5px 7px; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .briefing-rate-step:hover:not(:disabled) { background:var(--tint); color:var(--accent); }
    .briefing-rate-step:disabled { opacity:.35; cursor:not-allowed; }
    .briefing-rate-step.is-inc { border-left:1px solid var(--rule); }
    .briefing-rate-btn { border:0; border-left:1px solid var(--rule); background:transparent; color:var(--ink); font-family:'IBM Plex Mono',monospace; font-variant-numeric:tabular-nums; font-size:10px; font-weight:700; padding:6px 6.5px; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    @media (min-width:640px) { .briefing-rate-step { padding:5px 8px; } .briefing-rate-btn { font-size:10.5px; padding:6px 8px; } }
    .briefing-rate-btn.is-active { background:var(--ink); color:var(--paper); }
    .briefing-rate-reset { border:1px solid var(--accent); background:var(--tint); color:var(--accent); font-family:'IBM Plex Mono',monospace; font-variant-numeric:tabular-nums; font-size:10.5px; font-weight:700; padding:4px 7px; cursor:pointer; white-space:nowrap; }
    .briefing-rate-reset:hover { background:var(--accent); color:#F8F5EE; }
    html[data-reading-theme="sepia"] .briefing-wave-bar { background:#AD9777; }
    html[data-reading-theme="dark"] .briefing-wave-bar { background:#4F4940; }
    html[data-reading-theme="dark"] .briefing-wave-bar.is-elapsed { background:#E67871; }
    html[data-reading-theme="dark"] .briefing-rate-btn.is-active { background:#9F2930; color:#F8F5EE; }
    @media (prefers-reduced-motion: reduce) { .briefing-wave-bar, .briefing-mini-wave-bar { animation:none !important; } }
    .briefing-unsupported { margin:10px 0 0; padding:8px 12px; border:1px solid var(--rule); background:var(--paper); font-size:12px; color:var(--muted); }
    .briefing-tabs { display:flex; flex-wrap:wrap; gap:6px; margin-top:12px; padding-bottom:12px; border-bottom:1px solid var(--rule); }
    .briefing-tab { border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:600; padding:5px 10px; cursor:pointer; }
    .briefing-tab:hover { border-color:var(--accent); color:var(--accent); }
    .briefing-tab.is-active { border-color:var(--ink); background:var(--ink); color:var(--paper); }
    .briefing-digest-grid { list-style:none; margin:12px 0 0; padding:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
    .briefing-card { border:1px solid var(--rule); background:var(--paper); padding:11px 12px; display:flex; flex-direction:column; justify-content:space-between; gap:8px; }
    .briefing-card[data-active-track="true"] { border-color:var(--accent); border-left-width:3px; }
    .briefing-card-top { display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:10px; }
    .briefing-card-meta { display:inline-flex; align-items:center; gap:6px; }
    .briefing-num { font-family:'IBM Plex Mono',monospace; font-weight:700; color:var(--muted); }
    .briefing-rubric { font-weight:700; text-transform:uppercase; letter-spacing:.09em; color:var(--accent); }
    .briefing-card-headline { margin:4px 0 0; font-family:'Playfair Display',serif; font-size:14.5px; line-height:1.3; color:var(--ink); }
    .briefing-card-headline a { color:inherit; text-decoration:none; }
    .briefing-card-headline a:hover { color:var(--accent); text-decoration:underline; }
    .briefing-card-sum { margin:4px 0 0; font-family:'Source Serif 4',Georgia,serif; font-size:12.5px; line-height:1.5; color:var(--muted); }
    .briefing-card-foot { display:flex; align-items:center; justify-content:space-between; gap:8px; padding-top:8px; border-top:1px solid var(--rule); font-size:11px; }
    .briefing-item-play { border:1px solid var(--rule); background:var(--tint); color:var(--ink); font-family:system-ui,sans-serif; font-size:10.5px; font-weight:700; padding:3px 8px; cursor:pointer; }
    .briefing-item-play:hover:not(:disabled) { border-color:var(--accent); color:var(--accent); }
    .briefing-item-play.is-playing { border-color:var(--accent); background:var(--accent); color:#F8F5EE; }
    .briefing-item-play:disabled { opacity:.4; cursor:not-allowed; }
    .briefing-card-read { color:var(--muted); text-decoration:none; font-weight:600; }
    .briefing-card-read:hover { color:var(--accent); text-decoration:underline; }
    .briefing-queue-list { list-style:none; margin:12px 0 0; padding:0; border:1px solid var(--rule); background:var(--paper); max-height:300px; overflow-y:auto; }
    .briefing-queue-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 11px; border-top:1px solid var(--rule); }
    .briefing-queue-row:first-child { border-top:0; }
    .briefing-queue-row[data-active-track="true"] { background:var(--tint); border-left:3px solid var(--accent); }
    .briefing-queue-left { min-width:0; display:flex; align-items:flex-start; gap:9px; flex:1; }
    .briefing-queue-title { display:block; margin-top:2px; font-family:'Playfair Display',serif; font-size:14px; font-weight:700; color:var(--ink); text-decoration:none; line-height:1.3; }
    .briefing-queue-title:hover { color:var(--accent); text-decoration:underline; }
    .briefing-empty { margin-top:12px; padding:14px; border:1px solid var(--rule); background:var(--paper); }
    .briefing-empty strong { display:block; font-family:'Playfair Display',serif; font-size:15px; color:var(--ink); }
    .briefing-empty p { margin:4px 0 0; font-family:'Source Serif 4',Georgia,serif; font-size:13px; color:var(--muted); }
    html[data-reading-theme="dark"] .briefing-mini-bar { background:#2C2823; color:#ECE6DB; }
    html[data-reading-theme="dark"] .briefing-tab.is-active, html[data-reading-theme="dark"] .briefing-rate-btn.is-active, html[data-reading-theme="dark"] .briefing-ctrl-btn.is-primary, html[data-reading-theme="dark"] .briefing-item-play.is-playing { background:#9F2930; border-color:#9F2930; color:#F8F5EE; }
    html[data-reading-theme="dark"] .briefing-ctrl-btn.is-primary:hover:not(:disabled) { background:#B6333B; border-color:#B6333B; color:#F8F5EE; }
    @media (max-width: 780px) { .briefing-digest-grid { grid-template-columns:1fr; } .briefing-mini-rubric { display:none; } }
    .edition-search-empty { margin:24px 0; padding:28px 20px; background:var(--tint); border:1px solid var(--rule); text-align:center; }
    .edition-search-empty h3 { font-family:'Playfair Display',serif; font-size:21px; margin:0 0 8px; }
    .edition-search-empty p { margin:0 0 14px; font-size:14px; color:var(--muted); }
    .edition-search-reset-btn { background:var(--ink); color:var(--paper); border:0; padding:8px 16px; font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; cursor:pointer; }
    .edition-search-reset-btn:hover { background:var(--accent); }
    body.is-edition-searching .front-digest, body.is-edition-searching .front-weather, body.is-edition-searching .air-uv-strip, body.is-edition-searching .rubric-weather, body.is-edition-searching .markets-banner, body.is-edition-searching .media-satire-row { display:none !important; }
    body.is-edition-searching .article.span-2 { grid-column:span 1; }
    body.is-edition-searching .article-body.two-col-text { columns:1; }
    .floating-quick-nav { position:fixed; left:50%; bottom:12px; transform:translateX(-50%); z-index:850; max-width:calc(100vw - 16px); display:flex; align-items:center; gap:6px; padding:6px 8px; background:rgba(22,20,18,.95); color:var(--paper); border:1px solid #3E3932; box-shadow:0 8px 24px rgba(0,0,0,.28); font-family:system-ui,sans-serif; }
    .floating-quick-nav.is-banner-open { bottom:auto; top:10px; }
    .floating-quick-nav[hidden] { display:none !important; }
    .floating-quick-nav select { min-width:0; flex:1 1 auto; background:#23201D; color:var(--paper); border:1px solid #474139; font-family:system-ui,sans-serif; font-size:12px; font-weight:600; padding:4px 8px; max-width:230px; cursor:pointer; }
    .floating-nav-sep { width:1px; height:16px; background:#474139; flex-shrink:0; }
    .floating-service-link, .floating-top-btn { display:inline-flex; align-items:center; gap:4px; background:transparent; border:0; color:var(--paper); text-decoration:none; font-family:system-ui,sans-serif; font-size:12px; font-weight:600; padding:4px 6px; white-space:nowrap; flex-shrink:0; cursor:pointer; }
    .floating-service-link:hover, .floating-service-link.is-active, .floating-top-btn:hover { color:#D8B48A; }
    .floating-service-dot { color:#D8B48A; font-size:11px; line-height:1; }
    .dateline { font-family:system-ui,sans-serif; font-size:11px; text-transform:uppercase; }
    .pullquote { border-top:1px solid var(--ink); border-bottom:1px solid var(--ink); padding:10px 14px; margin:14px 0; font-family:'Playfair Display',serif; font-style:italic; font-size:18px; text-align:center; }
    .photo-slot { margin:12px 0; }
    .photo-slot img { width:100%; display:block; border:1px solid var(--ink); }
    ${
      hasDraftPhotoPlaceholder
        ? `.ph-frame { border:1px dashed #8A8275; background:#F4F1E9; padding:22px; text-align:center; }
    .ph-path { font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); margin:6px 0 0; }
    .prompt-box { background:#E9E4D8; border:1px solid var(--rule); border-top:0; padding:10px; font-family:'IBM Plex Mono',monospace; font-size:11px; }
    .prompt-label { font-family:system-ui,sans-serif; font-weight:700; font-size:10px; text-transform:uppercase; margin-bottom:4px; color:var(--muted); }`
        : ''
    }
    figcaption { font-size:12px; color:var(--muted); margin-top:6px; }
    .ai-tag { font-family:system-ui,sans-serif; font-size:10px; }
    .markets-banner { width:100%; margin:24px 0; padding:18px 20px; background:var(--tint); border-top:2px solid var(--ink); border-bottom:2px solid var(--ink); border-left:1px solid var(--rule); border-right:1px solid var(--rule); }
    .markets-head { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:8px; border-bottom:1px solid var(--ink); padding-bottom:8px; margin-bottom:14px; }
    .markets-head h3 { font-family:'Playfair Display',serif; font-size:21px; margin:0; }
    .markets-head p { margin:0; }
    .markets-cols { display:grid; grid-template-columns:repeat(3,1fr); gap:0; }
    .markets-col { padding:0 20px; border-left:1px solid var(--rule); min-width:0; }
    .markets-col:first-child { padding-left:0; border-left:0; }
    .markets-col:last-child { padding-right:0; }
    .markets-col-fuel, .markets-col-fx { display:flex; flex-direction:column; justify-content:space-between; }
    .markets-banner h4 { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); border-bottom:1px solid var(--rule); padding-bottom:4px; margin:0 0 6px; }
    .markets-banner h4.markets-sub-h4 { margin-top:14px; padding-top:10px; border-top:1px solid #D6D0C4; }
    .markets-note { margin:14px 0 0; padding-top:8px; border-top:1px solid #D6D0C4; font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); }
    .market-row { display:flex; justify-content:space-between; gap:8px; padding:5px 0; border-bottom:1px solid #DDD7C9; font-size:12px; }
    .market-val { text-align:right; font-family:'IBM Plex Mono',monospace; font-size:11px; white-space:nowrap; }
    .mono-sym, .meta-mono { font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); }
    .delta-up { color:var(--up); } .delta-down { color:var(--down); }
    .fx-converter { margin-top:14px; padding-top:10px; border-top:1px solid var(--rule); }
    .fx-conv-head { display:flex; justify-content:space-between; align-items:baseline; gap:6px; margin-bottom:7px; }
    .fx-conv-title { font-family:system-ui,sans-serif; font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); }
    .fx-conv-controls { display:flex; align-items:center; gap:6px; }
    .fx-conv-controls input { flex:1 1 80px; min-width:0; padding:5px 7px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:600; }
    .fx-conv-controls select { padding:5px 6px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:600; cursor:pointer; }
    .fx-swap-btn { padding:4px 8px; border:1px solid var(--rule); background:var(--paper); color:var(--ink); font-size:13px; font-weight:700; cursor:pointer; line-height:1.3; }
    .fx-swap-btn:hover { border-color:var(--accent); color:var(--accent); }
    .fx-conv-result { margin-top:7px; padding:6px 9px; background:var(--paper); border:1px solid var(--rule); font-family:'IBM Plex Mono',monospace; font-size:13.5px; font-weight:700; color:var(--ink); }
    .fx-rate-note { margin:4px 0 0; font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); }
    .mkt-trends { margin-top:16px; padding-top:14px; border-top:1px solid var(--rule); }
    .mkt-trends-head { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:6px 12px; margin-bottom:10px; }
    .mkt-trends-kicker { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); }
    .mkt-trends-sub { font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); }
    .mkt-trend-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; }
    .mkt-trend-card { border:1px solid var(--rule); background:var(--paper); padding:10px 12px; display:flex; flex-direction:column; gap:5px; min-width:0; }
    .mkt-trend-top { display:flex; align-items:baseline; justify-content:space-between; gap:8px; }
    .mkt-trend-id { display:flex; align-items:baseline; gap:6px; min-width:0; }
    .mkt-trend-name { font-family:system-ui,sans-serif; font-size:11px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .mkt-trend-delta { font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:700; white-space:nowrap; }
    .mkt-trend-val-row { display:flex; align-items:baseline; justify-content:space-between; gap:8px; }
    .mkt-trend-val { font-family:'IBM Plex Mono',monospace; font-size:15px; font-weight:700; color:var(--ink); font-variant-numeric:tabular-nums; }
    .mkt-trend-range { font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); font-variant-numeric:tabular-nums; white-space:nowrap; }
    .mkt-spark-svg { display:block; width:100%; height:42px; margin:2px 0; overflow:visible; }
    .mkt-spark-up { color:var(--up); }
    .mkt-spark-down { color:var(--down); }
    .mkt-spark-flat { color:var(--muted); }
    .mkt-spark-area { fill:currentColor; opacity:.11; }
    .mkt-trend-foot { display:flex; justify-content:space-between; gap:8px; padding-top:4px; border-top:1px solid var(--rule); font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); font-variant-numeric:tabular-nums; }
    .m7-section { margin-top:18px; padding-top:14px; border-top:1px solid var(--ink); }
    .m7-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px 16px; margin-bottom:12px; }
    .m7-heading { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.14em; color:var(--accent); margin:0; border:0 !important; padding:0 !important; }
    .m7-sub { margin:3px 0 0; font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); }
    .m7-filters { display:inline-flex; align-items:center; border:1px solid var(--rule); background:var(--paper); padding:2px; gap:2px; }
    .m7-filter-btn { border:0; background:transparent; color:var(--muted); font-family:system-ui,sans-serif; font-size:11px; font-weight:600; padding:5px 10px; cursor:pointer; white-space:nowrap; transition:background .15s,color .15s; }
    .m7-filter-btn:hover { background:var(--tint); color:var(--ink); }
    .m7-filter-btn.is-active { background:var(--ink); color:var(--paper); }
    .m7-grid { display:grid; grid-template-columns:minmax(0,7fr) minmax(0,5fr); gap:14px; align-items:stretch; }
    .m7-detail-card { background:var(--paper); border:1px solid var(--rule); padding:14px 16px; display:flex; flex-direction:column; justify-content:space-between; min-width:0; }
    .m7-detail-top { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:8px 14px; padding-bottom:10px; border-bottom:1px solid var(--rule); }
    .m7-detail-meta { min-width:0; }
    .m7-detail-title { display:flex; align-items:baseline; gap:8px; }
    .m7-detail-sym { font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:700; color:var(--accent); }
    .m7-detail-name { font-family:'Source Serif 4',Georgia,serif; font-size:15px; font-weight:700; color:var(--ink); }
    .m7-detail-kpis { margin-top:4px; display:flex; flex-wrap:wrap; gap:4px 8px; font-family:'IBM Plex Mono',monospace; font-size:10.5px; color:var(--muted); font-variant-numeric:tabular-nums; }
    .m7-detail-kpis strong { color:var(--ink); font-weight:600; }
    .m7-detail-readout { text-align:right; flex-shrink:0; }
    .m7-active-val { font-family:'IBM Plex Mono',monospace; font-size:22px; font-weight:700; color:var(--ink); font-variant-numeric:tabular-nums; line-height:1.1; }
    .m7-delta-line { margin-top:3px; display:flex; align-items:center; justify-content:flex-end; gap:6px; font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:600; color:var(--muted); font-variant-numeric:tabular-nums; }
    .m7-day-delta-line { margin-top:2px; font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); font-variant-numeric:tabular-nums; }
    .m7-svg-wrap { margin:12px 0; }
    .m7-detail-svg { display:block; width:100%; height:auto; overflow:visible; }
    .m7-grid-line { stroke:var(--muted); stroke-opacity:.28; stroke-dasharray:3 3; stroke-width:1; }
    .m7-baseline { stroke:var(--muted); stroke-opacity:.45; stroke-width:1; }
    .m7-guide-line { stroke:var(--muted); stroke-opacity:.5; stroke-dasharray:2 2; stroke-width:1; }
    .m7-axis-y { fill:var(--muted); font-size:10px; font-family:'IBM Plex Mono',monospace; }
    .m7-axis-x { fill:var(--muted); font-size:10px; font-family:'IBM Plex Mono',monospace; font-weight:500; }
    .m7-axis-x.is-active { fill:var(--ink); font-weight:700; }
    .m7-day-node { cursor:pointer; }
    .m7-day-strip { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:4px; padding-top:8px; border-top:1px solid var(--rule); }
    .m7-day-btn { border:1px solid transparent; background:var(--tint); color:var(--ink); padding:5px 3px; text-align:center; cursor:pointer; display:flex; flex-direction:column; gap:2px; min-width:0; transition:background .15s,border-color .15s; }
    .m7-day-btn:hover { border-color:var(--rule); }
    .m7-day-btn.is-active { background:var(--ink); color:var(--paper); border-color:var(--ink); }
    .m7-day-btn-date { font-family:'IBM Plex Mono',monospace; font-size:9.5px; opacity:.82; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .m7-day-btn-val { font-family:'IBM Plex Mono',monospace; font-size:10px; font-weight:700; font-variant-numeric:tabular-nums; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .m7-matrix { background:var(--paper); border:1px solid var(--rule); display:flex; flex-direction:column; min-width:0; }
    .m7-group[hidden] { display:none !important; }
    .m7-group-head { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 12px; background:var(--tint); border-bottom:1px solid var(--rule); font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--muted); }
    .m7-group + .m7-group .m7-group-head { border-top:1px solid var(--rule); }
    .m7-row { width:100%; border:0; border-bottom:1px solid var(--rule); background:transparent; color:var(--ink); padding:8px 12px; display:flex; align-items:center; justify-content:space-between; gap:8px; text-align:left; cursor:pointer; transition:background .15s; }
    .m7-row:last-child { border-bottom:0; }
    .m7-row:hover { background:var(--tint); }
    .m7-row.is-selected { background:var(--tint); box-shadow:inset 0 -2px 0 var(--accent); }
    .m7-row-id { display:flex; align-items:baseline; gap:6px; min-width:0; flex:1; }
    .m7-row-sym { font-family:'IBM Plex Mono',monospace; font-size:11px; font-weight:700; color:var(--ink); flex-shrink:0; }
    .m7-row.is-selected .m7-row-sym { color:var(--accent); }
    .m7-row-name { font-family:'Source Serif 4',Georgia,serif; font-size:11.5px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .m7-mini-svg { flex-shrink:0; display:block; overflow:visible; }
    .m7-row-nums { text-align:right; flex-shrink:0; width:80px; display:flex; flex-direction:column; align-items:flex-end; }
    .m7-row-val { font-family:'IBM Plex Mono',monospace; font-size:11.5px; font-weight:700; color:var(--ink); font-variant-numeric:tabular-nums; line-height:1.2; }
    .m7-row-pct { font-family:'IBM Plex Mono',monospace; font-size:10px; font-weight:600; font-variant-numeric:tabular-nums; line-height:1.2; margin-top:2px; white-space:nowrap; }
    @media (max-width: 980px) { .m7-grid { grid-template-columns:1fr; } }
    @media (max-width: 600px) { .m7-detail-readout { text-align:left; } .m7-delta-line { justify-content:flex-start; } .m7-day-strip { display:flex; overflow-x:auto; gap:4px; padding-bottom:2px; } .m7-day-btn { min-width:64px; flex:0 0 auto; padding:5px 4px; } }
    .media-satire-row { display:grid; grid-template-columns:2fr 1fr; gap:24px; align-items:stretch; margin-top:24px; padding-top:24px; border-top:1px solid var(--rule); }
    .media-satire-row.is-cartoon-only { display:flex; justify-content:center; }
    .media-satire-row.is-cartoon-only .cartoon-box { max-width:560px; width:100%; }
    .video-slot, .cartoon-box { margin:0; height:100%; display:flex; flex-direction:column; padding:16px 18px; border:1px solid var(--ink); background:var(--tint); }
    .video-slot { justify-content:center; }
    .cartoon-head { display:flex; justify-content:space-between; align-items:baseline; gap:8px; padding-bottom:8px; margin-bottom:10px; border-bottom:1px solid var(--rule); }
    .cartoon-head .box-kicker { margin:0; }
    .cartoon-box h3 { font-family:'Playfair Display',serif; font-size:19px; line-height:1.25; margin:0 0 12px; }
    .cartoon-frame { margin:auto 0; border:1px solid var(--ink); background:var(--paper); overflow:hidden; }
    .cartoon-frame img { width:100%; height:auto; display:block; }
    .cartoon-box figcaption { margin-top:12px; padding-top:10px; border-top:1px solid #D6D0C4; font-size:12px; color:#3A352E; line-height:1.5; }
    .video-live iframe, .video-live video { width:100%; aspect-ratio:16/9; border:1px solid var(--ink); display:block; }
    ${
      hasDraftVideoPlaceholder
        ? `.video-placeholder { border:1px dashed #8A8275; background:var(--paper); padding:28px; text-align:center; aspect-ratio:16/9; display:flex; flex-direction:column; justify-content:center; align-items:center; }`
        : ''
    }
    .box-kicker { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--accent); margin-bottom:6px; }
    .archive-section { margin-top:44px; padding-top:24px; border-top:3px solid var(--ink); break-inside:avoid; }
    .archive-head { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:12px; padding-bottom:12px; margin-bottom:18px; border-bottom:1px solid var(--ink); }
    .archive-head h2 { font-family:'Playfair Display',serif; font-size:26px; margin:0; line-height:1.15; }
    .archive-sub { font-style:italic; font-size:13px; color:var(--muted); margin:4px 0 0; }
    .archive-head-right { display:flex; flex-wrap:wrap; align-items:center; gap:14px; }
    .archive-all-link { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--accent); text-underline-offset:4px; }
    .archive-all-link:hover { color:var(--ink); }
    .archive-filter-bar { display:grid; grid-template-columns:1.5fr 1fr 1fr auto; gap:10px; align-items:end; padding:14px 16px; margin-bottom:16px; background:var(--tint); border:1px solid var(--rule); border-top:2px solid var(--ink); font-family:system-ui,sans-serif; }
    .archive-filter-field { display:flex; flex-direction:column; gap:4px; min-width:0; }
    .archive-filter-field label { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.11em; color:var(--muted); }
    .archive-filter-field input, .archive-filter-field select { width:100%; padding:8px 10px; font-family:system-ui,sans-serif; font-size:13px; color:var(--ink); background:var(--paper); border:1px solid #9A9184; }
    .archive-filter-field input:focus, .archive-filter-field select:focus { outline:none; border-color:var(--accent); }
    .archive-filter-reset { padding:8px 12px; font-family:system-ui,sans-serif; font-size:12px; font-weight:600; color:var(--ink); background:var(--paper); border:1px solid var(--ink); cursor:pointer; white-space:nowrap; }
    .archive-filter-reset:hover { background:var(--ink); color:var(--paper); }
    .archive-matches { margin:0 0 14px; padding:10px 14px; background:var(--paper); border-left:3px solid var(--accent); }
    .archive-matches-title { font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--accent); margin:0 0 6px; }
    .archive-matches ul { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:5px; }
    .archive-matches li { font-size:13px; line-height:1.4; }
    .archive-matches a { color:var(--ink); text-decoration:none; }
    .archive-matches a:hover { color:var(--accent); text-decoration:underline; }
    .archive-match-rubric { font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.06em; color:var(--muted); margin-right:6px; }
    .archive-empty { padding:26px 20px; text-align:center; }
    .archive-empty h3 { font-family:'Playfair Display',serif; font-size:18px; margin:0 0 6px; }
    .archive-empty p { margin:0 0 14px; font-size:13.5px; color:var(--muted); }
    .archive-list { border:1px solid var(--rule); background:#F3EFE6; }
    .archive-item { padding:16px 20px; border-bottom:1px solid var(--rule); }
    .archive-item:last-child { border-bottom:0; }
    .archive-item-meta { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px; }
    .archive-item-meta-left { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .archive-issue-num { font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--accent); }
    .archive-current-tag { font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; background:var(--accent); color:var(--paper); padding:2px 8px; }
    .archive-item-title { font-family:'Playfair Display',serif; font-size:20px; line-height:1.28; margin:0 0 12px; }
    .archive-item-title a { color:var(--ink); text-decoration:none; }
    .archive-item-title a:hover { color:var(--accent); text-decoration:underline; text-underline-offset:4px; }
    .archive-lang-row { display:flex; flex-wrap:wrap; align-items:center; gap:6px 8px; }
    .archive-lang-label { font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:#6E665B; margin-right:4px; }
    .archive-lang-link { display:inline-flex; align-items:center; gap:6px; padding:4px 9px; border:1px solid var(--rule); background:var(--paper); color:#3A352E; text-decoration:none; font-family:system-ui,sans-serif; font-size:12px; transition:background .15s,border-color .15s,color .15s; }
    .archive-lang-link:hover { border-color:var(--ink); background:var(--ink); color:var(--paper); }
    .archive-lang-link.is-active { border-color:var(--accent); color:var(--ink); font-weight:700; box-shadow:inset 0 -2px 0 var(--accent); }
    .archive-lang-link.is-active:hover { background:var(--accent); color:var(--paper); }
    .archive-flag-img { width:16px; height:11px; display:block; object-fit:cover; box-shadow:0 0 0 1px rgba(0,0,0,.15); flex-shrink:0; }
    .privacy-section { margin-top:44px; padding:26px 32px 30px; border-top:3px solid var(--ink); border-left:1px solid var(--rule); border-right:1px solid var(--rule); border-bottom:1px solid var(--rule); background:#F3EFE6; break-inside:avoid; }
    .privacy-head { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:12px; padding-bottom:14px; margin-bottom:16px; border-bottom:1px solid var(--ink); }
    .privacy-head h2 { font-family:'Playfair Display',serif; font-size:24px; margin:0; line-height:1.15; }
    .privacy-sub { font-style:italic; font-size:13px; color:var(--muted); margin:4px 0 0; }
    .cookie-settings-btn { font-family:system-ui,sans-serif; font-size:12px; font-weight:600; color:var(--ink); background:var(--paper); border:1px solid var(--ink); padding:7px 14px; cursor:pointer; white-space:nowrap; }
    .cookie-settings-btn:hover { background:var(--ink); color:var(--paper); }
    .consent-status-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding:10px 14px; margin-bottom:20px; background:var(--paper); border:1px solid var(--rule); font-family:system-ui,sans-serif; font-size:12px; }
    .consent-status-label { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--muted); margin-right:6px; }
    .cookie-link-btn { font-family:system-ui,sans-serif; font-size:12px; font-weight:600; color:var(--accent); background:transparent; border:0; padding:0; text-decoration:underline; text-underline-offset:3px; cursor:pointer; }
    .cookie-link-btn:hover { color:var(--ink); }
    .privacy-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; font-size:12.5px; color:#3A352E; line-height:1.6; }
    .privacy-col h3 { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.11em; color:var(--accent); margin:0 0 6px; }
    .privacy-col p { margin:0; }
    .video-consent-gate { aspect-ratio:16/9; border:1px solid var(--ink); background:var(--paper); padding:22px; text-align:center; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:8px; }
    .video-consent-gate strong { font-family:'Playfair Display',serif; font-size:18px; color:var(--ink); }
    .video-consent-gate p { margin:0; max-width:440px; font-size:13px; color:var(--muted); line-height:1.5; }
    .video-consent-actions { display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:8px; }
    .consent-banner { position:fixed; left:0; right:0; bottom:0; z-index:900; background:var(--paper); border-top:2px solid var(--ink); box-shadow:0 -8px 24px rgba(22,20,18,.15); }
    .consent-banner-inner { max-width:1360px; margin:0 auto; padding:16px 24px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:16px; }
    .consent-banner-copy { flex:1 1 520px; }
    .consent-kicker { display:flex; flex-wrap:wrap; align-items:center; gap:6px; font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.11em; color:var(--accent); margin-bottom:4px; }
    .consent-kicker a { color:var(--muted); text-underline-offset:2px; }
    .consent-kicker a:hover { color:var(--ink); }
    .consent-title { font-family:'Playfair Display',serif; font-size:18px; font-weight:700; color:var(--ink); margin-bottom:4px; }
    .consent-desc { margin:0; font-size:12.5px; color:#3A352E; line-height:1.55; }
    .consent-actions { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .consent-btn { font-family:system-ui,sans-serif; font-size:12px; font-weight:600; padding:9px 15px; cursor:pointer; white-space:nowrap; transition:background .15s,color .15s; }
    .consent-btn-dark { background:var(--ink); color:var(--paper); border:1px solid var(--ink); }
    .consent-btn-dark:hover { background:#332E29; }
    .consent-btn-light { background:var(--tint); color:var(--ink); border:1px solid var(--ink); }
    .consent-btn-light:hover { background:#fff; }
    .consent-btn-outline { background:var(--paper); color:var(--ink); border:1px solid #9A9184; }
    .consent-btn-outline:hover { border-color:var(--ink); background:#fff; }
    .consent-btn-accent { background:var(--accent); color:var(--paper); border:1px solid var(--accent); }
    .consent-btn-accent:hover { background:#6E161B; }
    .consent-modal-backdrop { position:fixed; inset:0; z-index:950; background:rgba(22,20,18,.62); display:flex; align-items:center; justify-content:center; padding:16px; }
    .consent-modal { width:100%; max-width:580px; max-height:90vh; overflow-y:auto; background:var(--paper); border:2px solid var(--ink); box-shadow:0 20px 50px rgba(0,0,0,.35); }
    .consent-modal-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:16px 20px; background:var(--tint); border-bottom:1px solid var(--ink); }
    .consent-modal-head h2 { font-family:'Playfair Display',serif; font-size:21px; margin:2px 0 0; }
    .consent-close-btn { font-family:system-ui,sans-serif; font-size:20px; line-height:1; background:transparent; border:1px solid transparent; color:var(--muted); padding:4px 8px; cursor:pointer; }
    .consent-close-btn:hover { color:var(--ink); border-color:#9A9184; }
    .consent-modal-body { padding:18px 20px 20px; display:flex; flex-direction:column; gap:12px; }
    .consent-cat { display:block; padding:12px 14px; border:1px solid var(--rule); background:var(--paper); cursor:pointer; }
    .consent-cat.is-locked { background:rgba(239,236,227,.65); cursor:default; }
    .consent-cat:not(.is-locked):hover { border-color:var(--ink); }
    .consent-cat-row { display:flex; align-items:center; justify-content:space-between; gap:12px; font-family:system-ui,sans-serif; font-size:13px; color:var(--ink); }
    .consent-cat input[type="checkbox"] { width:16px; height:16px; accent-color:var(--accent); cursor:pointer; }
    .consent-cat p { margin:6px 0 0; font-size:12px; color:var(--muted); line-height:1.5; }
    .consent-modal-foot { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding-top:12px; border-top:1px solid var(--rule); }
    .consent-modal-links { display:flex; gap:12px; font-family:system-ui,sans-serif; font-size:12px; }
    .consent-modal-links a { color:var(--muted); text-underline-offset:2px; }
    .consent-modal-links a:hover { color:var(--accent); }
    footer { margin-top:28px; padding:28px 32px 34px; border-top:3px solid var(--ink); border-left:1px solid var(--rule); border-right:1px solid var(--rule); border-bottom:1px solid var(--rule); background:var(--tint); font-size:13px; break-inside:avoid; }
    .impressum-head { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:12px; padding-bottom:14px; margin-bottom:18px; border-bottom:1px solid var(--ink); }
    .impressum-head h2 { font-family:'Playfair Display',serif; font-size:24px; margin:0; line-height:1.15; }
    .impressum-head-actions { display:flex; flex-wrap:wrap; align-items:center; gap:14px; }
    .back-to-top { font-family:system-ui,sans-serif; font-size:12px; font-weight:600; color:var(--muted); text-decoration:none; }
    .back-to-top:hover { color:var(--accent); }
    .ai-notice { padding:14px 16px; background:var(--paper); border:1px solid var(--ink); font-size:14px; font-weight:600; line-height:1.55; margin-bottom:22px; }
    .impressum-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; font-size:12.5px; color:#3A352E; line-height:1.6; }
    .impressum-col h3 { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); margin:0 0 8px; }
    .impressum-col p { margin:0 0 8px; }
    .impressum-intro { color:var(--muted); }
    .impressum-chief { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--ink); margin-bottom:6px; }
    .impressum-address { font-style:normal; font-weight:600; color:var(--ink); line-height:1.45; margin-bottom:8px; }
    .impressum-contact-label { font-family:system-ui,sans-serif; font-size:10px; text-transform:uppercase; letter-spacing:.08em; color:#6E665B; margin-right:6px; }
    .impressum-mail { font-family:'IBM Plex Mono',monospace; font-size:12px; color:var(--ink); text-underline-offset:2px; }
    .impressum-mail:hover { color:var(--accent); }
    .impressum-links { margin-top:22px; padding-top:14px; border-top:1px solid var(--rule); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; }
    .footer-lang-list { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .footer-lang-link { display:inline-flex; align-items:center; gap:5px; font-family:system-ui,sans-serif; font-size:11px; text-decoration:none; color:var(--muted); padding:2px 4px; }
    .footer-lang-link:hover { color:var(--ink); }
    .footer-lang-link.is-active { font-weight:700; color:var(--accent); text-decoration:underline; text-underline-offset:4px; }
    .footer-flag-img { width:14px; height:10px; display:block; object-fit:cover; box-shadow:0 0 0 1px rgba(0,0,0,.15); }
    @media (max-width: 960px) {
      .page { padding:12px 14px 56px; }
      .broadsheet-grid, .markets-cols, .mkt-trend-grid, .media-satire-row, .privacy-grid, .impressum-grid, .archive-filter-bar { grid-template-columns:1fr; }
      .front-digest-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
      .markets-col { padding:14px 0 0; border-left:0; border-top:1px solid var(--rule); }
      .markets-col:first-child { padding-top:0; border-top:0; }
      .article.span-2 { grid-column:span 1; }
      .article-body.two-col-text { columns:1; }
      .privacy-section, footer { padding:22px 18px; }
      .consent-banner-inner { padding:14px 16px; }
      .floating-quick-nav select { max-width:155px; }
      .front-weather-grid { grid-template-columns:repeat(3,1fr); }
      .air-uv-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
      .front-forecast-grid { grid-template-columns:1fr; }
    }
    @media (max-width: 600px) {
      .front-digest-grid { grid-template-columns:1fr; }
      .front-weather-grid { grid-template-columns:repeat(2,1fr); }
      .air-uv-grid { grid-template-columns:1fr; }
      .air-uv-sep, .search-bar-sep { display:none; }
    }
    @media print {
      :root, html[data-reading-theme="sepia"], html[data-reading-theme="dark"] { --paper:#ffffff; --tint:#ffffff; --ink:#000000; --muted:#333333; --rule:#cccccc; --accent:#000000; }
      body { background:#fff !important; color:#000 !important; }
      .page { max-width:none; padding:0; }
      .flag-bar, .rubric-nav, .no-print, .consent-banner, .consent-modal-backdrop, .focus-modal-backdrop { display:none !important; }
      .rubric { page-break-before:auto; }
      article, figure, aside { break-inside:avoid; }
    }
    ${buildStaticExtrasCss()}
    ${buildWeatherSatelliteStyles()}
    ${buildBreakingTickerCss()}
  </style>
</head>
<body id="top" data-active-lang="${edition.lang}">
  <div class="page">
    ${buildBreakingTickerHtml(edition.lang, breakingTickerConfig)}
    <!-- FLAGGENAUSWAHL (DROP-DOWN): Zum manuellen Anpassen der aktiven Sprache einfach class="is-active", Trigger-Flagge und data-active-lang anpassen -->
    <nav class="flag-bar" aria-label="${escapeHtml(ui.languageBarLabel)}">
      <div class="lang-dropdown" data-lang-dropdown="true">
        <button type="button" class="lang-dropdown-btn" data-lang-dropdown-toggle="true" aria-haspopup="true" aria-expanded="false" aria-controls="static-lang-menu" aria-label="${escapeHtml(`${ui.languageBarLabel}: ${activeLangMeta.nativeLabel}`)}" title="${escapeHtml(`${ui.languageBarLabel}: ${activeLangMeta.nativeLabel}`)}">
          <img src="${getFlagImagePath(edition.lang)}" alt="" class="flag-img flag-img-trigger" width="20" height="14" />
          <svg class="lang-dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="lang-dropdown-menu" id="static-lang-menu" data-lang-dropdown-menu="true" hidden>
          ${flagLinksHtml}
        </div>
      </div>
      <div class="bar-actions">
        <span class="meta-mono">${escapeHtml(ui.dateLine)}</span>
        ${buildPwaTopBarButtonHtml(edition.lang)}
      </div>
    </nav>
${
  archiveLinkContext === 'archive-issue'
    ? `
    <!-- THAILAND-AKTUELL-ARCHIVE-NAV-BAR:START -->
    <div class="archive-return-bar no-print" data-archive-return-bar="top" data-issue-slug="${escapeHtml(currentIssueSlug)}" data-issue-number="${currentIssueNumber}" data-lang="${edition.lang}" role="region" aria-label="${escapeHtml(archiveLabels.archivedIssueTag)}" hidden>
      <div class="archive-return-info">
        <span class="archive-return-badge" data-archive-return-badge="true">${escapeHtml(archiveLabels.archivedIssueTag)}</span>
        <span class="archive-return-meta" data-archive-return-meta="true">${escapeHtml(ui.issueLine)} · ${escapeHtml(ui.dateLine)}</span>
      </div>
      <div class="archive-return-actions">
        <a class="archive-return-primary" data-archive-return-current="true" href="../${encodeURIComponent(currentIssueSlug)}/thailand-aktuell-${edition.lang}.html">← ${escapeHtml(archiveLabels.backToCurrentIssueLabel(currentIssueNumber))}</a>
        <a class="archive-return-secondary" data-archive-return-overview="true" href="../archiv.html?lang=${edition.lang}">${escapeHtml(archiveLabels.allIssuesShortLabel)}</a>
      </div>
    </div>
    <!-- THAILAND-AKTUELL-ARCHIVE-NAV-BAR:END -->`
    : ''
}

    <header class="masthead">
      <div class="masthead-meta">
        <span>${escapeHtml(ui.issueLine)}</span>
        <span>${escapeHtml(ui.editorInChiefLine)}</span>
        <span>${escapeHtml(ui.dateLine)}</span>
      </div>
      <div class="masthead-title-row">
        <img src="img/logo-emblem.png" alt="" class="masthead-emblem" width="58" height="58" data-testid="masthead-logo-emblem" />
        <h1>${escapeHtml(ui.mastheadTitle)}</h1>
      </div>
      <div class="masthead-sub">${escapeHtml(ui.mastheadSubtitle)}</div>
    </header>

    <nav class="rubric-nav" aria-label="Rubriken">
      ${rubricNavHtml}
      <span class="nav-sep no-print" aria-hidden="true">·</span>
      <button type="button" class="rubric-nav-map-btn no-print" data-masthead-map-toggle="true" aria-expanded="false" aria-controls="thailand-map-drawer"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>${escapeHtml(mapLabels.toolbarButtonLabel)}</span></button>
      <span class="nav-sep" aria-hidden="true">·</span>
      <a href="#archiv">${escapeHtml(archiveLabels.navLabel)}</a>
      <span class="nav-sep" aria-hidden="true">·</span>
      <a href="#datenschutz">${escapeHtml(privacyCopy.navLabel)}</a>
      <span class="nav-sep" aria-hidden="true">·</span>
      <a href="#impressum">${escapeHtml(privacyCopy.impressumLinkLabel)}</a>
    </nav>

    <div class="edition-search-bar no-print" role="search" aria-label="${escapeHtml(readerLabels.searchAriaLabel)}">
      <div class="edition-search-input-wrap">
        <span class="edition-search-icon" aria-hidden="true">⌕</span>
        <input type="search" data-edition-search-input="true" placeholder="${escapeHtml(readerLabels.searchPlaceholder)}" aria-label="${escapeHtml(readerLabels.searchAriaLabel)}" />
        <button type="button" class="edition-search-clear" data-edition-search-clear="true" aria-label="${escapeHtml(readerLabels.clearSearchLabel)}" style="display:none">×</button>
      </div>
      <div class="search-bar-right">
        <span class="edition-search-count meta-mono" data-edition-search-count="true" aria-live="polite" hidden>${escapeHtml(readerLabels.matchCountLabel(totalArticlesCount, totalArticlesCount))}</span>
        <button type="button" class="focus-progress-btn" data-focus-progress-btn="true" title="${escapeHtml(focusLabels.toolbarOpenFocusTitle)}" aria-label="${escapeHtml(focusLabels.toolbarOpenFocusAria(0, totalArticlesCount))}"><span class="focus-progress-row"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--accent)" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span data-focus-progress-label="true">${escapeHtml(focusLabels.toolbarProgressLabel(0, totalArticlesCount))}</span></span><span class="focus-progress-track" aria-hidden="true"><span class="focus-progress-fill" data-focus-progress-fill="true" style="width:0%"></span></span></button>
        <span class="search-bar-sep" aria-hidden="true">|</span>
        <div class="prefs-group">
          <button type="button" class="prefs-btn" data-briefing-drawer-toggle="true" aria-expanded="false" aria-controls="audio-briefing-drawer"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.1" style="color:var(--accent)" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg><span>${escapeHtml(briefingLabels.toolbarButtonLabel)}</span><span class="meta-mono" data-briefing-toolbar-badge="true" hidden></span></button>
        </div>
        <div class="prefs-group">
          <button type="button" class="prefs-btn" data-map-drawer-toggle="true" aria-expanded="false" aria-controls="thailand-map-drawer"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.1" style="color:var(--accent)" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>${escapeHtml(mapLabels.toolbarButtonLabel)}</span></button>
        </div>
        <div class="prefs-group">
          <button type="button" class="prefs-btn" data-my-thailand-toggle="true" data-testid="my-thailand-toggle" aria-expanded="false" aria-controls="my-thailand-panel"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.1" style="color:var(--accent)" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="11" cy="18" r="2" fill="currentColor"/></svg><span>${escapeHtml(myThLabels.toolbarButtonLabel)}</span><span class="bm-count-badge" data-my-thailand-count-badge="true" hidden></span></button>
        </div>
        <div class="prefs-group" role="group" aria-label="${escapeHtml(bookmarkLabels.drawerToggleLabel)}">
          <button type="button" class="prefs-btn" data-bookmarks-drawer-toggle="true" aria-expanded="false" aria-controls="bookmarks-drawer-panel"><svg class="bm-ico" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg><span>${escapeHtml(bookmarkLabels.drawerToggleLabel)}</span><span class="bm-count-badge" data-bookmarks-count-badge="true">0</span></button>
          <button type="button" class="prefs-btn" data-bookmarks-filter-toggle="true" aria-pressed="false">${escapeHtml(bookmarkLabels.filterOnlyLabel)}</button>
        </div>
        <span class="search-bar-sep" aria-hidden="true">|</span>
        <div class="reading-prefs-bar" role="group" aria-label="${escapeHtml(readingPrefsLabels.toolbarAriaLabel)}">
          <div class="prefs-group" role="group" aria-label="${escapeHtml(readingPrefsLabels.fontSizeGroupLabel)}">
            <button type="button" class="prefs-btn prefs-font-btn" data-reading-size-btn="-1" aria-label="${escapeHtml(readingPrefsLabels.decreaseFontLabel)}">A−</button>
            <button type="button" class="prefs-btn prefs-font-btn" data-reading-size-btn="1" aria-label="${escapeHtml(readingPrefsLabels.increaseFontLabel)}">A+</button>
          </div>
          <div class="prefs-group" role="group" aria-label="${escapeHtml(readingPrefsLabels.themeGroupLabel)}">
            ${READING_THEMES.map(
              (theme) =>
                `<button type="button" class="prefs-btn${theme === 'paper' ? ' is-active' : ''}" data-reading-theme-btn="${theme}" aria-pressed="${
                  theme === 'paper' ? 'true' : 'false'
                }">${escapeHtml(readingPrefsLabels.themeLabels[theme])}</button>`
            ).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="my-th-active-strip no-print" data-my-thailand-active-strip="true" data-testid="my-thailand-active-strip" role="region" aria-label="${escapeHtml(myThLabels.panelHeading)}" hidden>
      <div class="my-th-active-info">
        <span class="my-th-active-badge" data-my-thailand-active-summary="true"></span>
        <span class="my-th-active-list" data-my-thailand-active-list="true"></span>
      </div>
      <div class="my-th-active-actions">
        <button type="button" class="bookmarks-drawer-btn" data-my-thailand-open-inline="true">${escapeHtml(myThLabels.toolbarButtonLabel)}</button>
        <button type="button" class="bookmarks-drawer-btn is-active" data-my-thailand-show-all-inline="true">${escapeHtml(myThLabels.showAllLabel)}</button>
      </div>
    </div>

    <section id="my-thailand-panel" class="my-th-drawer no-print" data-my-thailand-drawer="true" data-testid="my-thailand-panel" aria-label="${escapeHtml(myThLabels.panelHeading)}" hidden>
      <div class="bookmarks-drawer-head">
        <div>
          <div class="bookmarks-drawer-title">
            <h2>${escapeHtml(myThLabels.panelHeading)}</h2>
            <span class="meta-mono" data-my-thailand-drawer-count="true">(${escapeHtml(myThLabels.selectedCountLabel(0, edition.rubrics.length))})</span>
          </div>
          <p class="my-th-sub">${escapeHtml(myThLabels.panelSubtitle)}</p>
        </div>
        <div class="bookmarks-drawer-actions">
          <button type="button" class="bookmarks-drawer-btn" data-my-thailand-apply="true" hidden>${escapeHtml(myThLabels.applyFilterLabel)}</button>
          <button type="button" class="bookmarks-drawer-btn" data-my-thailand-select-all="true">${escapeHtml(myThLabels.selectAllLabel)}</button>
          <button type="button" class="bookmarks-drawer-btn" data-my-thailand-reset="true" hidden>${escapeHtml(myThLabels.resetLabel)}</button>
          <button type="button" class="bookmarks-drawer-btn" data-my-thailand-close="true" aria-label="${escapeHtml(myThLabels.closeLabel)}">×</button>
        </div>
      </div>
      <div class="my-th-grid">
        ${edition.rubrics
          .map(
            (r) =>
              `<button type="button" class="my-th-chip" data-my-thailand-rubric="${r.id}" data-testid="my-thailand-rubric-${r.id}" aria-pressed="false"><span>${escapeHtml(
                r.title
              )}</span><span class="my-th-chip-meta" data-my-thailand-chip-meta="${r.id}">${r.articles.length}</span></button>`
          )
          .join('')}
      </div>
      <p class="my-th-hint" data-my-thailand-empty-hint="true">${escapeHtml(myThLabels.emptySelectionHint)}</p>
    </section>

    <div class="briefing-mini-bar no-print" data-briefing-mini-bar="true" role="region" aria-label="${escapeHtml(briefingLabels.nowPlayingLabel)}" hidden>
      <div class="briefing-mini-info">
        <div class="briefing-mini-wave" data-briefing-mini-waveform="true" data-wave-state="idle" aria-hidden="true">${staticBriefingMiniWaveHtml}</div>
        <span class="briefing-mini-count" data-briefing-mini-count="true">1/${dailyBriefingItems.length}</span>
        <span class="briefing-mini-rubric" data-briefing-mini-rubric="true"></span>
        <span class="briefing-mini-headline" data-briefing-mini-headline="true"></span>
      </div>
      <div class="briefing-mini-actions">
        <button type="button" class="briefing-mini-rate" data-briefing-mini-rate="true" aria-label="${escapeHtml(briefingLabels.cycleSpeedLabel)}">1×</button>
        <button type="button" class="briefing-mini-btn is-primary" data-briefing-mini-play="true">❚❚ ${escapeHtml(briefingLabels.pauseLabel)}</button>
        <button type="button" class="briefing-mini-btn" data-briefing-mini-next="true" aria-label="${escapeHtml(briefingLabels.nextTrackLabel)}">⏭</button>
        <button type="button" class="briefing-mini-btn" data-briefing-mini-stop="true" aria-label="${escapeHtml(briefingLabels.stopLabel)}">■</button>
        <button type="button" class="briefing-mini-btn" data-briefing-mini-open="true">${escapeHtml(briefingLabels.openDrawerLabel)}</button>
      </div>
    </div>

    <section id="audio-briefing-drawer" class="briefing-drawer no-print" data-briefing-drawer="true" aria-label="${escapeHtml(briefingLabels.drawerHeading)}" hidden>
      <div class="briefing-head">
        <div class="briefing-head-title">
          <h2>${escapeHtml(briefingLabels.drawerHeading)}</h2>
          <span class="briefing-head-sub">${escapeHtml(briefingLabels.drawerSubtitle)}</span>
        </div>
        <div class="briefing-head-right">
          <span class="briefing-dur-badge" data-briefing-duration="true">${escapeHtml(briefingLabels.durationApproxLabel(initialBriefingApproxMin))}</span>
          <button type="button" class="bookmarks-drawer-btn" data-briefing-drawer-close="true" aria-label="${escapeHtml(briefingLabels.closeLabel)}">×</button>
        </div>
      </div>
      <div class="briefing-player">
        <div class="briefing-player-top">
          <div class="briefing-player-meta">
            <div class="briefing-player-badges">
              <span class="briefing-status-pill" data-briefing-status="true">${escapeHtml(briefingLabels.readyStatusLabel)}</span>
              <span class="meta-mono" data-briefing-progress="true">${escapeHtml(briefingLabels.trackProgressLabel(1, dailyBriefingItems.length))}</span>
              <span aria-hidden="true">·</span>
              <span class="briefing-player-rubric" data-briefing-rubric="true">${escapeHtml(initialBriefingTrack?.rubricTitle ?? '')}</span>
            </div>
            <p class="briefing-player-headline" data-briefing-headline="true">${escapeHtml(initialBriefingTrack?.headline ?? '')}</p>
          </div>
          <div class="briefing-player-controls">
            <div class="briefing-transport">
              <button type="button" class="briefing-ctrl-btn" data-briefing-prev="true" aria-label="${escapeHtml(briefingLabels.prevTrackLabel)}" disabled>⏮</button>
              <button type="button" class="briefing-ctrl-btn is-primary" data-briefing-play="true">▶ ${escapeHtml(briefingLabels.playBriefingLabel)}</button>
              <button type="button" class="briefing-ctrl-btn" data-briefing-next="true" aria-label="${escapeHtml(briefingLabels.nextTrackLabel)}" disabled>⏭</button>
              <button type="button" class="briefing-ctrl-btn is-stop" data-briefing-stop="true" aria-label="${escapeHtml(briefingLabels.stopLabel)}" hidden>■</button>
            </div>
          </div>
        </div>
        <div class="briefing-player-wave-row">
          <div class="briefing-wave-wrap">
            <div class="briefing-waveform" role="img" aria-label="${escapeHtml(briefingLabels.waveformAriaLabel)}" data-briefing-waveform="true" data-wave-state="idle" data-wave-rate="1">${staticBriefingWaveformHtml}</div>
            <div class="briefing-wave-stats">
              <span data-briefing-chunk-progress="true" hidden></span>
              <span class="briefing-wave-rate-val" data-briefing-current-rate="true">1×</span>
            </div>
          </div>
          <div class="briefing-speed-wrap" data-briefing-speed-controls="true">
            <span class="briefing-speed-label">${escapeHtml(briefingLabels.speedLabel)}</span>
            <div class="briefing-rates" role="group" aria-label="${escapeHtml(briefingLabels.speedLabel)}">
              <button type="button" class="briefing-rate-step" data-briefing-rate-decrease="true" aria-label="${escapeHtml(briefingLabels.decreaseSpeedLabel)}" title="${escapeHtml(briefingLabels.decreaseSpeedLabel)}">−</button>${staticBriefingRatesHtml}<button type="button" class="briefing-rate-step is-inc" data-briefing-rate-increase="true" aria-label="${escapeHtml(briefingLabels.increaseSpeedLabel)}" title="${escapeHtml(briefingLabels.increaseSpeedLabel)}">+</button>
            </div>
            <button type="button" class="briefing-rate-reset" data-briefing-rate-reset="true" aria-label="${escapeHtml(briefingLabels.speedResetLabel)}" hidden>1×</button>
          </div>
        </div>
      </div>
      <p class="briefing-unsupported" data-briefing-unsupported="true" hidden>${escapeHtml(briefingLabels.unsupportedNotice)}</p>
      <div class="briefing-tabs" role="tablist" aria-label="${escapeHtml(briefingLabels.modeTabsAriaLabel)}">
        <button type="button" role="tab" aria-selected="true" class="briefing-tab is-active" data-briefing-tab="briefing">${escapeHtml(briefingLabels.modeBriefingLabel(dailyBriefingItems.length))}</button>
        <button type="button" role="tab" aria-selected="false" class="briefing-tab" data-briefing-tab="bookmarks">${escapeHtml(briefingLabels.modeBookmarksLabel(0))}</button>
        <button type="button" role="tab" aria-selected="false" class="briefing-tab" data-briefing-tab="edition">${escapeHtml(briefingLabels.modeEditionLabel(allEditionAudioItems.length))}</button>
      </div>
      <div class="briefing-empty" data-briefing-empty="true" hidden><strong>${escapeHtml(briefingLabels.emptyBookmarksHeading)}</strong><p>${escapeHtml(briefingLabels.emptyBookmarksBody)}</p></div>
      <ol class="briefing-digest-grid" data-briefing-digest-grid="true">${staticBriefingDigestHtml}</ol>
      <ol class="briefing-queue-list" data-briefing-queue-list="true" hidden></ol>
    </section>

    <section id="bookmarks-drawer-panel" class="bookmarks-drawer no-print" data-bookmarks-drawer="true" aria-label="${escapeHtml(bookmarkLabels.drawerHeading)}" hidden>
      <div class="bookmarks-drawer-head">
        <div class="bookmarks-drawer-title">
          <h2>${escapeHtml(bookmarkLabels.drawerHeading)}</h2>
          <span class="meta-mono" data-bookmarks-drawer-count="true">(${escapeHtml(bookmarkLabels.savedCountLabel(0))})</span>
        </div>
        <div class="bookmarks-drawer-actions">
          <button type="button" class="bookmarks-drawer-btn" data-bookmarks-drawer-filter="true" hidden>${escapeHtml(bookmarkLabels.filterOnlyLabel)}</button>
          <button type="button" class="bookmarks-drawer-btn" data-bookmarks-clear-all="true" hidden>${escapeHtml(bookmarkLabels.clearAllLabel)}</button>
          <button type="button" class="bookmarks-drawer-btn" data-bookmarks-drawer-close="true" aria-label="${escapeHtml(bookmarkLabels.closeDrawerLabel)}">×</button>
        </div>
      </div>
      <p class="bookmarks-drawer-empty" data-bookmarks-drawer-empty="true">${escapeHtml(bookmarkLabels.emptyDrawerText)}</p>
      <ul class="bookmarks-drawer-list" data-bookmarks-drawer-list="true" hidden></ul>
    </section>

    <section id="thailand-map-drawer" class="th-map-drawer no-print" data-thailand-map-drawer="true" aria-label="${escapeHtml(mapLabels.drawerHeading)}" hidden>
      <div class="th-map-head">
        <div class="th-map-head-title">
          <h2>${escapeHtml(mapLabels.drawerHeading)}</h2>
          <span class="th-map-head-sub">${escapeHtml(mapLabels.drawerSubtitle)}</span>
        </div>
        <button type="button" class="bookmarks-drawer-btn" data-map-drawer-close="true" aria-label="${escapeHtml(mapLabels.closeLabel)}">×</button>
      </div>
      <div class="th-map-tabs" role="tablist" aria-label="${escapeHtml(mapLabels.mapAriaLabel)}">${staticMapTabsHtml}</div>
      <div class="th-map-grid">
        <div class="th-map-card">
          <div class="th-map-stage">
            <svg viewBox="${THAILAND_MAP_VIEWBOX}" role="img" aria-label="${escapeHtml(mapLabels.mapAriaLabel)}" class="th-map-svg" data-thailand-map-svg="true">
              <rect x="0" y="0" width="380" height="560" class="th-map-sea" />
              <g class="th-map-graticule" stroke-dasharray="2 3" stroke-width="0.75">
                <line x1="152" y1="14" x2="152" y2="546" /><line x1="216" y1="14" x2="216" y2="546" /><line x1="280" y1="14" x2="280" y2="546" />
                <line x1="14" y1="113" x2="366" y2="113" /><line x1="14" y1="247" x2="366" y2="247" /><line x1="14" y1="380" x2="366" y2="380" /><line x1="14" y1="480" x2="366" y2="480" />
              </g>
              <g class="th-map-coord" font-size="8.5" font-family="'IBM Plex Mono',monospace"><text x="14" y="109">18°N</text><text x="14" y="243">14°N</text><text x="14" y="376">10°N</text><text x="14" y="476">7°N</text></g>
              <g transform="translate(342, 42)" class="th-map-compass"><circle cx="0" cy="0" r="14" fill="none" stroke-width="0.8" /><path d="M 0 -10 L 3 0 L 0 -2 L -3 0 Z" class="th-map-compass-needle" /><path d="M 0 10 L 2.2 0 L -2.2 0 Z" fill="none" stroke-width="0.7" /><text x="0" y="-17" text-anchor="middle" font-size="8.5" font-weight="700" font-family="system-ui,sans-serif">${escapeHtml(mapLabels.northLabel)}</text></g>
              <text x="56" y="404" font-size="8.5" letter-spacing="1.6" font-family="Georgia,serif" font-style="italic" text-anchor="middle" transform="rotate(-68 56 404)" class="th-map-sea-label">${escapeHtml(mapLabels.andamanSeaLabel)}</text>
              <text x="248" y="386" font-size="8.5" letter-spacing="1.5" font-family="Georgia,serif" font-style="italic" text-anchor="middle" class="th-map-sea-label">${escapeHtml(mapLabels.gulfOfThailandLabel)}</text>
              <path d="${THAILAND_MAINLAND_PATH}" class="th-map-land" data-map-mainland="true" stroke-width="1.25" stroke-linejoin="round" />
              ${staticMapIslandsHtml}
              ${staticMapPinsHtml}
            </svg>
          </div>
          <p class="th-map-hint">${escapeHtml(mapLabels.hintText)}</p>
        </div>
        <div class="th-map-dossier" data-thailand-map-dossier="true">
          <div class="th-map-dossier-head">
            <div>
              <div class="th-map-dossier-meta"><span class="th-map-dossier-page" data-map-page="true">${escapeHtml(initialMapRegion.editionPage)}</span><span>·</span><span data-map-article-count="true">${escapeHtml(mapLabels.articleCountLabel(initialMapRegion.articleCount))}</span></div>
              <h3 class="th-map-dossier-title" data-map-title="true">${escapeHtml(initialMapRegion.title)}</h3>
              <p class="th-map-dossier-sub" data-map-subtitle="true">${escapeHtml(initialMapRegion.subtitle)}</p>
            </div>
            <a href="#${initialMapRegion.rubricId}" class="th-map-jump-btn" data-map-jump-rubric="true" data-map-jump-link="true">${escapeHtml(mapLabels.jumpToRubricLabel(initialMapRegion.shortLabel))} →</a>
          </div>
          <div class="th-map-weather-box">
            <div class="th-map-weather-top">
              <div class="th-map-weather-now"><span class="th-map-temp-big" data-map-temp="true">${initialMapRegion.currentC}°C</span><span class="th-map-weather-sum" data-map-weather-summary="true">${escapeHtml(initialMapRegion.weatherSummary)}</span></div>
              <span class="meta-mono">${escapeHtml(mapLabels.forecastHeading)}</span>
            </div>
            <div class="th-map-forecast-grid" data-map-days="true">${staticMapInitialDaysHtml}</div>
          </div>
          <div class="th-map-articles-head">${escapeHtml(mapLabels.articlesHeading)}</div>
          <ul class="th-map-articles" data-map-articles="true">${staticMapInitialArticlesHtml}</ul>
        </div>
      </div>
    </section>

    ${frontDigestHtml}

    <section class="front-weather" data-collapsible-widget="front-weather" aria-label="${escapeHtml(ui.frontWeatherHeading)}">
      <div class="front-weather-head">
        <div class="front-weather-head-left">
          <h2>${escapeHtml(ui.frontWeatherHeading)}</h2>
          <span class="meta-mono">${escapeHtml(ui.frontWeatherSubheading)}</span>
          <span class="front-weather-collapsed-summary" data-collapsible-collapsed-summary="front-weather" data-testid="front-weather-collapsed-summary" hidden>${escapeHtml(frontWeatherCollapsedSummary)}</span>
        </div>
        <div class="front-weather-head-right no-print">
          <a href="#servicebox" class="front-weather-studio-cta" data-open-service-tab="weather" data-testid="front-weather-studio-link">🛰 ${escapeHtml(SERVICE_DESK_TAB_LABELS[edition.lang].openWeatherStudioCta)}</a>
          <button type="button" class="ta-collapse-btn" data-collapsible-toggle="front-weather" data-testid="front-weather-toggle" aria-expanded="true" aria-controls="front-weather-collapsible-body"><span data-collapsible-label="front-weather">${escapeHtml(collapseLabels.collapseLabel)}</span><span class="ta-collapse-chevron" aria-hidden="true">▾</span></button>
        </div>
      </div>
      <div id="front-weather-collapsible-body" data-collapsible-body="front-weather">
        <div class="front-weather-grid">${frontWeatherHtml}</div>
      </div>
    </section>
    ${airQualityStripHtml}

    <main>
      <div class="edition-search-empty no-print" data-edition-search-empty="true" style="display:none">
        <h3 data-edition-empty-heading="true">${escapeHtml(readerLabels.noMatchHeading)}</h3>
        <p data-edition-empty-body="true">${escapeHtml(readerLabels.noMatchBody)}</p>
        <button type="button" class="edition-search-reset-btn" data-edition-search-reset="true">${escapeHtml(readerLabels.resetSearchLabel)}</button>
      </div>
      ${rubricsHtml}
    </main>

    ${buildThailandServiceBoxHtml(edition.lang, false, `${frontForecastHtml}${buildWeatherSatelliteHtml(edition.lang)}`)}
    ${buildDailyQuizHtml(edition.lang, edition, { issueSlug: currentIssueSlug })}
    ${buildSubscribeRssBoxHtml(edition.lang, feedPrefix, false)}
    ${buildConsentAdSlotHtml(edition.lang, 'editionBottom')}

    ${archiveSectionHtml}

    ${privacySectionHtml}
${
  archiveLinkContext === 'archive-issue'
    ? `
    <!-- THAILAND-AKTUELL-ARCHIVE-NAV-FOOTER:START -->
    <div class="archive-return-bar is-footer-return no-print" data-archive-return-bar="footer" data-issue-slug="${escapeHtml(currentIssueSlug)}" data-issue-number="${currentIssueNumber}" data-lang="${edition.lang}" role="region" aria-label="${escapeHtml(archiveLabels.archivedIssueTag)}" hidden>
      <div class="archive-return-info">
        <span class="archive-return-badge" data-archive-return-badge="true">${escapeHtml(archiveLabels.archivedIssueTag)}</span>
        <span class="archive-return-meta" data-archive-return-meta="true">${escapeHtml(ui.issueLine)} · ${escapeHtml(ui.dateLine)}</span>
      </div>
      <div class="archive-return-actions">
        <a class="archive-return-primary" data-archive-return-current="true" href="../${encodeURIComponent(currentIssueSlug)}/thailand-aktuell-${edition.lang}.html">← ${escapeHtml(archiveLabels.backToCurrentIssueLabel(currentIssueNumber))}</a>
        <a class="archive-return-secondary" data-archive-return-overview="true" href="../archiv.html?lang=${edition.lang}">${escapeHtml(archiveLabels.allIssuesShortLabel)}</a>
      </div>
    </div>
    <!-- THAILAND-AKTUELL-ARCHIVE-NAV-FOOTER:END -->`
    : ''
}

    <footer id="impressum">
      <div class="impressum-head">
        <h2>${escapeHtml(ui.impressumHeading)}</h2>
        <div class="impressum-head-actions no-print">
          <a href="${escapeHtml(rssFeedHref)}" class="back-to-top">${escapeHtml(readerLabels.rssFeedLabel)}</a>
          <a href="#datenschutz" class="back-to-top">${escapeHtml(privacyCopy.privacyLinkLabel)}</a>
          <button type="button" class="cookie-link-btn" data-open-consent="true">${escapeHtml(
            privacyCopy.cookieSettingsButton
          )}</button>
          <a href="#top" class="back-to-top">↑ ${escapeHtml(ui.backToTopLabel)}</a>
        </div>
      </div>
      <div class="ai-notice">${escapeHtml(ui.impressumAiNotice)}</div>
      <div class="impressum-grid">
        <div class="impressum-col">
          <h3>${escapeHtml(ui.impressumResponsibleLabel)}</h3>
          <p class="impressum-intro">${escapeHtml(ui.impressumLegalIntro)}</p>
          <p class="impressum-chief">${escapeHtml(ui.editorInChiefLine)}</p>
          <address class="impressum-address">
            Stephan Schmidt<br>
            Liebigstraße 29<br>
            30163 Hannover<br>
            Deutschland
          </address>
          <p><span class="impressum-contact-label">${escapeHtml(ui.impressumContactLabel)}:</span><a href="mailto:stephan@trindo.de" class="impressum-mail">stephan@trindo.de</a></p>
          <p><span class="impressum-contact-label">Tel.:</span><a href="tel:+4915756867198" class="impressum-mail">+49 15756867198</a></p>
        </div>
        <div class="impressum-col">
          <h3>${escapeHtml(ui.impressumDisclaimerTitle)}</h3>
          <p>${escapeHtml(ui.impressumDisclaimerText)}</p>
        </div>
        <div class="impressum-col">
          <h3>${escapeHtml(ui.impressumCopyrightTitle)}</h3>
          <p>${escapeHtml(ui.impressumCopyrightText)}</p>
        </div>
      </div>
      <div class="impressum-links">
        <span class="meta-mono">${escapeHtml(ui.editionsLinkedNote)}</span>
        <div class="footer-lang-list no-print">
          ${footerFlagLinksHtml}
        </div>
      </div>
    </footer>
  </div>
  <nav class="floating-quick-nav no-print" data-floating-nav="true" aria-label="${escapeHtml(readerLabels.quickNavAriaLabel)}" hidden>
    <select data-floating-rubric-select="true" aria-label="${escapeHtml(readerLabels.jumpToSectionLabel)}">
      ${floatingNavOptionsHtml}
    </select>
    <span class="floating-nav-sep" aria-hidden="true"></span>
    <a href="#servicebox" class="floating-service-link" data-floating-service-link="true" aria-label="${escapeHtml(readerLabels.serviceLinkAriaLabel)}"><span class="floating-service-dot" aria-hidden="true">✦</span><span>${escapeHtml(readerLabels.serviceLinkShort)}</span></a>
    <span class="floating-nav-sep" aria-hidden="true"></span>
    <button type="button" class="floating-top-btn" data-floating-top-btn="true">↑ ${escapeHtml(readerLabels.backToTopShort)}</button>
  </nav>
${consentBannerAndModalHtml}
  <div id="focus-reader-modal" class="focus-modal-backdrop no-print" data-focus-reader-modal="true" role="dialog" aria-modal="true" aria-label="${escapeHtml(focusLabels.modalAriaLabel)}" hidden>
    <div class="focus-modal-shell">
      <div class="focus-scroll-track" aria-hidden="true"><div class="focus-scroll-bar" data-focus-scroll-progress="true"></div></div>
      <div class="focus-modal-top">
        <div class="focus-top-meta">
          <span class="focus-top-rubric" data-focus-rubric="true"></span>
          <span aria-hidden="true">·</span>
          <span class="meta-mono" data-focus-counter="true"></span>
          <span aria-hidden="true">·</span>
          <span class="meta-mono" data-focus-reading-time="true"></span>
        </div>
        <div class="focus-top-actions">
          <div class="prefs-group" role="group" aria-label="${escapeHtml(readingPrefsLabels.fontSizeGroupLabel)}">
            <button type="button" class="prefs-btn prefs-font-btn" data-reading-size-btn="-1" aria-label="${escapeHtml(readingPrefsLabels.decreaseFontLabel)}">A−</button>
            <button type="button" class="prefs-btn prefs-font-btn" data-reading-size-btn="1" aria-label="${escapeHtml(readingPrefsLabels.increaseFontLabel)}">A+</button>
          </div>
          <button type="button" class="focus-ctrl-btn" data-focus-listen-btn="true">▶ ${escapeHtml(speechLabels.listenLabel)}</button>
          <button type="button" class="focus-ctrl-btn" data-focus-stop-btn="true" hidden>■ ${escapeHtml(speechLabels.stopLabel)}</button>
          <button type="button" class="focus-ctrl-btn" data-focus-bookmark-btn="true" aria-pressed="false"><svg class="bm-ico" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg><span data-focus-bookmark-label="true">${escapeHtml(bookmarkLabels.bookmarkLabel)}</span></button>
          <button type="button" class="focus-ctrl-btn" data-focus-read-toggle="true" aria-pressed="false">✓ <span data-focus-read-toggle-label="true">${escapeHtml(focusLabels.markReadLabel)}</span></button>
          <button type="button" class="focus-close-btn" data-focus-close-btn="true" aria-label="${escapeHtml(focusLabels.closeLabel)}">×</button>
        </div>
      </div>
      <div class="focus-modal-scroll" data-focus-scroll-area="true">
        <article class="focus-modal-article">
          <div class="focus-meta-line" data-focus-meta="true"></div>
          <h2 class="focus-headline" data-focus-headline="true"></h2>
          <p class="focus-subhead" data-focus-subhead="true" hidden></p>
          <figure class="focus-figure" data-focus-figure="true" hidden>
            <img data-focus-img="true" alt="" />
            <figcaption data-focus-figcaption="true"></figcaption>
          </figure>
          <blockquote class="focus-pullquote" data-focus-pullquote="true" hidden></blockquote>
          <div class="focus-article-body" data-focus-body="true"></div>
          <div class="focus-article-foot">
            <div class="focus-share-links" data-focus-share="true"></div>
            <button type="button" class="focus-jump-btn" data-focus-jump-paper="true">${escapeHtml(focusLabels.jumpToPaperLabel)}</button>
          </div>
        </article>
      </div>
      <div class="focus-modal-pager">
        <button type="button" class="focus-pager-btn" data-focus-prev="true">
          <span class="focus-pager-dir">← ${escapeHtml(focusLabels.prevArticleLabel)}</span>
          <span class="focus-pager-title" data-focus-prev-title="true"></span>
        </button>
        <div class="focus-pager-hint" aria-hidden="true">${escapeHtml(focusLabels.keyboardHint)}</div>
        <button type="button" class="focus-pager-btn is-next" data-focus-next="true">
          <span class="focus-pager-dir">${escapeHtml(focusLabels.nextArticleLabel)} →</span>
          <span class="focus-pager-title" data-focus-next-title="true"></span>
        </button>
      </div>
    </div>
  </div>

  <!-- ZENTRALE MEDIEN-DATEI (einmal in shared-media.js oder in der deutschen Ausgabe gepflegt -> gilt für alle 7 HTML-Dateien) -->
  <script src="shared-media.js"></script>
  <script>
    (function () {
      var EMBEDDED_MEDIA = ${serializedImages};
      var EMBEDDED_VIDEO = ${serializedVideo};
      var CONSENT_TEXT = ${serializedConsentText};
      var ARCHIVE_ISSUES = ${serializedArchiveIndex};
      var ARCHIVE_RUBRICS = ${serializedArchiveRubrics};
      var ARCHIVE_UI = ${serializedArchiveUi};
      var READER_UI = ${serializedReaderUi};
      var BOOKMARKS_UI = ${serializedBookmarksUi};
      var MY_THAILAND_UI = ${serializedMyThailandUi};
      var FOCUS_UI = ${serializedFocusUi};
      var SPEECH_UI = ${serializedSpeechUi};
      var BRIEFING_DATA = ${serializedBriefingData};
      var THAILAND_MAP_DATA = ${serializedMapPayload};
      var SPEECH_CONTROLLER = null;
      var ARCHIVE_RUBRIC_IDS = Object.keys(ARCHIVE_RUBRICS);
      var STORAGE_KEY = '${SHARED_MEDIA_STORAGE_KEY}';
      var VIDEO_KEY = '${SHARED_VIDEO_STORAGE_KEY}';
      var CONSENT_KEY = '${CONSENT_STORAGE_KEY}';
      var CONSENT_VER = ${CONSENT_SCHEMA_VERSION};
      var fileConfig = (window.THAILAND_AKTUELL_MEDIA && window.THAILAND_AKTUELL_MEDIA.images) || {};
      var fileVideo = (window.THAILAND_AKTUELL_MEDIA && window.THAILAND_AKTUELL_MEDIA.videoUrl) || '';

      function toHttpsUrl(src) {
        if (!src || typeof src !== 'string') return '';
        var s = src.trim();
        if (/^http:\\/\\//i.test(s)) return 'https://' + s.slice(7);
        return s;
      }

      function isSafeImg(src) {
        if (!src || typeof src !== 'string') return false;
        var s = src.trim();
        if (!s || s.indexOf('..') !== -1) return false;
        return /^(\\/|img\\/|\\.\\/img\\/|https?:\\/\\/|data:image\\/)/i.test(s);
      }

      function readSaved() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) { return {}; }
      }

      function readConsent() {
        try {
          var parsed = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
          if (!parsed || parsed.version !== CONSENT_VER) return null;
          if (typeof parsed.externalMedia !== 'boolean' || typeof parsed.analyticsAds !== 'boolean') return null;
          return parsed;
        } catch (e) {
          return null;
        }
      }

      function saveConsent(extMedia, analyticsAds) {
        var next = {
          version: CONSENT_VER,
          necessary: true,
          externalMedia: Boolean(extMedia),
          analyticsAds: Boolean(analyticsAds),
          updatedAt: new Date().toISOString()
        };
        try { localStorage.setItem(CONSENT_KEY, JSON.stringify(next)); } catch (e) {}
        window.THAILAND_AKTUELL_CONSENT = next;
        try {
          window.dispatchEvent(new CustomEvent('thailand-aktuell:consent', { detail: next }));
        } catch (e) {}
        applyConsentUi(next);
        renderVideo();
      }

      function applyConsentUi(current) {
        window.THAILAND_AKTUELL_CONSENT = current;
        var banner = document.querySelector('[data-consent-banner]');
        var modal = document.querySelector('[data-consent-modal]');
        var statusEl = document.querySelector('[data-consent-status]');
        var extBox = document.getElementById('static-consent-external-media');
        var adsBox = document.getElementById('static-consent-analytics-ads');
        if (extBox) extBox.checked = Boolean(current && current.externalMedia);
        if (adsBox) adsBox.checked = Boolean(current && current.analyticsAds);
        if (statusEl) {
          if (!current) statusEl.textContent = CONSENT_TEXT.notSet;
          else if (current.externalMedia && current.analyticsAds) statusEl.textContent = CONSENT_TEXT.allAccepted;
          else if (!current.externalMedia && !current.analyticsAds) statusEl.textContent = CONSENT_TEXT.necessaryOnly;
          else statusEl.textContent = CONSENT_TEXT.custom;
        }
        var modalOpen = modal && modal.style.display === 'flex';
        if (banner) {
          banner.style.display = (!current && !modalOpen) ? 'block' : 'none';
        }
      }

      function openConsentModal() {
        var current = readConsent();
        var modal = document.querySelector('[data-consent-modal]');
        var banner = document.querySelector('[data-consent-banner]');
        var extBox = document.getElementById('static-consent-external-media');
        var adsBox = document.getElementById('static-consent-analytics-ads');
        if (extBox) extBox.checked = Boolean(current && current.externalMedia);
        if (adsBox) adsBox.checked = Boolean(current && current.analyticsAds);
        if (banner) banner.style.display = 'none';
        if (modal) modal.style.display = 'flex';
      }

      function closeConsentModal() {
        var modal = document.querySelector('[data-consent-modal]');
        if (modal) modal.style.display = 'none';
        applyConsentUi(readConsent());
      }

      function renderSlots() {
        var merged = Object.assign({}, fileConfig, EMBEDDED_MEDIA, readSaved());
        document.querySelectorAll('[data-slot-id]').forEach(function (fig) {
          var id = fig.getAttribute('data-slot-id');
          var rawUrl = merged[id];
          var url = isSafeImg(rawUrl) ? toHttpsUrl(rawUrl) : '';
          var live = fig.querySelector('.photo-live');
          var img = live && live.querySelector('img');
          ${
            hasDraftPhotoPlaceholder
              ? `var ph = fig.querySelector('.photo-placeholder');
          if (url) {
            if (img && img.getAttribute('src') !== url) img.src = url;
            if (live) live.style.display = 'block';
            if (ph && ph.parentNode) ph.parentNode.removeChild(ph);
          } else if (ph) {
            if (live) live.style.display = 'none';
            ph.style.display = 'block';
          }`
              : `if (url) {
            if (img && img.getAttribute('src') !== url) img.src = url;
            if (live) live.style.display = 'block';
          }`
          }
        });
      }

      function buildVideoGateNode(targetSrc) {
        var gate = document.createElement('div');
        gate.className = 'video-consent-gate';
        gate.setAttribute('data-video-embed-src', targetSrc);
        var strong = document.createElement('strong');
        strong.textContent = CONSENT_TEXT.videoGateTitle;
        var p = document.createElement('p');
        p.textContent = CONSENT_TEXT.videoGateBody;
        var actions = document.createElement('div');
        actions.className = 'video-consent-actions no-print';
        var allowBtn = document.createElement('button');
        allowBtn.type = 'button';
        allowBtn.className = 'consent-btn consent-btn-dark';
        allowBtn.setAttribute('data-allow-external-media', 'true');
        allowBtn.textContent = CONSENT_TEXT.videoGateAllowButton;
        var cfgBtn = document.createElement('button');
        cfgBtn.type = 'button';
        cfgBtn.className = 'consent-btn consent-btn-light';
        cfgBtn.setAttribute('data-open-consent', 'true');
        cfgBtn.textContent = CONSENT_TEXT.cookieSettingsButton;
        actions.appendChild(allowBtn);
        actions.appendChild(cfgBtn);
        gate.appendChild(strong);
        gate.appendChild(p);
        gate.appendChild(actions);
        return gate;
      }

      function renderVideo() {
        var savedVideo = '';
        try { savedVideo = localStorage.getItem(VIDEO_KEY) || ''; } catch (e) {}
        var raw = (EMBEDDED_VIDEO || fileVideo || savedVideo || '').trim();
        var section = document.querySelector('[data-video-slot]');
        if (!section || !raw) return;
        var isHttp = /^https?:\\/\\//i.test(raw);
        var isLocalImgVideo = !raw.includes('..') && /^(?:\\/|\\.?\\/)?img\\/[a-zA-Z0-9._-]+\\.(mp4|webm|ogg|mov)$/i.test(raw);
        if (!isHttp && !isLocalImgVideo) return;
        var live = section.querySelector('.video-live');
        if (!live) return;
        ${hasDraftVideoPlaceholder ? `var ph = section.querySelector('.video-placeholder');` : ''}
        var yt = isHttp ? raw.match(/(?:youtube\\.com\\/watch\\?v=|youtu\\.be\\/|youtube\\.com\\/embed\\/|youtube\\.com\\/shorts\\/)([a-zA-Z0-9_-]+)/) : null;
        var vimeo = isHttp ? raw.match(/vimeo\\.com\\/(?:video\\/)?(\\d+)/) : null;
        var targetSrc = '';
        var isDirectVideo = isLocalImgVideo || /\\.(mp4|webm|ogg|mov)(\\?.*)?$/i.test(raw);
        if (yt) {
          targetSrc = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt[1]);
        } else if (vimeo) {
          targetSrc = 'https://player.vimeo.com/video/' + encodeURIComponent(vimeo[1]);
        } else if (isLocalImgVideo) {
          targetSrc = raw.replace(/^\\/img\\//i, 'img/').replace(/^\\.\\/img\\//i, 'img/');
        } else if (isDirectVideo) {
          targetSrc = toHttpsUrl(raw);
        } else {
          return;
        }
        var consent = readConsent();
        var allowExternal = Boolean(consent && consent.externalMedia);
        if (!isDirectVideo && !allowExternal) {
          var existingGate = live.querySelector('.video-consent-gate');
          if (!existingGate || existingGate.getAttribute('data-video-embed-src') !== targetSrc) {
            live.textContent = '';
            live.appendChild(buildVideoGateNode(targetSrc));
          }
        } else {
          var existingMedia = live.querySelector('iframe, video');
          if (!existingMedia || existingMedia.getAttribute('src') !== targetSrc) {
            live.textContent = '';
            if (isDirectVideo) {
              var vid = document.createElement('video');
              vid.src = targetSrc;
              vid.controls = true;
              vid.playsInline = true;
              vid.preload = 'metadata';
              live.appendChild(vid);
            } else {
              var iframe = document.createElement('iframe');
              iframe.src = targetSrc;
              iframe.allowFullscreen = true;
              iframe.title = CONSENT_TEXT.videoHeading || 'Thailand Aktuell Video';
              live.appendChild(iframe);
            }
          }
        }
        live.style.display = 'block';
        ${hasDraftVideoPlaceholder ? `if (ph && ph.parentNode) ph.parentNode.removeChild(ph);` : ''}
      }

      function closeLangDropdowns() {
        document.querySelectorAll('[data-lang-dropdown="true"]').forEach(function (wrap) {
          var btn = wrap.querySelector('[data-lang-dropdown-toggle="true"]');
          var menu = wrap.querySelector('[data-lang-dropdown-menu="true"]');
          if (btn) btn.setAttribute('aria-expanded', 'false');
          if (menu) menu.hidden = true;
        });
      }

      document.addEventListener('click', function (e) {
        var target = e.target;
        if (!target || !target.closest) return;
        var langToggle = target.closest('[data-lang-dropdown-toggle="true"]');
        if (langToggle) {
          e.preventDefault();
          var wrap = langToggle.closest('[data-lang-dropdown="true"]');
          var menu = wrap && wrap.querySelector('[data-lang-dropdown-menu="true"]');
          var isOpen = Boolean(menu && !menu.hidden);
          closeLangDropdowns();
          if (menu && !isOpen) {
            menu.hidden = false;
            langToggle.setAttribute('aria-expanded', 'true');
          }
          return;
        }
        if (!target.closest('[data-lang-dropdown="true"]')) {
          closeLangDropdowns();
        }
        var openBtn = target.closest('[data-open-consent]');
        if (openBtn) {
          e.preventDefault();
          openConsentModal();
          return;
        }
        var closeBtn = target.closest('[data-close-consent]');
        if (closeBtn) {
          closeConsentModal();
          return;
        }
        var allowExtBtn = target.closest('[data-allow-external-media]');
        if (allowExtBtn) {
          var existing = readConsent();
          saveConsent(true, Boolean(existing && existing.analyticsAds));
          return;
        }
        var actionBtn = target.closest('[data-consent-action]');
        if (actionBtn) {
          var action = actionBtn.getAttribute('data-consent-action');
          if (action === 'all') {
            saveConsent(true, true);
            closeConsentModal();
          } else if (action === 'necessary') {
            saveConsent(false, false);
            closeConsentModal();
          } else if (action === 'save') {
            var extBox = document.getElementById('static-consent-external-media');
            var adsBox = document.getElementById('static-consent-analytics-ads');
            saveConsent(Boolean(extBox && extBox.checked), Boolean(adsBox && adsBox.checked));
            closeConsentModal();
          }
          return;
        }
        if (target.hasAttribute && target.hasAttribute('data-consent-modal')) {
          closeConsentModal();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeLangDropdowns();
          var modal = document.querySelector('[data-consent-modal]');
          if (modal && modal.style.display === 'flex') {
            closeConsentModal();
          }
        }
      });

      window.addEventListener('storage', function (e) {
        if (e.key === STORAGE_KEY || e.key === VIDEO_KEY || e.key === null) {
          renderSlots();
          renderVideo();
        }
        if (e.key === CONSENT_KEY || e.key === null) {
          applyConsentUi(readConsent());
          renderVideo();
        }
      });

      function initArchiveFilter() {
        var searchInput = document.querySelector('[data-archive-search]');
        var dateSelect = document.querySelector('[data-archive-date-filter]');
        var rubricSelect = document.querySelector('[data-archive-rubric-filter]');
        var resetBtns = document.querySelectorAll('[data-archive-reset]');
        var countEl = document.querySelector('[data-archive-count]');
        var emptyEl = document.querySelector('[data-archive-empty]');
        if (!searchInput && !dateSelect && !rubricSelect) return;

        function applyArchiveFilter() {
          var q = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
          var tokens = q ? q.split(/\\s+/).filter(Boolean) : [];
          var selectedDate = dateSelect ? dateSelect.value : '';
          var selectedRubric = rubricSelect ? rubricSelect.value : '';
          var hasFilter = Boolean(tokens.length || selectedDate || selectedRubric);
          var visibleCount = 0;

          resetBtns.forEach(function (btn) {
            if (btn.closest('.archive-filter-bar')) {
              btn.style.display = hasFilter ? 'inline-block' : 'none';
            }
          });

          ARCHIVE_ISSUES.forEach(function (issue) {
            var card = document.querySelector('[data-archive-slug="' + issue.slug + '"]');
            if (!card) return;
            var show = true;
            var matched = [];
            var rubricsMap = issue.rubricHeadlines || {};

            if (selectedDate && issue.isoDate !== selectedDate) {
              show = false;
            }

            if (show && selectedRubric) {
              var rList = rubricsMap[selectedRubric] || [];
              if (!tokens.length) {
                rList.forEach(function (h) { matched.push({ rubricId: selectedRubric, headline: h }); });
              } else {
                var meta = [issue.issueLabel, issue.dateLine, issue.isoDate, issue.displayDate, ARCHIVE_RUBRICS[selectedRubric] || ''].join(' ').toLowerCase();
                rList.forEach(function (h) {
                  var c = h.toLowerCase() + ' ' + meta;
                  if (tokens.every(function (t) { return c.indexOf(t) !== -1; })) {
                    matched.push({ rubricId: selectedRubric, headline: h });
                  }
                });
                if (!matched.length) show = false;
              }
            } else if (show && tokens.length) {
              var allText = [issue.issueLabel, issue.dateLine, issue.isoDate, issue.displayDate, issue.leadHeadline].join(' ').toLowerCase();
              ARCHIVE_RUBRIC_IDS.forEach(function (rId) {
                var rList = rubricsMap[rId] || [];
                var rName = (ARCHIVE_RUBRICS[rId] || '').toLowerCase();
                allText += ' ' + rName + ' ' + rList.join(' ').toLowerCase();
                rList.forEach(function (h) {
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
            var hash = selectedRubric ? '#' + selectedRubric : '';
            var primaryLink = card.querySelector('[data-archive-primary-link]');
            if (primaryLink) {
              var base = primaryLink.getAttribute('data-base-href') || issue.hrefBase;
              primaryLink.setAttribute('href', base + hash);
            }
            card.querySelectorAll('[data-archive-lang-link]').forEach(function (a) {
              var base = a.getAttribute('data-base-href');
              if (base) a.setAttribute('href', base + hash);
            });

            var box = card.querySelector('[data-archive-matches]');
            if (box) {
              box.textContent = '';
              if (show && matched.length) {
                var heading = document.createElement('div');
                heading.className = 'archive-matches-title';
                heading.textContent = selectedRubric
                  ? ARCHIVE_UI.rubricPrefix.replace('__RUBRIC__', ARCHIVE_RUBRICS[selectedRubric] || selectedRubric)
                  : ARCHIVE_UI.matchingArticlesHeading;
                box.appendChild(heading);
                var ul = document.createElement('ul');
                matched.slice(0, 6).forEach(function (m) {
                  var li = document.createElement('li');
                  if (!selectedRubric) {
                    var badge = document.createElement('span');
                    badge.className = 'archive-match-rubric';
                    badge.textContent = '[' + (ARCHIVE_RUBRICS[m.rubricId] || m.rubricId) + ']';
                    li.appendChild(badge);
                  }
                  var a = document.createElement('a');
                  a.href = issue.hrefBase + '#' + m.rubricId;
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
            countEl.textContent = visibleCount === ARCHIVE_ISSUES.length
              ? ARCHIVE_UI.totalLabel
              : ARCHIVE_UI.filteredSample.replace('0', String(visibleCount));
          }
          if (emptyEl) {
            emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
          }
        }

        if (searchInput) searchInput.addEventListener('input', applyArchiveFilter);
        if (dateSelect) dateSelect.addEventListener('change', applyArchiveFilter);
        if (rubricSelect) rubricSelect.addEventListener('change', applyArchiveFilter);
        resetBtns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            if (searchInput) searchInput.value = '';
            if (dateSelect) dateSelect.value = '';
            if (rubricSelect) rubricSelect.value = '';
            applyArchiveFilter();
          });
        });
      }

      function initEditionSearch() {
        var input = document.querySelector('[data-edition-search-input]');
        var clearBtn = document.querySelector('[data-edition-search-clear]');
        var resetBtn = document.querySelector('[data-edition-search-reset]');
        var countEl = document.querySelector('[data-edition-search-count]');
        var emptyEl = document.querySelector('[data-edition-search-empty]');
        var emptyHeadingEl = document.querySelector('[data-edition-empty-heading]');
        var emptyBodyEl = document.querySelector('[data-edition-empty-body]');
        var drawerEl = document.querySelector('[data-bookmarks-drawer]');
        var drawerToggleBtn = document.querySelector('[data-bookmarks-drawer-toggle]');
        var filterToggleBtn = document.querySelector('[data-bookmarks-filter-toggle]');
        var countBadgeEl = document.querySelector('[data-bookmarks-count-badge]');
        var drawerCountEl = document.querySelector('[data-bookmarks-drawer-count]');
        var drawerFilterBtn = document.querySelector('[data-bookmarks-drawer-filter]');
        var drawerClearBtn = document.querySelector('[data-bookmarks-clear-all]');
        var drawerCloseBtn = document.querySelector('[data-bookmarks-drawer-close]');
        var drawerEmptyEl = document.querySelector('[data-bookmarks-drawer-empty]');
        var drawerListEl = document.querySelector('[data-bookmarks-drawer-list]');
        var myThToggleBtn = document.querySelector('[data-my-thailand-toggle]');
        var myThBadgeEl = document.querySelector('[data-my-thailand-count-badge]');
        var myThDrawerEl = document.querySelector('[data-my-thailand-drawer]');
        var myThDrawerCountEl = document.querySelector('[data-my-thailand-drawer-count]');
        var myThApplyBtn = document.querySelector('[data-my-thailand-apply]');
        var myThSelectAllBtn = document.querySelector('[data-my-thailand-select-all]');
        var myThResetBtn = document.querySelector('[data-my-thailand-reset]');
        var myThCloseBtn = document.querySelector('[data-my-thailand-close]');
        var myThEmptyHintEl = document.querySelector('[data-my-thailand-empty-hint]');
        var myThActiveStripEl = document.querySelector('[data-my-thailand-active-strip]');
        var myThActiveSummaryEl = document.querySelector('[data-my-thailand-active-summary]');
        var myThActiveListEl = document.querySelector('[data-my-thailand-active-list]');
        var myThOpenInlineBtn = document.querySelector('[data-my-thailand-open-inline]');
        var myThShowAllInlineBtn = document.querySelector('[data-my-thailand-show-all-inline]');
        var myThChipBtns = Array.prototype.slice.call(document.querySelectorAll('[data-my-thailand-rubric]'));
        if (!input) return;

        var articles = Array.prototype.slice.call(document.querySelectorAll('[data-searchable-article]'));
        var rubrics = Array.prototype.slice.call(document.querySelectorAll('main > section.rubric'));
        var articleMetaById = {};
        var corpusMap = articles.map(function (el) {
          var id = el.getAttribute('data-article-id') || '';
          var rTitle = el.getAttribute('data-rubric-title') || '';
          var h3 = el.querySelector('h3');
          var readingTime = el.getAttribute('data-reading-time-text') || '';
          if (id) {
            articleMetaById[id] = {
              id: id,
              anchorId: el.id || ('article-' + id),
              rubricTitle: rTitle,
              headline: h3 && h3.textContent ? h3.textContent.trim() : id,
              readingTime: readingTime
            };
          }
          return (rTitle + ' ' + (el.textContent || '')).toLowerCase();
        });

        var bookmarksOnly = false;
        var drawerOpen = false;
        var bookmarkedIds = [];
        var myThOpen = false;
        var myThPrefs = { rubrics: [], enabled: false };

        function readMyThailandPrefs() {
          try {
            var raw = localStorage.getItem(MY_THAILAND_UI.storageKey);
            if (!raw) return { rubrics: [], enabled: false };
            var parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return { rubrics: [], enabled: false };
            var list = Array.isArray(parsed.rubrics) ? parsed.rubrics : [];
            var valid = [];
            for (var i = 0; i < list.length; i++) {
              var id = list[i];
              if (typeof id === 'string' && MY_THAILAND_UI.validRubrics.indexOf(id) !== -1 && valid.indexOf(id) === -1) {
                valid.push(id);
              }
            }
            return { rubrics: valid, enabled: Boolean(parsed.enabled) && valid.length > 0 };
          } catch (e) {
            return { rubrics: [], enabled: false };
          }
        }

        function writeMyThailandPrefs(next) {
          var clean = {
            rubrics: Array.isArray(next.rubrics) ? next.rubrics.slice() : [],
            enabled: Boolean(next.enabled) && Array.isArray(next.rubrics) && next.rubrics.length > 0
          };
          myThPrefs = clean;
          try {
            localStorage.setItem(MY_THAILAND_UI.storageKey, JSON.stringify(clean));
          } catch (e) {}
          return clean;
        }

        function setMyThOpen(nextOpen) {
          myThOpen = Boolean(nextOpen);
          if (myThOpen) {
            setDrawerOpen(false);
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-map-drawer'));
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-briefing-drawer'));
          }
          if (myThDrawerEl) {
            if (myThOpen) myThDrawerEl.removeAttribute('hidden');
            else myThDrawerEl.setAttribute('hidden', '');
          }
          renderMyThailandUi();
        }
        window.addEventListener('thailand-aktuell:close-my-thailand-drawer', function () {
          setMyThOpen(false);
        });

        function renderMyThailandUi() {
          var selCount = myThPrefs.rubrics.length;
          var totalR = MY_THAILAND_UI.totalRubrics || 8;
          var active = myThPrefs.enabled && selCount > 0;

          if (myThToggleBtn) {
            myThToggleBtn.setAttribute('aria-expanded', myThOpen ? 'true' : 'false');
            myThToggleBtn.classList.toggle('is-drawer-open', myThOpen);
            myThToggleBtn.classList.toggle('is-active', active && !myThOpen);
          }
          if (myThBadgeEl) {
            if (selCount > 0) {
              myThBadgeEl.removeAttribute('hidden');
              myThBadgeEl.textContent = selCount + '/' + totalR;
              myThBadgeEl.classList.toggle('has-items', active);
            } else {
              myThBadgeEl.setAttribute('hidden', '');
            }
          }
          if (myThDrawerCountEl) {
            myThDrawerCountEl.textContent = '(' + MY_THAILAND_UI.selectedTemplate.replace('__S__', String(selCount)).replace('__T__', String(totalR)) + ')';
          }
          if (myThApplyBtn) {
            if (selCount > 0) myThApplyBtn.removeAttribute('hidden');
            else myThApplyBtn.setAttribute('hidden', '');
            myThApplyBtn.classList.toggle('is-active', active);
            myThApplyBtn.textContent = active ? MY_THAILAND_UI.showAllLabel : MY_THAILAND_UI.applyFilterLabel;
          }
          if (myThResetBtn) {
            if (selCount > 0) myThResetBtn.removeAttribute('hidden');
            else myThResetBtn.setAttribute('hidden', '');
          }
          if (myThEmptyHintEl) {
            if (selCount === 0) myThEmptyHintEl.removeAttribute('hidden');
            else myThEmptyHintEl.setAttribute('hidden', '');
          }
          myThChipBtns.forEach(function (chip) {
            var rid = chip.getAttribute('data-my-thailand-rubric') || '';
            var isSel = myThPrefs.rubrics.indexOf(rid) !== -1;
            chip.classList.toggle('is-selected', isSel);
            chip.setAttribute('aria-pressed', isSel ? 'true' : 'false');
            var meta = chip.querySelector('[data-my-thailand-chip-meta]');
            if (meta) {
              if (!meta.getAttribute('data-orig-count')) meta.setAttribute('data-orig-count', meta.textContent || '5');
              meta.textContent = isSel ? '✓' : (meta.getAttribute('data-orig-count') || '5');
            }
          });
          if (myThActiveStripEl) {
            if (active && !myThOpen) {
              myThActiveStripEl.removeAttribute('hidden');
              if (myThActiveSummaryEl) {
                myThActiveSummaryEl.textContent = MY_THAILAND_UI.activeSummaryTemplate.replace('__S__', String(selCount)).replace('__T__', String(totalR));
              }
              if (myThActiveListEl) {
                myThActiveListEl.textContent = myThPrefs.rubrics.map(function (id) {
                  return MY_THAILAND_UI.rubricTitles[id] || id;
                }).join(' · ');
              }
            } else {
              myThActiveStripEl.setAttribute('hidden', '');
            }
          }
        }

        function readBookmarks() {
          try {
            var raw = localStorage.getItem(BOOKMARKS_UI.storageKey);
            if (!raw) return [];
            var parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return [];
            var list = parsed[BOOKMARKS_UI.issueSlug];
            if (!Array.isArray(list)) return [];
            var out = [];
            for (var i = 0; i < list.length; i++) {
              var id = typeof list[i] === 'string' ? list[i].trim() : '';
              if (id && out.indexOf(id) === -1 && articleMetaById[id]) out.push(id);
            }
            return out;
          } catch (e) {
            return [];
          }
        }

        function writeBookmarks(ids) {
          try {
            var raw = localStorage.getItem(BOOKMARKS_UI.storageKey);
            var map = {};
            if (raw) {
              var parsed = JSON.parse(raw);
              if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) map = parsed;
            }
            if (ids.length === 0) {
              delete map[BOOKMARKS_UI.issueSlug];
            } else {
              map[BOOKMARKS_UI.issueSlug] = ids;
            }
            localStorage.setItem(BOOKMARKS_UI.storageKey, JSON.stringify(map));
          } catch (e) {}
        }

        function formatSavedCount(n) {
          if (n === 0) return BOOKMARKS_UI.savedZeroLabel;
          if (n === 1) return BOOKMARKS_UI.savedOneLabel;
          return BOOKMARKS_UI.savedManyTemplate.replace('__N__', String(n));
        }

        function setDrawerOpen(nextOpen) {
          drawerOpen = Boolean(nextOpen);
          if (drawerOpen) {
            if (myThOpen) setMyThOpen(false);
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-map-drawer'));
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-briefing-drawer'));
          }
          if (drawerEl) {
            if (drawerOpen) drawerEl.removeAttribute('hidden');
            else drawerEl.setAttribute('hidden', '');
          }
          if (drawerToggleBtn) {
            drawerToggleBtn.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
            drawerToggleBtn.classList.toggle('is-drawer-open', drawerOpen);
          }
        }
        window.addEventListener('thailand-aktuell:close-bookmarks-drawer', function () {
          setDrawerOpen(false);
        });
        window.addEventListener('thailand-aktuell:clear-edition-filters', function () {
          clearEditionFilters();
        });

        function renderBookmarksUi() {
          var savedSet = {};
          for (var i = 0; i < bookmarkedIds.length; i++) savedSet[bookmarkedIds[i]] = true;
          var count = bookmarkedIds.length;

          if (countBadgeEl) {
            countBadgeEl.textContent = String(count);
            countBadgeEl.classList.toggle('has-items', count > 0);
          }
          if (drawerCountEl) {
            drawerCountEl.textContent = '(' + formatSavedCount(count) + ')';
          }
          if (filterToggleBtn) {
            filterToggleBtn.classList.toggle('is-active', bookmarksOnly);
            filterToggleBtn.setAttribute('aria-pressed', bookmarksOnly ? 'true' : 'false');
          }
          if (drawerFilterBtn) {
            if (count > 0) drawerFilterBtn.removeAttribute('hidden');
            else drawerFilterBtn.setAttribute('hidden', '');
            drawerFilterBtn.classList.toggle('is-active', bookmarksOnly);
            drawerFilterBtn.textContent = bookmarksOnly ? BOOKMARKS_UI.showAllLabel : BOOKMARKS_UI.filterOnlyLabel;
          }
          if (drawerClearBtn) {
            if (count > 0) drawerClearBtn.removeAttribute('hidden');
            else drawerClearBtn.setAttribute('hidden', '');
          }

          document.querySelectorAll('[data-bookmark-toggle]').forEach(function (btn) {
            var id = btn.getAttribute('data-bookmark-toggle') || '';
            var saved = Boolean(savedSet[id]);
            btn.classList.toggle('is-bookmarked', saved);
            btn.setAttribute('data-bookmarked', saved ? 'true' : 'false');
            btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
            var lbl = btn.querySelector('[data-bookmark-label]');
            if (lbl) lbl.textContent = saved ? BOOKMARKS_UI.bookmarkedLabel : BOOKMARKS_UI.bookmarkLabel;
          });

          if (drawerEmptyEl && drawerListEl) {
            if (count === 0) {
              drawerEmptyEl.style.display = 'block';
              drawerListEl.setAttribute('hidden', '');
              drawerListEl.innerHTML = '';
            } else {
              drawerEmptyEl.style.display = 'none';
              drawerListEl.removeAttribute('hidden');
              drawerListEl.innerHTML = '';
              bookmarkedIds.forEach(function (id) {
                var meta = articleMetaById[id];
                if (!meta) return;
                var li = document.createElement('li');
                li.className = 'bookmarks-drawer-item';
                li.setAttribute('data-bookmark-drawer-item', id);

                var info = document.createElement('div');
                info.style.minWidth = '0';

                var metaRow = document.createElement('div');
                metaRow.className = 'bookmarks-drawer-meta';
                var rubSpan = document.createElement('span');
                rubSpan.className = 'bookmarks-drawer-rubric';
                rubSpan.textContent = meta.rubricTitle;
                metaRow.appendChild(rubSpan);
                if (meta.readingTime) {
                  var sep = document.createElement('span');
                  sep.setAttribute('aria-hidden', 'true');
                  sep.textContent = '·';
                  var rtSpan = document.createElement('span');
                  rtSpan.className = 'meta-mono';
                  rtSpan.textContent = meta.readingTime;
                  metaRow.appendChild(sep);
                  metaRow.appendChild(rtSpan);
                }

                var link = document.createElement('a');
                link.className = 'bookmarks-drawer-link';
                link.href = '#' + meta.anchorId;
                link.textContent = meta.headline;
                link.addEventListener('click', function () {
                  setDrawerOpen(false);
                });

                info.appendChild(metaRow);
                info.appendChild(link);

                var rmBtn = document.createElement('button');
                rmBtn.type = 'button';
                rmBtn.className = 'bookmarks-drawer-remove';
                rmBtn.setAttribute('data-bookmark-remove', id);
                rmBtn.setAttribute('aria-label', BOOKMARKS_UI.removeLabel + ': ' + meta.headline);
                rmBtn.textContent = '×';

                li.appendChild(info);
                li.appendChild(rmBtn);
                drawerListEl.appendChild(li);
              });
            }
          }
          window.dispatchEvent(new CustomEvent('thailand-aktuell:bookmarks-updated', { detail: bookmarkedIds.slice() }));
        }

        function applyEditionSearch() {
          var raw = (input.value || '').trim().toLowerCase();
          var tokens = raw ? raw.split(/\\s+/).filter(Boolean) : [];
          var isSearching = tokens.length > 0;
          var myThActive = myThPrefs.enabled && myThPrefs.rubrics.length > 0;
          var isFiltering = isSearching || bookmarksOnly || myThActive;
          var visibleCount = 0;

          document.body.classList.toggle('is-edition-searching', isSearching || bookmarksOnly);
          if (clearBtn) clearBtn.style.display = isSearching ? 'inline-block' : 'none';

          articles.forEach(function (el, idx) {
            var id = el.getAttribute('data-article-id') || '';
            var parentSec = el.closest ? el.closest('section.rubric') : null;
            var rubricId = parentSec ? parentSec.id : '';
            var matchMyTh = !myThActive || (rubricId && myThPrefs.rubrics.indexOf(rubricId) !== -1);
            var matchBookmark = !bookmarksOnly || bookmarkedIds.indexOf(id) !== -1;
            var matchSearch = !isSearching || tokens.every(function (t) { return corpusMap[idx].indexOf(t) !== -1; });
            var match = matchMyTh && matchBookmark && matchSearch;
            el.style.display = match ? '' : 'none';
            if (match) visibleCount += 1;
          });

          rubrics.forEach(function (sec) {
            var secAllowed = !myThActive || myThPrefs.rubrics.indexOf(sec.id) !== -1;
            var grids = sec.querySelectorAll('.broadsheet-grid');
            var secHasAny = false;
            grids.forEach(function (grid) {
              var hasVisible = Array.prototype.some.call(
                grid.querySelectorAll('[data-searchable-article]'),
                function (a) { return a.style.display !== 'none'; }
              );
              grid.style.display = (secAllowed && (!isFiltering || hasVisible)) ? '' : 'none';
              if (hasVisible) secHasAny = true;
            });
            sec.style.display = (secAllowed && (!isFiltering || secHasAny)) ? '' : 'none';
          });

          var focusProgBtn = document.querySelector('[data-focus-progress-btn="true"]');
          if (countEl) {
            countEl.textContent = isFiltering
              ? READER_UI.filteredTemplate.replace('__V__', String(visibleCount))
              : READER_UI.totalLabel;
            countEl.classList.toggle('is-filtered', isFiltering);
            if (isFiltering) countEl.removeAttribute('hidden');
            else countEl.setAttribute('hidden', '');
          }
          if (focusProgBtn) {
            if (isFiltering) focusProgBtn.setAttribute('hidden', '');
            else focusProgBtn.removeAttribute('hidden');
          }
          if (emptyEl) {
            if (emptyHeadingEl) {
              emptyHeadingEl.textContent = bookmarksOnly ? BOOKMARKS_UI.emptyFilterHeading : READER_UI.noMatchHeading;
            }
            if (emptyBodyEl) {
              emptyBodyEl.textContent = bookmarksOnly ? BOOKMARKS_UI.emptyFilterBody : READER_UI.noMatchBody;
            }
            if (resetBtn) {
              resetBtn.textContent = bookmarksOnly ? BOOKMARKS_UI.showAllLabel : READER_UI.resetSearchLabel;
            }
            emptyEl.style.display = (isFiltering && visibleCount === 0) ? 'block' : 'none';
          }
        }

        function toggleBookmark(id) {
          if (!id || !articleMetaById[id]) return;
          var idx = bookmarkedIds.indexOf(id);
          if (idx !== -1) {
            bookmarkedIds.splice(idx, 1);
          } else {
            bookmarkedIds.unshift(id);
          }
          writeBookmarks(bookmarkedIds);
          renderBookmarksUi();
          applyEditionSearch();
        }

        function clearEditionFilters() {
          input.value = '';
          bookmarksOnly = false;
          if (myThPrefs.enabled) {
            writeMyThailandPrefs({ rubrics: myThPrefs.rubrics, enabled: false });
          }
          renderMyThailandUi();
          renderBookmarksUi();
          applyEditionSearch();
        }

        input.addEventListener('input', applyEditionSearch);
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && input.value) {
            e.preventDefault();
            input.value = '';
            applyEditionSearch();
            input.focus();
          }
        });
        if (clearBtn) {
          clearBtn.addEventListener('click', function () {
            input.value = '';
            applyEditionSearch();
            input.focus();
          });
        }
        if (resetBtn) resetBtn.addEventListener('click', clearEditionFilters);
        if (drawerToggleBtn) {
          drawerToggleBtn.addEventListener('click', function () {
            setDrawerOpen(!drawerOpen);
          });
        }
        if (drawerCloseBtn) {
          drawerCloseBtn.addEventListener('click', function () {
            setDrawerOpen(false);
          });
        }
        if (filterToggleBtn) {
          filterToggleBtn.addEventListener('click', function () {
            bookmarksOnly = !bookmarksOnly;
            renderBookmarksUi();
            applyEditionSearch();
          });
        }
        if (drawerFilterBtn) {
          drawerFilterBtn.addEventListener('click', function () {
            bookmarksOnly = !bookmarksOnly;
            renderBookmarksUi();
            applyEditionSearch();
          });
        }
        if (drawerClearBtn) {
          drawerClearBtn.addEventListener('click', function () {
            bookmarkedIds = [];
            bookmarksOnly = false;
            writeBookmarks(bookmarkedIds);
            renderBookmarksUi();
            applyEditionSearch();
          });
        }

        document.addEventListener('click', function (e) {
          var toggleBtn = e.target && e.target.closest ? e.target.closest('[data-bookmark-toggle]') : null;
          if (toggleBtn) {
            toggleBookmark(toggleBtn.getAttribute('data-bookmark-toggle') || '');
            return;
          }
          var removeBtn = e.target && e.target.closest ? e.target.closest('[data-bookmark-remove]') : null;
          if (removeBtn) {
            var rmId = removeBtn.getAttribute('data-bookmark-remove') || '';
            var pos = bookmarkedIds.indexOf(rmId);
            if (pos !== -1) {
              bookmarkedIds.splice(pos, 1);
              writeBookmarks(bookmarkedIds);
              renderBookmarksUi();
              applyEditionSearch();
            }
          }
        });

        if (myThToggleBtn) {
          myThToggleBtn.addEventListener('click', function () {
            setMyThOpen(!myThOpen);
          });
        }
        if (myThCloseBtn) {
          myThCloseBtn.addEventListener('click', function () {
            setMyThOpen(false);
          });
        }
        if (myThOpenInlineBtn) {
          myThOpenInlineBtn.addEventListener('click', function () {
            setMyThOpen(true);
          });
        }
        if (myThShowAllInlineBtn) {
          myThShowAllInlineBtn.addEventListener('click', function () {
            writeMyThailandPrefs({ rubrics: myThPrefs.rubrics, enabled: false });
            renderMyThailandUi();
            applyEditionSearch();
          });
        }
        if (myThApplyBtn) {
          myThApplyBtn.addEventListener('click', function () {
            writeMyThailandPrefs({ rubrics: myThPrefs.rubrics, enabled: !myThPrefs.enabled });
            renderMyThailandUi();
            applyEditionSearch();
          });
        }
        if (myThSelectAllBtn) {
          myThSelectAllBtn.addEventListener('click', function () {
            writeMyThailandPrefs({ rubrics: MY_THAILAND_UI.validRubrics.slice(), enabled: false });
            renderMyThailandUi();
            applyEditionSearch();
          });
        }
        if (myThResetBtn) {
          myThResetBtn.addEventListener('click', function () {
            writeMyThailandPrefs({ rubrics: [], enabled: false });
            renderMyThailandUi();
            applyEditionSearch();
          });
        }
        myThChipBtns.forEach(function (chip) {
          chip.addEventListener('click', function () {
            var rid = chip.getAttribute('data-my-thailand-rubric') || '';
            if (!rid) return;
            var next = myThPrefs.rubrics.slice();
            var idx = next.indexOf(rid);
            if (idx !== -1) next.splice(idx, 1);
            else next.push(rid);
            writeMyThailandPrefs({ rubrics: next, enabled: next.length > 0 });
            renderMyThailandUi();
            applyEditionSearch();
          });
        });

        window.addEventListener('storage', function (e) {
          if (!e || e.key === BOOKMARKS_UI.storageKey || e.key === null) {
            bookmarkedIds = readBookmarks();
            renderBookmarksUi();
            applyEditionSearch();
          }
          if (!e || e.key === MY_THAILAND_UI.storageKey || e.key === null) {
            myThPrefs = readMyThailandPrefs();
            renderMyThailandUi();
            applyEditionSearch();
          }
        });

        bookmarkedIds = readBookmarks();
        myThPrefs = readMyThailandPrefs();
        renderMyThailandUi();
        renderBookmarksUi();
        applyEditionSearch();
      }

      function initArticleShareCopy() {
        document.addEventListener('click', function (e) {
          var btn = e.target && e.target.closest ? e.target.closest('[data-copy-article-url]') : null;
          if (!btn) return;
          var url = btn.getAttribute('data-copy-article-url') || window.location.href;
          var doneLabel = btn.getAttribute('data-copy-done') || 'Kopiert';
          var defaultLabel = btn.getAttribute('data-copy-default') || 'Link kopieren';

          function markCopied() {
            btn.textContent = doneLabel;
            btn.classList.add('is-copied');
            window.setTimeout(function () {
              btn.textContent = defaultLabel;
              btn.classList.remove('is-copied');
            }, 2200);
          }

          function fallbackCopy() {
            try {
              var ta = document.createElement('textarea');
              ta.value = url;
              ta.setAttribute('readonly', '');
              ta.style.position = 'fixed';
              ta.style.opacity = '0';
              document.body.appendChild(ta);
              ta.select();
              document.execCommand('copy');
              document.body.removeChild(ta);
              markCopied();
            } catch (err) {}
          }

          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(markCopied, fallbackCopy);
          } else {
            fallbackCopy();
          }
        });
      }

      function initFloatingQuickNav() {
        var nav = document.querySelector('[data-floating-nav]');
        var select = document.querySelector('[data-floating-rubric-select]');
        var serviceLink = document.querySelector('[data-floating-service-link]');
        var topBtn = document.querySelector('[data-floating-top-btn]');
        if (!nav || !select) return;

        var sectionIds = READER_UI.sectionIds || [];
        var bannerEl = document.querySelector('[data-consent-banner]');

        function updateFloatingNav() {
          var y = window.scrollY || document.documentElement.scrollTop || 0;
          if (y > 320) {
            nav.removeAttribute('hidden');
          } else {
            nav.setAttribute('hidden', '');
          }
          var bannerOpen = Boolean(bannerEl && bannerEl.style.display !== 'none');
          nav.classList.toggle('is-banner-open', bannerOpen);

          var activeId = sectionIds[0] || 'ueberregional';
          for (var i = 0; i < sectionIds.length; i++) {
            var sec = document.getElementById(sectionIds[i]);
            if (!sec || sec.style.display === 'none') continue;
            if (sec.getBoundingClientRect().top <= 150) {
              activeId = sectionIds[i];
            }
          }
          if (select.value !== activeId) {
            select.value = activeId;
          }
          if (serviceLink) {
            serviceLink.classList.toggle('is-active', activeId === 'servicebox');
          }
        }

        select.addEventListener('change', function () {
          var target = document.getElementById(select.value);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        if (serviceLink) {
          serviceLink.addEventListener('click', function (e) {
            var target = document.getElementById('servicebox');
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (select.value !== 'servicebox') select.value = 'servicebox';
          });
        }
        if (topBtn) {
          topBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }
        window.addEventListener('scroll', updateFloatingNav, { passive: true });
        window.addEventListener('thailand-aktuell:consent', updateFloatingNav);
        updateFloatingNav();
      }

      function initArticleSpeech() {
        var controls = document.querySelectorAll('[data-speech-controls]');
        if (!controls.length) return;
        var hasSpeech = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
        if (!hasSpeech) {
          controls.forEach(function (el) { el.style.display = 'none'; });
          return;
        }

        var synth = window.speechSynthesis;
        var activeId = null;
        var status = 'idle';
        var chunks = [];
        var chunkIndex = 0;
        var token = 0;

        function ensureEnd(s) {
          var t = (s || '').replace(/\\s+/g, ' ').trim();
          if (!t) return '';
          return /[.!?。！？…]$/.test(t) ? t : t + '.';
        }

        function splitChunks(text, maxLen) {
          var clean = (text || '').replace(/\\s+/g, ' ').trim();
          if (!clean) return [];
          if (clean.length <= maxLen) return [clean];
          var parts = clean.split(/(?<=[.!?。！？])\\s+|(?<=[。！？])/).map(function (s) { return s.trim(); }).filter(Boolean);
          var out = [];
          var cur = '';
          for (var i = 0; i < parts.length; i++) {
            var p = parts[i];
            if (p.length > maxLen) {
              if (cur) { out.push(cur); cur = ''; }
              var rem = p;
              while (rem.length > maxLen) {
                var slice = rem.slice(0, maxLen);
                var cut = Math.max(slice.lastIndexOf(', '), slice.lastIndexOf('; '), slice.lastIndexOf('，'), slice.lastIndexOf(' '));
                if (cut > Math.floor(maxLen * 0.45)) {
                  out.push(rem.slice(0, cut + 1).trim());
                  rem = rem.slice(cut + 1).trim();
                } else {
                  out.push(slice.trim());
                  rem = rem.slice(maxLen).trim();
                }
              }
              if (rem) out.push(rem);
            } else {
              var cand = cur ? cur + ' ' + p : p;
              if (cand.length <= maxLen) cur = cand;
              else { if (cur) out.push(cur); cur = p; }
            }
          }
          if (cur) out.push(cur);
          return out;
        }

        function pickVoice() {
          try {
            var voices = synth.getVoices ? synth.getVoices() : [];
            if (!voices || !voices.length) return null;
            var pref = SPEECH_UI.langTag.toLowerCase();
            var base = SPEECH_UI.langCode.toLowerCase();
            for (var i = 0; i < voices.length; i++) {
              if ((voices[i].lang || '').toLowerCase().replace('_', '-') === pref) return voices[i];
            }
            for (var j = 0; j < voices.length; j++) {
              var vLang = (voices[j].lang || '').toLowerCase().replace('_', '-');
              if (vLang === base || vLang.indexOf(base + '-') === 0) return voices[j];
            }
          } catch (e) {}
          return null;
        }

        var queueActive = false;
        var queueMode = null;
        var queueTracks = [];
        var queueIndex = 0;
        var rate = 1;
        try {
          var savedRateRaw = BRIEFING_DATA && BRIEFING_DATA.storageKey ? localStorage.getItem(BRIEFING_DATA.storageKey) : null;
          var savedRateNum = savedRateRaw ? Number(savedRateRaw) : NaN;
          if (isFinite(savedRateNum) && savedRateNum >= 0.5 && savedRateNum <= 2) {
            rate = Math.round(savedRateNum * 100) / 100;
          }
        } catch (e) {}
        var stateListeners = [];

        function getSpeechState() {
          return {
            activeId: activeId,
            status: status,
            chunkIndex: chunkIndex,
            totalChunks: chunks.length,
            supported: true,
            queueActive: queueActive,
            queueMode: queueMode,
            queueIndex: queueIndex,
            queueTotal: queueTracks.length,
            rate: rate,
          };
        }

        function notifySpeechState() {
          syncButtons();
          var snapshot = getSpeechState();
          for (var i = 0; i < stateListeners.length; i++) {
            try { stateListeners[i](snapshot); } catch (e) {}
          }
        }

        function syncButtons() {
          document.querySelectorAll('[data-speech-toggle]').forEach(function (btn) {
            var id = btn.getAttribute('data-speech-toggle');
            var stopBtn = document.querySelector('[data-speech-stop="' + id + '"]');
            var isCur = activeId === id;
            var isPlaying = isCur && status === 'playing';
            var isPaused = isCur && status === 'paused';
            btn.classList.toggle('is-playing', isPlaying);
            btn.classList.toggle('is-paused', isPaused);
            btn.setAttribute('data-speech-state', isPlaying ? 'playing' : (isPaused ? 'paused' : 'idle'));
            btn.setAttribute('aria-pressed', (isPlaying || isPaused) ? 'true' : 'false');
            btn.textContent = isPlaying
              ? ('❚❚ ' + SPEECH_UI.pauseLabel)
              : (isPaused ? ('▶ ' + SPEECH_UI.resumeLabel) : ('▶ ' + SPEECH_UI.listenLabel));
            if (stopBtn) {
              if (isPlaying || isPaused) stopBtn.removeAttribute('hidden');
              else stopBtn.setAttribute('hidden', '');
            }
          });
        }

        function stopSpeech() {
          token += 1;
          activeId = null;
          status = 'idle';
          chunks = [];
          chunkIndex = 0;
          queueActive = false;
          queueMode = null;
          queueTracks = [];
          queueIndex = 0;
          try { synth.cancel(); } catch (e) {}
          notifySpeechState();
        }

        function startQueueTrack(trackIdx, myToken) {
          if (myToken !== token) return;
          while (trackIdx < queueTracks.length) {
            var tr = queueTracks[trackIdx];
            var nextChunks = splitChunks(tr.text, 220);
            if (nextChunks.length > 0) {
              queueActive = true;
              queueIndex = trackIdx;
              activeId = tr.id;
              chunks = nextChunks;
              chunkIndex = 0;
              status = 'playing';
              notifySpeechState();
              speakChunk(0, myToken);
              return;
            }
            trackIdx += 1;
          }
          stopSpeech();
        }

        function speakChunk(idx, myToken) {
          if (myToken !== token) return;
          if (idx >= chunks.length) {
            if (queueActive && queueIndex + 1 < queueTracks.length) {
              startQueueTrack(queueIndex + 1, myToken);
              return;
            }
            stopSpeech();
            return;
          }
          chunkIndex = idx;
          status = 'playing';
          notifySpeechState();
          var utt = new window.SpeechSynthesisUtterance(chunks[idx]);
          utt.lang = SPEECH_UI.langTag;
          utt.rate = rate;
          utt.pitch = 1;
          var v = pickVoice();
          if (v) utt.voice = v;
          utt.onend = function () {
            if (myToken !== token || status !== 'playing') return;
            speakChunk(idx + 1, myToken);
          };
          utt.onerror = function () {
            if (myToken !== token) return;
            if (status === 'playing') stopSpeech();
          };
          synth.speak(utt);
        }

        function pauseCurrent() {
          status = 'paused';
          notifySpeechState();
          try { if (synth.pause) synth.pause(); } catch (err) {}
        }

        function resumeCurrent() {
          if (synth.paused && synth.resume) {
            status = 'playing';
            notifySpeechState();
            try { synth.resume(); return; } catch (err) {}
          }
          token += 1;
          var resumeToken = token;
          try { synth.cancel(); } catch (err) {}
          speakChunk(chunkIndex, resumeToken);
        }

        function extractArticleText(articleEl) {
          var pieces = [];
          var h3 = articleEl.querySelector('h3');
          if (h3 && h3.textContent) pieces.push(ensureEnd(h3.textContent));
          var sub = articleEl.querySelector('.subhead');
          if (sub && sub.textContent) pieces.push(ensureEnd(sub.textContent));
          articleEl.querySelectorAll('.article-body p').forEach(function (p) {
            if (p.textContent) pieces.push(ensureEnd(p.textContent));
          });
          return pieces.join(' ').trim();
        }

        SPEECH_CONTROLLER = {
          getState: getSpeechState,
          extractArticleTextById: function (articleId) {
            var el = document.querySelector('article[data-article-id="' + articleId + '"]');
            return el ? extractArticleText(el) : '';
          },
          subscribe: function (fn) {
            stateListeners.push(fn);
            fn(getSpeechState());
          },
          playQueue: function (tracks, startIdx, mode) {
            if (!tracks || !tracks.length) { stopSpeech(); return; }
            token += 1;
            var myToken = token;
            queueTracks = tracks.slice();
            queueMode = mode;
            queueActive = true;
            var safeIdx = Math.max(0, Math.min(startIdx || 0, queueTracks.length - 1));
            try { synth.cancel(); } catch (e) {}
            startQueueTrack(safeIdx, myToken);
          },
          togglePlayPause: function () {
            if (status === 'playing') pauseCurrent();
            else if (status === 'paused') resumeCurrent();
          },
          nextTrack: function () {
            if (!queueActive || !queueTracks.length) return;
            if (queueIndex + 1 >= queueTracks.length) { stopSpeech(); return; }
            token += 1;
            var myToken = token;
            try { synth.cancel(); } catch (e) {}
            startQueueTrack(queueIndex + 1, myToken);
          },
          prevTrack: function () {
            if (!queueActive || !queueTracks.length) return;
            var targetIdx = queueIndex > 0 ? queueIndex - 1 : 0;
            token += 1;
            var myToken = token;
            try { synth.cancel(); } catch (e) {}
            startQueueTrack(targetIdx, myToken);
          },
          setRate: function (nextRate) {
            var n = Number(nextRate);
            rate = isFinite(n) && n > 0 ? Math.round(Math.max(0.5, Math.min(2, n)) * 100) / 100 : 1;
            try {
              if (BRIEFING_DATA && BRIEFING_DATA.storageKey) localStorage.setItem(BRIEFING_DATA.storageKey, String(rate));
            } catch (e) {}
            notifySpeechState();
            if (status === 'playing' && chunks.length) {
              token += 1;
              var myToken = token;
              try { synth.cancel(); } catch (e) {}
              speakChunk(chunkIndex, myToken);
            }
          },
          toggleArticleById: function (articleId) {
            if (!articleId) return;
            if (activeId === articleId && status === 'playing') {
              pauseCurrent();
              return;
            }
            if (activeId === articleId && status === 'paused') {
              resumeCurrent();
              return;
            }
            var articleEl = document.querySelector('article[data-article-id="' + articleId + '"]');
            if (!articleEl) return;
            var text = extractArticleText(articleEl);
            var nextChunks = splitChunks(text, 220);
            if (!nextChunks.length) return;
            token += 1;
            var playToken = token;
            activeId = articleId;
            chunks = nextChunks;
            chunkIndex = 0;
            queueActive = false;
            queueMode = null;
            queueTracks = [];
            queueIndex = 0;
            status = 'playing';
            try { synth.cancel(); } catch (err) {}
            notifySpeechState();
            speakChunk(0, playToken);
          },
          stop: stopSpeech,
        };

        document.addEventListener('click', function (e) {
          var stopTarget = e.target && e.target.closest ? e.target.closest('[data-speech-stop]') : null;
          if (stopTarget) {
            stopSpeech();
            return;
          }
          var toggleTarget = e.target && e.target.closest ? e.target.closest('[data-speech-toggle]') : null;
          if (!toggleTarget) return;
          var id = toggleTarget.getAttribute('data-speech-toggle');
          if (!id) return;

          if (activeId === id && status === 'playing') {
            pauseCurrent();
            return;
          }

          if (activeId === id && status === 'paused') {
            resumeCurrent();
            return;
          }

          var articleEl = toggleTarget.closest('article');
          if (!articleEl) return;
          var text = extractArticleText(articleEl);
          var nextChunks = splitChunks(text, 220);
          if (!nextChunks.length) return;

          token += 1;
          var playToken = token;
          activeId = id;
          chunks = nextChunks;
          chunkIndex = 0;
          queueActive = false;
          queueMode = null;
          queueTracks = [];
          queueIndex = 0;
          status = 'playing';
          try { synth.cancel(); } catch (err) {}
          notifySpeechState();
          speakChunk(0, playToken);
        });

        window.addEventListener('beforeunload', stopSpeech);
      }

      var READING_PREFS_KEY = ${JSON.stringify(READING_PREFS_STORAGE_KEY)};
      var READING_SIZES = ['sm', 'md', 'lg', 'xl'];

      function initReadingPreferences() {
        var prefs = { theme: 'paper', fontSize: 'md' };
        try {
          var raw = localStorage.getItem(READING_PREFS_KEY);
          if (raw) {
            var parsed = JSON.parse(raw);
            if (parsed && (parsed.theme === 'paper' || parsed.theme === 'sepia' || parsed.theme === 'dark')) {
              prefs.theme = parsed.theme;
            }
            if (parsed && READING_SIZES.indexOf(parsed.fontSize) !== -1) {
              prefs.fontSize = parsed.fontSize;
            }
          }
        } catch (e) {}

        function applyPrefs() {
          document.documentElement.setAttribute('data-reading-theme', prefs.theme);
          document.documentElement.setAttribute('data-reading-size', prefs.fontSize);
          document.querySelectorAll('[data-reading-theme-btn]').forEach(function (btn) {
            var isActive = btn.getAttribute('data-reading-theme-btn') === prefs.theme;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
          });
          var idx = READING_SIZES.indexOf(prefs.fontSize);
          var dec = document.querySelector('[data-reading-size-btn="-1"]');
          var inc = document.querySelector('[data-reading-size-btn="1"]');
          if (dec) dec.disabled = idx <= 0;
          if (inc) inc.disabled = idx >= READING_SIZES.length - 1;
        }

        function savePrefs() {
          try { localStorage.setItem(READING_PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
        }

        document.addEventListener('click', function (e) {
          var themeBtn = e.target && e.target.closest ? e.target.closest('[data-reading-theme-btn]') : null;
          if (themeBtn) {
            var nextTheme = themeBtn.getAttribute('data-reading-theme-btn');
            if (nextTheme === 'paper' || nextTheme === 'sepia' || nextTheme === 'dark') {
              prefs.theme = nextTheme;
              savePrefs();
              applyPrefs();
            }
            return;
          }
          var sizeBtn = e.target && e.target.closest ? e.target.closest('[data-reading-size-btn]') : null;
          if (sizeBtn) {
            var delta = parseInt(sizeBtn.getAttribute('data-reading-size-btn') || '0', 10);
            var curIdx = READING_SIZES.indexOf(prefs.fontSize);
            if (curIdx === -1) curIdx = 1;
            var nextIdx = Math.max(0, Math.min(READING_SIZES.length - 1, curIdx + delta));
            prefs.fontSize = READING_SIZES[nextIdx];
            savePrefs();
            applyPrefs();
          }
        });

        applyPrefs();
      }

      var FX_RATES = ${JSON.stringify(
        Object.fromEntries(fxRates.map((r) => [r.code, r.thbPerUnit]))
      )};
      var FX_LOCALE = ${JSON.stringify(NUMBER_LOCALES[edition.lang])};
      var FX_INVALID_TEXT = ${JSON.stringify(converterLabels.invalidAmountText)};
      var FX_RATE_TEMPLATE = ${JSON.stringify(converterLabels.rateNote('__CODE__', '__RATE__'))};

      function initBahtConverter() {
        var root = document.querySelector('[data-fx-converter="true"]');
        if (!root) return;
        var amountInput = root.querySelector('[data-fx-amount="true"]');
        var currencySelect = root.querySelector('[data-fx-currency="true"]');
        var swapBtn = root.querySelector('[data-fx-swap="true"]');
        var dirEl = root.querySelector('[data-fx-direction="true"]');
        var resultEl = root.querySelector('[data-fx-result="true"]');
        var rateNoteEl = root.querySelector('[data-fx-rate-note="true"]');
        if (!amountInput || !currencySelect || !resultEl) return;

        var direction = 'to-thb';

        function fmtNum(val) {
          try {
            return new Intl.NumberFormat(FX_LOCALE, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val);
          } catch (e) {
            return val.toFixed(2);
          }
        }

        function parseAmt(raw) {
          var s = String(raw || '').trim().replace(/\\s+/g, '');
          if (!s) return null;
          var hasC = s.indexOf(',') !== -1;
          var hasD = s.indexOf('.') !== -1;
          if (hasC && hasD) {
            s = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\\./g, '').replace(',', '.') : s.replace(/,/g, '');
          } else if (hasC) {
            s = s.replace(',', '.');
          }
          if (!/^\\d+(?:\\.\\d+)?$/.test(s)) return null;
          var n = parseFloat(s);
          return isFinite(n) && n >= 0 && n <= 1000000000 ? n : null;
        }

        function update() {
          var code = currencySelect.value || 'EUR';
          var rate = FX_RATES[code];
          if (dirEl) {
            dirEl.textContent = direction === 'to-thb' ? code + ' → THB' : 'THB → ' + code;
          }
          var amt = parseAmt(amountInput.value);
          if (amt === null || !rate) {
            resultEl.textContent = FX_INVALID_TEXT;
            if (rateNoteEl) rateNoteEl.textContent = '';
            return;
          }
          var out = direction === 'to-thb' ? amt * rate : amt / rate;
          resultEl.textContent = direction === 'to-thb' ? '= ' + fmtNum(out) + ' ฿' : '= ' + fmtNum(out) + ' ' + code;
          if (rateNoteEl) {
            rateNoteEl.textContent = FX_RATE_TEMPLATE.replace('__CODE__', code).replace('__RATE__', fmtNum(rate));
          }
        }

        amountInput.addEventListener('input', update);
        currencySelect.addEventListener('change', update);
        if (swapBtn) {
          swapBtn.addEventListener('click', function () {
            direction = direction === 'to-thb' ? 'from-thb' : 'to-thb';
            update();
          });
        }
        update();
      }

      var SEVEN_DAY_CHART_DATA = ${JSON.stringify(sevenDayClientPayload).replace(/</g, '\\u003c')};
      var SEVEN_DAY_UI = ${JSON.stringify({
        dayChangeLabel: sevenDayLabels.dayChangeLabel,
        dayStartLabel: sevenDayLabels.dayStartLabel,
      }).replace(/</g, '\\u003c')};

      function initSevenDayMarketCharts() {
        var section = document.querySelector('[data-market-7day-charts="true"]');
        if (!section || !Array.isArray(SEVEN_DAY_CHART_DATA) || SEVEN_DAY_CHART_DATA.length === 0) return;

        var filterBtns = Array.prototype.slice.call(section.querySelectorAll('[data-m7-filter]'));
        var groups = Array.prototype.slice.call(section.querySelectorAll('[data-m7-group]'));
        var rowBtns = Array.prototype.slice.call(section.querySelectorAll('[data-m7-symbol]'));
        var symEl = section.querySelector('[data-m7-detail-sym="true"]');
        var nameEl = section.querySelector('[data-m7-detail-name="true"]');
        var highEl = section.querySelector('[data-m7-high="true"]');
        var lowEl = section.querySelector('[data-m7-low="true"]');
        var avgEl = section.querySelector('[data-m7-avg="true"]');
        var activeValEl = section.querySelector('[data-m7-active-val="true"]');
        var activeDateEl = section.querySelector('[data-m7-active-date="true"]');
        var sevenDeltaEl = section.querySelector('[data-m7-7day-delta="true"]');
        var dayDeltaEl = section.querySelector('[data-m7-day-delta="true"]');
        var svgHost = section.querySelector('[data-m7-svg-host="true"]');
        var dayStrip = section.querySelector('[data-m7-day-strip="true"]');

        var activeFilter = 'all';
        var activeSymbol = SEVEN_DAY_CHART_DATA[0].symbol;
        var activeDayIdx = SEVEN_DAY_CHART_DATA[0].points.length - 1;

        function esc(s) {
          return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
        }

        function dirClass(dir) {
          return dir === 'up' ? 'delta-up' : dir === 'down' ? 'delta-down' : 'meta-mono';
        }

        function sparkClass(dir) {
          return dir === 'up' ? 'mkt-spark-up' : dir === 'down' ? 'mkt-spark-down' : 'mkt-spark-flat';
        }

        function findSeries(sym) {
          for (var i = 0; i < SEVEN_DAY_CHART_DATA.length; i++) {
            if (SEVEN_DAY_CHART_DATA[i].symbol === sym) return SEVEN_DAY_CHART_DATA[i];
          }
          return SEVEN_DAY_CHART_DATA[0];
        }

        function buildSvg(series, dayIdx) {
          var g = series.geom;
          var activePt = g.points[dayIdx] || g.points[g.points.length - 1];
          var grid = '';
          for (var i = 0; i < g.gridLines.length; i++) {
            var gl = g.gridLines[i];
            grid +=
              '<line x1="' + g.plotLeft + '" y1="' + gl.y + '" x2="' + g.plotRight + '" y2="' + gl.y + '" class="m7-grid-line" />' +
              '<text x="' + (g.plotRight + 6) + '" y="' + (gl.y + 3.5).toFixed(1) + '" class="m7-axis-y">' + esc(gl.label) + '</text>';
          }
          var nodes = '';
          var xLabels = '';
          for (var j = 0; j < g.points.length; j++) {
            var pt = g.points[j];
            var isAct = j === dayIdx;
            nodes +=
              '<g class="m7-day-node' + (isAct ? ' is-active' : '') + '" data-m7-day-node="' + j + '">' +
              '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="11" fill="transparent" />' +
              (isAct ? '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="6.5" fill="currentColor" opacity="0.18" />' : '') +
              '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="' + (isAct ? '4.2' : '2.8') + '" fill="' + (isAct ? 'currentColor' : 'var(--paper)') + '" stroke="currentColor" stroke-width="' + (isAct ? '1.6' : '1.8') + '" />' +
              '</g>';
            xLabels +=
              '<text x="' + pt.x + '" y="' + (g.height - 8) + '" text-anchor="middle" class="m7-axis-x' + (isAct ? ' is-active' : '') + '">' + esc(pt.shortDate) + '</text>';
          }
          var guide = activePt
            ? '<line x1="' + activePt.x + '" y1="14" x2="' + activePt.x + '" y2="' + g.baselineY + '" class="m7-guide-line" />'
            : '';
          return (
            '<svg viewBox="0 0 ' + g.width + ' ' + g.height + '" class="m7-detail-svg ' + sparkClass(series.direction) + '" role="img" aria-label="' + esc(series.symbol) + ' 7-day chart">' +
            grid +
            '<line x1="' + g.plotLeft + '" y1="' + g.baselineY + '" x2="' + g.plotRight + '" y2="' + g.baselineY + '" class="m7-baseline" />' +
            guide +
            '<polygon points="' + g.areaPoints + '" class="mkt-spark-area" />' +
            '<polyline points="' + g.polylinePoints + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />' +
            nodes +
            xLabels +
            '</svg>'
          );
        }

        function render() {
          var series = findSeries(activeSymbol);
          if (activeDayIdx < 0 || activeDayIdx >= series.points.length) {
            activeDayIdx = series.points.length - 1;
          }
          var pt = series.points[activeDayIdx];

          if (symEl) symEl.textContent = series.symbol;
          if (nameEl) nameEl.textContent = series.name;
          if (highEl) highEl.textContent = series.highStr;
          if (lowEl) lowEl.textContent = series.lowStr;
          if (avgEl) avgEl.textContent = series.avgStr;
          if (activeValEl) activeValEl.textContent = pt.valueStr;
          if (activeDateEl) activeDateEl.textContent = pt.shortDate;
          if (sevenDeltaEl) {
            sevenDeltaEl.className = dirClass(series.direction);
            sevenDeltaEl.textContent = series.arrow + ' ' + series.sevenDayDeltaStr;
          }
          if (dayDeltaEl) {
            if (pt.dayDeltaStr) {
              dayDeltaEl.innerHTML =
                esc(SEVEN_DAY_UI.dayChangeLabel) +
                ': <span class="' + dirClass(pt.dayDirection) + '">' +
                esc(pt.dayArrow + ' ' + pt.dayDeltaStr) +
                '</span>';
            } else {
              dayDeltaEl.textContent = SEVEN_DAY_UI.dayStartLabel + ' · ' + pt.shortDate;
            }
          }
          if (svgHost) {
            svgHost.innerHTML = buildSvg(series, activeDayIdx);
            var nodeEls = svgHost.querySelectorAll('[data-m7-day-node]');
            for (var n = 0; n < nodeEls.length; n++) {
              (function (el) {
                var idx = parseInt(el.getAttribute('data-m7-day-node') || '0', 10);
                el.addEventListener('click', function () {
                  activeDayIdx = idx;
                  render();
                });
                el.addEventListener('mouseenter', function () {
                  if (activeDayIdx !== idx) {
                    activeDayIdx = idx;
                    render();
                  }
                });
              })(nodeEls[n]);
            }
          }
          if (dayStrip) {
            var btnsHtml = '';
            for (var d = 0; d < series.points.length; d++) {
              var dp = series.points[d];
              var isAct = d === activeDayIdx;
              btnsHtml +=
                '<button type="button" class="m7-day-btn' + (isAct ? ' is-active' : '') + '" data-m7-day="' + d + '" aria-pressed="' + (isAct ? 'true' : 'false') + '">' +
                '<span class="m7-day-btn-date">' + esc(dp.shortDate) + '</span>' +
                '<span class="m7-day-btn-val">' + esc(dp.compactVal) + '</span>' +
                '</button>';
            }
            dayStrip.innerHTML = btnsHtml;
            var dayBtnEls = dayStrip.querySelectorAll('[data-m7-day]');
            for (var k = 0; k < dayBtnEls.length; k++) {
              (function (btn) {
                var idx = parseInt(btn.getAttribute('data-m7-day') || '0', 10);
                btn.addEventListener('click', function () {
                  activeDayIdx = idx;
                  render();
                });
              })(dayBtnEls[k]);
            }
          }

          for (var r = 0; r < rowBtns.length; r++) {
            var isSel = rowBtns[r].getAttribute('data-m7-symbol') === series.symbol;
            rowBtns[r].classList.toggle('is-selected', isSel);
            rowBtns[r].setAttribute('aria-pressed', isSel ? 'true' : 'false');
          }
          for (var gIdx = 0; gIdx < groups.length; gIdx++) {
            var cat = groups[gIdx].getAttribute('data-m7-group');
            groups[gIdx].hidden = activeFilter !== 'all' && cat !== activeFilter;
          }
          for (var f = 0; f < filterBtns.length; f++) {
            var isActF = filterBtns[f].getAttribute('data-m7-filter') === activeFilter;
            filterBtns[f].classList.toggle('is-active', isActF);
            filterBtns[f].setAttribute('aria-pressed', isActF ? 'true' : 'false');
          }
        }

        for (var fIdx = 0; fIdx < filterBtns.length; fIdx++) {
          (function (btn) {
            btn.addEventListener('click', function () {
              activeFilter = btn.getAttribute('data-m7-filter') || 'all';
              if (activeFilter !== 'all') {
                var curr = findSeries(activeSymbol);
                if (curr.category !== activeFilter) {
                  for (var s = 0; s < SEVEN_DAY_CHART_DATA.length; s++) {
                    if (SEVEN_DAY_CHART_DATA[s].category === activeFilter) {
                      activeSymbol = SEVEN_DAY_CHART_DATA[s].symbol;
                      break;
                    }
                  }
                }
              }
              render();
            });
          })(filterBtns[fIdx]);
        }

        for (var rIdx = 0; rIdx < rowBtns.length; rIdx++) {
          (function (btn) {
            btn.addEventListener('click', function () {
              var sym = btn.getAttribute('data-m7-symbol');
              if (sym) {
                activeSymbol = sym;
                render();
              }
            });
          })(rowBtns[rIdx]);
        }

        render();
      }

      function initThailandMap() {
        var drawer = document.querySelector('[data-thailand-map-drawer="true"]');
        if (!drawer || !THAILAND_MAP_DATA || !Array.isArray(THAILAND_MAP_DATA.regions)) return;
        var toolbarBtn = document.querySelector('[data-map-drawer-toggle="true"]');
        var mastheadBtn = document.querySelector('[data-masthead-map-toggle="true"]');
        var closeBtn = drawer.querySelector('[data-map-drawer-close="true"]');
        var tabs = Array.prototype.slice.call(drawer.querySelectorAll('[data-map-region-tab]'));
        var pins = Array.prototype.slice.call(drawer.querySelectorAll('[data-map-pin]'));
        var islands = Array.prototype.slice.call(drawer.querySelectorAll('[data-map-island]'));
        var mainland = drawer.querySelector('[data-map-mainland="true"]');
        var pageEl = drawer.querySelector('[data-map-page="true"]');
        var countEl = drawer.querySelector('[data-map-article-count="true"]');
        var titleEl = drawer.querySelector('[data-map-title="true"]');
        var subEl = drawer.querySelector('[data-map-subtitle="true"]');
        var jumpEl = drawer.querySelector('[data-map-jump-rubric="true"]');
        var tempEl = drawer.querySelector('[data-map-temp="true"]');
        var sumEl = drawer.querySelector('[data-map-weather-summary="true"]');
        var daysEl = drawer.querySelector('[data-map-days="true"]');
        var articlesEl = drawer.querySelector('[data-map-articles="true"]');

        var byId = {};
        THAILAND_MAP_DATA.regions.forEach(function (r) { byId[r.rubricId] = r; });
        var mapOpen = false;
        var activeId = THAILAND_MAP_DATA.initialRegionId || 'bangkok';

        function setMapOpen(next) {
          mapOpen = Boolean(next);
          if (mapOpen) {
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-bookmarks-drawer'));
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-briefing-drawer'));
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-my-thailand-drawer'));
            drawer.removeAttribute('hidden');
          } else {
            drawer.setAttribute('hidden', '');
          }
          [toolbarBtn, mastheadBtn].forEach(function (btn) {
            if (!btn) return;
            btn.setAttribute('aria-expanded', mapOpen ? 'true' : 'false');
            btn.classList.toggle('is-drawer-open', mapOpen);
          });
        }

        function jumpToAnchor(anchorId) {
          setMapOpen(false);
          window.dispatchEvent(new CustomEvent('thailand-aktuell:clear-edition-filters'));
          if (anchorId) {
            var target = document.getElementById(anchorId.replace(/^#/, ''));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }

        function selectRegion(regionId) {
          var reg = byId[regionId] || byId.bangkok || THAILAND_MAP_DATA.regions[0];
          if (!reg) return;
          activeId = reg.rubricId;
          var isNational = activeId === 'ueberregional';

          tabs.forEach(function (t) {
            var on = t.getAttribute('data-map-region-tab') === activeId;
            t.classList.toggle('is-active', on);
            t.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          pins.forEach(function (p) {
            var on = p.getAttribute('data-map-pin') === activeId;
            p.classList.toggle('is-active', on);
            p.setAttribute('aria-pressed', on ? 'true' : 'false');
            var dot = p.querySelector('.th-map-pin-dot');
            if (dot) dot.setAttribute('r', on ? '5.8' : '4.4');
            var lbl = p.querySelector('.th-map-pin-label');
            if (lbl) {
              lbl.setAttribute('font-size', on ? '11' : '10.2');
              lbl.setAttribute('font-weight', on ? '700' : '600');
            }
          });
          if (mainland) mainland.classList.toggle('is-national-active', isNational);
          islands.forEach(function (isl) {
            var id = isl.getAttribute('data-map-island');
            isl.classList.toggle('is-national-active', isNational || id === activeId);
          });

          if (pageEl) pageEl.textContent = reg.editionPage;
          if (countEl) countEl.textContent = reg.articleCountText;
          if (titleEl) titleEl.textContent = reg.title;
          if (subEl) subEl.textContent = reg.subtitle;
          if (jumpEl) {
            jumpEl.setAttribute('href', '#' + reg.rubricId);
            jumpEl.textContent = reg.jumpText + ' →';
          }
          if (tempEl) tempEl.textContent = reg.currentC + '°C';
          if (sumEl) sumEl.textContent = reg.weatherSummary;

          if (daysEl) {
            daysEl.textContent = '';
            (reg.days || []).forEach(function (d) {
              var card = document.createElement('div');
              card.className = 'th-map-day';
              var top = document.createElement('div');
              top.className = 'th-map-day-top';
              var strong = document.createElement('strong');
              strong.textContent = d.dayLabel;
              var temp = document.createElement('span');
              temp.className = 'th-map-day-temp';
              temp.textContent = d.highC + '° / ' + d.lowC + '°';
              top.appendChild(strong);
              top.appendChild(temp);
              var sub = document.createElement('div');
              sub.className = 'th-map-day-sub';
              var cond = document.createElement('span');
              cond.textContent = d.conditionText;
              var rain = document.createElement('span');
              rain.className = 'th-map-day-rain';
              rain.textContent = THAILAND_MAP_DATA.rainChanceShort + ' ' + d.rainPct + '%';
              sub.appendChild(cond);
              sub.appendChild(rain);
              card.appendChild(top);
              card.appendChild(sub);
              daysEl.appendChild(card);
            });
          }

          if (articlesEl) {
            articlesEl.textContent = '';
            (reg.articles || []).forEach(function (a) {
              var li = document.createElement('li');
              li.className = 'th-map-art-item';
              var meta = document.createElement('div');
              meta.className = 'th-map-art-meta';
              var kick = document.createElement('span');
              kick.className = 'th-map-art-kicker';
              kick.textContent = a.kicker;
              var s1 = document.createElement('span');
              s1.textContent = '·';
              var loc = document.createElement('span');
              loc.textContent = a.location;
              var s2 = document.createElement('span');
              s2.textContent = '·';
              var rt = document.createElement('span');
              rt.className = 'meta-mono';
              rt.textContent = a.readingTimeText;
              meta.appendChild(kick);
              meta.appendChild(s1);
              meta.appendChild(loc);
              meta.appendChild(s2);
              meta.appendChild(rt);
              var link = document.createElement('a');
              link.className = 'th-map-art-link';
              link.setAttribute('href', '#' + a.anchorId);
              link.setAttribute('data-map-jump-link', 'true');
              link.textContent = a.headline;
              li.appendChild(meta);
              li.appendChild(link);
              articlesEl.appendChild(li);
            });
          }
        }

        if (toolbarBtn) toolbarBtn.addEventListener('click', function () { setMapOpen(!mapOpen); });
        if (mastheadBtn) mastheadBtn.addEventListener('click', function () { setMapOpen(!mapOpen); });
        if (closeBtn) closeBtn.addEventListener('click', function () { setMapOpen(false); });
        window.addEventListener('thailand-aktuell:close-map-drawer', function () { setMapOpen(false); });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && mapOpen) setMapOpen(false);
        });

        tabs.forEach(function (t) {
          t.addEventListener('click', function () {
            selectRegion(t.getAttribute('data-map-region-tab') || '');
          });
        });
        pins.forEach(function (p) {
          p.addEventListener('click', function () {
            selectRegion(p.getAttribute('data-map-pin') || '');
          });
          p.addEventListener('dblclick', function () {
            jumpToAnchor(p.getAttribute('data-map-pin') || '');
          });
          p.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              selectRegion(p.getAttribute('data-map-pin') || '');
            }
          });
        });
        islands.forEach(function (isl) {
          isl.addEventListener('click', function () {
            selectRegion(isl.getAttribute('data-map-island') || '');
          });
        });
        if (mainland) {
          mainland.addEventListener('click', function () {
            selectRegion('ueberregional');
          });
        }
        drawer.addEventListener('click', function (e) {
          var a = e.target && e.target.closest ? e.target.closest('[data-map-jump-link="true"]') : null;
          if (a) {
            e.preventDefault();
            jumpToAnchor(a.getAttribute('href') || '');
          }
        });

        selectRegion(activeId);
      }

      function initAudioBriefing() {
        var drawer = document.querySelector('[data-briefing-drawer="true"]');
        if (!drawer || !BRIEFING_DATA) return;
        var toggleBtn = document.querySelector('[data-briefing-drawer-toggle="true"]');
        var toolbarBadge = document.querySelector('[data-briefing-toolbar-badge="true"]');
        var closeBtn = drawer.querySelector('[data-briefing-drawer-close="true"]');
        var durationEl = drawer.querySelector('[data-briefing-duration="true"]');
        var statusEl = drawer.querySelector('[data-briefing-status="true"]');
        var progressEl = drawer.querySelector('[data-briefing-progress="true"]');
        var rubricEl = drawer.querySelector('[data-briefing-rubric="true"]');
        var headlineEl = drawer.querySelector('[data-briefing-headline="true"]');
        var prevBtn = drawer.querySelector('[data-briefing-prev="true"]');
        var playBtn = drawer.querySelector('[data-briefing-play="true"]');
        var nextBtn = drawer.querySelector('[data-briefing-next="true"]');
        var stopBtn = drawer.querySelector('[data-briefing-stop="true"]');
        var waveformEl = drawer.querySelector('[data-briefing-waveform="true"]');
        var chunkProgressEl = drawer.querySelector('[data-briefing-chunk-progress="true"]');
        var currentRateEl = drawer.querySelector('[data-briefing-current-rate="true"]');
        var rateDecBtn = drawer.querySelector('[data-briefing-rate-decrease="true"]');
        var rateIncBtn = drawer.querySelector('[data-briefing-rate-increase="true"]');
        var rateResetBtn = drawer.querySelector('[data-briefing-rate-reset="true"]');
        var unsupportedEl = drawer.querySelector('[data-briefing-unsupported="true"]');
        var emptyEl = drawer.querySelector('[data-briefing-empty="true"]');
        var digestGrid = drawer.querySelector('[data-briefing-digest-grid="true"]');
        var queueList = drawer.querySelector('[data-briefing-queue-list="true"]');
        var tabs = Array.prototype.slice.call(drawer.querySelectorAll('[data-briefing-tab]'));
        var rateBtns = Array.prototype.slice.call(drawer.querySelectorAll('[data-briefing-rate]'));

        var miniBar = document.querySelector('[data-briefing-mini-bar="true"]');
        var miniWaveEl = document.querySelector('[data-briefing-mini-waveform="true"]');
        var miniCount = document.querySelector('[data-briefing-mini-count="true"]');
        var miniRubric = document.querySelector('[data-briefing-mini-rubric="true"]');
        var miniHeadline = document.querySelector('[data-briefing-mini-headline="true"]');
        var miniRateBtn = document.querySelector('[data-briefing-mini-rate="true"]');
        var miniPlayBtn = document.querySelector('[data-briefing-mini-play="true"]');
        var miniNextBtn = document.querySelector('[data-briefing-mini-next="true"]');
        var miniStopBtn = document.querySelector('[data-briefing-mini-stop="true"]');
        var miniOpenBtn = document.querySelector('[data-briefing-mini-open="true"]');

        var L = BRIEFING_DATA.labels;
        var presets = Array.isArray(BRIEFING_DATA.presets) && BRIEFING_DATA.presets.length
          ? BRIEFING_DATA.presets
          : [0.75, 0.85, 1, 1.15, 1.3, 1.5, 2];
        var editionById = {};
        (BRIEFING_DATA.editionItems || []).forEach(function (it) { editionById[it.id] = it; });

        var drawerOpen = false;
        var activeMode = 'briefing';
        var bookmarkedIds = [];
        var speechState = SPEECH_CONTROLLER
          ? SPEECH_CONTROLLER.getState()
          : { activeId: null, status: 'idle', chunkIndex: 0, totalChunks: 0, supported: false, queueActive: false, queueMode: null, queueIndex: 0, queueTotal: 0, rate: 1 };

        function clampRate(val) {
          var n = Number(val);
          if (!isFinite(n)) return 1;
          var c = Math.max(0.5, Math.min(2, n));
          return Math.round(c * 100) / 100;
        }

        function formatRate(val) {
          var r = clampRate(val);
          var fixed = Number(r.toFixed(2));
          return String(fixed) + '×';
        }

        function isPresetRate(val) {
          var r = clampRate(val);
          for (var i = 0; i < presets.length; i++) {
            if (Math.abs(presets[i] - r) < 0.005) return true;
          }
          return false;
        }

        function cycleRate(cur) {
          var r = clampRate(cur);
          for (var i = 0; i < presets.length; i++) {
            if (presets[i] > r + 0.005) return presets[i];
          }
          return presets[0];
        }

        var rateVal = clampRate(speechState.rate || 1);
        if (!SPEECH_CONTROLLER && BRIEFING_DATA.storageKey) {
          try {
            var storedR = localStorage.getItem(BRIEFING_DATA.storageKey);
            if (storedR) rateVal = clampRate(Number(storedR));
          } catch (e) {}
        }

        function applyRate(nextRate) {
          rateVal = clampRate(nextRate);
          try {
            if (BRIEFING_DATA.storageKey) localStorage.setItem(BRIEFING_DATA.storageKey, String(rateVal));
          } catch (e) {}
          if (SPEECH_CONTROLLER) SPEECH_CONTROLLER.setRate(rateVal);
          else renderAll();
        }

        function hashSeed(str) {
          var h = 2166136261;
          var s = String(str || 'thailand-aktuell-briefing');
          for (var i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h = Math.imul ? Math.imul(h, 16777619) : ((h * 16777619) | 0);
          }
          return h >>> 0;
        }

        function updateWaveform(container, trackSeed, waveState, rate, progressRatio) {
          if (!container) return;
          container.setAttribute('data-wave-state', waveState);
          container.setAttribute('data-wave-rate', String(clampRate(rate)));
          var bars = container.querySelectorAll('.briefing-wave-bar, .briefing-mini-wave-bar');
          if (!bars.length) return;
          var seed = hashSeed(trackSeed);
          var count = bars.length;
          var safeRate = clampRate(rate);
          var elapsedCount = waveState === 'idle' ? 0 : Math.max(0, Math.min(count, Math.round(count * progressRatio)));
          for (var i = 0; i < count; i++) {
            var norm = count > 1 ? i / (count - 1) : 0.5;
            var env = 0.44 + 0.56 * Math.sin(norm * Math.PI);
            var mix = (((seed ^ (i * 2654435761)) >>> 0) % 1000) / 1000;
            var harmonic = 0.5 + 0.5 * Math.sin(i * 0.92 + (seed % 17));
            var raw = (0.35 * mix + 0.65 * harmonic) * env;
            var base = Math.max(0.18, Math.min(0.9, 0.2 + raw * 0.68));
            var minS = Math.max(0.16, Math.min(0.42, base * 0.48));
            var maxS = Math.max(0.46, Math.min(0.98, base + 0.28 + mix * 0.14));
            var midS = Math.max(minS + 0.08, Math.min(maxS - 0.06, (minS + maxS) * 0.58));
            var baseDur = Math.round(520 + ((seed + i * 97) % 340));
            var effDur = Math.max(220, Math.min(1400, Math.round(baseDur / Math.pow(safeRate, 0.85))));
            var delay = -Math.round(((i * 67 + (seed % 180)) % baseDur));
            var bar = bars[i];
            bar.style.setProperty('--ta-wave-base', base.toFixed(3));
            bar.style.setProperty('--ta-wave-min', minS.toFixed(3));
            bar.style.setProperty('--ta-wave-mid', midS.toFixed(3));
            bar.style.setProperty('--ta-wave-max', maxS.toFixed(3));
            bar.style.setProperty('--ta-wave-dur', effDur + 'ms');
            bar.style.setProperty('--ta-wave-delay', delay + 'ms');
            if (bar.classList.contains('briefing-wave-bar')) {
              bar.classList.toggle('is-elapsed', i < elapsedCount);
            }
          }
        }

        function readSavedBookmarkIds() {
          try {
            var raw = localStorage.getItem(BOOKMARKS_UI.storageKey);
            var parsed = raw ? JSON.parse(raw) : {};
            var list = parsed && Array.isArray(parsed[BOOKMARKS_UI.issueSlug]) ? parsed[BOOKMARKS_UI.issueSlug] : [];
            return list.filter(function (id) { return Boolean(editionById[id]); });
          } catch (e) {
            return [];
          }
        }
        bookmarkedIds = readSavedBookmarkIds();

        function getItemsForMode(mode) {
          if (mode === 'briefing') return BRIEFING_DATA.briefingItems || [];
          if (mode === 'edition') return BRIEFING_DATA.editionItems || [];
          var out = [];
          for (var i = 0; i < bookmarkedIds.length; i++) {
            if (editionById[bookmarkedIds[i]]) out.push(editionById[bookmarkedIds[i]]);
          }
          return out;
        }

        function formatApproxMinutes(items, mode, rate) {
          if (!items.length) return '';
          var r = rate > 0.25 ? rate : 1;
          var mins = 1;
          if (mode === 'briefing') {
            var chars = 0;
            for (var i = 0; i < items.length; i++) chars += (items[i].briefingSpeechText || '').length;
            mins = Math.max(1, Math.round(chars / (950 * r)));
          } else {
            var sum = 0;
            for (var j = 0; j < items.length; j++) sum += Math.max(1, items[j].readingMinutes || 1);
            mins = Math.max(1, Math.round(sum / r));
          }
          return mins <= 1 ? L.durationOneLabel : L.durationManyTemplate.replace('__M__', String(mins));
        }

        function setBriefingOpen(next) {
          drawerOpen = Boolean(next);
          if (drawerOpen) {
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-bookmarks-drawer'));
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-map-drawer'));
            window.dispatchEvent(new CustomEvent('thailand-aktuell:close-my-thailand-drawer'));
            drawer.removeAttribute('hidden');
          } else {
            drawer.setAttribute('hidden', '');
          }
          if (toggleBtn) {
            toggleBtn.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
            toggleBtn.classList.toggle('is-drawer-open', drawerOpen);
          }
          renderAll();
        }

        function jumpToAnchor(anchorId) {
          setBriefingOpen(false);
          window.dispatchEvent(new CustomEvent('thailand-aktuell:clear-edition-filters'));
          if (anchorId) {
            var target = document.getElementById(anchorId.replace(/^#/, ''));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }

        function startQueueFrom(mode, startIdx) {
          if (!SPEECH_CONTROLLER) return;
          var items = getItemsForMode(mode);
          if (!items.length) return;
          var tracks = items.map(function (it) {
            var text = mode === 'briefing'
              ? it.briefingSpeechText
              : (SPEECH_CONTROLLER.extractArticleTextById(it.id) || it.headline);
            return { id: it.id, text: text };
          });
          SPEECH_CONTROLLER.playQueue(tracks, startIdx, mode);
        }

        function renderQueueList(items) {
          if (!queueList) return;
          queueList.textContent = '';
          var playingThisMode = speechState.queueActive && speechState.queueMode === activeMode && (speechState.status === 'playing' || speechState.status === 'paused');
          items.forEach(function (it, idx) {
            var isCur = playingThisMode && speechState.queueIndex === idx && speechState.activeId === it.id;
            var isPlaying = isCur && speechState.status === 'playing';
            var li = document.createElement('li');
            li.className = 'briefing-queue-row';
            li.setAttribute('data-active-track', isCur ? 'true' : 'false');
            var left = document.createElement('div');
            left.className = 'briefing-queue-left';
            var pBtn = document.createElement('button');
            pBtn.type = 'button';
            pBtn.className = 'briefing-item-play' + (isPlaying ? ' is-playing' : '');
            pBtn.textContent = isPlaying ? '❚❚' : '▶';
            pBtn.setAttribute('aria-label', (isPlaying ? L.pauseLabel : L.playFromHereLabel) + ': ' + it.headline);
            pBtn.disabled = !speechState.supported;
            pBtn.addEventListener('click', function () {
              if (isCur && SPEECH_CONTROLLER) SPEECH_CONTROLLER.togglePlayPause();
              else startQueueFrom(activeMode, idx);
            });
            var info = document.createElement('div');
            info.style.minWidth = '0';
            var meta = document.createElement('div');
            meta.className = 'briefing-card-meta';
            meta.style.fontSize = '10px';
            var num = document.createElement('span');
            num.className = 'briefing-num';
            num.textContent = String(idx + 1).padStart(2, '0');
            var rub = document.createElement('span');
            rub.className = 'briefing-rubric';
            rub.textContent = it.rubricTitle;
            var rt = document.createElement('span');
            rt.className = 'meta-mono';
            rt.textContent = '· ' + it.readingTimeText;
            meta.appendChild(num);
            meta.appendChild(rub);
            meta.appendChild(rt);
            var titleLink = document.createElement('a');
            titleLink.className = 'briefing-queue-title';
            titleLink.setAttribute('href', '#' + it.anchorId);
            titleLink.setAttribute('data-briefing-jump-link', 'true');
            titleLink.textContent = it.headline;
            info.appendChild(meta);
            info.appendChild(titleLink);
            left.appendChild(pBtn);
            left.appendChild(info);
            var readLink = document.createElement('a');
            readLink.className = 'briefing-card-read';
            readLink.setAttribute('href', '#' + it.anchorId);
            readLink.setAttribute('data-briefing-jump-link', 'true');
            readLink.textContent = L.readArticleLabel + ' →';
            li.appendChild(left);
            li.appendChild(readLink);
            queueList.appendChild(li);
          });
        }

        function renderAll() {
          var items = getItemsForMode(activeMode);
          var isAnyQueue = speechState.queueActive && (speechState.status === 'playing' || speechState.status === 'paused');
          var isCurModeQueue = isAnyQueue && speechState.queueMode === activeMode;
          var activeSourceItems = isAnyQueue ? getItemsForMode(speechState.queueMode) : items;
          var activeItem = isAnyQueue ? (activeSourceItems[speechState.queueIndex] || items[0] || null) : (items[0] || null);
          var dispNum = isAnyQueue ? (speechState.queueIndex + 1) : (items.length ? 1 : 0);
          var dispTotal = isAnyQueue ? speechState.queueTotal : items.length;
          var waveState = (isAnyQueue && speechState.status === 'playing')
            ? 'playing'
            : ((isAnyQueue && speechState.status === 'paused') ? 'paused' : 'idle');
          var progressRatio = 0;
          if (waveState !== 'idle') {
            if (speechState.totalChunks > 0) {
              progressRatio = Math.max(0.08, Math.min(1, (speechState.chunkIndex + 1) / speechState.totalChunks));
            } else if (speechState.queueTotal > 0) {
              progressRatio = Math.max(0.08, Math.min(1, (speechState.queueIndex + 1) / speechState.queueTotal));
            }
          }
          var waveSeed = activeItem ? activeItem.id : 'thailand-aktuell-briefing';

          // Update tabs & counts
          tabs.forEach(function (t) {
            var m = t.getAttribute('data-briefing-tab');
            var on = m === activeMode;
            t.classList.toggle('is-active', on);
            t.setAttribute('aria-selected', on ? 'true' : 'false');
            if (m === 'briefing') t.textContent = L.modeBriefingTemplate.replace('__N__', String((BRIEFING_DATA.briefingItems || []).length));
            else if (m === 'bookmarks') t.textContent = L.modeBookmarksTemplate.replace('__N__', String(bookmarkedIds.length));
            else if (m === 'edition') t.textContent = L.modeEditionTemplate.replace('__N__', String((BRIEFING_DATA.editionItems || []).length));
          });

          if (toolbarBadge) {
            if (isAnyQueue) {
              toolbarBadge.textContent = (speechState.queueIndex + 1) + '/' + speechState.queueTotal;
              toolbarBadge.removeAttribute('hidden');
            } else {
              toolbarBadge.setAttribute('hidden', '');
            }
          }
          if (toggleBtn) toggleBtn.classList.toggle('is-active', isAnyQueue && !drawerOpen);

          if (durationEl) {
            var durText = formatApproxMinutes(items, activeMode, rateVal);
            durationEl.textContent = durText;
            if (durText) durationEl.removeAttribute('hidden');
            else durationEl.setAttribute('hidden', '');
          }
          if (unsupportedEl) {
            if (!speechState.supported) unsupportedEl.removeAttribute('hidden');
            else unsupportedEl.setAttribute('hidden', '');
          }
          if (statusEl) {
            statusEl.classList.toggle('is-playing', isAnyQueue && speechState.status === 'playing');
            statusEl.classList.toggle('is-paused', isAnyQueue && speechState.status === 'paused');
            statusEl.textContent = (isAnyQueue && speechState.status === 'playing')
              ? L.playingStatusLabel
              : ((isAnyQueue && speechState.status === 'paused') ? L.pausedStatusLabel : L.readyStatusLabel);
          }
          if (progressEl) {
            progressEl.textContent = dispTotal > 0
              ? L.trackProgressTemplate.replace('__C__', String(dispNum)).replace('__T__', String(dispTotal))
              : '';
          }
          if (rubricEl) rubricEl.textContent = activeItem ? activeItem.rubricTitle : '';
          if (headlineEl) headlineEl.textContent = activeItem ? activeItem.headline : L.emptyBookmarksHeading;

          if (prevBtn) prevBtn.disabled = !isAnyQueue || speechState.queueIndex <= 0;
          if (nextBtn) nextBtn.disabled = !isAnyQueue || speechState.queueIndex + 1 >= speechState.queueTotal;
          if (stopBtn) {
            if (isAnyQueue) stopBtn.removeAttribute('hidden');
            else stopBtn.setAttribute('hidden', '');
          }
          if (playBtn) {
            playBtn.disabled = !speechState.supported || !items.length;
            if (isCurModeQueue && speechState.status === 'playing') playBtn.textContent = '❚❚ ' + L.pauseLabel;
            else if (isCurModeQueue && speechState.status === 'paused') playBtn.textContent = '▶ ' + L.resumeLabel;
            else playBtn.textContent = '▶ ' + (activeMode === 'briefing' ? L.playBriefingLabel : L.playQueueLabel);
          }

          // Waveform & speed controls
          updateWaveform(waveformEl, waveSeed, waveState, rateVal, progressRatio);
          if (chunkProgressEl) {
            if (isAnyQueue && speechState.totalChunks > 1) {
              chunkProgressEl.textContent = Math.min(speechState.chunkIndex + 1, speechState.totalChunks) + '/' + speechState.totalChunks;
              chunkProgressEl.removeAttribute('hidden');
            } else {
              chunkProgressEl.setAttribute('hidden', '');
            }
          }
          if (currentRateEl) currentRateEl.textContent = formatRate(rateVal);
          if (rateDecBtn) rateDecBtn.disabled = rateVal <= 0.501;
          if (rateIncBtn) rateIncBtn.disabled = rateVal >= 1.999;
          if (rateResetBtn) {
            if (!isPresetRate(rateVal)) rateResetBtn.removeAttribute('hidden');
            else rateResetBtn.setAttribute('hidden', '');
          }

          rateBtns.forEach(function (rb) {
            var v = Number(rb.getAttribute('data-briefing-rate'));
            var on = Math.abs(v - rateVal) < 0.005;
            rb.classList.toggle('is-active', on);
            rb.setAttribute('aria-pressed', on ? 'true' : 'false');
          });

          if (!items.length) {
            if (emptyEl) emptyEl.removeAttribute('hidden');
            if (digestGrid) digestGrid.setAttribute('hidden', '');
            if (queueList) queueList.setAttribute('hidden', '');
          } else if (activeMode === 'briefing') {
            if (emptyEl) emptyEl.setAttribute('hidden', '');
            if (digestGrid) {
              digestGrid.removeAttribute('hidden');
              digestGrid.querySelectorAll('[data-briefing-item]').forEach(function (card) {
                var idx = Number(card.getAttribute('data-briefing-item'));
                var aid = card.getAttribute('data-article-id');
                var isCur = isCurModeQueue && speechState.queueIndex === idx && speechState.activeId === aid;
                var isPl = isCur && speechState.status === 'playing';
                card.setAttribute('data-active-track', isCur ? 'true' : 'false');
                var btn = card.querySelector('[data-briefing-play-item]');
                if (btn) {
                  btn.disabled = !speechState.supported;
                  btn.classList.toggle('is-playing', isPl);
                  btn.textContent = isPl ? ('❚❚ ' + L.pauseLabel) : ('▶ ' + L.playFromHereLabel);
                }
              });
            }
            if (queueList) queueList.setAttribute('hidden', '');
          } else {
            if (emptyEl) emptyEl.setAttribute('hidden', '');
            if (digestGrid) digestGrid.setAttribute('hidden', '');
            if (queueList) {
              queueList.removeAttribute('hidden');
              renderQueueList(items);
            }
          }

          // Collapsed Now-Playing mini strip
          if (miniBar) {
            if (isAnyQueue && !drawerOpen && activeItem) {
              miniBar.removeAttribute('hidden');
              updateWaveform(miniWaveEl, waveSeed, waveState, rateVal, progressRatio);
              if (miniCount) miniCount.textContent = (speechState.queueIndex + 1) + '/' + speechState.queueTotal;
              if (miniRubric) miniRubric.textContent = activeItem.rubricTitle;
              if (miniHeadline) miniHeadline.textContent = activeItem.headline;
              if (miniRateBtn) {
                miniRateBtn.textContent = formatRate(rateVal);
                miniRateBtn.title = L.cycleSpeedLabel + ' (' + formatRate(rateVal) + ')';
              }
              if (miniPlayBtn) {
                miniPlayBtn.textContent = speechState.status === 'playing'
                  ? ('❚❚ ' + L.pauseLabel)
                  : ('▶ ' + L.resumeLabel);
              }
              if (miniNextBtn) miniNextBtn.disabled = speechState.queueIndex + 1 >= speechState.queueTotal;
            } else {
              miniBar.setAttribute('hidden', '');
              updateWaveform(miniWaveEl, waveSeed, 'idle', rateVal, 0);
            }
          }
        }

        if (toggleBtn) toggleBtn.addEventListener('click', function () { setBriefingOpen(!drawerOpen); });
        if (closeBtn) closeBtn.addEventListener('click', function () { setBriefingOpen(false); });
        if (miniOpenBtn) miniOpenBtn.addEventListener('click', function () { setBriefingOpen(true); });
        window.addEventListener('thailand-aktuell:close-briefing-drawer', function () { setBriefingOpen(false); });
        window.addEventListener('thailand-aktuell:bookmarks-updated', function (ev) {
          bookmarkedIds = (ev && Array.isArray(ev.detail)) ? ev.detail.slice() : readSavedBookmarkIds();
          renderAll();
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && drawerOpen) setBriefingOpen(false);
        });

        tabs.forEach(function (t) {
          t.addEventListener('click', function () {
            activeMode = t.getAttribute('data-briefing-tab') || 'briefing';
            renderAll();
          });
        });

        rateBtns.forEach(function (rb) {
          rb.addEventListener('click', function () {
            applyRate(Number(rb.getAttribute('data-briefing-rate')) || 1);
          });
        });
        if (rateDecBtn) rateDecBtn.addEventListener('click', function () { applyRate(rateVal - 0.05); });
        if (rateIncBtn) rateIncBtn.addEventListener('click', function () { applyRate(rateVal + 0.05); });
        if (rateResetBtn) rateResetBtn.addEventListener('click', function () { applyRate(1); });
        if (miniRateBtn) miniRateBtn.addEventListener('click', function () { applyRate(cycleRate(rateVal)); });

        if (playBtn) {
          playBtn.addEventListener('click', function () {
            var isCurModeQueue = speechState.queueActive && speechState.queueMode === activeMode && (speechState.status === 'playing' || speechState.status === 'paused');
            if (isCurModeQueue && SPEECH_CONTROLLER) SPEECH_CONTROLLER.togglePlayPause();
            else startQueueFrom(activeMode, 0);
          });
        }
        if (prevBtn) prevBtn.addEventListener('click', function () { if (SPEECH_CONTROLLER) SPEECH_CONTROLLER.prevTrack(); });
        if (nextBtn) nextBtn.addEventListener('click', function () { if (SPEECH_CONTROLLER) SPEECH_CONTROLLER.nextTrack(); });
        if (stopBtn) stopBtn.addEventListener('click', function () { if (SPEECH_CONTROLLER) SPEECH_CONTROLLER.stop(); });
        if (miniPlayBtn) miniPlayBtn.addEventListener('click', function () { if (SPEECH_CONTROLLER) SPEECH_CONTROLLER.togglePlayPause(); });
        if (miniNextBtn) miniNextBtn.addEventListener('click', function () { if (SPEECH_CONTROLLER) SPEECH_CONTROLLER.nextTrack(); });
        if (miniStopBtn) miniStopBtn.addEventListener('click', function () { if (SPEECH_CONTROLLER) SPEECH_CONTROLLER.stop(); });

        drawer.addEventListener('click', function (e) {
          var playItemBtn = e.target && e.target.closest ? e.target.closest('[data-briefing-play-item]') : null;
          if (playItemBtn) {
            var idx = Number(playItemBtn.getAttribute('data-briefing-play-item'));
            var card = playItemBtn.closest('[data-briefing-item]');
            var aid = card ? card.getAttribute('data-article-id') : '';
            var isCur = speechState.queueActive && speechState.queueMode === 'briefing' && speechState.queueIndex === idx && speechState.activeId === aid;
            if (isCur && SPEECH_CONTROLLER) SPEECH_CONTROLLER.togglePlayPause();
            else startQueueFrom('briefing', idx);
            return;
          }
          var jumpLink = e.target && e.target.closest ? e.target.closest('[data-briefing-jump-link="true"]') : null;
          if (jumpLink) {
            e.preventDefault();
            jumpToAnchor(jumpLink.getAttribute('href') || '');
          }
        });

        if (SPEECH_CONTROLLER) {
          SPEECH_CONTROLLER.subscribe(function (nextState) {
            speechState = nextState;
            rateVal = clampRate(nextState.rate || rateVal);
            renderAll();
          });
        } else {
          renderAll();
        }
      }

      function initFocusReader() {
        var modal = document.querySelector('[data-focus-reader-modal="true"]');
        if (!modal) return;
        var articleEls = Array.prototype.slice.call(document.querySelectorAll('article[data-searchable-article="true"][data-article-id]'));
        if (!articleEls.length) return;

        var articleIds = articleEls.map(function (el) { return el.getAttribute('data-article-id') || ''; }).filter(Boolean);
        var articleMap = {};
        articleEls.forEach(function (el) {
          var id = el.getAttribute('data-article-id');
          if (id) articleMap[id] = el;
        });

        var progressBtn = document.querySelector('[data-focus-progress-btn="true"]');
        var progressLabelEl = document.querySelector('[data-focus-progress-label="true"]');
        var progressFillEl = document.querySelector('[data-focus-progress-fill="true"]');
        var scrollProgressEl = modal.querySelector('[data-focus-scroll-progress="true"]');
        var scrollAreaEl = modal.querySelector('[data-focus-scroll-area="true"]');
        var rubricEl = modal.querySelector('[data-focus-rubric="true"]');
        var counterEl = modal.querySelector('[data-focus-counter="true"]');
        var readingTimeEl = modal.querySelector('[data-focus-reading-time="true"]');
        var listenBtn = modal.querySelector('[data-focus-listen-btn="true"]');
        var stopBtn = modal.querySelector('[data-focus-stop-btn="true"]');
        var bmBtn = modal.querySelector('[data-focus-bookmark-btn="true"]');
        var bmLabelEl = modal.querySelector('[data-focus-bookmark-label="true"]');
        var readToggleBtn = modal.querySelector('[data-focus-read-toggle="true"]');
        var readToggleLabelEl = modal.querySelector('[data-focus-read-toggle-label="true"]');
        var closeBtn = modal.querySelector('[data-focus-close-btn="true"]');
        var metaEl = modal.querySelector('[data-focus-meta="true"]');
        var headlineEl = modal.querySelector('[data-focus-headline="true"]');
        var subheadEl = modal.querySelector('[data-focus-subhead="true"]');
        var figureEl = modal.querySelector('[data-focus-figure="true"]');
        var imgEl = modal.querySelector('[data-focus-img="true"]');
        var figcaptionEl = modal.querySelector('[data-focus-figcaption="true"]');
        var pullquoteEl = modal.querySelector('[data-focus-pullquote="true"]');
        var bodyEl = modal.querySelector('[data-focus-body="true"]');
        var shareEl = modal.querySelector('[data-focus-share="true"]');
        var jumpPaperBtn = modal.querySelector('[data-focus-jump-paper="true"]');
        var prevBtn = modal.querySelector('[data-focus-prev="true"]');
        var prevTitleEl = modal.querySelector('[data-focus-prev-title="true"]');
        var nextBtn = modal.querySelector('[data-focus-next="true"]');
        var nextTitleEl = modal.querySelector('[data-focus-next-title="true"]');

        var readIds = [];
        var activeId = null;
        var bookmarkedIds = [];
        var speechState = SPEECH_CONTROLLER ? SPEECH_CONTROLLER.getState() : { activeId: null, status: 'idle', supported: false };

        function loadReadIds() {
          try {
            var raw = localStorage.getItem(FOCUS_UI.storageKey);
            if (!raw) return [];
            var parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return [];
            var arr = parsed[FOCUS_UI.issueSlug];
            if (!Array.isArray(arr)) return [];
            var out = [];
            for (var i = 0; i < arr.length; i++) {
              var id = typeof arr[i] === 'string' ? arr[i].trim() : '';
              if (id && articleMap[id] && out.indexOf(id) === -1) out.push(id);
            }
            return out;
          } catch (e) {
            return [];
          }
        }

        function saveReadIds(next) {
          readIds = next.slice();
          try {
            var map = {};
            var raw = localStorage.getItem(FOCUS_UI.storageKey);
            if (raw) {
              var parsed = JSON.parse(raw);
              if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) map = parsed;
            }
            map[FOCUS_UI.issueSlug] = readIds;
            localStorage.setItem(FOCUS_UI.storageKey, JSON.stringify(map));
          } catch (e) {}
        }

        function loadCurrentBookmarks() {
          try {
            var raw = localStorage.getItem(BOOKMARKS_UI.storageKey);
            if (!raw) return [];
            var parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return [];
            var list = parsed[BOOKMARKS_UI.issueSlug];
            return Array.isArray(list) ? list : [];
          } catch (e) {
            return [];
          }
        }

        function syncProgressUi() {
          var total = articleIds.length;
          var count = readIds.length;
          var pct = total > 0 ? Math.min(100, Math.round((count / total) * 100)) : 0;
          if (progressLabelEl) {
            progressLabelEl.textContent = FOCUS_UI.progressTemplate
              .replace('__R__', String(count))
              .replace('__T__', String(total));
          }
          if (progressFillEl) {
            progressFillEl.style.width = pct + '%';
          }
          if (progressBtn) {
            var lbl = count >= total ? FOCUS_UI.allReadLabel : FOCUS_UI.continueUnreadLabel;
            progressBtn.title = lbl;
            progressBtn.setAttribute('aria-label', lbl + ' (' + count + '/' + total + ')');
          }

          articleEls.forEach(function (el) {
            var id = el.getAttribute('data-article-id') || '';
            var isRead = readIds.indexOf(id) !== -1;
            el.setAttribute('data-article-read', isRead ? 'true' : 'false');
            var badge = el.querySelector('[data-read-badge-btn]');
            if (badge) {
              badge.setAttribute('aria-pressed', isRead ? 'true' : 'false');
              if (isRead) badge.removeAttribute('hidden');
              else badge.setAttribute('hidden', '');
            }
          });

          if (activeId) syncModalControls();
        }

        function syncModalControls() {
          if (!activeId) return;
          var isRead = readIds.indexOf(activeId) !== -1;
          if (readToggleBtn && readToggleLabelEl) {
            readToggleBtn.classList.toggle('is-read', isRead);
            readToggleBtn.setAttribute('aria-pressed', isRead ? 'true' : 'false');
            readToggleLabelEl.textContent = isRead ? FOCUS_UI.markUnreadLabel : FOCUS_UI.markReadLabel;
          }
          var isBm = bookmarkedIds.indexOf(activeId) !== -1;
          if (bmBtn && bmLabelEl) {
            bmBtn.classList.toggle('is-active', isBm);
            bmBtn.setAttribute('aria-pressed', isBm ? 'true' : 'false');
            bmLabelEl.textContent = isBm ? BOOKMARKS_UI.bookmarkedLabel : BOOKMARKS_UI.bookmarkLabel;
          }
          if (listenBtn && stopBtn) {
            if (!SPEECH_CONTROLLER) {
              listenBtn.setAttribute('hidden', '');
              stopBtn.setAttribute('hidden', '');
            } else {
              listenBtn.removeAttribute('hidden');
              var isCur = speechState.activeId === activeId;
              var isPlaying = isCur && speechState.status === 'playing';
              var isPaused = isCur && speechState.status === 'paused';
              listenBtn.classList.toggle('is-active', isPlaying);
              listenBtn.textContent = isPlaying
                ? ('❚❚ ' + SPEECH_UI.pauseLabel)
                : (isPaused ? ('▶ ' + SPEECH_UI.resumeLabel) : ('▶ ' + SPEECH_UI.listenLabel));
              if (isPlaying || isPaused) stopBtn.removeAttribute('hidden');
              else stopBtn.setAttribute('hidden', '');
            }
          }
        }

        function getArticleHeadline(id) {
          var el = articleMap[id];
          if (!el) return '';
          var h3 = el.querySelector('h3');
          return h3 && h3.textContent ? h3.textContent.trim() : '';
        }

        function renderArticleIntoModal(id) {
          var el = articleMap[id];
          if (!el) return;
          var idx = articleIds.indexOf(id);
          activeId = id;

          if (readIds.indexOf(id) === -1) {
            var nextRead = readIds.concat([id]);
            saveReadIds(nextRead);
          }

          var rubricTitle = el.getAttribute('data-rubric-title') || '';
          var readingTime = el.getAttribute('data-reading-time-text') || '';
          var kickerEl = el.querySelector('.article-meta .kicker');
          var locEl = el.querySelector('[data-article-location="true"]');
          var bylineEl = el.querySelector('[data-article-byline="true"]');
          var h3 = el.querySelector('h3');
          var sub = el.querySelector('.subhead');
          var srcFig = el.querySelector('figure');
          var srcImg = srcFig ? srcFig.querySelector('img') : null;
          var srcCap = srcFig ? srcFig.querySelector('figcaption') : null;
          var srcQuote = el.querySelector('.pullquote');
          var srcParas = el.querySelectorAll('.article-body p');

          if (rubricEl) rubricEl.textContent = rubricTitle;
          if (counterEl) {
            counterEl.textContent = FOCUS_UI.articlePositionTemplate
              .replace('__I__', String(idx + 1))
              .replace('__T__', String(articleIds.length));
          }
          if (readingTimeEl) readingTimeEl.textContent = readingTime;

          if (metaEl) {
            while (metaEl.firstChild) metaEl.removeChild(metaEl.firstChild);
            var parts = [
              { text: kickerEl ? kickerEl.textContent.trim() : '', cls: 'kicker' },
              { text: locEl ? locEl.textContent.trim() : '', cls: '' },
              { text: bylineEl ? bylineEl.textContent.trim() : '', cls: '' }
            ].filter(function (p) { return p.text; });
            parts.forEach(function (p, pIdx) {
              if (pIdx > 0) {
                var dot = document.createElement('span');
                dot.setAttribute('aria-hidden', 'true');
                dot.textContent = '·';
                metaEl.appendChild(dot);
              }
              var sp = document.createElement('span');
              if (p.cls) sp.className = p.cls;
              sp.textContent = p.text;
              metaEl.appendChild(sp);
            });
          }

          if (headlineEl) headlineEl.textContent = h3 ? h3.textContent.trim() : '';
          if (subheadEl) {
            var subTxt = sub ? sub.textContent.trim() : '';
            subheadEl.textContent = subTxt;
            if (subTxt) subheadEl.removeAttribute('hidden');
            else subheadEl.setAttribute('hidden', '');
          }

          if (figureEl && imgEl && figcaptionEl) {
            var imgSrc = srcImg ? srcImg.getAttribute('src') : '';
            if (imgSrc && isSafeImg(imgSrc)) {
              imgEl.setAttribute('src', imgSrc);
              imgEl.setAttribute('alt', (srcImg && srcImg.getAttribute('alt')) || (h3 ? h3.textContent.trim() : ''));
              figcaptionEl.textContent = srcCap ? srcCap.textContent.trim() : '';
              figureEl.removeAttribute('hidden');
            } else {
              imgEl.removeAttribute('src');
              figcaptionEl.textContent = '';
              figureEl.setAttribute('hidden', '');
            }
          }

          if (pullquoteEl) {
            var qTxt = srcQuote ? srcQuote.textContent.trim() : '';
            pullquoteEl.textContent = qTxt;
            if (qTxt) pullquoteEl.removeAttribute('hidden');
            else pullquoteEl.setAttribute('hidden', '');
          }

          if (bodyEl) {
            while (bodyEl.firstChild) bodyEl.removeChild(bodyEl.firstChild);
            srcParas.forEach(function (p) {
              var np = document.createElement('p');
              np.textContent = p.textContent || '';
              bodyEl.appendChild(np);
            });
          }

          if (shareEl) {
            while (shareEl.firstChild) shareEl.removeChild(shareEl.firstChild);
            var srcShare = el.querySelector('.article-share-bar');
            if (srcShare) {
              var lbl = document.createElement('span');
              lbl.className = 'share-label';
              lbl.textContent = FOCUS_UI.shareLabel;
              shareEl.appendChild(lbl);
              var copyBtn = srcShare.querySelector('[data-copy-article-url]');
              if (copyBtn) {
                var cBtn = document.createElement('button');
                cBtn.type = 'button';
                cBtn.setAttribute('data-copy-article-url', copyBtn.getAttribute('data-copy-article-url') || '');
                cBtn.setAttribute('data-copy-default', FOCUS_UI.copyLinkLabel);
                cBtn.setAttribute('data-copy-done', FOCUS_UI.copiedLabel);
                cBtn.textContent = FOCUS_UI.copyLinkLabel;
                shareEl.appendChild(cBtn);
              }
              srcShare.querySelectorAll('a').forEach(function (a) {
                var sep = document.createElement('span');
                sep.setAttribute('aria-hidden', 'true');
                sep.textContent = '·';
                shareEl.appendChild(sep);
                var na = document.createElement('a');
                na.href = a.getAttribute('href') || '#';
                if (a.getAttribute('target')) na.target = a.getAttribute('target');
                if (a.getAttribute('rel')) na.rel = a.getAttribute('rel');
                na.textContent = a.textContent || '';
                shareEl.appendChild(na);
              });
            }
          }

          var prevId = idx > 0 ? articleIds[idx - 1] : null;
          var nextId = idx >= 0 && idx < articleIds.length - 1 ? articleIds[idx + 1] : null;
          if (prevBtn && prevTitleEl) {
            prevBtn.disabled = !prevId;
            prevBtn.setAttribute('data-target-id', prevId || '');
            prevTitleEl.textContent = prevId ? getArticleHeadline(prevId) : '—';
          }
          if (nextBtn && nextTitleEl) {
            nextBtn.disabled = !nextId;
            nextBtn.setAttribute('data-target-id', nextId || '');
            nextTitleEl.textContent = nextId ? getArticleHeadline(nextId) : '—';
          }

          if (scrollAreaEl) scrollAreaEl.scrollTop = 0;
          if (scrollProgressEl) scrollProgressEl.style.width = '0%';
          modal.removeAttribute('hidden');
          document.body.style.overflow = 'hidden';
          syncProgressUi();
          syncModalControls();
        }

        function closeModal() {
          if (!activeId && modal.hasAttribute('hidden')) return;
          activeId = null;
          modal.setAttribute('hidden', '');
          document.body.style.overflow = '';
        }

        function openNextUnread() {
          for (var i = 0; i < articleIds.length; i++) {
            if (readIds.indexOf(articleIds[i]) === -1) {
              renderArticleIntoModal(articleIds[i]);
              return;
            }
          }
          if (articleIds.length > 0) renderArticleIntoModal(articleIds[0]);
        }

        function toggleReadStatus(id) {
          if (!id || !articleMap[id]) return;
          var idx = readIds.indexOf(id);
          var next = idx === -1 ? readIds.concat([id]) : readIds.filter(function (x) { return x !== id; });
          saveReadIds(next);
          syncProgressUi();
        }

        if (progressBtn) {
          progressBtn.addEventListener('click', openNextUnread);
        }

        document.addEventListener('click', function (e) {
          var openBtn = e.target && e.target.closest ? e.target.closest('[data-focus-open-btn]') : null;
          if (openBtn) {
            var id = openBtn.getAttribute('data-focus-open-btn');
            if (id) renderArticleIntoModal(id);
            return;
          }
          var badgeBtn = e.target && e.target.closest ? e.target.closest('[data-read-badge-btn]') : null;
          if (badgeBtn) {
            var bid = badgeBtn.getAttribute('data-read-badge-btn');
            if (bid) toggleReadStatus(bid);
          }
        });

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', function (e) {
          if (e.target === modal) closeModal();
        });
        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            var tid = prevBtn.getAttribute('data-target-id');
            if (tid) renderArticleIntoModal(tid);
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            var tid = nextBtn.getAttribute('data-target-id');
            if (tid) renderArticleIntoModal(tid);
          });
        }
        if (readToggleBtn) {
          readToggleBtn.addEventListener('click', function () {
            if (activeId) toggleReadStatus(activeId);
          });
        }
        if (bmBtn) {
          bmBtn.addEventListener('click', function () {
            if (!activeId) return;
            var el = articleMap[activeId];
            var cardBm = el ? el.querySelector('.bookmark-btn') : null;
            if (cardBm) cardBm.click();
          });
        }
        if (listenBtn) {
          listenBtn.addEventListener('click', function () {
            if (activeId && SPEECH_CONTROLLER && SPEECH_CONTROLLER.toggleArticleById) {
              SPEECH_CONTROLLER.toggleArticleById(activeId);
            }
          });
        }
        if (stopBtn) {
          stopBtn.addEventListener('click', function () {
            if (SPEECH_CONTROLLER) SPEECH_CONTROLLER.stop();
          });
        }
        if (jumpPaperBtn) {
          jumpPaperBtn.addEventListener('click', function () {
            if (!activeId) return;
            var el = articleMap[activeId];
            closeModal();
            if (el && el.scrollIntoView) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        }
        if (scrollAreaEl && scrollProgressEl) {
          scrollAreaEl.addEventListener('scroll', function () {
            var maxScroll = scrollAreaEl.scrollHeight - scrollAreaEl.clientHeight;
            var pct = maxScroll > 0 ? Math.min(100, Math.round((scrollAreaEl.scrollTop / maxScroll) * 100)) : 100;
            scrollProgressEl.style.width = pct + '%';
          }, { passive: true });
        }

        document.addEventListener('keydown', function (e) {
          if (!activeId || modal.hasAttribute('hidden')) return;
          if (e.key === 'Escape') {
            e.preventDefault();
            closeModal();
          } else if (e.key === 'ArrowLeft') {
            var pid = prevBtn ? prevBtn.getAttribute('data-target-id') : '';
            if (pid) { e.preventDefault(); renderArticleIntoModal(pid); }
          } else if (e.key === 'ArrowRight') {
            var nid = nextBtn ? nextBtn.getAttribute('data-target-id') : '';
            if (nid) { e.preventDefault(); renderArticleIntoModal(nid); }
          }
        });

        window.addEventListener('thailand-aktuell:bookmarks-updated', function (ev) {
          bookmarkedIds = (ev && Array.isArray(ev.detail)) ? ev.detail.slice() : loadCurrentBookmarks();
          syncModalControls();
        });
        window.addEventListener('storage', function (ev) {
          if (ev.key === FOCUS_UI.storageKey) {
            readIds = loadReadIds();
            syncProgressUi();
          }
        });

        if (SPEECH_CONTROLLER) {
          SPEECH_CONTROLLER.subscribe(function (nextState) {
            speechState = nextState;
            syncModalControls();
          });
        }

        bookmarkedIds = loadCurrentBookmarks();
        readIds = loadReadIds();
        syncProgressUi();
      }

      function initCollapsibleWidgets() {
        var STORAGE_KEY = ${JSON.stringify(COLLAPSIBLE_WIDGET_STORAGE_KEY)};
        var DEFAULTS = ${JSON.stringify(DEFAULT_COLLAPSIBLE_STATE)};
        var LABELS = {
          expand: ${JSON.stringify(collapseLabels.expandLabel)},
          collapse: ${JSON.stringify(collapseLabels.collapseLabel)},
          airExpand: ${JSON.stringify(airLabels.expandAllLabel)},
          airCollapse: ${JSON.stringify(airLabels.collapseLabel)}
        };
        var state = {};
        for (var k in DEFAULTS) {
          if (Object.prototype.hasOwnProperty.call(DEFAULTS, k)) state[k] = DEFAULTS[k];
        }
        try {
          var raw = window.localStorage.getItem(STORAGE_KEY);
          if (raw) {
            var parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
              for (var pk in DEFAULTS) {
                if (typeof parsed[pk] === 'boolean') state[pk] = parsed[pk];
              }
            }
          }
        } catch (e) {}

        function saveState() {
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch (e) {}
        }

        function syncWidget(id) {
          var isOpen = Boolean(state[id]);
          var root = document.querySelector('[data-collapsible-widget="' + id + '"]');
          var body = document.querySelector('[data-collapsible-body="' + id + '"]');
          var btn = document.querySelector('[data-collapsible-toggle="' + id + '"]');
          var labelEl = document.querySelector('[data-collapsible-label="' + id + '"]');
          var summaryEl = document.querySelector('[data-collapsible-collapsed-summary="' + id + '"]');
          if (root) root.classList.toggle('is-collapsed', !isOpen);
          if (body) body.hidden = !isOpen;
          if (summaryEl) summaryEl.hidden = isOpen;
          if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          if (labelEl) {
            if (id === 'air-uv') {
              labelEl.textContent = isOpen ? LABELS.airCollapse : LABELS.airExpand;
            } else {
              labelEl.textContent = isOpen ? LABELS.collapse : LABELS.expand;
            }
          }
        }

        function syncAll() {
          for (var id in DEFAULTS) {
            if (Object.prototype.hasOwnProperty.call(DEFAULTS, id)) syncWidget(id);
          }
        }

        function ensureOpen(id) {
          if (!Object.prototype.hasOwnProperty.call(DEFAULTS, id)) return;
          if (!state[id]) {
            state[id] = true;
            saveState();
            syncWidget(id);
          }
        }

        function resolveAnchorWidget(href) {
          var clean = String(href || '').replace(/^#/, '');
          if (clean === 'servicebox') return 'servicebox';
          if (clean === 'tages-quiz') return 'daily-quiz';
          if (clean === 'archiv') return 'archive';
          if (clean === 'air-quality-uv') return 'air-uv';
          if (clean === 'markets-charts') return 'markets-charts';
          return null;
        }

        document.querySelectorAll('[data-collapsible-toggle]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-collapsible-toggle');
            if (!id || !Object.prototype.hasOwnProperty.call(DEFAULTS, id)) return;
            state[id] = !state[id];
            saveState();
            syncWidget(id);
          });
        });

        window.addEventListener('thailand-aktuell:open-widget', function (ev) {
          if (ev && typeof ev.detail === 'string') ensureOpen(ev.detail);
        });

        window.addEventListener('hashchange', function () {
          var target = resolveAnchorWidget(window.location.hash);
          if (target) ensureOpen(target);
        });

        document.addEventListener('click', function (ev) {
          var anchor = ev.target && ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
          if (!anchor) return;
          var target = resolveAnchorWidget(anchor.getAttribute('href'));
          if (target) ensureOpen(target);
        });

        var initialTarget = resolveAnchorWidget(window.location.hash);
        if (initialTarget) state[initialTarget] = true;
        syncAll();
      }

      function initAirQualityUv() {
        var root = document.querySelector('[data-air-quality-uv="true"]');
        if (!root) return;
        var refreshBtn = root.querySelector('[data-air-refresh="true"]');
        if (!refreshBtn) return;
        var sourceBadge = root.querySelector('[data-air-source-badge="true"]');
        var errorEl = root.querySelector('[data-air-error="true"]');
        var hotspotEl = root.querySelector('[data-air-hotspot="true"]');
        var cleanestEl = root.querySelector('[data-air-cleanest="true"]');
        var peakUvEl = root.querySelector('[data-air-peak-uv="true"]');
        var elevatedEl = root.querySelector('[data-air-elevated="true"]');
        var advisoryEl = root.querySelector('[data-air-advisory="true"]');

        var AIR_CFG = ${JSON.stringify({
          url: airOpenMeteoUrl,
          regions: DEFAULT_AIR_QUALITY_READINGS,
          regionNames: airLabels.regionNames,
          pm25Tiers: airLabels.pm25Tiers,
          uvTiers: airLabels.uvTiers,
          aqiLabel: airLabels.aqiLabel,
          pm25Unit: airLabels.pm25Unit,
          refreshLabel: airLabels.refreshButtonLabel,
          refreshingLabel: airLabels.refreshingLabel,
          sourceLiveBadge: airLabels.sourceLiveBadge,
          advisoryGood: airLabels.advisoryGood,
          advisoryModerate: airLabels.advisoryModerate,
          advisorySensitive: airLabels.advisorySensitive,
          advisoryUnhealthy: airLabels.advisoryUnhealthy,
          uvAdvisoryHigh: airLabels.uvAdvisoryHigh,
          uvAdvisoryExtreme: airLabels.uvAdvisoryExtreme,
          elevatedTemplate: airLabels.elevatedSummaryLabel(99, 88),
        })};

        function pmTierFor(val) {
          if (val <= 12) return 'good';
          if (val <= 35.4) return 'moderate';
          if (val <= 55.4) return 'sensitive';
          if (val <= 150.4) return 'unhealthy';
          return 'very-unhealthy';
        }
        function uvTierFor(val) {
          if (val < 3) return 'low';
          if (val < 6) return 'moderate';
          if (val < 8) return 'high';
          if (val < 11) return 'very-high';
          return 'extreme';
        }
        function aqiFromPm25(pm) {
          var v = Math.max(0, Number(pm) || 0);
          if (v <= 12) return Math.round((50 / 12) * v);
          if (v <= 35.4) return Math.round(((100 - 51) / (35.4 - 12.1)) * (v - 12.1) + 51);
          if (v <= 55.4) return Math.round(((150 - 101) / (55.4 - 35.5)) * (v - 35.5) + 101);
          if (v <= 150.4) return Math.round(((200 - 151) / (150.4 - 55.5)) * (v - 55.5) + 151);
          return Math.min(500, Math.round(((300 - 201) / (250.4 - 150.5)) * (v - 150.5) + 201));
        }

        var busy = false;
        refreshBtn.addEventListener('click', function () {
          if (busy || typeof window.fetch !== 'function') return;
          busy = true;
          refreshBtn.disabled = true;
          refreshBtn.textContent = AIR_CFG.refreshingLabel;
          if (errorEl) errorEl.hidden = true;

          window.fetch(AIR_CFG.url, { cache: 'no-store' })
            .then(function (res) {
              if (!res.ok) throw new Error('HTTP ' + res.status);
              return res.json();
            })
            .then(function (payload) {
              var entries = Array.isArray(payload) ? payload : (payload && typeof payload === 'object' ? [payload] : null);
              if (!entries || entries.length === 0) throw new Error('Malformed payload');
              var updated = [];
              var validCount = 0;
              for (var i = 0; i < AIR_CFG.regions.length; i++) {
                var base = AIR_CFG.regions[i];
                var cur = entries[i] && entries[i].current ? entries[i].current : null;
                var rawPm = cur ? Number(cur.pm2_5) : NaN;
                var rawAqi = cur ? Number(cur.us_aqi) : NaN;
                var rawUv = cur ? Number(cur.uv_index) : NaN;
                var pm25 = isFinite(rawPm) && rawPm >= 0 ? Math.round(rawPm) : base.pm25;
                var usAqi = isFinite(rawAqi) && rawAqi >= 0 ? Math.round(rawAqi) : aqiFromPm25(pm25);
                var uvIndex = isFinite(rawUv) && rawUv >= 0 ? Math.round(rawUv * 10) / 10 : base.uvIndex;
                if (isFinite(rawPm) || isFinite(rawAqi) || isFinite(rawUv)) validCount++;
                updated.push({ id: base.id, pm25: pm25, usAqi: usAqi, uvIndex: uvIndex });
              }
              if (validCount === 0) throw new Error('Empty live values');

              var hotspot = updated[0];
              var cleanest = updated[0];
              var peakUv = updated[0];
              var elevated = 0;
              for (var u = 0; u < updated.length; u++) {
                var item = updated[u];
                if (item.pm25 > hotspot.pm25) hotspot = item;
                if (item.pm25 < cleanest.pm25) cleanest = item;
                if (item.uvIndex > peakUv.uvIndex) peakUv = item;
                if (item.pm25 > 35.4) elevated++;

                var pt = pmTierFor(item.pm25);
                var ut = uvTierFor(item.uvIndex);
                var pmPct = Math.max(4, Math.min(100, Math.round((item.pm25 / 120) * 100)));
                var uvPct = Math.max(5, Math.min(100, Math.round((item.uvIndex / 12) * 100)));

                var aqiBadge = root.querySelector('[data-air-aqi-badge="' + item.id + '"]');
                if (aqiBadge) {
                  aqiBadge.textContent = AIR_CFG.aqiLabel + ' ' + item.usAqi;
                  aqiBadge.className = 'air-aqi-pill air-pm-' + pt;
                }
                var pmVal = root.querySelector('[data-air-pm-val="' + item.id + '"]');
                if (pmVal) {
                  pmVal.textContent = item.pm25 + ' ' + AIR_CFG.pm25Unit;
                  pmVal.className = 'air-metric-val air-pm-text-' + pt;
                }
                var pmBar = root.querySelector('[data-air-pm-bar="' + item.id + '"]');
                if (pmBar) {
                  pmBar.style.width = pmPct + '%';
                  pmBar.className = 'air-bar-fill air-pm-bg-' + pt;
                }
                var pmTierEl = root.querySelector('[data-air-pm-tier="' + item.id + '"]');
                if (pmTierEl) {
                  pmTierEl.textContent = AIR_CFG.pm25Tiers[pt] || pt;
                  pmTierEl.className = 'air-tier-label air-pm-text-' + pt;
                }
                var uvVal = root.querySelector('[data-air-uv-val="' + item.id + '"]');
                if (uvVal) {
                  uvVal.textContent = String(item.uvIndex);
                  uvVal.className = 'air-metric-val air-uv-text-' + ut;
                }
                var uvBar = root.querySelector('[data-air-uv-bar="' + item.id + '"]');
                if (uvBar) {
                  uvBar.style.width = uvPct + '%';
                  uvBar.className = 'air-bar-fill air-uv-bg-' + ut;
                }
                var uvTierEl = root.querySelector('[data-air-uv-tier="' + item.id + '"]');
                if (uvTierEl) {
                  uvTierEl.textContent = AIR_CFG.uvTiers[ut] || ut;
                  uvTierEl.className = 'air-tier-label air-uv-text-' + ut;
                }
              }

              var hTier = pmTierFor(hotspot.pm25);
              var uTier = uvTierFor(peakUv.uvIndex);
              if (hotspotEl) {
                hotspotEl.textContent = (AIR_CFG.regionNames[hotspot.id] || hotspot.id) + ' ' + hotspot.pm25 + ' ' + AIR_CFG.pm25Unit + ' (' + AIR_CFG.aqiLabel + ' ' + hotspot.usAqi + ')';
                hotspotEl.className = 'air-pm-text-' + hTier;
              }
              if (cleanestEl) {
                cleanestEl.textContent = (AIR_CFG.regionNames[cleanest.id] || cleanest.id) + ' ' + cleanest.pm25;
              }
              if (peakUvEl) {
                peakUvEl.textContent = (AIR_CFG.regionNames[peakUv.id] || peakUv.id) + ' UV ' + peakUv.uvIndex;
                peakUvEl.className = 'air-uv-text-' + uTier;
              }
              if (elevatedEl) {
                elevatedEl.textContent = AIR_CFG.elevatedTemplate.replace('99', String(elevated)).replace('88', String(updated.length));
              }
              if (advisoryEl) {
                var pmAdv = hTier === 'good' ? AIR_CFG.advisoryGood : hTier === 'moderate' ? AIR_CFG.advisoryModerate : hTier === 'sensitive' ? AIR_CFG.advisorySensitive : AIR_CFG.advisoryUnhealthy;
                var uvAdv = (uTier === 'very-high' || uTier === 'extreme') ? AIR_CFG.uvAdvisoryExtreme : AIR_CFG.uvAdvisoryHigh;
                advisoryEl.textContent = pmAdv + ' ' + uvAdv;
              }
              if (sourceBadge) {
                var now = new Date();
                var hh = String(now.getHours()).padStart(2, '0');
                var mm = String(now.getMinutes()).padStart(2, '0');
                sourceBadge.textContent = AIR_CFG.sourceLiveBadge + ' · ' + hh + ':' + mm;
                sourceBadge.classList.add('is-live');
              }
            })
            .catch(function () {
              if (errorEl) errorEl.hidden = false;
            })
            .finally(function () {
              busy = false;
              refreshBtn.disabled = false;
              refreshBtn.textContent = AIR_CFG.refreshLabel;
            });
        });
      }

      applyConsentUi(readConsent());
      renderSlots();
      renderVideo();
      initArchiveFilter();
      initEditionSearch();
      initArticleShareCopy();
      initFloatingQuickNav();
      initArticleSpeech();
      initAudioBriefing();
      initFocusReader();
      initReadingPreferences();
      initBahtConverter();
      initSevenDayMarketCharts();
      initThailandMap();
      initCollapsibleWidgets();
      initAirQualityUv();
    })();
  </script>${
    archiveLinkContext === 'archive-issue'
      ? `
  <!-- THAILAND-AKTUELL-ARCHIVE-NAV-SCRIPT:START -->
  <script data-archive-nav-loader="true">(function(){var s=document.createElement('script');s.src=window.location.protocol==='file:'?'../archive-nav.js':'../archive-nav.js?t='+Date.now();s.defer=true;(document.head||document.body).appendChild(s);})();</script>
  <!-- THAILAND-AKTUELL-ARCHIVE-NAV-SCRIPT:END -->`
      : ''
  }
  ${buildPwaModalAndOfflineBannerHtml(edition.lang, 'img/logo-emblem.png')}
  ${buildStaticExtrasRuntimeScript(edition.lang, { issueSlug: currentIssueSlug, swPath })}
  ${buildWeatherSatelliteRuntimeScript(edition.lang)}
  ${buildBreakingTickerRuntimeScript(edition.lang)}
</body>
</html>`;
}

export function triggerHtmlDownload(filename: string, htmlContent: string): void {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
