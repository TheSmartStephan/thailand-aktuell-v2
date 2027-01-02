import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {
  ARCHIVE_LABELS,
  PUBLISHED_ISSUES_FALLBACK,
  filterPublishedIssues,
  parseIssueIsoDate,
  resolveArchiveOverviewHref,
  resolveIssueHref,
  resolveLatestIssueHref,
} from '../data/archiveCatalog';
import {
  EDITIONS,
  SUPPORTED_APP_LANGS,
  detectSupportedBrowserLang,
  normalizeLanguageTagToSupportedLang,
  resolveActiveLang,
  resolveHomepageBrowserLang,
  resolveSpaHomepageRedirectTarget,
} from '../data/editions/index';
import {
  PRIVACY_COPY,
  createConsentChoice,
  hasAnalyticsAdsConsent,
  hasExternalMediaConsent,
  loadConsent,
  parseConsentPreferences,
  saveConsent,
} from '../data/privacyConsent';
import {
  NANO_BANANA_PROMPTS,
  SITE_BASE_URL,
  getEffectivePhotoSlotId,
  isSafeImageSource,
  loadSharedMedia,
  normalizeEmbedVideoUrl,
  resolveArticleSeoImagePath,
  resolvePublicHttpsUrl,
  saveSharedImage,
  saveSharedVideo,
  upgradeToHttpsUrl,
} from '../data/sharedMedia';
import { LANGUAGES, type RubricId } from '../data/types';
import {
  ADSENSE_CONFIG,
  ADSENSE_UI_COPY,
  DAILY_QUIZ_DATA,
  LIVE_PREVIEW_LABELS,
  PWA_UI_LABELS,
  SUBSCRIBE_RSS_COPY,
  THAILAND_SERVICE_BOX,
} from '../data/editorialExtras';
import {
  PWA_INSTALL_WIZARD_DATA,
  PWA_PLATFORMS,
  detectPwaPlatform,
} from '../data/pwaInstallGuide';
import {
  buildRssFeedPublicUrl,
  buildSubscribeMailtoUrl,
  gradeQuizAnswers,
  isValidAdSensePublisherId,
  loadQuizAnswers,
  saveQuizAnswers,
  shouldLoadAdSense,
} from './editorialExtrasLogic';
import { renderPwaStepIllustrationSvg } from './pwaGuideVisuals';
import {
  BREAKING_TICKER_LABELS,
  addBreakingNewsItem,
  extractActiveWeatherTickerItems,
  getDefaultBreakingTickerConfig,
  moveBreakingNewsItem,
  removeBreakingNewsItem,
  resolveBreakingTickerEntries,
  sanitizeBreakingTickerConfig,
  toggleBreakingNewsItem,
  toggleTickerEnabled,
  toggleTickerWeatherAlerts,
} from './breakingNewsTicker';
import {
  DEFAULT_ZODIAC_SIGN,
  THAI_HOROSCOPE_UI_LABELS,
  THAI_ZODIAC_ORDER,
  THAI_ZODIAC_SIGNS,
  THAI_ZODIAC_STORAGE_KEY,
  getThaiZodiacSign,
  isValidThaiZodiacId,
  loadSavedZodiacSign,
  renderThaiZodiacSvg,
  resolveThaiZodiacByYear,
  saveZodiacSign,
} from './thaiZodiacHoroscope';
import {
  AIR_QUALITY_REGION_ORDER,
  AIR_QUALITY_UI_LABELS,
  DEFAULT_AIR_QUALITY_READINGS,
  buildAirQualityAdvisory,
  buildOpenMeteoAirQualityUrl,
  classifyPm25Tier,
  classifyUvTier,
  computePm25MeterPct,
  computeUsAqiFromPm25,
  computeUvMeterPct,
  parseOpenMeteoAirQualityResponse,
  summarizeAirQualityNational,
} from './airQualityUv';
import {
  COLLAPSIBLE_WIDGET_IDS,
  COLLAPSIBLE_WIDGET_LABELS,
  DEFAULT_COLLAPSIBLE_STATE,
  loadCollapsibleWidgetState,
  sanitizeCollapsibleWidgetState,
  saveCollapsibleWidgetState,
  setCollapsibleWidgetOpen,
  toggleCollapsibleWidget,
} from './collapsibleWidgets';
import {
  ARTICLE_PAGES_DIR,
  buildArticleMetaDescription,
  buildArticleMetaTitle,
  buildEditionJsonLd,
  getArticleBaseSlug,
  getArticlePageFilename,
  getArticlePublicHttpsUrl,
} from './articleSeo';
import {
  ARTICLE_PAGE_UI_LABELS,
  flattenEditionArticles,
} from './articlePages';
import {
  BRIEFING_PLAYBACK_RATES,
  BRIEFING_UI_LABELS,
  MINI_WAVEFORM_BAR_COUNT,
  WAVEFORM_BAR_COUNT,
  buildAllEditionAudioItems,
  buildAudioQueueForMode,
  buildDailyBriefingItems,
  buildWaveformBars,
  clampPlaybackRate,
  computeEffectiveWaveDurationMs,
  computeWaveformProgressRatio,
  cycleNextPlaybackRate,
  estimateQueueMinutes,
  formatPlaybackRate,
  getSpeechTextForQueueMode,
  isPresetPlaybackRate,
  stepPlaybackRate,
} from './audioBriefing';
import {
  BOOKMARK_UI_LABELS,
  getIssueBookmarks,
  loadBookmarksForIssue,
  parseBookmarksMap,
  saveBookmarksForIssue,
  toggleBookmarkId,
} from './bookmarks';
import { buildPrePublishChecklist } from './editorialChecklist';
import {
  EMBASSY_CITY_IDS,
  EMBASSY_COUNTRY_CODES,
  EMBASSY_DIRECTORY_LABELS,
  EMBASSY_MISSIONS,
  EMBASSY_MISSION_TYPES,
  filterEmbassyMissions,
} from './embassyDirectory';
import {
  MY_THAILAND_LABELS,
  MY_THAILAND_STORAGE_KEY,
  VALID_RUBRIC_IDS,
  isRubricVisibleInMyThailand,
  loadMyThailandPrefs,
  parseMyThailandPrefs,
  saveMyThailandPrefs,
  toggleMyThailandRubric,
} from './myThailandFilter';
import {
  PHRASE_CARD_LABELS,
  PHRASE_CATEGORIES,
  THAI_PHRASES,
  filterThaiPhrases,
} from './thaiPhraseCard';
import {
  BUDGET_CALC_LABELS,
  BUDGET_REGIONS,
  SERVICE_DESK_TAB_LABELS,
  calculateThailandBudget,
  formatForeignWhole,
  formatThbWhole,
} from './thailandBudgetCalculator';
import {
  DEFAULT_TDAC_REFERENCE_DATE,
  TDAC_GUIDE_LABELS,
  TDAC_OFFICIAL_HOST,
  TDAC_OFFICIAL_URL,
  TDAC_TRAVELER_TYPES,
  calculateTdacWindow,
  checkTdacRequirement,
} from './tdacEntryGuide';
import {
  FOCUS_READER_UI_LABELS,
  READ_ARTICLES_STORAGE_KEY,
  buildFocusArticleSequence,
  calculateReadingProgress,
  findFirstUnreadArticleId,
  getIssueReadArticles,
  loadReadArticlesForIssue,
  markArticleReadId,
  parseReadArticlesMap,
  resolveAdjacentFocusArticles,
  saveReadArticlesForIssue,
  toggleArticleReadId,
} from './focusReader';
import {
  FRONT_FORECAST_RUBRIC_IDS,
  extractFrontPageCityForecasts,
} from './frontWeatherForecast';
import {
  DEFAULT_HOURLY_FORECASTS,
  HOURLY_METRIC_VIEWS,
  HOURLY_PREVIEW_CITIES,
  HOURLY_PREVIEW_LABELS,
  buildHourlyChartGeometry,
  classifyRainRadarTier,
  classifyWindTier,
  extractHourlySlotsFromOpenMeteo,
  formatWindCompass,
  summarizeHourlySeries,
} from './hourlyWeatherPreview';
import {
  SATELLITE_LAYERS,
  SATELLITE_TIME_FRAMES,
  WEATHER_RADAR_HUBS,
  WEATHER_SATELLITE_LABELS,
  buildLocalizedLiveAlertCopy,
  buildOpenMeteoLiveUrls,
  buildRainViewerThailandTiles,
  classifyWeatherSeverity,
  computeCloudCellsForFrame,
  extractCurrentHourRainPct,
  getDefaultSelectedHubId,
  summarizeAlertCounts,
} from './weatherSatellite';
import {
  DIGEST_RUBRIC_ORDER,
  FRONT_DIGEST_LABELS,
  extractFrontPageDigest,
} from './frontPageDigest';
import {
  ARCHIVED_MARKET_HISTORY,
  MARKET_TREND_LABELS,
  SEVEN_DAY_ALL_SYMBOLS,
  SEVEN_DAY_CHART_LABELS,
  SEVEN_DAY_CURRENCY_SYMBOLS,
  SEVEN_DAY_INDEX_SYMBOLS,
  SEVEN_DAY_MARKET_HISTORY,
  buildMarketTrendSeries,
  buildSevenDayChartGeometry,
  buildSevenDayMarketSeries,
  buildSparklineGeometry,
  parseMarketNumeric,
  renderStaticSevenDayDetailSvg,
  renderStaticSevenDayMiniSvg,
  renderStaticSparklineSvg,
} from './marketHistory';
import {
  DEFAULT_VISA_REFERENCE_DATE,
  VISA_CALC_LABELS,
  calculateThailandStayDeadlines,
  formatLocalizedIsoDate,
} from './visaCalculator';
import { buildSharedMediaScript, buildStandaloneEditionHtml } from './htmlExporter';
import { listArchivedIssues, syncCurrentIssueArchive } from './issueArchive';
import {
  isValidImageMagicBytes,
  isValidVideoMagicBytes,
  readDiskMediaState,
  resolveVideoExtFromMeta,
  saveLocalVideoToDisk,
  syncMediaToDisk,
} from './mediaDiskStore';
import {
  THAILAND_MAP_PINS,
  THAILAND_MAP_SHORT_LABELS,
  THAILAND_MAP_UI_LABELS,
  buildThailandMapRegions,
  resolveMapRegion,
} from './thailandMap';
import {
  READER_UI_LABELS,
  buildArticleShareLinks,
  estimateReadingMinutes,
  matchesArticleSearch,
} from './readerTools';
import { buildRobotsTxt, buildRssFeedXml, buildSitemapXml } from './seoFeeds';
import { THAI_MARKET_DATA } from '../data/marketWeather';
import {
  CONVERTER_UI_LABELS,
  DEFAULT_READING_PREFS,
  READING_PREFS_LABELS,
  convertBahtAmount,
  getDefaultCurrencyForLang,
  loadReadingPrefs,
  parseFxRatesFromMarketData,
  parseReadingPrefs,
  parseUserAmount,
  saveReadingPrefs,
  stepFontSize,
} from './readingExperience';
import {
  SPEECH_LANG_TAGS,
  SPEECH_UI_LABELS,
  buildArticleSpeechText,
  createArticleSpeechController,
  selectBestVoice,
  splitSpeechChunks,
  type SpeechSynthesisLike,
  type SpeechSynthesisUtteranceLike,
} from './speechReader';
import { buildWebPackageZip, dataUrlToBinary, prepareZipMediaMapping } from './zipExporter';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

const REQUIRED_RUBRIC_ORDER: RubricId[] = [
  'ueberregional',
  'bangkok',
  'pattaya',
  'koh-samui',
  'koh-chang',
  'phuket',
  'chiang-mai',
  'isaan',
];

test('all 8 language editions exist with strict 8-rubric structure and 5 articles per rubric', () => {
  assert.equal(LANGUAGES.length, 8);
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    assert.ok(edition, `Missing edition for ${lang.code}`);
    assert.deepEqual(
      edition.rubrics.map((r) => r.id),
      REQUIRED_RUBRIC_ORDER,
      `Rubric order mismatch in ${lang.code}`
    );
    for (const rubric of edition.rubrics) {
      assert.equal(rubric.articles.length, 5, `${lang.code}/${rubric.id} should have 5 articles`);
      assert.equal(rubric.weather.days.length, 3, `${lang.code}/${rubric.id} should have 3-day weather`);
    }
    assert.equal(edition.rubrics[0].includeVideoPlaceholder, true);
    assert.match(edition.ui.issueLine, /21/, `${lang.code} issueLine must reference Issue No. 21`);
    assert.match(
      edition.ui.editorInChiefLine,
      /Stephan Schmidt/,
      `${lang.code} editorInChiefLine must credit Stephan Schmidt`
    );
    assert.match(edition.ui.dateLine, /2027/, `${lang.code} dateLine must reference January 2, 2027`);
    assert.match(edition.metaTitle, /2027/, `${lang.code} metaTitle must reference January 2, 2027`);
    assert.match(
      edition.ui.impressumAiNotice,
      /Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft\./
    );
  }
});

test('all 8 editions have unabridged full-length articles and matching photoSlotId/spanTwoColumns layout', () => {
  const de = EDITIONS.de;
  // Script-aware minimum character thresholds matching ~10-sentence German articles
  const minCharsByLang: Record<string, number> = {
    de: 1100,
    en: 1000,
    fr: 1000,
    es: 1000,
    it: 1000,
    ru: 950,
    th: 900,
    zh: 360,
  };

  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const minChars = minCharsByLang[lang.code];
    for (let rIdx = 0; rIdx < de.rubrics.length; rIdx++) {
      const deRubric = de.rubrics[rIdx];
      const rubric = edition.rubrics[rIdx];
      for (let aIdx = 0; aIdx < deRubric.articles.length; aIdx++) {
        const deArticle = deRubric.articles[aIdx];
        const article = rubric.articles[aIdx];
        assert.equal(article.id, deArticle.id, `Article ID mismatch in ${lang.code}`);
        assert.equal(
          article.photoSlotId,
          deArticle.photoSlotId,
          `photoSlotId mismatch for ${lang.code}/${article.id}`
        );
        assert.equal(
          Boolean(article.spanTwoColumns),
          Boolean(deArticle.spanTwoColumns),
          `spanTwoColumns mismatch for ${lang.code}/${article.id}`
        );
        assert.ok(
          article.paragraphs.length >= 2,
          `${lang.code}/${article.id} should have at least 2 full paragraphs`
        );
        const fullText = article.paragraphs.join(' ');
        assert.ok(
          fullText.length >= minChars,
          `${lang.code}/${article.id} is too short (${fullText.length} chars, expected >= ${minChars})`
        );
        if (lang.code === 'de') {
          const sentences = fullText.split(/[.!?]+/).filter((s) => s.trim().length > 12);
          assert.ok(
            sentences.length >= 8,
            `German article ${article.id} has only ${sentences.length} sentences`
          );
        }
        if (article.photoSlotId) {
          assert.ok(
            NANO_BANANA_PROMPTS[article.photoSlotId].length > 40,
            `Missing English Nano Banana prompt for ${article.photoSlotId}`
          );
        }
      }
    }
  }
});

test('resolveActiveLang resolves HTML page paths, query overrides, and doc attributes accurately', () => {
  assert.equal(resolveActiveLang({ pathname: '/en.html', search: '', docLangAttr: 'de', override: null }), 'en');
  assert.equal(resolveActiveLang({ pathname: '/th.html', search: '', docLangAttr: 'de', override: null }), 'th');
  assert.equal(resolveActiveLang({ pathname: '/', search: '?lang=ru', docLangAttr: 'de', override: null }), 'ru');
  assert.equal(resolveActiveLang({ pathname: '/', search: '', docLangAttr: 'fr', override: null }), 'fr');
  assert.equal(resolveActiveLang({ pathname: '/en.html', search: '', docLangAttr: 'en', override: 'es' }), 'es');
});

test('shared media persistence saves, syncs across editions, and clears cleanly', () => {
  const storage = createMemoryStorage();
  saveSharedImage('photo_nat_cremation', 'https://example.com/cremation.jpg', storage);
  const loaded = loadSharedMedia(storage);
  assert.equal(loaded.images.photo_nat_cremation, 'https://example.com/cremation.jpg');

  saveSharedImage('photo_nat_cremation', null, storage);
  assert.equal(loadSharedMedia(storage).images.photo_nat_cremation, undefined);

  saveSharedVideo('https://www.youtube.com/watch?v=dQw4w9WgXcQ', storage);
  assert.equal(loadSharedMedia(storage).videoUrl, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
});

test('URL sanitizers accept safe media URLs and reject javascript: injection', () => {
  assert.equal(isSafeImageSource('https://example.com/a.jpg'), true);
  assert.equal(isSafeImageSource('/src/assets/images/test.jpg'), true);
  assert.equal(isSafeImageSource('img/photo_nat_cremation.jpg'), true);
  assert.equal(isSafeImageSource('img/../secret.txt'), false);
  assert.equal(isSafeImageSource('data:image/jpeg;base64,abc123'), true);
  assert.equal(isSafeImageSource('javascript:alert(1)'), false);

  const yt = normalizeEmbedVideoUrl('https://www.youtube.com/watch?v=abc123');
  assert.deepEqual(yt, { kind: 'iframe', src: 'https://www.youtube-nocookie.com/embed/abc123' });
  const mp4 = normalizeEmbedVideoUrl('https://cdn.example.com/clip.mp4');
  assert.deepEqual(mp4, { kind: 'video', src: 'https://cdn.example.com/clip.mp4' });
  assert.equal(normalizeEmbedVideoUrl('javascript:alert(1)'), null);
});

test('standalone HTML exporter outputs valid linked broadsheet HTML and strips all placeholders and Nano Banana prompts in live output', () => {
  const htmlLiveEmpty = buildStandaloneEditionHtml(EDITIONS.de, {}, '');
  assert.match(htmlLiveEmpty, /THAILAND AKTUELL/);
  assert.match(htmlLiveEmpty, /Ausgabe Nr\. 20/);
  assert.match(htmlLiveEmpty, /Chefredakteur: Stephan Schmidt/);
  assert.match(htmlLiveEmpty, /Stephan Schmidt<br>/);
  assert.match(htmlLiveEmpty, /Liebigstraße 29<br>/);
  assert.match(htmlLiveEmpty, /30163 Hannover<br>/);
  assert.match(htmlLiveEmpty, /stephan@trindo\.de/);
  assert.match(htmlLiveEmpty, /href="tel:\+4915756867198"/);
  assert.match(htmlLiveEmpty, /\+49 15756867198/);
  assert.match(htmlLiveEmpty, /class="impressum-grid"/);
  assert.doesNotMatch(htmlLiveEmpty, /data-slot-editor/);
  assert.doesNotMatch(htmlLiveEmpty, /Foto aus <code>\/img\/<\/code> verknüpfen/);
  assert.doesNotMatch(htmlLiveEmpty, /photo-placeholder|video-placeholder|prompt-box|Nano Banana/i);
  assert.match(htmlLiveEmpty, /class="media-satire-row is-cartoon-only"/);
  assert.match(htmlLiveEmpty, /thailand-aktuell-th\.html/);
  assert.match(htmlLiveEmpty, /img\/flag-de\.svg/);
  assert.match(htmlLiveEmpty, /img\/cartoon\.jpg/);
  assert.match(htmlLiveEmpty, /src="shared-media\.js"/);
  assert.match(htmlLiveEmpty, /data-active-lang="de"/);

  // Explicit draft mode can still render unfilled placeholders if requested
  const htmlDraftEmpty = buildStandaloneEditionHtml(EDITIONS.de, {}, '', {
    stripUnfilledPlaceholders: false,
  });
  assert.match(htmlDraftEmpty, /class="photo-placeholder"/);
  assert.match(htmlDraftEmpty, /class="video-placeholder"/);
  assert.match(htmlDraftEmpty, /Nano Banana 3/);

  const htmlWithMedia = buildStandaloneEditionHtml(
    EDITIONS.en,
    { photo_nat_cremation: '/images/custom.jpg' },
    'https://www.youtube.com/watch?v=test123'
  );
  assert.match(htmlWithMedia, /data-active-lang="en"/);
  assert.match(htmlWithMedia, /Issue No\. 20/);
  assert.match(htmlWithMedia, /Editor-in-Chief: Stephan Schmidt/);
  assert.match(htmlWithMedia, /src="\/images\/custom\.jpg"/);
  assert.match(htmlWithMedia, /https:\/\/www\.youtube-nocookie\.com\/embed\/test123/);
  assert.doesNotMatch(htmlWithMedia, /photo-placeholder|video-placeholder|prompt-box|Nano Banana/i);
  assert.doesNotMatch(htmlWithMedia, /data-slot-editor/);
  assert.doesNotMatch(htmlWithMedia, /class="video-head"|class="video-meta"/, 'Video notices/captions must be omitted');
  assert.doesNotMatch(htmlWithMedia, /class="print-btn"|window\.print\(\)/, 'Print/PDF button must be removed');

  const mediaScript = buildSharedMediaScript({ photo_nat_cremation: 'img/photo_nat_cremation.jpg' }, '');
  assert.match(mediaScript, /window\.THAILAND_AKTUELL_MEDIA/);
  assert.match(mediaScript, /img\/photo_nat_cremation\.jpg/);
});

test('generated static HTML editions, shared-media.js, and /img assets exist in project root', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');
  assert.ok(fs.existsSync(path.join(rootDir, 'img/cartoon.jpg')), 'Missing /img/cartoon.jpg');
  assert.ok(fs.existsSync(path.join(rootDir, 'shared-media.js')), 'Missing /shared-media.js');
  for (const lang of LANGUAGES) {
    assert.ok(fs.existsSync(path.join(rootDir, `img/flag-${lang.code}.svg`)), `Missing /img/flag-${lang.code}.svg`);
    const staticHtmlPath = path.join(rootDir, `thailand-aktuell-${lang.code}.html`);
    assert.ok(fs.existsSync(staticHtmlPath), `Missing /thailand-aktuell-${lang.code}.html`);
    const content = fs.readFileSync(staticHtmlPath, 'utf8');
    assert.match(content, new RegExp(`data-active-lang="${lang.code}"`));
    assert.match(content, /src="img\/cartoon\.jpg"/);
    assert.match(content, /src="shared-media\.js"/);
    assert.doesNotMatch(
      content,
      /photo-placeholder|video-placeholder|prompt-box|Nano Banana/i,
      `Live root HTML thailand-aktuell-${lang.code}.html must not contain placeholders or Nano Banana prompts`
    );
    assert.doesNotMatch(
      content,
      /class="video-head"|class="video-meta"|class="print-btn"|window\.print\(\)/,
      `Live root HTML thailand-aktuell-${lang.code}.html must omit video notices and Print/PDF button`
    );
    const inlineScriptMatches = [...content.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    assert.ok(inlineScriptMatches.length >= 2, `Missing inline HTTPS and sync scripts in thailand-aktuell-${lang.code}.html`);
    for (const match of inlineScriptMatches) {
      assert.doesNotThrow(
        () => new vm.Script(match[1]),
        `Inline script syntax error in thailand-aktuell-${lang.code}.html`
      );
    }
  }
});

test('ZIP web package extracts uploaded base64 photos into /img and links all 7 HTML files cleanly', async () => {
  const sampleDataUrl = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AVN//2Q==';
  const decoded = dataUrlToBinary(sampleDataUrl);
  assert.ok(decoded);
  assert.equal(decoded.ext, 'jpg');
  assert.ok(decoded.bytes.byteLength > 20);

  const mapping = prepareZipMediaMapping({
    photo_nat_cremation: sampleDataUrl,
    photo_bkk_rattanakosin: '/img/photo_bkk_rattanakosin.jpg',
  });
  assert.equal(mapping.htmlPaths.photo_nat_cremation, 'img/photo_nat_cremation.jpg');
  assert.equal(mapping.htmlPaths.photo_bkk_rattanakosin, 'img/photo_bkk_rattanakosin.jpg');
  assert.equal(mapping.extractedFiles.length, 1);
  assert.equal(mapping.extractedFiles[0].filename, 'photo_nat_cremation.jpg');

  const { zip, extractedPhotoCount } = buildWebPackageZip(
    { photo_nat_cremation: sampleDataUrl },
    '',
    {
      cartoonBytes: new Uint8Array([1, 2, 3]),
      flags: { de: '<svg></svg>', en: '<svg></svg>' },
      readmeText: 'README',
    }
  );
  assert.equal(extractedPhotoCount, 1);
  assert.ok(zip.file('img/photo_nat_cremation.jpg'), 'Missing extracted photo in ZIP /img');
  assert.ok(zip.file('img/cartoon.jpg'), 'Missing cartoon.jpg in ZIP /img');
  assert.ok(zip.file('img/flag-de.svg'), 'Missing flag-de.svg in ZIP /img');
  assert.ok(zip.file('shared-media.js'), 'Missing shared-media.js in ZIP');

  const deHtml = await zip.file('thailand-aktuell-de.html')?.async('string');
  const enHtml = await zip.file('thailand-aktuell-en.html')?.async('string');
  const sharedJs = await zip.file('shared-media.js')?.async('string');
  assert.ok(deHtml && enHtml && sharedJs);
  assert.match(deHtml, /src="img\/photo_nat_cremation\.jpg"/);
  assert.match(enHtml, /src="img\/photo_nat_cremation\.jpg"/);
  assert.doesNotMatch(enHtml, /data:image\/jpeg;base64/, 'ZIP HTML should link /img file instead of inline base64');
  assert.match(sharedJs, /photo_nat_cremation: "img\/photo_nat_cremation\.jpg"/);
});

test('mediaDiskStore persists valid uploaded photos to /img, updates all 7 static HTMLs, rejects invalid payloads, and deletes cleanly', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'thailand-aktuell-test-'));
  const validJpegDataUrl =
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AVN//2Q==';

  try {
    // Valid JPEG save writes real file into /img/, updates shared-media.js and all 7 HTML editions
    const saved = syncMediaToDisk(tmpDir, {
      images: { photo_nat_cremation: validJpegDataUrl },
      videoUrl: 'https://www.youtube.com/watch?v=test123',
    });
    assert.equal(saved.clientImages.photo_nat_cremation, '/img/photo_nat_cremation.jpg');
    assert.equal(saved.staticImages.photo_nat_cremation, 'img/photo_nat_cremation.jpg');
    assert.ok(fs.existsSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg')));

    const enStatic = fs.readFileSync(path.join(tmpDir, 'thailand-aktuell-en.html'), 'utf8');
    assert.match(enStatic, /src="img\/photo_nat_cremation\.jpg"/);
    assert.match(enStatic, /https:\/\/www\.youtube-nocookie\.com\/embed\/test123/);
    assert.doesNotMatch(enStatic, /photo-placeholder|video-placeholder|prompt-box|Nano Banana/i);

    // Reading back from disk detects the saved file and videoUrl
    const reread = readDiskMediaState(tmpDir);
    assert.equal(reread.clientImages.photo_nat_cremation, '/img/photo_nat_cremation.jpg');
    assert.equal(reread.videoUrl, 'https://www.youtube.com/watch?v=test123');

    // Security rejections: unknown slot, path traversal, non-image magic bytes, javascript: video
    assert.throws(() => syncMediaToDisk(tmpDir, { images: { '../evil': validJpegDataUrl } }));
    const fakeJpeg = `data:image/jpeg;base64,${Buffer.from('<script>alert(1)</script>').toString('base64')}`;
    assert.throws(() => syncMediaToDisk(tmpDir, { images: { photo_nat_cremation: fakeJpeg } }));
    assert.throws(() => syncMediaToDisk(tmpDir, { videoUrl: 'javascript:alert(1)' }));
    assert.equal(isValidImageMagicBytes('jpg', new Uint8Array([0x3c, 0x73, 0x63, 0x72, 0x69, 0x70, 0x74, 0, 0, 0, 0, 0])), false);

    // Removal deletes the file from /img/ and clears shared-media.js
    const removed = syncMediaToDisk(tmpDir, { images: { photo_nat_cremation: null } });
    assert.equal(removed.clientImages.photo_nat_cremation, undefined);
    assert.equal(fs.existsSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg')), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('issueArchive stores each issue in ausgaben/ausgabe-N without overwriting previous issues', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/index.html')), 'Missing /ausgaben/index.html');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/archiv.html')), 'Missing /ausgaben/archiv.html');
  const realArchiveIndex = fs.readFileSync(path.join(rootDir, 'ausgaben/index.html'), 'utf8');
  assert.match(realArchiveIndex, /<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" \/>/);
  assert.match(realArchiveIndex, /<noscript><meta http-equiv="refresh" content="0; url=ausgabe-21\/thailand-aktuell-de\.html" \/><\/noscript>/);
  assert.match(realArchiveIndex, /var fallbackTarget = "ausgabe-21\/thailand-aktuell-de\.html";/);
  assert.match(realArchiveIndex, /latest\.json\?t=/);
  assert.match(realArchiveIndex, /cache:\s*'no-store'/);
  const realArchiveList = fs.readFileSync(path.join(rootDir, 'ausgaben/archiv.html'), 'utf8');
  assert.match(realArchiveList, /Ausgabe Nr\. 21/);
  assert.match(realArchiveList, /Ausgabe Nr\. 20/);
  assert.match(realArchiveList, /Ausgabe Nr\. 19/);
  assert.match(realArchiveList, /Ausgabe Nr\. 18/);
  assert.match(realArchiveList, /Ausgabe Nr\. 17/);
  assert.match(realArchiveList, /Ausgabe Nr\. 16/);
  assert.match(realArchiveList, /Ausgabe Nr\. 15/);
  assert.match(realArchiveList, /Ausgabe Nr\. 14/);
  assert.match(realArchiveList, /Ausgabe Nr\. 13/);
  assert.match(realArchiveList, /Ausgabe Nr\. 12/);
  assert.match(realArchiveList, /Ausgabe Nr\. 11/);
  assert.match(realArchiveList, /Ausgabe Nr\. 10/);
  assert.match(realArchiveList, /Ausgabe Nr\. 9/);
  assert.match(realArchiveList, /Ausgabe Nr\. 8/);
  assert.match(realArchiveList, /Ausgabe Nr\. 7/);
  assert.match(realArchiveList, /Ausgabe Nr\. 6/);
  assert.match(realArchiveList, /Ausgabe Nr\. 5/);
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 21') < realArchiveList.indexOf('Ausgabe Nr. 20'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 20') < realArchiveList.indexOf('Ausgabe Nr. 19'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 19') < realArchiveList.indexOf('Ausgabe Nr. 18'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 18') < realArchiveList.indexOf('Ausgabe Nr. 17'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 17') < realArchiveList.indexOf('Ausgabe Nr. 16'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 16') < realArchiveList.indexOf('Ausgabe Nr. 15'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 15') < realArchiveList.indexOf('Ausgabe Nr. 14'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 14') < realArchiveList.indexOf('Ausgabe Nr. 13'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 13') < realArchiveList.indexOf('Ausgabe Nr. 12'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 12') < realArchiveList.indexOf('Ausgabe Nr. 11'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 11') < realArchiveList.indexOf('Ausgabe Nr. 10'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 10') < realArchiveList.indexOf('Ausgabe Nr. 9'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 9') < realArchiveList.indexOf('Ausgabe Nr. 8'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 8') < realArchiveList.indexOf('Ausgabe Nr. 7'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 7') < realArchiveList.indexOf('Ausgabe Nr. 6'));
  assert.ok(realArchiveList.indexOf('Ausgabe Nr. 6') < realArchiveList.indexOf('Ausgabe Nr. 5'));
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-21/index.html')), 'Missing /ausgaben/ausgabe-21/index.html');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-21/shared-media.js')), 'Missing /ausgaben/ausgabe-21/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-21/img/cartoon.jpg')), 'Missing /ausgaben/ausgabe-21/img/cartoon.jpg');
  // Preserve Issue 20 through Issue 5 archives completely untouched
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-20/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-20/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-20/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-20/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-20/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-20/img/cartoon.jpg');
  const issue20Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-20/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue20Photos.length, 29, 'Issue 20 archived photos must remain untouched (29 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-20/img/video_ueberregional.mp4')),
    'Issue 20 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-19/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-19/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-19/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-19/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-19/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-19/img/cartoon.jpg');
  const issue19Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-19/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue19Photos.length, 29, 'Issue 19 archived photos must remain untouched (29 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-19/img/video_ueberregional.mp4')),
    'Issue 19 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-18/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-18/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-18/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-18/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-18/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-18/img/cartoon.jpg');
  const issue18Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-18/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue18Photos.length, 30, 'Issue 18 archived photos must remain untouched (30 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-18/img/video_ueberregional.mp4')),
    'Issue 18 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-17/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-17/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-17/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-17/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-17/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-17/img/cartoon.jpg');
  const issue17Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-17/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue17Photos.length, 30, 'Issue 17 archived photos must remain untouched (30 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-17/img/video_ueberregional.mp4')),
    'Issue 17 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-16/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-16/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-16/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-16/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-16/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-16/img/cartoon.jpg');
  const issue16Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-16/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue16Photos.length, 29, 'Issue 16 archived photos must remain untouched (29 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-16/img/video_ueberregional.mp4')),
    'Issue 16 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-15/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-15/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-15/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-15/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-15/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-15/img/cartoon.jpg');
  const issue15Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-15/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue15Photos.length, 27, 'Issue 15 archived photos must remain untouched (27 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-15/img/video_ueberregional.mp4')),
    'Issue 15 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-14/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-14/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-14/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-14/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-14/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-14/img/cartoon.jpg');
  const issue14Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-14/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue14Photos.length, 28, 'Issue 14 archived photos must remain untouched (28 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-14/img/video_ueberregional.mp4')),
    'Issue 14 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-13/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-13/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-13/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-13/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-13/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-13/img/cartoon.jpg');
  const issue13Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-13/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue13Photos.length, 28, 'Issue 13 archived photos must remain untouched (28 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-13/img/video_ueberregional.mp4')),
    'Issue 13 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-12/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-12/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-12/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-12/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-12/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-12/img/cartoon.jpg');
  const issue12Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-12/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue12Photos.length, 33, 'Issue 12 archived photos must remain untouched (33 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-12/img/video_ueberregional.mp4')),
    'Issue 12 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-11/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-11/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-11/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-11/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-11/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-11/img/cartoon.jpg');
  const issue11Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-11/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue11Photos.length, 10, 'Issue 11 archived photos must remain untouched (10 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-11/img/video_ueberregional.mp4')),
    'Issue 11 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-10/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-10/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-10/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-10/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-10/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-10/img/cartoon.jpg');
  const issue10Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-10/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue10Photos.length, 10, 'Issue 10 archived photos must remain untouched (10 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-10/img/video_ueberregional.mp4')),
    'Issue 10 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-9/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-9/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-9/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-9/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-9/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-9/img/cartoon.jpg');
  const issue9Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-9/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue9Photos.length, 10, 'Issue 9 archived photos must remain untouched (10 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-9/img/video_ueberregional.mp4')),
    'Issue 9 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-8/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-8/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-8/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-8/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-8/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-8/img/cartoon.jpg');
  const issue8Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-8/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue8Photos.length, 10, 'Issue 8 archived photos must remain untouched (10 files)');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-8/img/video_ueberregional.mp4')),
    'Issue 8 archived video_ueberregional.mp4 must remain untouched'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-7/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-7/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-7/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-7/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-7/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-7/img/cartoon.jpg');
  const issue7Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-7/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue7Photos.length, 10, 'Issue 7 archived photos must remain untouched (10 files)');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-6/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-6/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-6/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-6/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-6/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-6/img/cartoon.jpg');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-5/issue-meta.json')), 'Missing preserved /ausgaben/ausgabe-5/issue-meta.json');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-5/shared-media.js')), 'Missing preserved /ausgaben/ausgabe-5/shared-media.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-5/img/cartoon.jpg')), 'Missing preserved /ausgaben/ausgabe-5/img/cartoon.jpg');
  const issue5Photos = fs
    .readdirSync(path.join(rootDir, 'ausgaben/ausgabe-5/img'))
    .filter((f) => f.startsWith('photo_'));
  assert.equal(issue5Photos.length, 10, 'Issue 5 archived photos must remain untouched (10 files)');
  const legacy7Langs = LANGUAGES.filter((l) => l.code !== 'it');
  for (const lang of LANGUAGES) {
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-19/thailand-aktuell-${lang.code}.html`)),
      `Missing Issue 19 archived HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-19/img/flag-${lang.code}.svg`)),
      `Missing Issue 19 archived flag for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-18/thailand-aktuell-${lang.code}.html`)),
      `Missing Issue 18 archived HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-18/img/flag-${lang.code}.svg`)),
      `Missing Issue 18 archived flag for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-17/thailand-aktuell-${lang.code}.html`)),
      `Missing Issue 17 archived HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-17/img/flag-${lang.code}.svg`)),
      `Missing Issue 17 archived flag for ${lang.code}`
    );
  }
  for (const lang of legacy7Langs) {
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-15/thailand-aktuell-${lang.code}.html`)),
      `Missing Issue 15 archived HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-15/img/flag-${lang.code}.svg`)),
      `Missing Issue 15 archived flag for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-14/thailand-aktuell-${lang.code}.html`)),
      `Missing Issue 14 archived HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-14/img/flag-${lang.code}.svg`)),
      `Missing Issue 14 archived flag for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-13/thailand-aktuell-${lang.code}.html`)),
      `Missing Issue 13 archived HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-13/img/flag-${lang.code}.svg`)),
      `Missing Issue 13 archived flag for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-12/thailand-aktuell-${lang.code}.html`)),
      `Missing Issue 12 archived HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-12/img/flag-${lang.code}.svg`)),
      `Missing Issue 12 archived flag for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-11/thailand-aktuell-${lang.code}.html`)),
      `Missing preserved Issue 11 HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-10/thailand-aktuell-${lang.code}.html`)),
      `Missing preserved Issue 10 HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-9/thailand-aktuell-${lang.code}.html`)),
      `Missing preserved Issue 9 HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-8/thailand-aktuell-${lang.code}.html`)),
      `Missing preserved Issue 8 HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-7/thailand-aktuell-${lang.code}.html`)),
      `Missing preserved Issue 7 HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-6/thailand-aktuell-${lang.code}.html`)),
      `Missing preserved Issue 6 HTML for ${lang.code}`
    );
    assert.ok(
      fs.existsSync(path.join(rootDir, `ausgaben/ausgabe-5/thailand-aktuell-${lang.code}.html`)),
      `Missing preserved Issue 5 HTML for ${lang.code}`
    );
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'thailand-aktuell-archive-'));
  try {
    fs.mkdirSync(path.join(tmpDir, 'img'), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg'), Buffer.from('issue-5-photo'));

    syncCurrentIssueArchive(
      tmpDir,
      { photo_nat_cremation: 'img/photo_nat_cremation.jpg' },
      'https://youtu.be/issue5video',
      { issueNumber: 5, slug: 'ausgabe-5', dateLine: 'Mittwoch, 16. Dezember 2026' }
    );

    // Now simulate creating Issue 6 with a different photo in root /img/
    fs.writeFileSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg'), Buffer.from('issue-6-photo'));
    syncCurrentIssueArchive(
      tmpDir,
      { photo_nat_cremation: 'img/photo_nat_cremation.jpg' },
      'https://youtu.be/issue6video',
      { issueNumber: 6, slug: 'ausgabe-6', dateLine: 'Donnerstag, 17. Dezember 2026' }
    );

    // Issue 5 folder & photo must remain completely untouched
    const issue5Photo = fs.readFileSync(path.join(tmpDir, 'ausgaben/ausgabe-5/img/photo_nat_cremation.jpg'), 'utf8');
    const issue6Photo = fs.readFileSync(path.join(tmpDir, 'ausgaben/ausgabe-6/img/photo_nat_cremation.jpg'), 'utf8');
    assert.equal(issue5Photo, 'issue-5-photo');
    assert.equal(issue6Photo, 'issue-6-photo');

    const listed = listArchivedIssues(tmpDir);
    assert.deepEqual(
      listed.map((i) => i.slug),
      ['ausgabe-6', 'ausgabe-5']
    );

    const indexHtml = fs.readFileSync(path.join(tmpDir, 'ausgaben/index.html'), 'utf8');
    assert.match(indexHtml, /url=ausgabe-6\/thailand-aktuell-de\.html/);
    assert.match(indexHtml, /var fallbackTarget = "ausgabe-6\/thailand-aktuell-de\.html";/);
    assert.match(indexHtml, /latest\.json\?t=/);
    const tmpLatest = JSON.parse(fs.readFileSync(path.join(tmpDir, 'ausgaben/latest.json'), 'utf8'));
    assert.equal(tmpLatest.issueNumber, 6);
    assert.equal(tmpLatest.defaultTarget, 'ausgabe-6/thailand-aktuell-de.html');

    const archivHtml = fs.readFileSync(path.join(tmpDir, 'ausgaben/archiv.html'), 'utf8');
    assert.match(archivHtml, /ausgabe-6\/thailand-aktuell-de\.html/);
    assert.match(archivHtml, /ausgabe-5\/thailand-aktuell-de\.html/);
    assert.ok(archivHtml.indexOf('Ausgabe Nr. 6') < archivHtml.indexOf('Ausgabe Nr. 5'));

    // Archived Issue 6 HTML must render the archive section before #impressum with relative links to Issue 5
    const issue6DeHtml = fs.readFileSync(path.join(tmpDir, 'ausgaben/ausgabe-6/thailand-aktuell-de.html'), 'utf8');
    const archivIdx = issue6DeHtml.indexOf('<section id="archiv"');
    const impressumIdx = issue6DeHtml.indexOf('<footer id="impressum">');
    assert.ok(archivIdx > 0 && impressumIdx > archivIdx, 'Archive section must appear before Impressum');
    assert.match(issue6DeHtml, /href="\.\.\/ausgabe-5\/thailand-aktuell-de\.html"/);
    assert.match(issue6DeHtml, /href="\.\.\/ausgabe-5\/thailand-aktuell-en\.html"/);
    assert.match(issue6DeHtml, /href="\.\.\/archiv\.html\?lang=de"/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('multilingual published issues archive links work across SPA, root static, and archived contexts', () => {
  assert.equal(resolveIssueHref('ausgabe-5', 'en', 'archive-issue', 'ausgabe-20'), '../ausgabe-5/thailand-aktuell-en.html');
  assert.equal(resolveIssueHref('ausgabe-19', 'en', 'archive-issue', 'ausgabe-20'), '../ausgabe-19/thailand-aktuell-en.html');
  assert.equal(resolveIssueHref('ausgabe-20', 'en', 'archive-issue', 'ausgabe-20'), 'thailand-aktuell-en.html');
  assert.equal(resolveIssueHref('ausgabe-19', 'th', 'root-static', 'ausgabe-20'), 'ausgaben/ausgabe-19/thailand-aktuell-th.html');
  assert.equal(resolveIssueHref('ausgabe-20', 'th', 'root-static', 'ausgabe-20'), 'thailand-aktuell-th.html');
  assert.equal(resolveIssueHref('ausgabe-19', 'ru', 'spa', 'ausgabe-20'), '/ausgaben/ausgabe-19/thailand-aktuell-ru.html');
  assert.equal(resolveIssueHref('ausgabe-20', 'ru', 'spa', 'ausgabe-20'), '/ru.html');
  assert.equal(resolveArchiveOverviewHref('archive-issue'), '../archiv.html');
  assert.equal(resolveArchiveOverviewHref('root-static'), 'ausgaben/archiv.html');
  assert.equal(resolveArchiveOverviewHref('spa'), '/ausgaben/archiv.html');

  const rootDir = path.resolve(import.meta.dirname, '../..');
  const discovered = listArchivedIssues(rootDir);
  assert.ok(discovered.length >= 17, 'Expected at least Issue 21 through Issue 5 in ausgaben/');

  const legacy7Langs = LANGUAGES.filter((l) => l.code !== 'it');
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    const archivIdx = html.indexOf('<section id="archiv"');
    const impressumIdx = html.indexOf('<footer id="impressum">');
    assert.ok(
      archivIdx > 0 && impressumIdx > archivIdx,
      `${lang.code}: Archive section must appear before Impressum`
    );
    assert.ok(
      html.includes(ARCHIVE_LABELS[lang.code].heading),
      `${lang.code}: Missing localized archive heading`
    );
    assert.ok(
      html.includes(`href="../ausgabe-20/thailand-aktuell-${lang.code}.html"`),
      `${lang.code}: Missing relative link to Issue 20 (${lang.code})`
    );
    assert.ok(
      html.includes(`href="../ausgabe-19/thailand-aktuell-${lang.code}.html"`),
      `${lang.code}: Missing relative link to Issue 19 (${lang.code})`
    );
    assert.ok(
      html.includes(`href="../ausgabe-18/thailand-aktuell-${lang.code}.html"`),
      `${lang.code}: Missing relative link to Issue 18 (${lang.code})`
    );
    assert.ok(
      html.includes(`href="../ausgabe-17/thailand-aktuell-${lang.code}.html"`),
      `${lang.code}: Missing relative link to Issue 17 (${lang.code})`
    );
    const legacyTargetLang = lang.code === 'it' ? 'de' : lang.code;
    for (const oldNum of [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5]) {
      assert.ok(
        html.includes(`href="../ausgabe-${oldNum}/thailand-aktuell-${legacyTargetLang}.html"`),
        `${lang.code}: Missing relative link to Issue ${oldNum} (${legacyTargetLang})`
      );
    }
    for (const targetLang of legacy7Langs) {
      for (const oldNum of [11, 10, 9, 8, 7, 6, 5]) {
        assert.ok(
          html.includes(`href="../ausgabe-${oldNum}/thailand-aktuell-${targetLang.code}.html"`),
          `${lang.code}: Missing Issue ${oldNum} link for language ${targetLang.code}`
        );
      }
    }
    assert.ok(
      PUBLISHED_ISSUES_FALLBACK.filter((issue) => issue.languages.includes(lang.code)).every((issue) =>
        Boolean(issue.localized?.[lang.code]?.leadHeadline)
      ),
      `${lang.code}: Fallback catalog must include localized headlines for available issues`
    );
    assert.doesNotMatch(
      html,
      /photo-placeholder|video-placeholder|prompt-box|Nano Banana|Platzhalter/i,
      `Live archived Issue 21 (${lang.code}) must have zero photo/video placeholders or Nano Banana prompts`
    );
    const expectedDiskPhotoCount = Object.keys(readDiskMediaState(rootDir).staticImages).length;
    const livePhotoMatches = html.match(/src="img\/photo_[a-z0-9_]+\.(?:jpg|png|webp)"/g) ?? [];
    assert.equal(
      livePhotoMatches.length,
      expectedDiskPhotoCount,
      `Live archived Issue 21 (${lang.code}) should embed all ${expectedDiskPhotoCount} persisted disk photos`
    );
    const privacyIdx = html.indexOf('<section id="datenschutz"');
    assert.ok(
      privacyIdx > archivIdx && impressumIdx > privacyIdx,
      `${lang.code}: Privacy section (#datenschutz) must appear between Archive and Impressum`
    );
    assert.match(html, /data-consent-banner="true"/);
    assert.match(html, /data-consent-modal="true"/);
    assert.match(html, /data-open-consent="true"/);
  }
});

test('GDPR/TDDDG consent logic persists choices, rejects malformed entries, and gates external videos before consent', () => {
  const storage = createMemoryStorage();
  assert.equal(loadConsent(storage), null);
  assert.equal(hasExternalMediaConsent(null), false);
  assert.equal(hasAnalyticsAdsConsent(null), false);

  const necessaryOnly = saveConsent(createConsentChoice('necessary'), storage);
  assert.equal(necessaryOnly.necessary, true);
  assert.equal(necessaryOnly.externalMedia, false);
  assert.equal(necessaryOnly.analyticsAds, false);
  assert.deepEqual(loadConsent(storage), necessaryOnly);

  const custom = saveConsent(createConsentChoice('custom', { externalMedia: true, analyticsAds: false }), storage);
  assert.equal(hasExternalMediaConsent(custom), true);
  assert.equal(hasAnalyticsAdsConsent(custom), false);

  const all = saveConsent(createConsentChoice('all'), storage);
  assert.equal(hasExternalMediaConsent(all), true);
  assert.equal(hasAnalyticsAdsConsent(all), true);

  assert.equal(parseConsentPreferences('not-json'), null);
  assert.equal(parseConsentPreferences(JSON.stringify({ version: 99, externalMedia: true, analyticsAds: true })), null);

  for (const lang of LANGUAGES) {
    const copy = PRIVACY_COPY[lang.code];
    assert.equal(copy.clauses.length, 6, `${lang.code}: Expected 6 GDPR/TDDDG privacy clauses`);
    assert.match(copy.clauses[0].body, /Stephan Schmidt/);
    assert.match(copy.clauses[0].body, /stephan@trindo\.de/);
  }

  // External YouTube iframe must be gated behind .video-consent-gate prior to consent
  const htmlWithVideo = buildStandaloneEditionHtml(
    EDITIONS.de,
    {},
    'https://www.youtube.com/watch?v=consentTest99'
  );
  assert.match(htmlWithVideo, /class="video-consent-gate"/);
  assert.match(htmlWithVideo, /data-video-embed-src="https:\/\/www\.youtube-nocookie\.com\/embed\/consentTest99"/);
  assert.doesNotMatch(htmlWithVideo, /<iframe\s+src="https:\/\/www\.youtube-nocookie\.com/);
});

test('per-article SEO meta titles, descriptions, NewsArticle microdata, JSON-LD, OpenGraph, and hreflang render across all 7 editions', () => {
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    for (const rubric of edition.rubrics) {
      for (const article of rubric.articles) {
        const metaTitle = buildArticleMetaTitle(article, lang.code);
        const metaDesc = buildArticleMetaDescription(article, rubric.title, lang.code);
        assert.ok(metaTitle.length >= 12, `${lang.code}/${article.id}: metaTitle too short (${metaTitle})`);
        assert.ok(
          metaTitle.length <= 68,
          `${lang.code}/${article.id}: metaTitle too long (${metaTitle.length} chars): ${metaTitle}`
        );
        assert.ok(metaDesc.length >= 30, `${lang.code}/${article.id}: metaDesc too short (${metaDesc})`);
        assert.ok(
          metaDesc.length <= 162,
          `${lang.code}/${article.id}: metaDesc too long (${metaDesc.length} chars): ${metaDesc}`
        );
      }
    }
  }

  // Explicit per-article metaTitle / metaDescription overrides must take precedence
  const sampleArticle = EDITIONS.de.rubrics[0].articles[0];
  const overriddenArticle = {
    ...sampleArticle,
    metaTitle: 'Benutzerdefinierter SEO-Titel | Thailand Aktuell',
    metaDescription: 'Eigene manuelle SEO-Beschreibung für diesen Artikel in Thailand Aktuell.',
  };
  assert.equal(
    buildArticleMetaTitle(overriddenArticle, 'de'),
    'Benutzerdefinierter SEO-Titel | Thailand Aktuell'
  );
  assert.equal(
    buildArticleMetaDescription(overriddenArticle, 'THAILAND ÜBERREGIONAL', 'de'),
    'Eigene manuelle SEO-Beschreibung für diesen Artikel in Thailand Aktuell.'
  );

  // Structured JSON-LD graph must include NewsMediaOrganization + CollectionPage + 40 NewsArticle items
  const jsonLd = buildEditionJsonLd(EDITIONS.de) as {
    '@context': string;
    '@graph': Array<Record<string, unknown>>;
  };
  assert.equal(jsonLd['@context'], 'https://schema.org');
  const orgNode = jsonLd['@graph'].find((n) => n['@type'] === 'NewsMediaOrganization');
  const pageNode = jsonLd['@graph'].find((n) => n['@type'] === 'CollectionPage') as
    | { mainEntity?: { numberOfItems?: number; itemListElement?: Array<{ item?: Record<string, unknown> }> } }
    | undefined;
  assert.ok(orgNode, 'JSON-LD missing NewsMediaOrganization');
  assert.ok(pageNode?.mainEntity, 'JSON-LD missing CollectionPage.mainEntity');
  assert.equal(pageNode.mainEntity.numberOfItems, 40);
  assert.equal(pageNode.mainEntity.itemListElement?.length, 40);
  const firstEntry = pageNode.mainEntity.itemListElement?.[0]?.item;
  assert.equal(firstEntry?.['@type'], 'NewsArticle');
  assert.ok(typeof firstEntry?.headline === 'string' && firstEntry.headline.length > 10);
  assert.ok(typeof firstEntry?.description === 'string' && firstEntry.description.length > 30);

  // Verify regenerated static HTML editions in ausgaben/ausgabe-18/ across all 8 languages
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-18/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /<meta property="og:type" content="website"/);
    assert.match(html, /<meta property="og:title" content="[^"]+"/);
    assert.match(html, /<meta property="og:description" content="[^"]+"/);
    assert.match(html, /<meta property="og:locale" content="[^"]+"/);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://trindo\\.de/ausgabe-18/thailand-aktuell-${lang.code}\\.html"`));
    assert.match(html, new RegExp(`<meta property="og:url" content="https://trindo\\.de/ausgabe-18/thailand-aktuell-${lang.code}\\.html"`));
    assert.match(html, /<meta property="og:image" content="https:\/\/trindo\.de\/ausgabe-18\/img\/[^"]+"/);
    assert.match(html, /<meta property="og:image:secure_url" content="https:\/\/trindo\.de\/ausgabe-18\/img\/[^"]+"/);
    assert.match(html, /<meta name="twitter:image" content="https:\/\/trindo\.de\/ausgabe-18\/img\/[^"]+"/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
    assert.match(html, /<link rel="alternate" hreflang="x-default" href="https:\/\/trindo\.de\/ausgabe-18\/thailand-aktuell-de\.html"/);
    for (const altLang of LANGUAGES) {
      assert.match(
        html,
        new RegExp(`<link rel="alternate" hreflang="${altLang.htmlLang}" href="https://trindo\\.de/ausgabe-18/thailand-aktuell-${altLang.code}\\.html"`),
        `${lang.code}: Missing HTTPS hreflang link for ${altLang.htmlLang}`
      );
    }

    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(jsonLdMatch, `${lang.code}: Missing JSON-LD script block`);
    const parsedLd = JSON.parse(jsonLdMatch[1]) as {
      '@graph': Array<Record<string, unknown>>;
    };
    const ldPage = parsedLd['@graph'].find((n) => n['@type'] === 'CollectionPage') as
      | { mainEntity?: { itemListElement?: unknown[] } }
      | undefined;
    assert.equal(
      ldPage?.mainEntity?.itemListElement?.length,
      40,
      `${lang.code}: JSON-LD must list all 40 NewsArticle items`
    );

    const articleMicrodataMatches =
      html.match(/<article id="article-[^"]+" class="[^"]+" itemscope itemtype="https:\/\/schema\.org\/NewsArticle"/g) ??
      [];
    assert.equal(
      articleMicrodataMatches.length,
      40,
      `${lang.code}: Expected 40 <article> elements with NewsArticle itemscope`
    );
    const metaHeadlineMatches = html.match(/<meta itemprop="headline" content="[^"]+"/g) ?? [];
    const metaDescMatches = html.match(/<meta itemprop="description" content="[^"]+"/g) ?? [];
    assert.equal(metaHeadlineMatches.length, 40, `${lang.code}: Expected 40 meta itemprop="headline" tags`);
    assert.equal(metaDescMatches.length, 40, `${lang.code}: Expected 40 meta itemprop="description" tags`);
  }
});

test('local video upload validates magic bytes, preserves existing photos, embeds in all 7 HTMLs without consent gate, and bundles into ZIP', async () => {
  // URL normalizer accepts confined /img/ local videos and rejects traversal
  assert.deepEqual(normalizeEmbedVideoUrl('/img/video_ueberregional.mp4'), {
    kind: 'video',
    src: '/img/video_ueberregional.mp4',
  });
  assert.deepEqual(normalizeEmbedVideoUrl('img/video_ueberregional.webm'), {
    kind: 'video',
    src: 'img/video_ueberregional.webm',
  });
  assert.equal(normalizeEmbedVideoUrl('img/../secret.mp4'), null);
  assert.equal(normalizeEmbedVideoUrl('javascript:alert(1)'), null);

  // Magic-byte & metadata validation
  const fakeMp4Header = new Uint8Array([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d, 0x00, 0x00, 0x02, 0x00]);
  const fakeWebmHeader = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81, 0x01, 0x42, 0xf7, 0x81]);
  const fakeOggHeader = new Uint8Array([0x4f, 0x67, 0x67, 0x53, 0x00, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00]);
  const evilHtml = new Uint8Array(Buffer.from('<html><script>alert(1)</script></html>'));

  assert.equal(isValidVideoMagicBytes('mp4', fakeMp4Header), true);
  assert.equal(isValidVideoMagicBytes('webm', fakeWebmHeader), true);
  assert.equal(isValidVideoMagicBytes('ogg', fakeOggHeader), true);
  assert.equal(isValidVideoMagicBytes('mp4', evilHtml), false);
  assert.equal(resolveVideoExtFromMeta('video/mp4', ''), 'mp4');
  assert.equal(resolveVideoExtFromMeta('application/octet-stream', 'clip.mov'), 'mov');
  assert.equal(resolveVideoExtFromMeta('text/html', 'evil.html'), null);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'thailand-aktuell-video-'));
  const validJpegDataUrl =
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AVN//2Q==';

  try {
    // 1. Save an existing photo first
    syncMediaToDisk(tmpDir, { images: { photo_nat_cremation: validJpegDataUrl } });
    assert.ok(fs.existsSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg')));

    // 2. Upload local MP4 video — must preserve existing photo & mirror to current archive
    const saved = saveLocalVideoToDisk(tmpDir, fakeMp4Header, 'mp4');
    assert.equal(saved.videoUrl, 'img/video_ueberregional.mp4');
    assert.equal(saved.clientVideoUrl, '/img/video_ueberregional.mp4');
    assert.equal(saved.clientImages.photo_nat_cremation, '/img/photo_nat_cremation.jpg');
    assert.ok(fs.existsSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg')));
    assert.ok(fs.existsSync(path.join(tmpDir, 'img/video_ueberregional.mp4')));
    assert.ok(fs.existsSync(path.join(tmpDir, 'ausgaben/ausgabe-21/img/video_ueberregional.mp4')));

    // Static HTML embeds <video src="img/video_ueberregional.mp4"> directly without third-party consent gate
    const deHtml = fs.readFileSync(path.join(tmpDir, 'ausgaben/ausgabe-21/thailand-aktuell-de.html'), 'utf8');
    assert.match(deHtml, /<video src="img\/video_ueberregional\.mp4" controls playsinline preload="metadata"><\/video>/);
    assert.doesNotMatch(deHtml, /class="video-consent-gate"/);
    assert.match(deHtml, /src="img\/photo_nat_cremation\.jpg"/);

    // Inline script remains syntactically valid
    const inlineScriptMatch = deHtml.match(/<script>([\s\S]*?)<\/script>/);
    assert.ok(inlineScriptMatch);
    assert.doesNotThrow(() => new vm.Script(inlineScriptMatch[1]));

    // Invalid binary payload is rejected
    assert.throws(() => saveLocalVideoToDisk(tmpDir, evilHtml, 'mp4'));

    // ZIP bundles local video cleanly into /img/
    const { zip } = buildWebPackageZip(
      { photo_nat_cremation: '/img/photo_nat_cremation.jpg' },
      '/img/video_ueberregional.mp4',
      {
        cartoonBytes: new Uint8Array([1, 2, 3]),
        flags: { de: '<svg></svg>' },
        localVideo: { filename: 'video_ueberregional.mp4', bytes: fakeMp4Header },
      }
    );
    assert.ok(zip.file('img/video_ueberregional.mp4'), 'Missing local video in ZIP /img');
    const zipDeHtml = await zip.file('thailand-aktuell-de.html')?.async('string');
    assert.ok(zipDeHtml);
    assert.match(zipDeHtml, /<video src="img\/video_ueberregional\.mp4"/);

    // Removing video deletes the local file from root & current archive while preserving photos
    const cleared = syncMediaToDisk(tmpDir, { videoUrl: null });
    assert.equal(cleared.videoUrl, '');
    assert.equal(fs.existsSync(path.join(tmpDir, 'img/video_ueberregional.mp4')), false);
    assert.equal(fs.existsSync(path.join(tmpDir, 'ausgaben/ausgabe-21/img/video_ueberregional.mp4')), false);
    assert.ok(fs.existsSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg')));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('HTTPS enforcement upgrades insecure http:// media URLs and enforces HTTPS across all static pages and images', () => {
  assert.equal(SITE_BASE_URL, 'https://trindo.de');
  assert.equal(upgradeToHttpsUrl('http://example.com/photo.jpg'), 'https://example.com/photo.jpg');
  assert.equal(upgradeToHttpsUrl('https://example.com/photo.jpg'), 'https://example.com/photo.jpg');
  assert.equal(upgradeToHttpsUrl('img/photo_nat_cremation.jpg'), 'img/photo_nat_cremation.jpg');
  assert.equal(
    resolvePublicHttpsUrl('img/photo_nat_cremation.jpg', 'ausgabe-7'),
    'https://trindo.de/ausgabe-7/img/photo_nat_cremation.jpg'
  );
  assert.equal(
    resolvePublicHttpsUrl('http://cdn.example.com/hero.jpg', 'ausgabe-7'),
    'https://cdn.example.com/hero.jpg'
  );

  // External http:// videos are automatically upgraded to https://
  assert.deepEqual(normalizeEmbedVideoUrl('http://cdn.example.com/report.mp4'), {
    kind: 'video',
    src: 'https://cdn.example.com/report.mp4',
  });

  // Static HTML upgrades http:// image sources to https:// and embeds HTTPS guard + CSP upgrade
  const html = buildStandaloneEditionHtml(
    EDITIONS.de,
    { photo_nat_cremation: 'http://cdn.example.com/sanam-luang.jpg' },
    'http://cdn.example.com/clip.mp4'
  );
  assert.match(html, /src="https:\/\/cdn\.example\.com\/sanam-luang\.jpg"/);
  assert.match(html, /<video src="https:\/\/cdn\.example\.com\/clip\.mp4"/);
  assert.match(html, /upgrade-insecure-requests/);
  assert.doesNotMatch(html, /http:\/\/cdn\.example\.com/);

  // Generated archive pages and all 8 Issue 21 HTML files enforce HTTPS and contain zero insecure http:// URLs
  const rootDir = path.resolve(import.meta.dirname, '../..');
  const pagesToCheck = [
    'ausgaben/index.html',
    'ausgaben/archiv.html',
    'ausgaben/ausgabe-21/index.html',
    ...LANGUAGES.map((l) => `ausgaben/ausgabe-21/thailand-aktuell-${l.code}.html`),
  ];
  for (const relPath of pagesToCheck) {
    const content = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
    assert.match(content, /upgrade-insecure-requests/, `${relPath}: Missing HTTPS CSP upgrade guard`);
    assert.match(content, /<link rel="canonical" href="https:\/\/trindo\.de\//, `${relPath}: Missing HTTPS canonical link`);
    assert.doesNotMatch(content, /http:\/\/(?!www\.w3\.org)/i, `${relPath}: Must not contain insecure http:// URLs`);
  }
});

test('archive search and date/rubric filter narrows issues accurately and renders live controls in static HTML and archiv.html', () => {
  assert.equal(parseIssueIsoDate('Samstag, 2. Januar 2027'), '2027-01-02');
  assert.equal(parseIssueIsoDate('Freitag, 1. Januar 2027'), '2027-01-01');
  assert.equal(parseIssueIsoDate('Donnerstag, 31. Dezember 2026'), '2026-12-31');
  assert.equal(parseIssueIsoDate('Mittwoch, 30. Dezember 2026'), '2026-12-30');
  assert.equal(parseIssueIsoDate('Dienstag, 29. Dezember 2026'), '2026-12-29');
  assert.equal(parseIssueIsoDate('Montag, 28. Dezember 2026'), '2026-12-28');
  assert.equal(parseIssueIsoDate('Sonntag, 27. Dezember 2026'), '2026-12-27');
  assert.equal(parseIssueIsoDate('Samstag, 26. Dezember 2026'), '2026-12-26');
  assert.equal(parseIssueIsoDate('Freitag, 25. Dezember 2026'), '2026-12-25');
  assert.equal(parseIssueIsoDate('Donnerstag, 24. Dezember 2026'), '2026-12-24');
  assert.equal(parseIssueIsoDate('Mittwoch, 23. Dezember 2026'), '2026-12-23');
  assert.equal(parseIssueIsoDate('Dienstag, 22. Dezember 2026'), '2026-12-22');
  assert.equal(parseIssueIsoDate('Montag, 21. Dezember 2026'), '2026-12-21');
  assert.equal(parseIssueIsoDate('Sonntag, 20. Dezember 2026'), '2026-12-20');
  assert.equal(parseIssueIsoDate('Samstag, 19. Dezember 2026'), '2026-12-19');
  assert.equal(parseIssueIsoDate('17.12.2026'), '2026-12-17');
  assert.equal(parseIssueIsoDate('Wednesday, 16 December 2026'), '2026-12-16');

  // Unfiltered returns all 17 issues with no expanded article matches
  const all = filterPublishedIssues(PUBLISHED_ISSUES_FALLBACK, 'de', {});
  assert.equal(all.length, 17);
  assert.equal(all[0].matchedArticles.length, 0);

  // Date filter returns only Issue 6 (2026-12-17)
  const byDate = filterPublishedIssues(PUBLISHED_ISSUES_FALLBACK, 'de', { isoDate: '2026-12-17' });
  assert.deepEqual(byDate.map((m) => m.issue.slug), ['ausgabe-6']);

  // Rubric filter returns all 17 issues and expands Phuket headlines per issue
  const byRubric = filterPublishedIssues(PUBLISHED_ISSUES_FALLBACK, 'de', { rubric: 'phuket' });
  assert.equal(byRubric.length, 17);
  assert.ok(byRubric.every((m) => m.matchedArticles.length >= 3 && m.matchedArticles.every((a) => a.rubricId === 'phuket')));

  // Combined rubric + keyword filter narrows strictly to Issue 6 Phuket Dugong story
  const combined = filterPublishedIssues(PUBLISHED_ISSUES_FALLBACK, 'de', {
    rubric: 'phuket',
    query: 'Dugong',
  });
  assert.deepEqual(combined.map((m) => m.issue.slug), ['ausgabe-6']);
  assert.equal(combined[0].matchedArticles.length, 1);
  assert.match(combined[0].matchedArticles[0].headline, /Dugong/i);

  // Keyword-only search across all rubrics finds Issue 5 Khmer treasure in Isaan
  const byKeyword = filterPublishedIssues(PUBLISHED_ISSUES_FALLBACK, 'de', { query: 'Khmer-Schatz' });
  assert.deepEqual(byKeyword.map((m) => m.issue.slug), ['ausgabe-5']);
  assert.equal(byKeyword[0].matchedArticles[0]?.rubricId, 'isaan');

  // Non-matching query returns empty list
  const none = filterPublishedIssues(PUBLISHED_ISSUES_FALLBACK, 'de', { query: 'UnbekanntesFantasiewort999' });
  assert.equal(none.length, 0);

  // Verify static HTML editions and ausgaben/archiv.html contain valid filter controls and syntax-valid scripts
  const rootDir = path.resolve(import.meta.dirname, '../..');
  const archivHtml = fs.readFileSync(path.join(rootDir, 'ausgaben/archiv.html'), 'utf8');
  assert.match(archivHtml, /data-archive-search="true"/);
  assert.match(archivHtml, /data-archive-date-filter="true"/);
  assert.match(archivHtml, /data-archive-rubric-filter="true"/);
  for (const m of archivHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    assert.doesNotThrow(() => new vm.Script(m[1]), 'Inline script syntax error in ausgaben/archiv.html');
  }

  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-archive-search="true"/, `${lang.code}: Missing archive search input`);
    assert.match(html, /data-archive-date-filter="true"/, `${lang.code}: Missing archive date filter`);
    assert.match(html, /data-archive-rubric-filter="true"/, `${lang.code}: Missing archive rubric filter`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(
        () => new vm.Script(m[1]),
        `${lang.code}: Inline script syntax error in ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`
      );
    }
  }
});

test('archived issues and archiv.html provide language-preserving return links to the current issue across all 8 languages', () => {
  // Pure URL helpers preserve exact language across all hosting contexts
  assert.equal(resolveLatestIssueHref('ausgabe-21', 'en', 'archive-issue'), '../ausgabe-21/thailand-aktuell-en.html');
  assert.equal(resolveLatestIssueHref('ausgabe-21', 'th', 'archive-overview'), 'ausgabe-21/thailand-aktuell-th.html');
  assert.equal(resolveLatestIssueHref('ausgabe-21', 'fr', 'spa'), '/fr.html');
  assert.equal(resolveArchiveOverviewHref('archive-issue', 'en'), '../archiv.html?lang=en');
  assert.equal(resolveArchiveOverviewHref('spa', 'ru'), '/ausgaben/archiv.html?lang=ru');

  const rootDir = path.resolve(import.meta.dirname, '../..');

  // Central ausgaben/archive-nav.js exists, parses cleanly, and covers all 8 languages
  const archiveNavJs = fs.readFileSync(path.join(rootDir, 'ausgaben/archive-nav.js'), 'utf8');
  assert.doesNotThrow(() => new vm.Script(archiveNavJs), 'Syntax error in ausgaben/archive-nav.js');
  for (const lang of LANGUAGES) {
    assert.ok(
      archiveNavJs.includes(`../ausgabe-21/thailand-aktuell-${lang.code}.html`),
      `archive-nav.js missing return link for ${lang.code}`
    );
    assert.ok(
      archiveNavJs.includes(`../archiv.html?lang=${lang.code}`),
      `archive-nav.js missing overview link for ${lang.code}`
    );
  }

  // Older issues (ausgabe-5..ausgabe-16) in their original 7 languages have visible top + footer return bars pointing to ausgabe-21 in the SAME language
  const legacy7Langs = LANGUAGES.filter((l) => l.code !== 'it');
  for (const oldSlug of ['ausgabe-5', 'ausgabe-6', 'ausgabe-7', 'ausgabe-8', 'ausgabe-9', 'ausgabe-10', 'ausgabe-11', 'ausgabe-12', 'ausgabe-13', 'ausgabe-14', 'ausgabe-15', 'ausgabe-16']) {
    for (const lang of legacy7Langs) {
      const filePath = path.join(rootDir, `ausgaben/${oldSlug}/thailand-aktuell-${lang.code}.html`);
      const html = fs.readFileSync(filePath, 'utf8');
      assert.match(html, /data-archive-return-bar="top"/, `${oldSlug}/${lang.code}: Missing top archive return bar`);
      assert.match(html, /data-archive-return-bar="footer"/, `${oldSlug}/${lang.code}: Missing footer archive return bar`);
      assert.ok(
        html.includes(`href="../ausgabe-21/thailand-aktuell-${lang.code}.html"`),
        `${oldSlug}/${lang.code}: Missing same-language link back to current Issue 21`
      );
      assert.ok(
        html.includes(`href="../archiv.html?lang=${lang.code}"`),
        `${oldSlug}/${lang.code}: Missing same-language archive overview link`
      );
      assert.ok(
        html.includes('data-archive-nav-loader="true"') && html.includes("'../archive-nav.js?t='"),
        `${oldSlug}/${lang.code}: Missing cache-busted archive-nav.js loader`
      );
    }
  }

  // Archived Issue 17, 18, 19 & 20 (all 8 languages incl. Italian) have visible top + footer return bars pointing to ausgabe-21
  for (const recentSlug of ['ausgabe-17', 'ausgabe-18', 'ausgabe-19', 'ausgabe-20']) {
    for (const lang of LANGUAGES) {
      const htmlOld = fs.readFileSync(
        path.join(rootDir, `ausgaben/${recentSlug}/thailand-aktuell-${lang.code}.html`),
        'utf8'
      );
      assert.match(htmlOld, /data-archive-return-bar="top"/, `${recentSlug}/${lang.code}: Missing top archive return bar`);
      assert.match(htmlOld, /data-archive-return-bar="footer"/, `${recentSlug}/${lang.code}: Missing footer archive return bar`);
      assert.ok(
        htmlOld.includes(`href="../ausgabe-21/thailand-aktuell-${lang.code}.html"`),
        `${recentSlug}/${lang.code}: Missing same-language link back to current Issue 21`
      );
    }
  }

  // Current issue (ausgabe-21) includes future-proof hidden return bar + cache-busted archive-nav.js so it auto-activates when Issue 22 arrives
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-archive-return-bar="top"[^>]*hidden/, `ausgabe-21/${lang.code}: Return bar must be hidden while current`);
    assert.ok(
      html.includes('data-archive-nav-loader="true"') && html.includes("'../archive-nav.js?t='"),
      `ausgabe-21/${lang.code}: Missing cache-busted archive-nav.js loader`
    );
    assert.ok(
      html.includes(`href="../archiv.html?lang=${lang.code}"`),
      `ausgabe-21/${lang.code}: Archive overview link must preserve language`
    );
  }

  // Multilingual ausgaben/archiv.html includes 8-language switcher and back-to-current CTA
  const archivHtml = fs.readFileSync(path.join(rootDir, 'ausgaben/archiv.html'), 'utf8');
  assert.match(archivHtml, /data-archive-back-current="true"/);
  for (const lang of LANGUAGES) {
    assert.ok(archivHtml.includes(`data-archive-ui-lang="${lang.code}"`), `archiv.html missing language toggle for ${lang.code}`);
  }
});

test('reader tools (search, reading time, share links, floating nav) and SEO feeds (robots.txt, sitemap.xml, 7 RSS feeds) work across all 7 languages', async () => {
  // 1. Reading time estimation across Latin, Thai, and Chinese scripts
  for (const lang of LANGUAGES) {
    const sample = EDITIONS[lang.code].rubrics[0].articles[0];
    const mins = estimateReadingMinutes(sample, lang.code);
    assert.ok(mins >= 1 && mins <= 10, `${lang.code}: reading minutes out of expected range (${mins})`);
    assert.ok(READER_UI_LABELS[lang.code].readingTimeLabel(mins).includes(String(mins)));
  }

  // 2. Full-text multi-word AND article search
  const deFirstRubric = EDITIONS.de.rubrics[0];
  const deLead = deFirstRubric.articles[0];
  assert.equal(matchesArticleSearch(deLead, deFirstRubric.title, ''), true);
  assert.equal(matchesArticleSearch(deLead, deFirstRubric.title, `${deLead.location} ${deFirstRubric.title.split(' ')[0]}`), true);
  assert.equal(matchesArticleSearch(deLead, deFirstRubric.title, 'FantasiebegriffXYZ999'), false);

  // 3. Share links properly encode URL and headline
  const share = buildArticleShareLinks(
    'https://trindo.de/ausgabe-7/thailand-aktuell-de.html#article-nat-1',
    'Test-Überschrift & mehr',
    'THAILAND AKTUELL'
  );
  assert.match(share.whatsapp, /^https:\/\/wa\.me\/\?text=/);
  assert.ok(share.whatsapp.includes(encodeURIComponent('https://trindo.de/ausgabe-7/thailand-aktuell-de.html#article-nat-1')));
  assert.match(share.x, /^https:\/\/twitter\.com\/intent\/tweet\?/);
  assert.match(share.email, /^mailto:\?subject=/);

  // 4. robots.txt, multilingual sitemap.xml, and RSS 2.0 feed generators
  const robots = buildRobotsTxt('https://trindo.de');
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Sitemap: https:\/\/trindo\.de\/sitemap\.xml/);

  const sitemap = buildSitemapXml(PUBLISHED_ISSUES_FALLBACK, 'https://trindo.de');
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<loc>https:\/\/trindo\.de\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/trindo\.de\/archiv\.html<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/trindo\.de\/ausgabe-21\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(sitemap, /hreflang="x-default"/);
  for (const lang of LANGUAGES) {
    assert.match(sitemap, new RegExp(`<loc>https://trindo\\.de/feed-${lang.code}\\.xml</loc>`));
  }

  const deRss = buildRssFeedXml(EDITIONS.de, { issueSlug: 'ausgabe-21', isoDate: '2027-01-02' });
  assert.match(deRss, /<rss version="2\.0" xmlns:atom="http:\/\/www\.w3\.org\/2005\/Atom">/);
  assert.match(deRss, /<atom:link href="https:\/\/trindo\.de\/feed-de\.xml" rel="self" type="application\/rss\+xml" \/>/);
  assert.equal((deRss.match(/<item>/g) ?? []).length, 40, 'RSS feed must include all 40 articles');
  assert.doesNotMatch(deRss, /http:\/\/trindo\.de/i);

  // 5. Generated files on disk in ausgaben/ (GitHub Pages deploy root)
  const rootDir = path.resolve(import.meta.dirname, '../..');
  const diskRobots = fs.readFileSync(path.join(rootDir, 'ausgaben/robots.txt'), 'utf8');
  assert.match(diskRobots, /Sitemap: https:\/\/trindo\.de\/sitemap\.xml/);

  const diskSitemap = fs.readFileSync(path.join(rootDir, 'ausgaben/sitemap.xml'), 'utf8');
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-21\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-20\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-19\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-18\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-17\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-16\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-15\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-14\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-13\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-12\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-11\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-10\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-9\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-8\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-7\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-6\/thailand-aktuell-de\.html<\/loc>/);
  assert.match(diskSitemap, /<loc>https:\/\/trindo\.de\/ausgabe-5\/thailand-aktuell-de\.html<\/loc>/);

  for (const lang of LANGUAGES) {
    const feedXml = fs.readFileSync(path.join(rootDir, `ausgaben/feed-${lang.code}.xml`), 'utf8');
    assert.equal(
      (feedXml.match(/<item>/g) ?? []).length,
      40,
      `ausgaben/feed-${lang.code}.xml must include 40 article items`
    );
    assert.match(
      feedXml,
      new RegExp(`<link>https://trindo\\.de/ausgabe-21/${ARTICLE_PAGES_DIR}/[a-z0-9-]+-${lang.code}\\.html</link>`),
      `ausgaben/feed-${lang.code}.xml missing HTTPS standalone article links`
    );

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(
      html,
      new RegExp(`<link rel="alternate" type="application/rss\\+xml"[^>]+href="\\.\\./feed-${lang.code}\\.xml"`),
      `${lang.code}: Missing RSS autodiscovery link in <head>`
    );
    assert.match(html, /data-edition-search-input="true"/, `${lang.code}: Missing edition search input`);
    assert.match(html, /data-floating-nav="true"/, `${lang.code}: Missing floating quick-nav`);
    assert.match(
      html,
      /href="#servicebox"[^>]+data-floating-service-link="true"/,
      `${lang.code}: Missing Service link in floating quick-nav`
    );
    assert.match(
      html,
      /<option value="servicebox">/,
      `${lang.code}: Missing servicebox option in floating quick-nav`
    );
    assert.equal(
      (html.match(/data-reading-time="true"/g) ?? []).length,
      40,
      `${lang.code}: Expected 40 reading-time indicators`
    );
    assert.equal(
      (html.match(/data-copy-article-url="https:\/\/trindo\.de\//g) ?? []).length,
      40,
      `${lang.code}: Expected 40 HTTPS share-copy buttons`
    );
  }

  // 6. ZIP package includes robots.txt, sitemap.xml, and all 7 RSS feeds
  const { zip } = buildWebPackageZip({}, '', { flags: {} });
  assert.ok(zip.file('robots.txt'), 'ZIP missing robots.txt');
  assert.ok(zip.file('sitemap.xml'), 'ZIP missing sitemap.xml');
  for (const lang of LANGUAGES) {
    assert.ok(zip.file(`feed-${lang.code}.xml`), `ZIP missing feed-${lang.code}.xml`);
  }
});

test('Web Speech API read-aloud controller handles chunking, voice selection, Play/Pause/Resume/Stop, and renders across all 7 static HTML editions', () => {
  // 1. Speech text composition and sentence-aligned chunking across scripts
  const sampleDe = EDITIONS.de.rubrics[0].articles[0];
  const composedDe = buildArticleSpeechText(sampleDe);
  assert.ok(composedDe.includes(sampleDe.headline));
  assert.ok(composedDe.length > 1000);
  const chunksDe = splitSpeechChunks(composedDe, 220);
  assert.ok(chunksDe.length >= 5, `Expected at least 5 chunks for DE article, got ${chunksDe.length}`);
  assert.ok(chunksDe.every((c) => c.length > 0 && c.length <= 220));

  const chunksZh = splitSpeechChunks(buildArticleSpeechText(EDITIONS.zh.rubrics[0].articles[0]), 220);
  assert.ok(chunksZh.length >= 2);
  assert.ok(chunksZh.every((c) => c.length > 0 && c.length <= 220));

  const chunksTh = splitSpeechChunks(buildArticleSpeechText(EDITIONS.th.rubrics[0].articles[0]), 220);
  assert.ok(chunksTh.length >= 4);
  assert.ok(chunksTh.every((c) => c.length > 0 && c.length <= 220));

  // 2. Voice selection prefers exact BCP-47 tag (and localService), falls back to base prefix
  const voices = [
    { lang: 'en-GB', name: 'English UK', localService: true },
    { lang: 'de-AT', name: 'Deutsch AT', localService: true },
    { lang: 'de-DE', name: 'Deutsch Cloud', localService: false },
    { lang: 'de-DE', name: 'Deutsch Lokal', localService: true },
    { lang: 'th-TH', name: 'Thai Local', localService: true },
  ];
  assert.equal(selectBestVoice(voices, 'de')?.name, 'Deutsch Lokal');
  assert.equal(selectBestVoice(voices, 'th')?.name, 'Thai Local');
  assert.equal(selectBestVoice(voices, 'en')?.name, 'English UK');
  assert.equal(selectBestVoice(voices, 'fr'), null);

  // 3. Deterministic playback state machine: Play -> Pause -> Resume (native & fallback) -> Switch -> Finish -> Stop
  const spoken: SpeechSynthesisUtteranceLike[] = [];
  let cancelCount = 0;
  let pauseCount = 0;
  let resumeCount = 0;
  let nativePauseWorks = true;

  const fakeSynth: SpeechSynthesisLike = {
    speaking: false,
    paused: false,
    getVoices: () => voices,
    speak: (u) => {
      fakeSynth.speaking = true;
      fakeSynth.paused = false;
      spoken.push(u);
    },
    cancel: () => {
      cancelCount += 1;
      fakeSynth.speaking = false;
      fakeSynth.paused = false;
    },
    pause: () => {
      pauseCount += 1;
      if (nativePauseWorks) {
        fakeSynth.paused = true;
      }
    },
    resume: () => {
      resumeCount += 1;
      fakeSynth.paused = false;
    },
  };

  const controller = createArticleSpeechController({
    getSynthesis: () => fakeSynth,
    createUtterance: (text) => ({
      text,
      lang: '',
      rate: 1,
      pitch: 1,
      voice: null,
      onend: null,
      onerror: null,
    }),
  });

  assert.equal(controller.getState().supported, true);
  assert.equal(controller.getState().status, 'idle');

  // Play Article A (2 chunks)
  const twoChunkText = `${'A'.repeat(150)}. ${'B'.repeat(150)}.`;
  controller.toggleArticle('art-a', twoChunkText, 'de');
  assert.equal(controller.getState().status, 'playing');
  assert.equal(controller.getState().activeArticleId, 'art-a');
  assert.equal(controller.getState().chunkIndex, 0);
  assert.equal(controller.getState().totalChunks, 2);
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].lang, SPEECH_LANG_TAGS.de);
  assert.equal(spoken[0].voice?.name, 'Deutsch Lokal');

  // Pause -> Resume (native pause supported)
  controller.toggleArticle('art-a', twoChunkText, 'de');
  assert.equal(controller.getState().status, 'paused');
  assert.equal(pauseCount, 1);

  controller.toggleArticle('art-a', twoChunkText, 'de');
  assert.equal(controller.getState().status, 'playing');
  assert.equal(resumeCount, 1);

  // Advance chunk 0 -> chunk 1 via onend
  spoken[0].onend?.();
  assert.equal(controller.getState().chunkIndex, 1);
  assert.equal(spoken.length, 2);

  // Pause -> Resume fallback when native pause does not set synth.paused
  nativePauseWorks = false;
  controller.toggleArticle('art-a', twoChunkText, 'de');
  assert.equal(controller.getState().status, 'paused');
  controller.toggleArticle('art-a', twoChunkText, 'de');
  assert.equal(controller.getState().status, 'playing');
  assert.equal(spoken.length, 3, 'Fallback resume should replay current chunk');
  assert.equal(controller.getState().chunkIndex, 1);

  // Switch to Article B cancels A and starts B in Thai
  controller.toggleArticle('art-b', 'ข่าวสำคัญในกรุงเทพมหานครวันนี้.', 'th');
  assert.equal(controller.getState().activeArticleId, 'art-b');
  assert.equal(controller.getState().status, 'playing');
  assert.equal(spoken[3].lang, SPEECH_LANG_TAGS.th);
  assert.equal(spoken[3].voice?.name, 'Thai Local');
  assert.ok(cancelCount >= 2);

  // Finishing final chunk returns to idle
  spoken[3].onend?.();
  assert.equal(controller.getState().status, 'idle');
  assert.equal(controller.getState().activeArticleId, null);

  // Play & explicit Stop
  controller.toggleArticle('art-b', 'ข่าวสำคัญในกรุงเทพมหานครวันนี้.', 'th');
  assert.equal(controller.getState().status, 'playing');
  controller.stop();
  assert.equal(controller.getState().status, 'idle');
  assert.equal(controller.getState().activeArticleId, null);
  controller.dispose();

  // 4. Unsupported browser degrades gracefully without throwing
  const unsupported = createArticleSpeechController({ getSynthesis: () => null });
  assert.equal(unsupported.getState().supported, false);
  assert.doesNotThrow(() => unsupported.toggleArticle('art-a', 'Hello world.', 'en'));
  assert.equal(unsupported.getState().status, 'idle');
  unsupported.dispose();

  // 5. All 8 regenerated static HTML editions include 40 speech toggle & stop controls + localized labels + valid scripts
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-18/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.equal(
      (html.match(/<button[^>]+data-speech-toggle="[^"]+"/g) ?? []).length,
      40,
      `${lang.code}: Expected 40 data-speech-toggle buttons`
    );
    assert.equal(
      (html.match(/<button[^>]+data-speech-stop="[^"]+"/g) ?? []).length,
      40,
      `${lang.code}: Expected 40 data-speech-stop buttons`
    );
    assert.ok(
      html.includes(SPEECH_UI_LABELS[lang.code].listenLabel),
      `${lang.code}: Missing localized listen label (${SPEECH_UI_LABELS[lang.code].listenLabel})`
    );
    assert.ok(
      html.includes(`"langTag":"${SPEECH_LANG_TAGS[lang.code]}"`),
      `${lang.code}: Missing serialized BCP-47 langTag`
    );
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(
        () => new vm.Script(m[1]),
        `${lang.code}: Inline script syntax error after adding speech reader`
      );
    }
  }
});

test('FrontPageWeatherStrip includes 12 Thai provinces and a 3-day forecast for Bangkok, Phuket, and Chiang Mai across all 7 editions and static HTML files', () => {
  const deCities = EDITIONS.de.frontWeatherCities.map((c) => c.city);
  assert.equal(deCities.length, 12);
  for (const requiredCity of ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen']) {
    assert.ok(deCities.includes(requiredCity), `German frontWeatherCities missing ${requiredCity}`);
  }

  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const cities = edition.frontWeatherCities;
    assert.equal(cities.length, 12, `${lang.code}: Expected 12 frontWeatherCities`);
    for (const c of cities) {
      assert.ok(c.city.trim().length > 0, `${lang.code}: Empty city name`);
      assert.ok(c.highC > c.lowC, `${lang.code}/${c.city}: highC must exceed lowC`);
      assert.ok(c.conditionText.trim().length > 0, `${lang.code}/${c.city}: Empty conditionText`);
    }

    const forecasts = extractFrontPageCityForecasts(edition);
    assert.deepEqual(
      forecasts.map((f) => f.rubricId),
      [...FRONT_FORECAST_RUBRIC_IDS],
      `${lang.code}: Expected front-page 3-day forecast order to be bangkok, phuket, chiang-mai`
    );
    for (const forecast of forecasts) {
      assert.ok(forecast.cityName.trim().length > 0, `${lang.code}/${forecast.rubricId}: Empty forecast cityName`);
      assert.ok(forecast.regionName.trim().length > 0, `${lang.code}/${forecast.rubricId}: Empty forecast regionName`);
      assert.equal(forecast.days.length, 3, `${lang.code}/${forecast.rubricId}: Expected 3 forecast days`);
      for (const day of forecast.days) {
        assert.ok(day.dayLabel.trim().length > 0, `${lang.code}/${forecast.rubricId}: Empty dayLabel`);
        assert.ok(day.conditionText.trim().length > 0, `${lang.code}/${forecast.rubricId}: Empty conditionText`);
        assert.ok(day.highC > day.lowC, `${lang.code}/${forecast.rubricId}/${day.dayLabel}: highC must exceed lowC`);
        assert.ok(day.rainPct >= 0 && day.rainPct <= 100, `${lang.code}/${forecast.rubricId}/${day.dayLabel}: rainPct out of range`);
      }
    }

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-18/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.equal(
      (html.match(/<div class="weather-cell">/g) ?? []).length,
      12,
      `${lang.code}: Static HTML should render all 12 weather cells`
    );
    for (const c of cities) {
      assert.ok(html.includes(c.city), `${lang.code}: Static HTML missing front-page province ${c.city}`);
    }
    assert.ok(
      html.includes('data-front-weather-forecast="true"'),
      `${lang.code}: Static HTML missing front-page 3-day forecast band`
    );
    for (const rubricId of FRONT_FORECAST_RUBRIC_IDS) {
      assert.ok(
        html.includes(`data-front-forecast-city="${rubricId}"`),
        `${lang.code}: Static HTML missing front-page forecast card for ${rubricId}`
      );
    }
    assert.equal(
      (html.match(/data-front-forecast-day="true"/g) ?? []).length,
      9,
      `${lang.code}: Static HTML should render 9 forecast day rows (3 cities × 3 days)`
    );
  }
});

test('reading preferences (font size + Paper/Sepia/Dark theme) and Baht currency converter work accurately across SPA logic and all 7 static HTML editions', () => {
  // 1. Reading preferences persistence & font-size stepping
  const storage = createMemoryStorage();
  assert.deepEqual(loadReadingPrefs(storage), DEFAULT_READING_PREFS);

  saveReadingPrefs({ theme: 'dark', fontSize: 'lg' }, storage);
  assert.deepEqual(loadReadingPrefs(storage), { theme: 'dark', fontSize: 'lg' });

  assert.deepEqual(parseReadingPrefs('corrupted-json'), DEFAULT_READING_PREFS);
  assert.deepEqual(parseReadingPrefs(JSON.stringify({ theme: 'neon', fontSize: 'huge' })), DEFAULT_READING_PREFS);

  assert.equal(stepFontSize('sm', -1), 'sm');
  assert.equal(stepFontSize('sm', 1), 'md');
  assert.equal(stepFontSize('md', 1), 'lg');
  assert.equal(stepFontSize('lg', 1), 'xl');
  assert.equal(stepFontSize('xl', 1), 'xl');
  assert.equal(stepFontSize('xl', -1), 'lg');

  // 2. Baht currency converter parses all 6 daily FX rates and converts both directions
  const rates = parseFxRatesFromMarketData(THAI_MARKET_DATA.fx);
  assert.deepEqual(
    rates.map((r) => r.code),
    ['EUR', 'USD', 'CHF', 'GBP', 'CNY', 'RUB']
  );
  assert.equal(rates.find((r) => r.code === 'EUR')?.thbPerUnit, 35.96);
  assert.equal(rates.find((r) => r.code === 'USD')?.thbPerUnit, 34.11);

  assert.equal(parseUserAmount('100'), 100);
  assert.equal(parseUserAmount('125,50'), 125.5);
  assert.equal(parseUserAmount('1.250,75'), 1250.75);
  assert.equal(parseUserAmount('1,250.75'), 1250.75);
  assert.equal(parseUserAmount('-10'), null);
  assert.equal(parseUserAmount('abc'), null);
  assert.equal(parseUserAmount(''), null);

  const eurToThb = convertBahtAmount(100, 'EUR', 'to-thb', rates, 'de');
  assert.ok(eurToThb);
  assert.equal(Number(eurToThb.outputAmount.toFixed(2)), 3596);
  assert.match(eurToThb.formattedOutput, /3\.596,00 ฿/);

  const thbToUsd = convertBahtAmount(3411, 'USD', 'from-thb', rates, 'en');
  assert.ok(thbToUsd);
  assert.equal(Number(thbToUsd.outputAmount.toFixed(2)), 100);
  assert.equal(thbToUsd.formattedOutput, '100.00 USD');

  assert.equal(convertBahtAmount(null, 'EUR', 'to-thb', rates, 'de'), null);
  assert.equal(getDefaultCurrencyForLang('de'), 'EUR');
  assert.equal(getDefaultCurrencyForLang('en'), 'USD');
  assert.equal(getDefaultCurrencyForLang('ru'), 'RUB');
  assert.equal(getDefaultCurrencyForLang('zh'), 'CNY');

  // 3. All 8 regenerated static HTML editions render reading-pref controls, Baht converter, localized labels, and valid scripts
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-reading-size-btn="-1"/, `${lang.code}: Missing A- font button`);
    assert.match(html, /data-reading-size-btn="1"/, `${lang.code}: Missing A+ font button`);
    assert.match(html, /data-reading-theme-btn="paper"/, `${lang.code}: Missing paper theme button`);
    assert.match(html, /data-reading-theme-btn="sepia"/, `${lang.code}: Missing sepia theme button`);
    assert.match(html, /data-reading-theme-btn="dark"/, `${lang.code}: Missing dark theme button`);
    assert.ok(
      html.includes(READING_PREFS_LABELS[lang.code].themeLabels.dark),
      `${lang.code}: Missing localized dark theme label`
    );
    assert.match(html, /data-fx-converter="true"/, `${lang.code}: Missing Baht converter widget`);
    assert.match(html, /data-fx-amount="true"/, `${lang.code}: Missing FX amount input`);
    assert.match(html, /data-fx-currency="true"/, `${lang.code}: Missing FX currency select`);
    assert.match(html, /data-fx-swap="true"/, `${lang.code}: Missing FX swap button`);
    assert.match(html, /data-fx-result="true"/, `${lang.code}: Missing FX result output`);
    assert.ok(
      html.includes(CONVERTER_UI_LABELS[lang.code].heading),
      `${lang.code}: Missing localized Baht converter heading`
    );
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(
        () => new vm.Script(m[1]),
        `${lang.code}: Inline script syntax error after adding reading prefs & Baht converter`
      );
    }
  }
});

test('article bookmarks (reading list drawer, saved-only filter, per-issue persistence) work across SPA logic and all 7 static HTML editions', () => {
  // 1. Pure toggle & persistence logic with per-issue isolation
  const storage = createMemoryStorage();
  assert.deepEqual(loadBookmarksForIssue('ausgabe-7', storage), []);

  let list = toggleBookmarkId([], 'nat-1');
  list = toggleBookmarkId(list, 'bkk-2');
  assert.deepEqual(list, ['bkk-2', 'nat-1']);

  saveBookmarksForIssue('ausgabe-7', list, storage);
  saveBookmarksForIssue('ausgabe-6', ['old-1'], storage);
  assert.deepEqual(loadBookmarksForIssue('ausgabe-7', storage), ['bkk-2', 'nat-1']);
  assert.deepEqual(loadBookmarksForIssue('ausgabe-6', storage), ['old-1']);

  // Removing one item preserves other issues and order
  list = toggleBookmarkId(list, 'bkk-2');
  assert.deepEqual(list, ['nat-1']);
  saveBookmarksForIssue('ausgabe-7', list, storage);
  assert.deepEqual(loadBookmarksForIssue('ausgabe-7', storage), ['nat-1']);
  assert.deepEqual(loadBookmarksForIssue('ausgabe-6', storage), ['old-1']);

  // Malformed JSON and non-object values fail safely
  assert.deepEqual(parseBookmarksMap('not-json'), {});
  assert.deepEqual(parseBookmarksMap('["a","b"]'), {});
  assert.deepEqual(
    getIssueBookmarks(parseBookmarksMap(JSON.stringify({ 'ausgabe-7': ['a', '', 'a', 42, 'b'] })), 'ausgabe-7'),
    ['a', 'b']
  );

  // Clearing removes empty issue key cleanly
  saveBookmarksForIssue('ausgabe-7', [], storage);
  assert.deepEqual(loadBookmarksForIssue('ausgabe-7', storage), []);
  assert.deepEqual(loadBookmarksForIssue('ausgabe-6', storage), ['old-1']);

  // 2. All 7 static HTML editions render 40 bookmark buttons, collapsible drawer, filter toggle, localized labels, and valid scripts
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const labels = BOOKMARK_UI_LABELS[lang.code];
    assert.ok(labels.bookmarkLabel.length > 0);
    assert.ok(labels.bookmarkedLabel.length > 0);
    assert.ok(labels.drawerHeading.length > 0);

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-18/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.equal(
      (html.match(/data-bookmark-toggle="/g) ?? []).length,
      40,
      `${lang.code}: Static HTML should render 40 per-article bookmark buttons`
    );
    assert.match(html, /data-bookmarks-drawer-toggle="true"/, `${lang.code}: Missing bookmarks drawer toggle`);
    assert.match(html, /data-bookmarks-filter-toggle="true"/, `${lang.code}: Missing saved-only filter toggle`);
    assert.match(html, /data-bookmarks-drawer="true"/, `${lang.code}: Missing bookmarks drawer panel`);
    assert.ok(html.includes(labels.drawerHeading), `${lang.code}: Missing localized drawer heading`);
    assert.ok(html.includes(labels.filterOnlyLabel), `${lang.code}: Missing localized saved-only filter label`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(
        () => new vm.Script(m[1]),
        `${lang.code}: Inline script syntax error after adding bookmarks`
      );
    }
  }
});

test('anti-cache manifest (latest.json), redirect entrypoints, archive-nav self-heal, and hosting configs (.htaccess, _headers) are valid', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. ausgaben/latest.json
  const latestJsonPath = path.join(rootDir, 'ausgaben/latest.json');
  assert.ok(fs.existsSync(latestJsonPath), 'Missing ausgaben/latest.json');
  const manifest = JSON.parse(fs.readFileSync(latestJsonPath, 'utf8'));
  assert.equal(manifest.issueNumber, 21);
  assert.equal(manifest.slug, 'ausgabe-21');
  assert.equal(manifest.defaultTarget, 'ausgabe-21/thailand-aktuell-de.html');
  for (const lang of LANGUAGES) {
    assert.equal(
      manifest.targets[lang.code],
      `ausgabe-21/thailand-aktuell-${lang.code}.html`,
      `latest.json missing target for ${lang.code}`
    );
    assert.equal(
      manifest.byLang[lang.code]?.href,
      `../ausgabe-21/thailand-aktuell-${lang.code}.html`,
      `latest.json missing byLang href for ${lang.code}`
    );
    assert.equal(
      manifest.byLang[lang.code]?.overviewHref,
      `../archiv.html?lang=${lang.code}`,
      `latest.json missing byLang overviewHref for ${lang.code}`
    );
  }

  // 2. ausgaben/index.html anti-cache meta, ?lang= support, open-redirect guard, and valid inline JS
  const redirectHtml = fs.readFileSync(path.join(rootDir, 'ausgaben/index.html'), 'utf8');
  assert.match(redirectHtml, /<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" \/>/);
  assert.match(redirectHtml, /<meta http-equiv="Pragma" content="no-cache" \/>/);
  assert.match(redirectHtml, /<meta http-equiv="Expires" content="0" \/>/);
  assert.match(redirectHtml, /fetch\('latest\.json\?t='\s*\+\s*Date\.now\(\)/);
  assert.match(redirectHtml, /ausgabe-\\d\+\\\/thailand-aktuell-\(\?:de\|th\|en\|ru\|zh\|fr\|es\|it\)\\\.html/);
  const redirectScripts = [...redirectHtml.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  assert.ok(redirectScripts.length >= 1, 'ausgaben/index.html must contain redirect script');
  for (const m of redirectScripts) {
    assert.doesNotThrow(() => new vm.Script(m[1]), 'ausgaben/index.html inline script syntax error');
  }

  // 3. ausgaben/archiv.html anti-cache meta and sessionStorage-guarded live freshness check
  const archivHtml = fs.readFileSync(path.join(rootDir, 'ausgaben/archiv.html'), 'utf8');
  assert.match(archivHtml, /<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" \/>/);
  assert.match(archivHtml, /latest\.json\?t=/);
  assert.match(archivHtml, /sessionStorage/);
  for (const m of archivHtml.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) {
    assert.doesNotThrow(() => new vm.Script(m[1]), 'ausgaben/archiv.html inline script syntax error');
  }

  // 4. ausgaben/archive-nav.js valid JS and live ../latest.json?t= self-heal
  const archiveNavJs = fs.readFileSync(path.join(rootDir, 'ausgaben/archive-nav.js'), 'utf8');
  assert.doesNotThrow(() => new vm.Script(archiveNavJs), 'ausgaben/archive-nav.js syntax error');
  assert.match(archiveNavJs, /\.\.\/latest\.json\?t=/);
  assert.match(archiveNavJs, /cache:\s*'no-store'/);

  // 5. ausgaben/.htaccess and ausgaben/_headers
  const htaccessPath = path.join(rootDir, 'ausgaben/.htaccess');
  assert.ok(fs.existsSync(htaccessPath), 'Missing ausgaben/.htaccess');
  const htaccess = fs.readFileSync(htaccessPath, 'utf8');
  assert.match(htaccess, /<IfModule mod_headers\.c>/);
  assert.match(htaccess, /index\\\.html/);
  assert.match(htaccess, /archiv\\\.html/);
  assert.match(htaccess, /latest\\\.json/);
  assert.match(htaccess, /archive-nav\\\.js/);
  assert.match(htaccess, /no-cache, no-store, must-revalidate/);

  const headersPath = path.join(rootDir, 'ausgaben/_headers');
  assert.ok(fs.existsSync(headersPath), 'Missing ausgaben/_headers');
  const headers = fs.readFileSync(headersPath, 'utf8');
  for (const route of ['/index.html', '/archiv.html', '/latest.json', '/archive-nav.js']) {
    assert.ok(headers.includes(route), `ausgaben/_headers missing route ${route}`);
  }
  assert.match(headers, /Cache-Control:\s*no-cache, no-store, must-revalidate/);
});

test('interactive Thailand map renders accurate regions, pins, weather, and headlines across pure logic and all 7 static HTML editions', () => {
  // 1. Pin bounds & geometry sanity
  assert.equal(THAILAND_MAP_PINS.length, 7);
  for (const pin of THAILAND_MAP_PINS) {
    assert.ok(pin.x >= 50 && pin.x <= 330, `Pin ${pin.rubricId} x=${pin.x} out of viewBox safe bounds`);
    assert.ok(pin.y >= 40 && pin.y <= 520, `Pin ${pin.rubricId} y=${pin.y} out of viewBox safe bounds`);
  }

  // 2. Pure region builder & localization across all 7 languages
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const labels = THAILAND_MAP_UI_LABELS[lang.code];
    const shortLabels = THAILAND_MAP_SHORT_LABELS[lang.code];
    assert.ok(labels.toolbarButtonLabel.length > 0);
    assert.ok(labels.drawerHeading.length > 0);
    assert.ok(labels.andamanSeaLabel.length > 0);
    assert.ok(labels.gulfOfThailandLabel.length > 0);

    const regions = buildThailandMapRegions(edition);
    assert.equal(regions.length, 8, `${lang.code}: map must include all 8 rubrics`);
    const pinsCount = regions.filter((r) => r.pin !== null).length;
    assert.equal(pinsCount, 7, `${lang.code}: 7 regional rubrics must carry map pins`);
    assert.equal(regions.find((r) => r.rubricId === 'ueberregional')?.pin, null);

    for (const region of regions) {
      assert.ok(shortLabels[region.rubricId].length > 0);
      assert.equal(region.articles.length, 5, `${lang.code}/${region.rubricId}: expected 5 articles`);
      assert.ok(region.days.length >= 2, `${lang.code}/${region.rubricId}: expected multi-day weather forecast`);
      assert.ok(region.currentC >= 10 && region.currentC <= 45);
    }

    assert.equal(resolveMapRegion(regions, 'phuket').rubricId, 'phuket');
    assert.equal(resolveMapRegion(regions, 'invalid-region').rubricId, 'bangkok');
    assert.equal(resolveMapRegion(regions, null).rubricId, 'bangkok');

    // 3. Static HTML parity in all 8 editions
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-19/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-masthead-map-toggle="true"/, `${lang.code}: Missing masthead map toggle`);
    assert.match(html, /data-map-drawer-toggle="true"/, `${lang.code}: Missing toolbar map toggle`);
    assert.match(html, /data-thailand-map-drawer="true"/, `${lang.code}: Missing Thailand map drawer`);
    assert.match(html, /data-thailand-map-svg="true"/, `${lang.code}: Missing Thailand SVG map`);
    assert.equal(
      (html.match(/data-map-pin="/g) ?? []).length,
      7,
      `${lang.code}: Static HTML should render 7 regional SVG pins`
    );
    assert.equal(
      (html.match(/data-map-region-tab="/g) ?? []).length,
      8,
      `${lang.code}: Static HTML should render 8 rubric tabs`
    );
    assert.ok(html.includes(labels.drawerHeading), `${lang.code}: Missing localized map heading`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(
        () => new vm.Script(m[1]),
        `${lang.code}: Inline script syntax error after adding Thailand map`
      );
    }
  }
});

test('25. 60-Second Daily Briefing & continuous audio queue work across app logic, speech controller, and all 7 static HTML editions', () => {
  const rootDir = process.cwd();

  // 1. Briefing, speed control & waveform builders across all 8 languages
  assert.deepEqual([...BRIEFING_PLAYBACK_RATES], [0.75, 0.85, 1, 1.15, 1.3, 1.5, 2]);
  assert.equal(clampPlaybackRate(0.2), 0.5);
  assert.equal(clampPlaybackRate(3.4), 2);
  assert.equal(clampPlaybackRate(Number.NaN), 1);
  assert.equal(stepPlaybackRate(1, 1), 1.05);
  assert.equal(stepPlaybackRate(1, -1), 0.95);
  assert.equal(stepPlaybackRate(2, 1), 2);
  assert.equal(stepPlaybackRate(0.5, -1), 0.5);
  assert.equal(cycleNextPlaybackRate(1), 1.15);
  assert.equal(cycleNextPlaybackRate(1.5), 2);
  assert.equal(cycleNextPlaybackRate(2), 0.75);
  assert.equal(isPresetPlaybackRate(1.5), true);
  assert.equal(isPresetPlaybackRate(1.2), false);
  assert.equal(formatPlaybackRate(1), '1×');
  assert.equal(formatPlaybackRate(1.5), '1.5×');
  assert.equal(formatPlaybackRate(0.75), '0.75×');

  const waveBarsA = buildWaveformBars('bangkok-lead-1', WAVEFORM_BAR_COUNT);
  const waveBarsB = buildWaveformBars('bangkok-lead-1', WAVEFORM_BAR_COUNT);
  const miniBars = buildWaveformBars('bangkok-lead-1', MINI_WAVEFORM_BAR_COUNT);
  assert.equal(waveBarsA.length, 28);
  assert.equal(miniBars.length, 9);
  assert.deepEqual(waveBarsA, waveBarsB, 'Waveform bar profiles must be deterministic per track');
  for (const bar of waveBarsA) {
    assert.ok(bar.baseScale >= 0.2 && bar.baseScale <= 0.92);
    assert.ok(bar.minScale < bar.baseScale && bar.baseScale < bar.maxScale);
    assert.ok(bar.durationMs >= 540 && bar.durationMs <= 960);
  }
  assert.ok(
    computeEffectiveWaveDurationMs(700, 2) < computeEffectiveWaveDurationMs(700, 1) &&
      computeEffectiveWaveDurationMs(700, 1) < computeEffectiveWaveDurationMs(700, 0.75),
    'Waveform animation speed must scale inversely with playback rate'
  );
  assert.equal(computeWaveformProgressRatio(0, 4, 'idle'), 0);
  assert.ok(computeWaveformProgressRatio(1, 4, 'playing') > computeWaveformProgressRatio(0, 4, 'playing'));
  assert.equal(computeWaveformProgressRatio(0, 0, 'paused'), 0);

  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const labels = BRIEFING_UI_LABELS[lang.code];
    assert.ok(labels.drawerHeading.length > 0, `${lang.code}: Missing briefing drawerHeading`);
    assert.ok(labels.toolbarButtonLabel.length > 0, `${lang.code}: Missing briefing toolbarButtonLabel`);
    assert.ok(labels.decreaseSpeedLabel.length > 0, `${lang.code}: Missing decreaseSpeedLabel`);
    assert.ok(labels.increaseSpeedLabel.length > 0, `${lang.code}: Missing increaseSpeedLabel`);
    assert.ok(labels.cycleSpeedLabel.length > 0, `${lang.code}: Missing cycleSpeedLabel`);
    assert.ok(labels.speedResetLabel.length > 0, `${lang.code}: Missing speedResetLabel`);
    assert.ok(labels.waveformAriaLabel.length > 0, `${lang.code}: Missing waveformAriaLabel`);

    const briefingItems = buildDailyBriefingItems(edition);
    assert.equal(briefingItems.length, 8, `${lang.code}: Briefing must include 1 lead story per rubric (8 total)`);
    for (const item of briefingItems) {
      assert.ok(item.id.length > 0);
      assert.ok(item.anchorId.length > 0);
      assert.ok(item.headline.length > 5);
      assert.ok(item.summary.length > 10);
      assert.ok(item.briefingSpeechText.includes(item.rubricTitle));
      assert.ok(item.fullSpeechText.includes(item.headline));
      assert.equal(getSpeechTextForQueueMode(item, 'briefing'), item.briefingSpeechText);
      assert.equal(getSpeechTextForQueueMode(item, 'edition'), item.fullSpeechText);
    }

    const allItems = buildAllEditionAudioItems(edition);
    assert.equal(allItems.length, 40, `${lang.code}: Full edition queue should include all 40 articles`);

    const briefingQueue = buildAudioQueueForMode(edition, 'briefing', []);
    assert.equal(briefingQueue.length, 8);
    assert.ok(estimateQueueMinutes(briefingQueue, 'briefing') >= 1);

    const emptyBookmarkQueue = buildAudioQueueForMode(edition, 'bookmarks', []);
    assert.equal(emptyBookmarkQueue.length, 0);

    const pickedIds = [allItems[12].id, allItems[3].id, 'non-existent-id'];
    const bookmarkQueue = buildAudioQueueForMode(edition, 'bookmarks', pickedIds);
    assert.equal(bookmarkQueue.length, 2, `${lang.code}: Bookmark queue preserves existing saved articles`);
    assert.equal(bookmarkQueue[0].id, pickedIds[0]);
    assert.equal(bookmarkQueue[1].id, pickedIds[1]);

    const editionQueue = buildAudioQueueForMode(edition, 'edition', []);
    assert.equal(editionQueue.length, 40);
    assert.ok(estimateQueueMinutes(editionQueue, 'edition') > estimateQueueMinutes(briefingQueue, 'briefing'));
  }

  // 2. Speech controller continuous queue playback, auto-advance, next/prev, rate, and single-article handoff
  const spoken: SpeechSynthesisUtteranceLike[] = [];
  let cancelCount = 0;
  let pauseCount = 0;
  let resumeCount = 0;
  const fakeSynth: SpeechSynthesisLike = {
    speaking: false,
    paused: false,
    getVoices: () => [{ lang: 'de-DE', name: 'Google Deutsch', localService: true }],
    speak(utterance) {
      spoken.push(utterance);
      fakeSynth.speaking = true;
      fakeSynth.paused = false;
    },
    cancel() {
      cancelCount += 1;
      fakeSynth.speaking = false;
      fakeSynth.paused = false;
    },
    pause() {
      pauseCount += 1;
      fakeSynth.paused = true;
    },
    resume() {
      resumeCount += 1;
      fakeSynth.paused = false;
    },
  };
  const createUtterance = (text: string): SpeechSynthesisUtteranceLike => ({
    text,
    lang: '',
    rate: 1,
    pitch: 1,
    voice: null,
    onend: null,
    onerror: null,
  });

  const controller = createArticleSpeechController({
    getSynthesis: () => fakeSynth,
    createUtterance,
  });

  const sampleTracks = [
    { id: 'track-1', text: 'Erste Meldung aus Bangkok.' },
    { id: 'track-2', text: 'Zweite Meldung aus Phuket.' },
    { id: 'track-3', text: 'Dritte Meldung aus Chiang Mai.' },
  ];

  controller.playQueue(sampleTracks, 0, 'de', 'briefing');
  assert.equal(controller.getState().queueActive, true);
  assert.equal(controller.getState().queueMode, 'briefing');
  assert.equal(controller.getState().queueIndex, 0);
  assert.equal(controller.getState().queueTotal, 3);
  assert.equal(controller.getState().activeArticleId, 'track-1');
  assert.equal(controller.getState().status, 'playing');
  assert.equal(spoken.length, 1);

  // Auto-advance from track 1 to track 2 when final chunk finishes
  spoken[0].onend?.();
  assert.equal(controller.getState().queueIndex, 1);
  assert.equal(controller.getState().activeArticleId, 'track-2');
  assert.equal(controller.getState().status, 'playing');
  assert.equal(spoken.length, 2);

  // Explicit nextTrack -> track 3, then prevTrack -> track 2
  controller.nextTrack();
  assert.equal(controller.getState().queueIndex, 2);
  assert.equal(controller.getState().activeArticleId, 'track-3');
  controller.prevTrack();
  assert.equal(controller.getState().queueIndex, 1);
  assert.equal(controller.getState().activeArticleId, 'track-2');

  // Playback speed change applies immediately to restarted utterance
  controller.setRate(1.3);
  assert.equal(controller.getState().rate, 1.3);
  assert.equal(spoken[spoken.length - 1].rate, 1.3);

  // Pause & resume via togglePlayPause
  controller.togglePlayPause();
  assert.equal(controller.getState().status, 'paused');
  assert.equal(pauseCount, 1);
  controller.togglePlayPause();
  assert.equal(controller.getState().status, 'playing');
  assert.equal(resumeCount, 1);

  // Advance to last track and complete queue -> cleanly returns to idle
  controller.nextTrack();
  assert.equal(controller.getState().queueIndex, 2);
  spoken[spoken.length - 1].onend?.();
  assert.equal(controller.getState().status, 'idle');
  assert.equal(controller.getState().queueActive, false);
  assert.equal(controller.getState().activeArticleId, null);
  assert.equal(controller.getState().rate, 1.3);

  // Single-article playback exits active queue while preserving rate
  controller.playQueue(sampleTracks, 0, 'de', 'edition');
  assert.equal(controller.getState().queueActive, true);
  controller.toggleArticle('solo-article', 'Einzelner Artikel im Direktmodus.', 'de');
  assert.equal(controller.getState().queueActive, false);
  assert.equal(controller.getState().activeArticleId, 'solo-article');
  assert.equal(controller.getState().rate, 1.3);
  assert.ok(cancelCount >= 3);

  // Custom initialRate option is respected & clamped by speech controller
  const preRated = createArticleSpeechController({
    getSynthesis: () => fakeSynth,
    createUtterance,
    initialRate: 1.5,
  });
  assert.equal(preRated.getState().rate, 1.5);

  // 3. Parity check across all 8 static HTML editions (Issue 20)
  for (const lang of LANGUAGES) {
    const labels = BRIEFING_UI_LABELS[lang.code];
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-20/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-briefing-drawer-toggle="true"/, `${lang.code}: Missing briefing toolbar toggle`);
    assert.match(html, /data-briefing-drawer="true"/, `${lang.code}: Missing briefing drawer`);
    assert.match(html, /data-briefing-mini-bar="true"/, `${lang.code}: Missing collapsed Now-Playing mini-bar`);
    assert.match(html, /data-briefing-waveform="true"/, `${lang.code}: Missing main audio briefing waveform`);
    assert.match(html, /data-briefing-mini-waveform="true"/, `${lang.code}: Missing collapsed mini-bar waveform`);
    assert.match(html, /data-briefing-rate-decrease="true"/, `${lang.code}: Missing speed decrease button`);
    assert.match(html, /data-briefing-rate-increase="true"/, `${lang.code}: Missing speed increase button`);
    assert.match(html, /data-briefing-rate-reset="true"/, `${lang.code}: Missing speed reset button`);
    assert.match(html, /data-briefing-mini-rate="true"/, `${lang.code}: Missing mini-bar speed cycle button`);
    assert.equal(
      (html.match(/data-briefing-item="/g) ?? []).length,
      8,
      `${lang.code}: Static HTML should render 8 briefing digest items`
    );
    assert.equal(
      (html.match(/data-briefing-tab="/g) ?? []).length,
      3,
      `${lang.code}: Static HTML should render 3 queue mode tabs`
    );
    assert.equal(
      (html.match(/data-briefing-rate="/g) ?? []).length,
      7,
      `${lang.code}: Static HTML should render 7 playback speed preset buttons`
    );
    const escapedHeading = labels.drawerHeading.replace(/&/g, '&amp;');
    assert.ok(html.includes(escapedHeading), `${lang.code}: Missing localized briefing drawerHeading`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(
        () => new vm.Script(m[1]),
        `${lang.code}: Inline script syntax error after updating Audio Briefing`
      );
    }
  }
});

test('Focus Reader mode and reading progress logic work across all 7 languages and stay in 1:1 parity with all 7 static HTML editions', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. All 7 languages have complete Focus Reader UI labels
  for (const lang of LANGUAGES) {
    const labels = FOCUS_READER_UI_LABELS[lang.code];
    assert.ok(labels.openFocusButtonLabel.length > 0, `${lang.code}: missing openFocusButtonLabel`);
    assert.ok(labels.readBadgeLabel.length > 0, `${lang.code}: missing readBadgeLabel`);
    assert.ok(labels.modalAriaLabel.length > 0, `${lang.code}: missing modalAriaLabel`);
    assert.ok(labels.toolbarProgressLabel(3, 40).includes('3'), `${lang.code}: toolbarProgressLabel missing read count`);
    assert.ok(labels.toolbarProgressLabel(3, 40).includes('40'), `${lang.code}: toolbarProgressLabel missing total`);
    assert.ok(labels.articleCounterLabel(1, 40).includes('1'), `${lang.code}: articleCounterLabel missing index`);
    assert.ok(labels.articleCounterLabel(1, 40).includes('40'), `${lang.code}: articleCounterLabel missing total`);
  }

  // 2. Flat 40-article sequence and Prev/Next adjacency boundaries
  const seq = buildFocusArticleSequence(EDITIONS.de);
  assert.equal(seq.length, 40, 'Focus sequence must flatten all 40 articles');
  assert.equal(seq[0].index, 0);
  assert.equal(seq[39].index, 39);

  const atStart = resolveAdjacentFocusArticles(seq, seq[0].article.id);
  assert.equal(atStart.current?.article.id, seq[0].article.id);
  assert.equal(atStart.prev, null);
  assert.equal(atStart.next?.article.id, seq[1].article.id);

  const atMid = resolveAdjacentFocusArticles(seq, seq[10].article.id);
  assert.equal(atMid.prev?.article.id, seq[9].article.id);
  assert.equal(atMid.next?.article.id, seq[11].article.id);

  const atEnd = resolveAdjacentFocusArticles(seq, seq[39].article.id);
  assert.equal(atEnd.prev?.article.id, seq[38].article.id);
  assert.equal(atEnd.next, null);

  // 3. Read/Unread state transitions, progress stats, and next-unread finder
  const allIds = seq.map((item) => item.article.id);
  let readList: string[] = [];
  readList = markArticleReadId(readList, allIds[0]);
  readList = markArticleReadId(readList, allIds[0]); // idempotent
  assert.deepEqual(readList, [allIds[0]]);

  readList = markArticleReadId(readList, allIds[1]);
  assert.deepEqual(readList, [allIds[0], allIds[1]]);
  assert.equal(findFirstUnreadArticleId(seq, readList), allIds[2]);

  const stats = calculateReadingProgress(readList, allIds);
  assert.equal(stats.readCount, 2);
  assert.equal(stats.totalCount, 40);
  assert.equal(stats.percent, 5);

  readList = toggleArticleReadId(readList, allIds[0]); // unread again
  assert.deepEqual(readList, [allIds[1]]);
  assert.equal(findFirstUnreadArticleId(seq, readList), allIds[0]);

  const allStats = calculateReadingProgress(allIds, allIds);
  assert.equal(allStats.percent, 100);
  assert.equal(allStats.readCount, 40);
  assert.equal(findFirstUnreadArticleId(seq, allIds), allIds[0], 'Falls back to first article when all read');

  // 4. Per-issue persistence and malformed JSON resilience
  const mem = new Map<string, string>();
  const mockStorage: Pick<Storage, 'getItem' | 'setItem'> = {
    getItem: (k) => mem.get(k) ?? null,
    setItem: (k, v) => {
      mem.set(k, v);
    },
  };
  saveReadArticlesForIssue('ausgabe-9', [allIds[0], allIds[2], allIds[0]], mockStorage);
  saveReadArticlesForIssue('ausgabe-8', ['old-art-1'], mockStorage);
  assert.deepEqual(loadReadArticlesForIssue('ausgabe-9', mockStorage), [allIds[0], allIds[2]]);
  assert.deepEqual(getIssueReadArticles(parseReadArticlesMap(mem.get(READ_ARTICLES_STORAGE_KEY)), 'ausgabe-8'), ['old-art-1']);

  mem.set(READ_ARTICLES_STORAGE_KEY, '{invalid-json');
  assert.deepEqual(loadReadArticlesForIssue('ausgabe-9', mockStorage), []);

  // 5. Parity across all 8 static HTML editions
  for (const lang of LANGUAGES) {
    const labels = FOCUS_READER_UI_LABELS[lang.code];
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-19/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-focus-progress-btn="true"/, `${lang.code}: Missing toolbar focus progress button`);
    assert.match(html, /data-focus-reader-modal="true"/, `${lang.code}: Missing focus reader modal`);
    assert.equal(
      (html.match(/data-focus-open-btn="/g) ?? []).length,
      40,
      `${lang.code}: Static HTML should render 40 article Focus buttons`
    );
    assert.equal(
      (html.match(/data-read-badge-btn="/g) ?? []).length,
      40,
      `${lang.code}: Static HTML should render 40 article Read badge buttons`
    );
    assert.ok(html.includes(labels.openFocusButtonLabel), `${lang.code}: Missing localized Focus button label`);
    assert.ok(html.includes(labels.modalAriaLabel), `${lang.code}: Missing localized Focus modal aria-label`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(
        () => new vm.Script(m[1]),
        `${lang.code}: Inline script syntax error after adding Focus Reader`
      );
    }
  }
});

test('27. Hybrid standalone article pages (280 files) and Nano Banana 3 prompts for all 40 articles work across SEO, Sitemap, ZIP, and static HTML', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. All 40 articles have unique MediaSlotIds and bespoke English Nano Banana 3 prompts
  const flattenedDe = flattenEditionArticles(EDITIONS.de);
  assert.equal(flattenedDe.length, 40, 'German edition must have 40 flattened articles');
  const slotIds = new Set<string>();
  for (const item of flattenedDe) {
    const slotId = getEffectivePhotoSlotId(item.article);
    assert.ok(slotId && slotId.startsWith('photo_'), `Invalid slotId for ${item.article.id}: ${slotId}`);
    assert.ok(!slotIds.has(slotId), `Duplicate MediaSlotId detected: ${slotId}`);
    slotIds.add(slotId);

    const prompt = NANO_BANANA_PROMPTS[slotId];
    assert.ok(
      typeof prompt === 'string' && prompt.trim().length >= 40,
      `Missing or too-short English Nano Banana 3 prompt for ${item.article.id} (${slotId})`
    );
  }
  assert.equal(slotIds.size, 40, 'Expected 40 distinct article photo slot IDs');

  // 2. Smart SEO image fallback order: own photo -> rubric lead photo -> edition lead photo -> cartoon
  const firstRubric = EDITIONS.de.rubrics[0];
  const leadArt = firstRubric.articles[0];
  const secondaryArt = firstRubric.articles[2];
  const leadSlot = getEffectivePhotoSlotId(leadArt);
  const secondarySlot = getEffectivePhotoSlotId(secondaryArt);
  assert.ok(leadSlot && secondarySlot, 'Lead and secondary articles must resolve to valid MediaSlotIds');
  assert.equal(
    resolveArticleSeoImagePath(secondaryArt, firstRubric.articles, {
      [secondarySlot]: 'img/own.jpg',
      [leadSlot]: 'img/lead.jpg',
    }),
    'img/own.jpg'
  );
  assert.equal(
    resolveArticleSeoImagePath(secondaryArt, firstRubric.articles, {
      [leadSlot]: 'img/lead.jpg',
    }),
    'img/lead.jpg'
  );
  assert.equal(
    resolveArticleSeoImagePath(secondaryArt, firstRubric.articles, {}),
    'img/cartoon.jpg'
  );

  // 3. All 7 languages have complete standalone article UI labels
  for (const lang of LANGUAGES) {
    const ui = ARTICLE_PAGE_UI_LABELS[lang.code];
    assert.ok(ui.articlePageLinkLabel.length > 0, `${lang.code}: missing articlePageLinkLabel`);
    assert.ok(ui.backToEditionLabel(13).includes('13'), `${lang.code}: invalid backToEditionLabel`);
    assert.ok(ui.readFullEditionCta(13).includes('13'), `${lang.code}: invalid readFullEditionCta`);
    assert.ok(ui.moreInRubricHeading('BANGKOK').includes('BANGKOK'), `${lang.code}: invalid moreInRubricHeading`);
    assert.ok(ui.prevArticleLabel.length > 0, `${lang.code}: missing prevArticleLabel`);
    assert.ok(ui.nextArticleLabel.length > 0, `${lang.code}: missing nextArticleLabel`);
  }

  // 4. All 320 standalone article HTML files exist on disk in ausgaben/ausgabe-21/artikel/
  const articleDir = path.join(rootDir, 'ausgaben/ausgabe-21', ARTICLE_PAGES_DIR);
  assert.ok(fs.existsSync(articleDir), 'Missing ausgaben/ausgabe-21/artikel/ directory');
  const diskFiles = fs.readdirSync(articleDir).filter((f) => f.endsWith('.html'));
  assert.equal(diskFiles.length, 320, `Expected 320 standalone article HTML files, found ${diskFiles.length}`);

  // 5. Inspect representative pages (lead with own photo + secondary without own photo) across all 8 languages
  const sampleIndices = [0, 2, 5, 39];
  for (const idx of sampleIndices) {
    const deItem = flattenedDe[idx];
    const articleId = deItem.article.id;

    for (const lang of LANGUAGES) {
      const filename = getArticlePageFilename(articleId, lang.code, deItem.article.headline);
      const filePath = path.join(articleDir, filename);
      assert.ok(fs.existsSync(filePath), `Missing standalone article file ${filename}`);
      const html = fs.readFileSync(filePath, 'utf8');
      const expectedCanonical = getArticlePublicHttpsUrl(articleId, lang.code, 'ausgabe-21');

      assert.ok(
        html.includes(`<link rel="canonical" href="${expectedCanonical}" />`),
        `${filename}: Missing self-referencing canonical ${expectedCanonical}`
      );
      assert.match(html, /<meta property="og:type" content="article" \/>/, `${filename}: og:type must be article`);
      assert.match(
        html,
        /<meta property="og:image" content="https:\/\/trindo\.de\/[^"]+" \/>/,
        `${filename}: og:image must be absolute HTTPS URL`
      );
      assert.doesNotMatch(html, /http:\/\/trindo\.de/i, `${filename}: Mixed-content http://trindo.de URL found`);
      assert.doesNotMatch(html, /Nano Banana 3/i, `${filename}: Unfilled Nano Banana 3 prompt leaked into live article HTML`);
      assert.doesNotMatch(html, /Bild-Platzhalter/i, `${filename}: Editorial photo placeholder leaked into live article HTML`);

      // All 8 hreflang links + x-default point to the exact same article in each language
      assert.match(getArticleBaseSlug(articleId, deItem.article.headline), /^[a-z0-9-]+$/);
      for (const altLang of LANGUAGES) {
        const altUrl = getArticlePublicHttpsUrl(articleId, altLang.code, 'ausgabe-21');
        assert.ok(
          html.includes(`<link rel="alternate" hreflang="${altLang.htmlLang}" href="${altUrl}" />`),
          `${filename}: Missing hreflang="${altLang.htmlLang}" alternate`
        );
      }
      assert.ok(
        html.includes(
          `<link rel="alternate" hreflang="x-default" href="${getArticlePublicHttpsUrl(articleId, 'de', 'ausgabe-21')}" />`
        ),
        `${filename}: Missing hreflang="x-default"`
      );

      // Schema.org JSON-LD NewsArticle + BreadcrumbList
      assert.match(html, /"@type":\s*"NewsArticle"/, `${filename}: Missing NewsArticle JSON-LD`);
      assert.match(html, /"@type":\s*"BreadcrumbList"/, `${filename}: Missing BreadcrumbList JSON-LD`);

      // Legal & consent compliance
      assert.ok(
        html.includes('Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft.'),
        `${filename}: Missing required Impressum AI notice`
      );
      assert.match(html, /id="consent-banner"/, `${filename}: Missing DSGVO/TDDDG consent banner`);
      assert.doesNotMatch(
        html,
        /class="print-btn"|window\.print\(\)/,
        `${filename}: Standalone article page must not contain Print/PDF button`
      );

      // Inline scripts compile cleanly
      for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
        assert.doesNotThrow(() => new vm.Script(m[1]), `${filename}: Inline script syntax error`);
      }
    }
  }

  // 6. Sitemap includes standalone article URLs with hreflang alternates across all 8 languages
  const diskSitemap = fs.readFileSync(path.join(rootDir, 'ausgaben/sitemap.xml'), 'utf8');
  const firstArticleId = flattenedDe[0].article.id;
  for (const lang of LANGUAGES) {
    const locUrl = getArticlePublicHttpsUrl(firstArticleId, lang.code, 'ausgabe-21');
    assert.ok(diskSitemap.includes(`<loc>${locUrl}</loc>`), `ausgaben/sitemap.xml missing standalone article URL ${locUrl}`);
  }

  // 7. Full edition HTML links cleanly to all 40 standalone article pages
  for (const lang of LANGUAGES) {
    const editionHtml = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.equal(
      (editionHtml.match(/data-article-page-link="true"/g) ?? []).length,
      40,
      `${lang.code}: Expected 40 standalone article permalink links in full edition HTML`
    );
  }

  // 8. ZIP web package bundles all 320 standalone article HTML pages
  const { zip } = buildWebPackageZip({}, '', { flags: {} });
  const zipArticleFiles = Object.keys(zip.files).filter(
    (name) => name.startsWith(`${ARTICLE_PAGES_DIR}/`) && name.endsWith('.html')
  );
  assert.equal(zipArticleFiles.length, 320, `ZIP should bundle 320 standalone article pages, found ${zipArticleFiles.length}`);
});

test('28. Zero third-party connections on initial load: fonts are self-hosted locally and no external fonts/scripts/media load before consent', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. Self-hosted font files exist in public/fonts/ and ausgaben/fonts/ without external URLs
  for (const dir of [path.join(rootDir, 'public/fonts'), path.join(rootDir, 'ausgaben/fonts')]) {
    const cssPath = path.join(dir, 'fonts.css');
    assert.ok(fs.existsSync(cssPath), `Missing self-hosted ${cssPath}`);
    const css = fs.readFileSync(cssPath, 'utf8');
    assert.doesNotMatch(css, /https?:\/\//i, `${cssPath} must not reference external font URLs`);
    const woffRefs = [...css.matchAll(/url\(\.\/([a-z0-9._-]+\.woff2)\)/gi)].map((m) => m[1]);
    assert.ok(woffRefs.length >= 10, `Expected local .woff2 font rules in ${cssPath}`);
    for (const f of woffRefs) {
      assert.ok(fs.existsSync(path.join(dir, f)), `Missing self-hosted font binary ${path.join(dir, f)}`);
    }
  }

  // 2. index.html, archiv.html, all 8 Issue 21 editions, and sample standalone articles contain ZERO Google Fonts or external subresources
  const filesToAudit = [
    path.join(rootDir, 'index.html'),
    path.join(rootDir, 'ausgaben/archiv.html'),
    ...LANGUAGES.map((l) => path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${l.code}.html`)),
  ];
  const articleDir = path.join(rootDir, 'ausgaben/ausgabe-21', ARTICLE_PAGES_DIR);
  const sampleArticles = fs
    .readdirSync(articleDir)
    .filter((f) => f.endsWith('.html'))
    .slice(0, 14)
    .map((f) => path.join(articleDir, f));
  filesToAudit.push(...sampleArticles);

  for (const filePath of filesToAudit) {
    const html = fs.readFileSync(filePath, 'utf8');
    const rel = path.relative(rootDir, filePath);
    assert.doesNotMatch(html, /fonts\.googleapis\.com/i, `${rel}: External fonts.googleapis.com reference found`);
    assert.doesNotMatch(html, /fonts\.gstatic\.com/i, `${rel}: External fonts.gstatic.com reference found`);
    assert.doesNotMatch(html, /<iframe\b[^>]+src=["']https?:\/\//i, `${rel}: Ungated external <iframe> found`);
    assert.doesNotMatch(html, /<script\b[^>]+src=["']https?:\/\//i, `${rel}: External <script src> found`);
    assert.doesNotMatch(html, /<img\b[^>]+src=["']https?:\/\//i, `${rel}: External <img src> found`);
  }
});

test('29. PWA offline assets, Thailand Service Box, Daily Quiz, Subscribe/RSS Box, and strict GDPR AdSense gating work 1:1 across all 7 languages, static editions, and article pages', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. All 7 languages have complete Service Box, Daily Quiz, Subscribe/RSS, PWA, Live Preview, and AdSense UI copy
  const issueArticleIds = new Set(EDITIONS.de.rubrics.flatMap((r) => r.articles.map((a) => a.id)));
  for (const lang of LANGUAGES) {
    const code = lang.code;
    const svc = THAILAND_SERVICE_BOX[code];
    assert.ok(svc.heading.length > 0 && svc.holidays.length >= 2 && svc.visa.length >= 2 && svc.emergency.length >= 3, `${code}: incomplete Thailand Service Box`);
    assert.match(svc.visa[0].label, /30/, `${code}: visa exemption must reflect current 30-day rule (since 15 Sept 2026)`);
    assert.doesNotMatch(svc.visa[0].label, /60/, `${code}: visa exemption label must not advertise revoked 60-day stay`);
    for (const num of svc.emergency) {
      assert.ok(num.tel && /^\+?\d+$/.test(num.tel), `${code}: invalid tel ${num.tel}`);
    }

    const quiz = DAILY_QUIZ_DATA[code];
    assert.equal(quiz.questions.length, 5, `${code}: expected 5 Daily Quiz questions`);
    for (const q of quiz.questions) {
      assert.equal(q.options.length, 3, `${code}/${q.id}: expected 3 quiz options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 3, `${code}/${q.id}: invalid correctIndex`);
      assert.ok(issueArticleIds.has(q.articleId), `${code}/${q.id}: articleId ${q.articleId} not found in Issue 12`);
      assert.ok(q.explanation.length > 10, `${code}/${q.id}: missing explanation`);
    }

    const sub = SUBSCRIBE_RSS_COPY[code];
    assert.ok(sub.heading.length > 0 && sub.rssButtonLabel.length > 0 && sub.copyRssLabel.length > 0, `${code}: incomplete Subscribe/RSS copy`);
    assert.equal(buildRssFeedPublicUrl(code), `https://trindo.de/feed-${code}.xml`);
    assert.match(buildSubscribeMailtoUrl(code), /^mailto:stephan@trindo\.de\?subject=/);

    assert.ok(PWA_UI_LABELS[code].installButton.length > 0 && PWA_UI_LABELS[code].offlineBanner.length > 0, `${code}: incomplete PWA copy`);
    assert.ok(LIVE_PREVIEW_LABELS[code].toggleToLiveLabel.length > 0 && LIVE_PREVIEW_LABELS[code].toggleToEditorLabel.length > 0, `${code}: incomplete Live Preview copy`);
    assert.ok(ADSENSE_UI_COPY[code].adBadge.length > 0 && ADSENSE_UI_COPY[code].consentBlockedText.length > 0, `${code}: incomplete AdSense copy`);
  }

  // 2. Strict GDPR/TDDDG AdSense gating logic
  assert.equal(isValidAdSensePublisherId(''), false);
  assert.equal(isValidAdSensePublisherId('ca-pub-12345'), false);
  assert.equal(isValidAdSensePublisherId('ca-pub-1234567890123456'), true);
  const validCfg = {
    publisherId: 'ca-pub-1234567890123456',
    slots: { editionMid: '1234567890', editionBottom: '2345678901', articleMid: '3456789012' },
  };
  assert.equal(shouldLoadAdSense(null, 'editionMid', validCfg), false, 'Must NEVER load AdSense without consent');
  assert.equal(shouldLoadAdSense(createConsentChoice('custom', { externalMedia: true, analyticsAds: false }), 'editionMid', validCfg), false, 'Must NEVER load AdSense when analyticsAds is false');
  assert.equal(shouldLoadAdSense(createConsentChoice('all'), 'editionMid', ADSENSE_CONFIG), false, 'Default empty publisherId must NOT trigger AdSense script');
  assert.equal(shouldLoadAdSense(createConsentChoice('all'), 'editionMid', validCfg), true, 'Valid config + explicit analyticsAds consent should allow AdSense');

  // 3. Quiz grading & storage persistence
  const deQuestions = DAILY_QUIZ_DATA.de.questions;
  const mockStoreData: Record<string, string> = {};
  const mockStorage = {
    getItem: (k: string) => mockStoreData[k] ?? null,
    setItem: (k: string, v: string) => {
      mockStoreData[k] = v;
    },
    removeItem: (k: string) => {
      delete mockStoreData[k];
    },
  };
  const sampleAnswers = {
    [deQuestions[0].id]: deQuestions[0].correctIndex,
    [deQuestions[1].id]: (deQuestions[1].correctIndex + 1) % 3,
  };
  saveQuizAnswers('ausgabe-19', sampleAnswers, mockStorage);
  const loaded = loadQuizAnswers('ausgabe-19', mockStorage);
  assert.deepEqual(loaded, sampleAnswers);
  const graded = gradeQuizAnswers(deQuestions, loaded);
  assert.equal(graded.total, 5);
  assert.equal(graded.answered, 2);
  assert.equal(graded.correct, 1);
  assert.equal(graded.completed, false);

  // 4. PWA files exist in both public/ and ausgaben/ with valid PNG headers, manifest schema, and SW syntax
  const pngFiles = ['apple-touch-icon.png', 'pwa-192x192.png', 'pwa-512x512.png', 'pwa-maskable-512x512.png'];
  for (const dir of [path.join(rootDir, 'public'), path.join(rootDir, 'ausgaben')]) {
    const manifestPath = path.join(dir, 'manifest.webmanifest');
    assert.ok(fs.existsSync(manifestPath), `Missing ${manifestPath}`);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert.ok(typeof manifest.id === 'string' && manifest.id.length > 0, 'manifest.id required');
    assert.ok(typeof manifest.short_name === 'string' && manifest.short_name.length <= 12, 'manifest.short_name should be <= 12 chars');
    assert.equal(manifest.display, 'standalone');
    assert.ok(Array.isArray(manifest.icons) && manifest.icons.some((i: { sizes: string; purpose?: string }) => i.sizes === '192x192'));
    assert.ok(manifest.icons.some((i: { sizes: string; purpose?: string }) => i.sizes === '512x512' && i.purpose === 'any'));
    assert.ok(manifest.icons.some((i: { sizes: string; purpose?: string }) => i.sizes === '512x512' && i.purpose === 'maskable'));

    const swPath = path.join(dir, 'sw.js');
    assert.ok(fs.existsSync(swPath), `Missing ${swPath}`);
    const swCode = fs.readFileSync(swPath, 'utf8');
    assert.doesNotThrow(() => new vm.Script(swCode), `${swPath}: syntax error`);
    assert.ok(fs.existsSync(path.join(dir, 'icon.svg')), `Missing ${path.join(dir, 'icon.svg')}`);

    for (const png of pngFiles) {
      const p = path.join(dir, png);
      assert.ok(fs.existsSync(p), `Missing ${p}`);
      const bytes = fs.readFileSync(p);
      assert.ok(bytes.length > 200, `${p}: PNG unexpectedly tiny`);
      assert.equal(bytes[0], 0x89, `${p}: invalid PNG header`);
      assert.equal(bytes[1], 0x50, `${p}: invalid PNG header`);
      assert.equal(bytes[2], 0x4e, `${p}: invalid PNG header`);
      assert.equal(bytes[3], 0x47, `${p}: invalid PNG header`);
    }
  }

  // 5. All 7 static editions and sample standalone article pages render all new sections cleanly with zero third-party script tags
  const articleDir = path.join(rootDir, 'ausgaben/ausgabe-19', ARTICLE_PAGES_DIR);
  const sampleArticleFiles = fs.readdirSync(articleDir).filter((f) => f.endsWith('.html')).slice(0, 7);
  const targets = [
    ...LANGUAGES.map((l) => ({
      label: `edition-${l.code}`,
      html: fs.readFileSync(path.join(rootDir, `ausgaben/ausgabe-19/thailand-aktuell-${l.code}.html`), 'utf8'),
      expectedManifest: 'href="../manifest.webmanifest"',
    })),
    ...sampleArticleFiles.map((f) => ({
      label: `article-${f}`,
      html: fs.readFileSync(path.join(articleDir, f), 'utf8'),
      expectedManifest: 'href="../../manifest.webmanifest"',
    })),
  ];

  for (const t of targets) {
    assert.ok(t.html.includes(t.expectedManifest), `${t.label}: missing PWA manifest link`);
    assert.match(t.html, /data-testid="pwa-install-button"/, `${t.label}: missing PWA install button`);
    assert.match(t.html, /data-testid="thailand-service-box"/, `${t.label}: missing Thailand Service Box`);
    assert.match(t.html, /data-testid="daily-quiz-section"/, `${t.label}: missing Daily Quiz section`);
    assert.match(t.html, /data-testid="subscribe-rss-box"/, `${t.label}: missing Subscribe/RSS box`);
    assert.match(t.html, /data-ta-ad-slot="/, `${t.label}: missing GDPR AdSense slot container`);
    assert.doesNotMatch(t.html, /<script\b[^>]+pagead2\.googlesyndication\.com/i, `${t.label}: AdSense script tag must NOT be statically embedded`);
    for (const m of t.html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(() => new vm.Script(m[1]), `${t.label}: inline script syntax error`);
    }
  }
});

test('THAILAND AKTUELL logo emblem & illustrated 4-platform PWA installation assistant are synced 1:1 across all 7 languages and static outputs', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. Platform detection across iPhone, iPad, Android, macOS, Windows
  assert.equal(detectPwaPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15'), 'ios');
  assert.equal(detectPwaPlatform('Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)'), 'ios');
  assert.equal(detectPwaPlatform('Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/130.0'), 'android');
  assert.equal(detectPwaPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 Safari/605.1.15'), 'mac');
  assert.equal(detectPwaPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0'), 'windows');
  assert.equal(detectPwaPlatform('', 'MacIntel'), 'mac');

  // 2. 7-language × 4-platform × 3-step copy & zero-external-URL SVG diagrams
  for (const lang of LANGUAGES) {
    const data = PWA_INSTALL_WIZARD_DATA[lang.code];
    assert.ok(data, `${lang.code}: missing PWA_INSTALL_WIZARD_DATA`);
    assert.ok(data.modalTitle.length > 5 && data.directInstallCta.length > 3 && data.subscribeBoxButtonLabel.length > 3);
    for (const platform of PWA_PLATFORMS) {
      const guide = data.platforms[platform];
      assert.ok(guide.tabLabel.length > 0 && guide.browserHint.length > 0, `${lang.code}/${platform}: missing labels`);
      assert.equal(guide.steps.length, 3, `${lang.code}/${platform}: expected 3 illustrated steps`);
      guide.steps.forEach((step, idx) => {
        assert.ok(step.title.length > 3 && step.description.length > 12 && step.callout.length > 1);
        const svg = renderPwaStepIllustrationSvg(platform, idx as 0 | 1 | 2, 'img/logo-emblem.png', step.callout);
        assert.match(svg, /^<svg\b[^>]+viewBox="0 0 280 156"/);
        assert.doesNotMatch(svg, /(?:href|src)=["']https?:\/\//i, `${lang.code}/${platform}/${idx}: SVG must contain zero external URLs`);
      });
    }
  }

  // 3. Real PNG logo emblem & favicon exist on disk with valid PNG magic bytes
  const expectedPngPaths = [
    'public/img/logo-emblem.png',
    'img/logo-emblem.png',
    'ausgaben/ausgabe-20/img/logo-emblem.png',
    'public/favicon.png',
    'ausgaben/favicon.png',
  ];
  for (const rel of expectedPngPaths) {
    const abs = path.join(rootDir, rel);
    assert.ok(fs.existsSync(abs), `Missing emblem/favicon asset: ${rel}`);
    const bytes = fs.readFileSync(abs);
    assert.ok(bytes.length > 1000, `${rel}: PNG unexpectedly small (${bytes.length} B)`);
    assert.equal(bytes[0], 0x89, `${rel}: invalid PNG header`);
    assert.equal(bytes[1], 0x50, `${rel}: invalid PNG header`);
    assert.equal(bytes[2], 0x4e, `${rel}: invalid PNG header`);
    assert.equal(bytes[3], 0x47, `${rel}: invalid PNG header`);
  }

  // 4. All 8 static editions & sample standalone article pages render the masthead emblem and 4-platform illustrated wizard
  const articleDir = path.join(rootDir, 'ausgaben/ausgabe-20', ARTICLE_PAGES_DIR);
  const sampleArticleFiles = fs.readdirSync(articleDir).filter((f) => f.endsWith('.html')).slice(0, 7);
  const pages = [
    ...LANGUAGES.map((l) => ({
      label: `edition-${l.code}`,
      html: fs.readFileSync(path.join(rootDir, `ausgaben/ausgabe-20/thailand-aktuell-${l.code}.html`), 'utf8'),
      expectedLogo: 'img/logo-emblem.png',
      expectedFavicon: 'href="../favicon.png"',
    })),
    ...sampleArticleFiles.map((f) => ({
      label: `article-${f}`,
      html: fs.readFileSync(path.join(articleDir, f), 'utf8'),
      expectedLogo: '../img/logo-emblem.png',
      expectedFavicon: 'href="../../favicon.png"',
    })),
  ];

  for (const page of pages) {
    assert.ok(page.html.includes(page.expectedFavicon), `${page.label}: missing favicon.png link`);
    assert.match(page.html, /data-testid="masthead-logo-emblem"/, `${page.label}: missing masthead logo emblem`);
    assert.ok(page.html.includes(`src="${page.expectedLogo}"`), `${page.label}: missing expected logo src ${page.expectedLogo}`);
    assert.match(page.html, /data-testid="subscribe-open-pwa-guide"/, `${page.label}: missing Subscribe-box PWA guide trigger`);
    for (const platform of PWA_PLATFORMS) {
      assert.match(page.html, new RegExp(`data-pwa-tab="${platform}"`), `${page.label}: missing PWA tab ${platform}`);
      assert.match(page.html, new RegExp(`data-pwa-panel="${platform}"`), `${page.label}: missing PWA panel ${platform}`);
    }
  }
});

test('readDiskMediaState and syncCurrentIssueArchive recover current-issue photos from ausgaben/ausgabe-21/img when root /img is missing them on CI, while explicit deletion removes both', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'thailand-aktuell-ci-recovery-'));
  const validJpegDataUrl =
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AVN//2Q==';

  try {
    // 1. Save two photos into root /img/ and mirror into ausgaben/ausgabe-21/img/
    syncMediaToDisk(tmpDir, {
      images: {
        photo_nat_cremation: validJpegDataUrl,
        photo_bkk_3: validJpegDataUrl,
      },
    });
    assert.ok(fs.existsSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg')));
    assert.ok(fs.existsSync(path.join(tmpDir, 'ausgaben/ausgabe-21/img/photo_nat_cremation.jpg')));
    assert.ok(fs.existsSync(path.join(tmpDir, 'ausgaben/ausgabe-21/img/photo_bkk_3.jpg')));

    // 2. Simulate GitHub Actions checkout where root /img/photo_*.jpg was omitted while ausgaben/ausgabe-21/img/ has them
    fs.unlinkSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg'));
    fs.unlinkSync(path.join(tmpDir, 'img/photo_bkk_3.jpg'));

    // 3. Re-running readDiskMediaState + syncCurrentIssueArchive MUST recover both photos instead of deleting them!
    const recovered = readDiskMediaState(tmpDir);
    assert.equal(recovered.staticImages.photo_nat_cremation, 'img/photo_nat_cremation.jpg');
    assert.equal(recovered.staticImages.photo_bkk_3, 'img/photo_bkk_3.jpg');
    assert.ok(fs.existsSync(path.join(tmpDir, 'img/photo_nat_cremation.jpg')));
    assert.ok(fs.existsSync(path.join(tmpDir, 'img/photo_bkk_3.jpg')));

    syncCurrentIssueArchive(tmpDir, recovered.staticImages, recovered.videoUrl);
    assert.ok(fs.existsSync(path.join(tmpDir, 'ausgaben/ausgabe-21/img/photo_nat_cremation.jpg')));
    assert.ok(fs.existsSync(path.join(tmpDir, 'ausgaben/ausgabe-21/img/photo_bkk_3.jpg')));
    const deHtml = fs.readFileSync(path.join(tmpDir, 'ausgaben/ausgabe-21/thailand-aktuell-de.html'), 'utf8');
    assert.match(deHtml, /src="img\/photo_nat_cremation\.jpg"/);
    assert.match(deHtml, /src="img\/photo_bkk_3\.jpg"/);

    // 4. Explicit deletion via editor MUST remove from BOTH /img/ and ausgaben/ausgabe-21/img/ and not resurrect
    syncMediaToDisk(tmpDir, { images: { photo_bkk_3: null } });
    assert.equal(fs.existsSync(path.join(tmpDir, 'img/photo_bkk_3.jpg')), false);
    assert.equal(fs.existsSync(path.join(tmpDir, 'ausgaben/ausgabe-21/img/photo_bkk_3.jpg')), false);
    const afterDelete = readDiskMediaState(tmpDir);
    assert.equal(afterDelete.staticImages.photo_bkk_3, undefined);
    assert.equal(afterDelete.staticImages.photo_nat_cremation, 'img/photo_nat_cremation.jpg');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('archival market trend sparklines parse live figures and build valid zero-external SVGs across Ausgaben Nr. 5–21', () => {
  assert.equal(ARCHIVED_MARKET_HISTORY.length, 17);
  assert.equal(ARCHIVED_MARKET_HISTORY[0].issueNumber, 5);
  assert.equal(ARCHIVED_MARKET_HISTORY[ARCHIVED_MARKET_HISTORY.length - 1].issueNumber, 21);
  assert.equal(parseMarketNumeric('1.487,13'), 1487.13);
  assert.equal(parseMarketNumeric('35,96 ฿'), 35.96);
  assert.equal(parseMarketNumeric('invalid'), null);

  const series = buildMarketTrendSeries(THAI_MARKET_DATA);
  assert.deepEqual(
    series.map((s) => s.id),
    ['SET', 'EUR/THB', 'USD/THB']
  );
  const setSeries = series[0];
  assert.equal(setSeries.points.length, 17);
  assert.equal(setSeries.direction, 'up');
  assert.ok(setSeries.pctChange > 1.5, 'SET index should show positive archival trend from Issue 5 to 21');

  for (const s of series) {
    const geom = buildSparklineGeometry(s.points.map((p) => p.value));
    assert.ok(geom.polylinePoints.split(' ').length === 17);
    const svg = renderStaticSparklineSvg(s);
    assert.match(svg, /^<svg\b[^>]+viewBox="0 0 220 42"/);
    assert.match(svg, /<polyline\b/);
    assert.match(svg, /<polygon\b/);
    assert.doesNotMatch(svg, /https?:\/\//i);
  }
  for (const lang of LANGUAGES) {
    assert.ok(MARKET_TREND_LABELS[lang.code].heading.length > 2);
    assert.ok(MARKET_TREND_LABELS[lang.code].metricLabels.SET.length > 2);
  }
});

test('90-day TM.47 and Thailand visa deadline calculator computes exact UTC deadlines, windows, and urgency tiers', () => {
  // 30-day visa-exempt: entry Day 1 = 2026-12-27 -> Day 30 = +29d = 2027-01-25, +30d extension = +59d = 2027-02-24
  const exempt = calculateThailandStayDeadlines('2026-12-27', 'visa_exempt_30', '2026-12-27');
  assert.ok(exempt);
  assert.equal(exempt.primaryDueIsoDate, '2027-01-25');
  assert.equal(exempt.daysUntilPrimary, 29);
  assert.equal(exempt.urgency, 'ok');
  assert.equal(exempt.windowStartIsoDate, '2027-01-15');
  assert.equal(exempt.windowEndIsoDate, '2027-01-23');
  assert.equal(exempt.extendedMaxIsoDate, '2027-02-24');

  // 90-day TM.47 report: start 2026-10-05 -> Day 90 (+89d) = 2027-01-02 (6 days from 2026-12-27 -> urgent)
  const tm47 = calculateThailandStayDeadlines('2026-10-05', 'tm47_90day', '2026-12-27');
  assert.ok(tm47);
  assert.equal(tm47.primaryDueIsoDate, '2027-01-02');
  assert.equal(tm47.daysUntilPrimary, 6);
  assert.equal(tm47.urgency, 'urgent');
  assert.equal(tm47.windowStartIsoDate, '2026-12-18');
  assert.equal(tm47.windowEndIsoDate, '2027-01-09');
  assert.equal(tm47.extendedMaxIsoDate, null);

  // Soon (11 days left) & Overdue (< 0 days)
  const soon = calculateThailandStayDeadlines('2026-11-09', 'tourist_tr_60', '2026-12-27');
  assert.ok(soon);
  assert.equal(soon.primaryDueIsoDate, '2027-01-07');
  assert.equal(soon.daysUntilPrimary, 11);
  assert.equal(soon.urgency, 'soon');
  assert.equal(soon.extendedMaxIsoDate, '2027-02-06');

  const overdue = calculateThailandStayDeadlines('2026-09-01', 'tm47_90day', '2026-12-27');
  assert.ok(overdue);
  assert.equal(overdue.urgency, 'overdue');
  assert.ok(overdue.daysUntilPrimary < 0);

  // Invalid dates rejected cleanly
  assert.equal(calculateThailandStayDeadlines('2026-02-30', 'visa_exempt_30', DEFAULT_VISA_REFERENCE_DATE), null);
  assert.equal(calculateThailandStayDeadlines('not-a-date', 'tm47_90day', DEFAULT_VISA_REFERENCE_DATE), null);

  for (const lang of LANGUAGES) {
    assert.ok(VISA_CALC_LABELS[lang.code].heading.length > 5);
    assert.ok(formatLocalizedIsoDate('2027-01-02', lang.code).length > 4);
  }
});

test('front-page top-5 digest, archival market sparklines, and interactive visa calculator render 1:1 in all 7 static editions of Issue 16', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const digest = extractFrontPageDigest(edition);
    assert.equal(digest.length, DIGEST_RUBRIC_ORDER.length);
    assert.deepEqual(
      digest.map((d) => d.rubricId),
      [...DIGEST_RUBRIC_ORDER]
    );
    assert.ok(digest.every((d) => d.headline.length > 8 && d.anchorId.length > 5 && d.readingMinutes >= 1));
    assert.ok(FRONT_DIGEST_LABELS[lang.code].heading.length > 3);

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-19/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-front-page-digest="true"/, `${lang.code}: missing front-page digest`);
    const digestMatches = html.match(/data-front-digest-item="\d+"/g) ?? [];
    assert.equal(digestMatches.length, 5, `${lang.code}: expected 5 front-page digest items`);

    assert.match(html, /data-markets-archive-trends="true"/, `${lang.code}: missing archive market trends`);
    const trendMatches = html.match(/data-market-trend="[^"]+"/g) ?? [];
    assert.equal(trendMatches.length, 3, `${lang.code}: expected 3 market trend sparklines`);

    assert.match(html, /data-visa-calc="true"/, `${lang.code}: missing interactive visa deadline calculator`);
    assert.match(html, /data-visa-calc-mode="true"/, `${lang.code}: missing visa calculator mode select`);
    assert.match(html, /data-visa-calc-date="true"/, `${lang.code}: missing visa calculator date input`);

    // Must never leak editor-only Media Hub into static live HTML
    assert.doesNotMatch(html, /editorial-media-hub-modal|masthead-media-hub-btn/, `${lang.code}: editor media hub must not appear in live static HTML`);
  }
});

test('Mein Thailand personal rubric filter persists safely, handles malformed storage, and filters rubrics accurately', () => {
  const storage = createMemoryStorage();
  assert.deepEqual(loadMyThailandPrefs(storage), { rubrics: [], enabled: false });
  assert.equal(isRubricVisibleInMyThailand('bangkok', { rubrics: [], enabled: false }), true);

  let prefs = toggleMyThailandRubric({ rubrics: [], enabled: false }, 'bangkok');
  assert.deepEqual(prefs, { rubrics: ['bangkok'], enabled: true });
  prefs = toggleMyThailandRubric(prefs, 'phuket');
  assert.deepEqual(prefs, { rubrics: ['bangkok', 'phuket'], enabled: true });
  saveMyThailandPrefs(prefs, storage);

  const reloaded = loadMyThailandPrefs(storage);
  assert.deepEqual(reloaded, { rubrics: ['bangkok', 'phuket'], enabled: true });
  assert.equal(isRubricVisibleInMyThailand('bangkok', reloaded), true);
  assert.equal(isRubricVisibleInMyThailand('phuket', reloaded), true);
  assert.equal(isRubricVisibleInMyThailand('isaan', reloaded), false);

  // Removing all rubrics disables filter cleanly
  const cleared = toggleMyThailandRubric(toggleMyThailandRubric(reloaded, 'bangkok'), 'phuket');
  assert.deepEqual(cleared, { rubrics: [], enabled: false });
  assert.equal(isRubricVisibleInMyThailand('isaan', cleared), true);

  // Malformed JSON and invalid rubric IDs rejected safely
  assert.deepEqual(parseMyThailandPrefs('not-json'), { rubrics: [], enabled: false });
  assert.deepEqual(
    parseMyThailandPrefs(JSON.stringify({ rubrics: ['bangkok', 'invalid-id', 'bangkok'], enabled: true })),
    { rubrics: ['bangkok'], enabled: true }
  );
  assert.deepEqual(parseMyThailandPrefs(JSON.stringify({ rubrics: [], enabled: true })), {
    rubrics: [],
    enabled: false,
  });

  // Storage key & 7-language labels check
  assert.equal(MY_THAILAND_STORAGE_KEY, 'thailand-aktuell-my-thailand-v1');
  assert.equal(VALID_RUBRIC_IDS.length, 8);
  for (const lang of LANGUAGES) {
    const l = MY_THAILAND_LABELS[lang.code];
    assert.ok(l.toolbarButtonLabel.length > 2);
    assert.ok(l.panelHeading.length > 4);
    assert.ok(l.selectedCountLabel(2, 8).includes('2'));
    assert.ok(l.activeSummaryLabel(2, 8).includes('2'));
  }
});

test('Thailand trip & living cost calculator applies regional multipliers, room-sharing math, and live FX rates', () => {
  const fxRates = parseFxRatesFromMarketData(THAI_MARKET_DATA.fx);
  assert.equal(BUDGET_REGIONS.length, 7);

  const bkk2 = calculateThailandBudget({
    region: 'bangkok',
    style: 'midrange',
    days: 14,
    persons: 2,
    currency: 'EUR',
    fxRates,
  });
  const phuket2 = calculateThailandBudget({
    region: 'phuket',
    style: 'midrange',
    days: 14,
    persons: 2,
    currency: 'EUR',
    fxRates,
  });
  const isaan2 = calculateThailandBudget({
    region: 'isaan',
    style: 'midrange',
    days: 14,
    persons: 2,
    currency: 'EUR',
    fxRates,
  });
  assert.ok(phuket2.dailyTotalThb > bkk2.dailyTotalThb, 'Phuket must be pricier than Bangkok');
  assert.ok(bkk2.dailyTotalThb > isaan2.dailyTotalThb, 'Bangkok must be pricier than Isaan');
  assert.equal(bkk2.totalThb, bkk2.dailyTotalThb * 14);
  assert.ok(bkk2.totalForeign > 0 && Math.abs(bkk2.totalForeign - bkk2.totalThb / bkk2.thbPerCurrencyUnit) < 0.01);

  // Room-sharing: 1 person and 2 persons share 1 room (same accommodation), 3 persons need 2 rooms
  const bkk1 = calculateThailandBudget({
    region: 'bangkok',
    style: 'midrange',
    days: 7,
    persons: 1,
    currency: 'USD',
    fxRates,
  });
  const bkk3 = calculateThailandBudget({
    region: 'bangkok',
    style: 'midrange',
    days: 7,
    persons: 3,
    currency: 'USD',
    fxRates,
  });
  assert.equal(bkk1.dailyAccommodationThb, bkk2.dailyAccommodationThb);
  assert.equal(bkk3.dailyAccommodationThb, bkk1.dailyAccommodationThb * 2);

  // Clamping out-of-range days and persons
  const clamped = calculateThailandBudget({
    region: 'chiang_mai',
    style: 'expat_monthly',
    days: 999,
    persons: 0,
    currency: 'CHF',
    fxRates,
  });
  assert.equal(clamped.days, 90);
  assert.equal(clamped.persons, 1);

  for (const lang of LANGUAGES) {
    assert.ok(SERVICE_DESK_TAB_LABELS[lang.code].budgetTab.length > 3);
    assert.ok(BUDGET_CALC_LABELS[lang.code].heading.length > 5);
    assert.ok(formatThbWhole(bkk2.totalThb, lang.code).includes('฿'));
    assert.ok(formatForeignWhole(bkk2.totalForeign, 'EUR', lang.code).includes('EUR'));
  }
});

test('Thai phrase & emergency card ships 12 phrases across 4 categories with authentic Thai script and 7-language translations', () => {
  assert.equal(THAI_PHRASES.length, 12);
  assert.deepEqual([...PHRASE_CATEGORIES], ['emergency', 'transport', 'food', 'pharmacy']);
  assert.equal(filterThaiPhrases('all').length, 12);
  for (const cat of PHRASE_CATEGORIES) {
    const filtered = filterThaiPhrases(cat);
    assert.equal(filtered.length, 3, `Expected 3 phrases for category ${cat}`);
  }
  for (const phrase of THAI_PHRASES) {
    assert.match(phrase.thai, /[\u0E00-\u0E7F]/, `${phrase.id}: must contain Thai Unicode script`);
    assert.ok(phrase.phonetic.length > 5, `${phrase.id}: missing phonetic guide`);
    for (const lang of LANGUAGES) {
      assert.ok(phrase.meaning[lang.code].length >= 3, `${phrase.id}: missing ${lang.code} translation`);
    }
  }
  for (const lang of LANGUAGES) {
    const labels = PHRASE_CARD_LABELS[lang.code];
    assert.ok(labels.speakLabel.length > 2);
    assert.ok(labels.showBigLabel.length > 2);
  }
});

test('editorial pre-publish checklist evaluates lead photo readiness and video modes without leaking into live static HTML', () => {
  const emptyChecklist = buildPrePublishChecklist(EDITIONS.de, {}, '');
  assert.equal(emptyChecklist.totalPhotosCount, 40);
  assert.equal(emptyChecklist.leadPhotosTotal, 10);
  assert.equal(emptyChecklist.leadPhotosFilled, 0);
  assert.equal(emptyChecklist.readyForPublish, false);
  assert.equal(emptyChecklist.videoMode, 'none');

  // Populate all 10 primary lead slots + local video -> readyForPublish becomes true
  const allLeadImages: Record<string, string> = {};
  for (const rubric of EDITIONS.de.rubrics) {
    for (const article of rubric.articles) {
      const slotId = getEffectivePhotoSlotId(article);
      if (slotId && !/_[2-5]$/.test(slotId)) {
        allLeadImages[slotId] = `/img/${slotId}.jpg`;
      }
    }
  }
  const readyChecklist = buildPrePublishChecklist(
    EDITIONS.de,
    allLeadImages,
    '/img/video_ueberregional.mp4'
  );
  assert.equal(readyChecklist.leadPhotosFilled, 10);
  assert.equal(readyChecklist.readyForPublish, true);
  assert.equal(readyChecklist.videoMode, 'local');

  const externalVideoChecklist = buildPrePublishChecklist(
    EDITIONS.de,
    allLeadImages,
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  );
  assert.equal(externalVideoChecklist.videoMode, 'external');
});

test('Mein Thailand filter, 3-tab Service Desk, Budget Calculator, and Thai Phrase Card render 1:1 across all 7 static editions of Issue 16', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-19/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    // Mein Thailand static parity
    assert.match(html, /data-my-thailand-toggle="true"/, `${lang.code}: missing Mein Thailand toggle`);
    assert.match(html, /data-my-thailand-drawer="true"/, `${lang.code}: missing Mein Thailand drawer`);
    assert.match(html, /data-my-thailand-active-strip="true"/, `${lang.code}: missing Mein Thailand active strip`);
    const myThChips = html.match(/data-my-thailand-rubric="[a-z-]+"/g) ?? [];
    assert.equal(myThChips.length, 8, `${lang.code}: expected 8 Mein Thailand rubric buttons`);

    // 3-tab Service Desk static parity
    assert.match(html, /data-service-desk="true"/, `${lang.code}: missing 3-tab service desk`);
    assert.match(html, /data-service-tab="visa"/, `${lang.code}: missing visa tab`);
    assert.match(html, /data-service-tab="budget"/, `${lang.code}: missing budget tab`);
    assert.match(html, /data-service-tab="phrases"/, `${lang.code}: missing phrases tab`);

    // Budget calculator static parity
    assert.match(html, /data-budget-calc="true"/, `${lang.code}: missing budget calculator`);
    assert.match(html, /data-budget-region="true"/, `${lang.code}: missing budget region select`);
    assert.match(html, /data-budget-total-thb="true"/, `${lang.code}: missing budget total THB`);

    // Thai phrase card static parity
    assert.match(html, /data-phrase-card="true"/, `${lang.code}: missing Thai phrase card`);
    assert.match(html, /data-phrase-enlarged="true"/, `${lang.code}: missing enlarged phrase card`);
    const phraseCards = html.match(/data-phrase-item="[^"]+"/g) ?? [];
    assert.equal(phraseCards.length, 12, `${lang.code}: expected 12 Thai phrases in static HTML`);

    // Strict editor-only boundary: checklist must NEVER leak into live static HTML
    assert.doesNotMatch(
      html,
      /media-hub-checklist|Redaktions-Checkliste vor Veröffentlichung/,
      `${lang.code}: editorial pre-publish checklist must never appear in live static HTML`
    );
  }
});

test('interactive Embassy & Consulate directory filters accurately by country, city, type, and search query and renders 1:1 across all 7 static editions', () => {
  assert.equal(EMBASSY_MISSIONS.length, 24);
  assert.equal(EMBASSY_COUNTRY_CODES.length, 9);
  assert.equal(EMBASSY_CITY_IDS.length, 5);
  assert.equal(EMBASSY_MISSION_TYPES.length, 3);

  // Verify key officially corrected addresses & phone numbers
  const byId = new Map(EMBASSY_MISSIONS.map((m) => [m.id, m]));
  assert.match(byId.get('de-pattaya')?.address ?? '', /179\/168 Moo 5, North Pattaya Road/);
  assert.equal(byId.get('de-pattaya')?.phone, '+66 38 422 634');
  assert.match(byId.get('de-phuket')?.address ?? '', /74\/56 Night Plaza, Phoonpon Road/);
  assert.equal(byId.get('de-phuket')?.phone, '+66 84 304 4242');
  assert.match(byId.get('at-bangkok')?.address ?? '', /Q\. House Lumpini, Unit 1801/);
  assert.match(byId.get('ch-pattaya')?.address ?? '', /489\/1 Moo 12, Jomtien Soi 5/);
  assert.match(byId.get('us-chiang-mai')?.address ?? '', /131 Moo 4, Chiang Mai–Lampang Superhighway Road/);
  assert.equal(byId.get('us-chiang-mai')?.phone, '+66 53 237 300');
  assert.match(byId.get('fr-phuket')?.address ?? '', /88\/6 Moo 5, Chao Fah Tawan Tok Road/);
  assert.match(byId.get('ru-phuket')?.address ?? '', /63\/501 Moo 2, Thepkasattri Road/);

  // Country filter: Germany has 4 missions (Bangkok, Chiang Mai, Phuket, Pattaya)
  const germanMissions = filterEmbassyMissions(
    { country: 'DE', city: 'all', type: 'all', query: '' },
    'de'
  );
  assert.equal(germanMissions.length, 4);

  // Combined Country + City filter: Germany in Phuket -> 1 honorary consulate
  const germanPhuket = filterEmbassyMissions(
    { country: 'DE', city: 'phuket', type: 'all', query: '' },
    'de'
  );
  assert.equal(germanPhuket.length, 1);
  assert.equal(germanPhuket[0].id, 'de-phuket');
  assert.equal(germanPhuket[0].type, 'honorary');

  // Mission type filter: 9 embassies (1 per country)
  const embassiesOnly = filterEmbassyMissions(
    { country: 'all', city: 'all', type: 'embassy', query: '' },
    'en'
  );
  assert.equal(embassiesOnly.length, 9);

  // Free-text multi-token search across address and city
  const sathornMissions = filterEmbassyMissions(
    { country: 'all', city: 'all', type: 'all', query: 'sathorn bangkok' },
    'de'
  );
  assert.ok(sathornMissions.length >= 3, 'Expected German, Austrian, and British embassies on Sathorn Road');

  // Empty-state match
  const noMatch = filterEmbassyMissions(
    { country: 'ES', city: 'chiang_mai', type: 'all', query: '' },
    'es'
  );
  assert.equal(noMatch.length, 0);

  // 7-language labels & static HTML 1:1 parity
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const labels = EMBASSY_DIRECTORY_LABELS[lang.code];
    assert.ok(labels.heading.length > 5, `${lang.code}: missing embassy heading`);
    assert.ok(SERVICE_DESK_TAB_LABELS[lang.code].embassiesTab.length > 3, `${lang.code}: missing embassies tab label`);
    for (const mission of EMBASSY_MISSIONS) {
      assert.ok(mission.names[lang.code].length > 3, `${lang.code}: missing name for ${mission.id}`);
      assert.ok(mission.hours[lang.code].length > 3, `${lang.code}: missing hours for ${mission.id}`);
      assert.ok(mission.services[lang.code].length > 3, `${lang.code}: missing services for ${mission.id}`);
    }

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-19/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-service-tab="embassies"/, `${lang.code}: missing embassies service tab`);
    assert.match(html, /data-embassy-dir="true"/, `${lang.code}: missing embassy directory panel`);
    assert.match(html, /data-embassy-country-filter="true"/, `${lang.code}: missing country filter`);
    assert.match(html, /data-embassy-city-filter="true"/, `${lang.code}: missing city filter`);
    assert.match(html, /data-embassy-type-filter="true"/, `${lang.code}: missing type filter`);
    assert.match(html, /data-embassy-search-input="true"/, `${lang.code}: missing search input`);
    assert.match(html, /179\/168 Moo 5, North Pattaya Road/, `${lang.code}: missing verified German Pattaya consul address in static HTML`);
    const cards = html.match(/data-embassy-card="[^"]+"/g) ?? [];
    assert.equal(cards.length, EMBASSY_MISSIONS.length, `${lang.code}: expected ${EMBASSY_MISSIONS.length} embassy cards in static HTML`);
  }
});

test('interactive Satellite Cloud Imagery & Live Severe Weather Alerts cover all 7 regions (Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai, Isaan) across logic and all 7 static editions', () => {
  assert.deepEqual(
    WEATHER_RADAR_HUBS.map((h) => h.id),
    ['bangkok', 'pattaya', 'koh-samui', 'koh-chang', 'phuket', 'chiang-mai', 'isaan']
  );
  assert.equal(SATELLITE_LAYERS.length, 3);
  assert.equal(SATELLITE_TIME_FRAMES.length, 6);
  assert.equal(getDefaultSelectedHubId(), 'pattaya');
  assert.equal(WEATHER_RADAR_HUBS.find((h) => h.id === 'chiang-mai')?.defaultWaveM, null);
  assert.equal(WEATHER_RADAR_HUBS.find((h) => h.id === 'isaan')?.defaultWaveM, null);

  // Meteorological alert classifier rules
  assert.equal(
    classifyWeatherSeverity({ rainMm: 0, windKmh: 14, gustKmh: 22, waveM: 0.8, weatherCode: 1 }),
    'normal'
  );
  assert.equal(
    classifyWeatherSeverity({ rainMm: 3.2, windKmh: 26, gustKmh: 40, waveM: 1.7, weatherCode: 61 }),
    'advisory'
  );
  assert.equal(
    classifyWeatherSeverity({ rainMm: 14.5, windKmh: 38, gustKmh: 58, waveM: 2.9, weatherCode: 65 }),
    'warning'
  );
  assert.equal(
    classifyWeatherSeverity({ rainMm: 30, windKmh: 50, gustKmh: 82, waveM: 4.1, weatherCode: 96 }),
    'severe'
  );

  // Summary counts
  const counts = summarizeAlertCounts(WEATHER_RADAR_HUBS.map((h) => h.defaultSeverity));
  assert.equal(counts.warnings + counts.advisories + counts.calm, 7);
  assert.ok(counts.warnings >= 2, 'Expected active TMD warnings (Pattaya red flags & Koh Samui monsoon)');

  // 6-frame cloud displacement moves cloud decks southwestward across frames
  const frame0 = computeCloudCellsForFrame(0, 'clouds');
  const frame5 = computeCloudCellsForFrame(5, 'clouds');
  assert.equal(frame0.length, frame5.length);
  assert.ok(frame5[0].cx < frame0[0].cx, 'Monsoon cloud deck should drift westward across frames');
  assert.ok(frame5[0].cy > frame0[0].cy, 'Monsoon cloud deck should drift southward across frames');

  const precipCells = computeCloudCellsForFrame(3, 'precip');
  assert.ok(precipCells.length > 0 && precipCells.length < frame0.length, 'Precip layer should isolate rain-bearing cells');

  // HTTPS live feed URLs & RainViewer 2x2 Thailand tile coverage
  const urls = buildOpenMeteoLiveUrls();
  assert.match(urls.forecastUrl, /^https:\/\/api\.open-meteo\.com\/v1\/forecast/);
  assert.match(urls.marineUrl, /^https:\/\/marine-api\.open-meteo\.com\/v1\/marine/);
  assert.match(urls.rainViewerApiUrl, /^https:\/\/api\.rainviewer\.com\/public\/weather-maps\.json$/);
  const tiles = buildRainViewerThailandTiles('https://tilecache.rainviewer.com', '/v2/satellite/12345', 'satellite');
  assert.equal(tiles.length, 4);
  assert.ok(tiles.every((t) => t.url.startsWith('https://tilecache.rainviewer.com/v2/satellite/12345/256/5/')));

  // 7-language copy & 1:1 static HTML parity
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const labels = WEATHER_SATELLITE_LABELS[lang.code];
    assert.ok(labels.sectionKicker.length > 4);
    assert.ok(labels.liveRefreshLabel.length > 4);
    const liveCopy = buildLocalizedLiveAlertCopy(
      'warning',
      { rainMm: 12, windKmh: 36, gustKmh: 58, waveM: 2.8, weatherCode: 95 },
      lang.code
    );
    assert.ok(liveCopy.title.length > 5 && liveCopy.safetyTip.length > 10);

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-weather-satellite="true"/, `${lang.code}: missing satellite weather panel`);
    assert.match(html, /data-wsat-svg="true"/, `${lang.code}: missing satellite SVG map`);
    assert.match(html, /data-wsat-play="true"/, `${lang.code}: missing time-lapse play control`);
    assert.match(html, /data-wsat-live-btn="true"/, `${lang.code}: missing GDPR-safe live weather button`);
    for (const hub of WEATHER_RADAR_HUBS) {
      assert.match(html, new RegExp(`data-wsat-hub="${hub.id}"`), `${lang.code}: missing hub tab ${hub.id}`);
      assert.match(html, new RegExp(`data-wsat-pin="${hub.id}"`), `${lang.code}: missing map pin ${hub.id}`);
    }
  }
});

test('all 8 editions reflect verified live TMD weather (2 Jan 2027) with exact cross-language numeric parity and current-hour rain lookup', () => {
  assert.equal(
    extractCurrentHourRainPct(
      '2027-01-02T18:45',
      ['2027-01-02T00:00', '2027-01-02T17:00', '2027-01-02T18:00', '2027-01-02T19:00'],
      [85, 20, 12, 5],
      0,
      50
    ),
    12
  );
  assert.equal(extractCurrentHourRainPct(undefined, [], [], 0, 10), 10);

  const samuiHub = WEATHER_RADAR_HUBS.find((h) => h.id === 'koh-samui');
  const chiangMaiHub = WEATHER_RADAR_HUBS.find((h) => h.id === 'chiang-mai');
  const bangkokHub = WEATHER_RADAR_HUBS.find((h) => h.id === 'bangkok');
  assert.equal(samuiHub?.defaultRainMm, 14.5);
  assert.equal(samuiHub?.defaultRainPct, 95);
  assert.equal(samuiHub?.defaultSeverity, 'warning');
  assert.equal(chiangMaiHub?.defaultTempC, 28);
  assert.equal(chiangMaiHub?.defaultRainPct, 15);
  assert.equal(bangkokHub?.defaultTempC, 35);
  assert.equal(bangkokHub?.defaultRainPct, 0);
  assert.equal(bangkokHub?.defaultSeverity, 'normal');

  const deFront = EDITIONS.de.frontWeatherCities;
  const deRubrics = EDITIONS.de.rubrics;
  for (const lang of LANGUAGES) {
    const ed = EDITIONS[lang.code];
    assert.equal(ed.frontWeatherCities.length, 12);
    for (let i = 0; i < 12; i++) {
      assert.equal(ed.frontWeatherCities[i].highC, deFront[i].highC, `${lang.code}: front city[${i}] highC mismatch`);
      assert.equal(ed.frontWeatherCities[i].lowC, deFront[i].lowC, `${lang.code}: front city[${i}] lowC mismatch`);
      assert.equal(ed.frontWeatherCities[i].conditionKey, deFront[i].conditionKey, `${lang.code}: front city[${i}] conditionKey mismatch`);
    }
    for (let r = 0; r < deRubrics.length; r++) {
      assert.equal(ed.rubrics[r].weather.currentC, deRubrics[r].weather.currentC, `${lang.code}: rubric[${r}] currentC mismatch`);
      for (let d = 0; d < 3; d++) {
        assert.equal(ed.rubrics[r].weather.days[d].highC, deRubrics[r].weather.days[d].highC, `${lang.code}: rubric[${r}] day[${d}] highC mismatch`);
        assert.equal(ed.rubrics[r].weather.days[d].lowC, deRubrics[r].weather.days[d].lowC, `${lang.code}: rubric[${r}] day[${d}] lowC mismatch`);
        assert.equal(ed.rubrics[r].weather.days[d].rainPct, deRubrics[r].weather.days[d].rainPct, `${lang.code}: rubric[${r}] day[${d}] rainPct mismatch`);
      }
    }
    assert.match(
      WEATHER_SATELLITE_LABELS[lang.code].sourceEditorialLabel,
      /2027|2570/,
      `${lang.code}: editorial source label must reference 2 Jan 2027 TMD Weather Bulletin`
    );
  }
});

test('hourly rain-radar and wind-speed preview for Bangkok and Pattaya computes deterministic chart geometry, KPIs, live Open-Meteo parsing, and 1:1 static HTML parity across all 8 languages', () => {
  assert.deepEqual([...HOURLY_PREVIEW_CITIES], ['bangkok', 'pattaya']);
  assert.deepEqual([...HOURLY_METRIC_VIEWS], ['combined', 'rain', 'wind']);

  // Both cities ship with 12 verified consecutive hourly slots
  assert.equal(DEFAULT_HOURLY_FORECASTS.bangkok.length, 12);
  assert.equal(DEFAULT_HOURLY_FORECASTS.pattaya.length, 12);
  assert.equal(DEFAULT_HOURLY_FORECASTS.bangkok[0].hourLabel, '12:00');
  assert.equal(DEFAULT_HOURLY_FORECASTS.pattaya[10].hourLabel, '22:00');
  assert.equal(DEFAULT_HOURLY_FORECASTS.pattaya[0].gustKmh, 34);

  // Summary metrics match verified Bangkok and Pattaya series
  const bkkSummary = summarizeHourlySeries(DEFAULT_HOURLY_FORECASTS.bangkok);
  assert.equal(bkkSummary.maxRainPct, 0);
  assert.equal(bkkSummary.totalRainMm, 0);
  assert.equal(bkkSummary.maxWindKmh, 17);
  assert.equal(bkkSummary.maxGustKmh, 30);
  assert.equal(bkkSummary.minTempC, 24);
  assert.equal(bkkSummary.maxTempC, 35);

  const ptySummary = summarizeHourlySeries(DEFAULT_HOURLY_FORECASTS.pattaya);
  assert.equal(ptySummary.maxRainPct, 0);
  assert.equal(ptySummary.maxWindKmh, 24);
  assert.equal(ptySummary.maxGustKmh, 39);
  assert.equal(ptySummary.minTempC, 25);
  assert.equal(ptySummary.maxTempC, 32);

  // Rain & wind tier classifiers + localized compass formatting
  assert.equal(classifyRainRadarTier(0, 0), 'dry');
  assert.equal(classifyRainRadarTier(25, 0.4), 'light');
  assert.equal(classifyRainRadarTier(55, 2.5), 'moderate');
  assert.equal(classifyRainRadarTier(85, 10), 'heavy');
  assert.equal(classifyWindTier(6, 12), 'calm');
  assert.equal(classifyWindTier(14, 22), 'breezy');
  assert.equal(classifyWindTier(24, 38), 'gusty');
  assert.equal(classifyWindTier(42, 58), 'strong');
  assert.equal(formatWindCompass(45, 'de'), 'NO');
  assert.equal(formatWindCompass(45, 'en'), 'NE');
  assert.equal(formatWindCompass(360, 'th'), 'เหนือ');

  // SVG chart geometry produces 12 points and non-empty SVG paths
  const chart = buildHourlyChartGeometry(DEFAULT_HOURLY_FORECASTS.pattaya);
  assert.equal(chart.points.length, 12);
  assert.ok(chart.maxWindScale >= 30);
  assert.match(chart.windPath, /^M /);
  assert.match(chart.gustPath, /^M /);
  assert.ok(chart.points.every((pt) => Number.isFinite(pt.x) && Number.isFinite(pt.windY) && Number.isFinite(pt.gustY)));

  // Open-Meteo live hourly extractor anchors to current.time hour prefix and clamps gust >= wind
  const parsedLive = extractHourlySlotsFromOpenMeteo(
    {
      current: { time: '2026-12-28T20:15' },
      hourly: {
        time: ['2026-12-28T19:00', '2026-12-28T20:00', '2026-12-28T21:00'],
        temperature_2m: [26.2, 25.4, 24.1],
        precipitation_probability: [10, 45, 80],
        precipitation: [0, 1.8, 9.4],
        wind_speed_10m: [12.1, 18.4, 22.6],
        wind_gusts_10m: [10.0, 31.2, 41.0],
        wind_direction_10m: [42, 55, 70],
      },
    },
    12
  );
  assert.ok(parsedLive && parsedLive.length === 2);
  assert.equal(parsedLive[0].hourLabel, '20:00');
  assert.equal(parsedLive[0].rainPct, 45);
  assert.equal(parsedLive[0].rainMm, 1.8);
  assert.equal(parsedLive[0].windKmh, 18);
  assert.equal(parsedLive[0].gustKmh, 31);
  assert.equal(parsedLive[1].hourLabel, '21:00');
  assert.equal(parsedLive[1].rainPct, 80);

  // Open-Meteo live URL requests hourly wind/rain variables for live refresh
  const liveUrls = buildOpenMeteoLiveUrls();
  assert.match(liveUrls.forecastUrl, /hourly=[^&]*precipitation_probability/);
  assert.match(liveUrls.forecastUrl, /hourly=[^&]*wind_speed_10m/);
  assert.match(liveUrls.forecastUrl, /hourly=[^&]*wind_gusts_10m/);
  assert.match(liveUrls.forecastUrl, /hourly=[^&]*wind_direction_10m/);

  // 8-language copy & 1:1 static HTML parity in ausgaben/ausgabe-21/
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const labels = HOURLY_PREVIEW_LABELS[lang.code];
    assert.ok(labels.kicker.length > 3, `${lang.code}: missing hourly kicker`);
    assert.ok(labels.title.length > 3, `${lang.code}: missing hourly title`);
    assert.ok(labels.cityNames.bangkok.length >= 2 && labels.cityNames.pattaya.length >= 2);

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-hourly-preview="true"/, `${lang.code}: missing hourly preview wrapper`);
    assert.match(html, /data-whr-city="bangkok"/, `${lang.code}: missing Bangkok toggle`);
    assert.match(html, /data-whr-city="pattaya"/, `${lang.code}: missing Pattaya toggle`);
    assert.match(html, /data-whr-view="combined"/, `${lang.code}: missing combined view toggle`);
    assert.match(html, /data-whr-view="rain"/, `${lang.code}: missing rain radar view toggle`);
    assert.match(html, /data-whr-view="wind"/, `${lang.code}: missing wind view toggle`);
    assert.match(html, /data-whr-svg="true"/, `${lang.code}: missing hourly SVG chart`);
    assert.equal((html.match(/data-whr-slot="\d+"/g) ?? []).length, 12, `${lang.code}: expected 12 hourly slot buttons`);

    // Option 2 layout: compact 12-region strip at top with Service Desk jump CTA; Weather Studio inside Service Desk tab
    assert.ok(SERVICE_DESK_TAB_LABELS[lang.code].weatherTab.length > 4, `${lang.code}: missing weatherTab label`);
    assert.ok(SERVICE_DESK_TAB_LABELS[lang.code].openWeatherStudioCta.length > 6, `${lang.code}: missing openWeatherStudioCta label`);
    assert.match(html, /data-open-service-tab="weather"/, `${lang.code}: missing front-weather jump link to Service Desk weather tab`);
    assert.match(html, /data-service-tab="weather"/, `${lang.code}: missing weather tab in Service Desk`);
    assert.match(html, /data-service-panel="weather"/, `${lang.code}: missing weather panel in Service Desk`);
    const mainEndIdx = html.indexOf('</main>');
    const serviceIdx = html.indexOf('id="servicebox"');
    const satIdx = html.indexOf('data-weather-satellite="true"');
    const hourlyIdx = html.indexOf('data-hourly-preview="true"');
    assert.ok(
      mainEndIdx > 0 && serviceIdx > mainEndIdx && satIdx > serviceIdx && hourlyIdx > satIdx,
      `${lang.code}: Weather Studio (satellite + hourly radar) must render inside #servicebox below <main>, keeping the front weather strip compact`
    );
  }
});

test('Breaking news ticker merges editorial breaking updates with acute TMD weather alerts, supports full editorial CRUD, persists via shared-media.js, and renders 1:1 across all 7 static HTML editions', () => {
  // 1. Default config (temporarily disabled by default) & 8-language labels
  const defaults = getDefaultBreakingTickerConfig();
  assert.equal(defaults.enabled, false);
  assert.equal(defaults.includeWeatherAlerts, true);
  assert.ok(defaults.items.length >= 3, 'Expected at least 3 default editorial breaking news items');
  assert.equal(resolveBreakingTickerEntries(defaults, 'de').length, 0, 'Disabled ticker must resolve 0 entries');

  // Re-enable to verify full active resolution & CRUD behavior
  const activeDefaults = toggleTickerEnabled(defaults);
  assert.equal(activeDefaults.enabled, true);

  for (const lang of LANGUAGES) {
    const labels = BREAKING_TICKER_LABELS[lang.code];
    assert.ok(labels.tickerBadge.length >= 2, `${lang.code}: missing tickerBadge`);
    assert.ok(labels.pauseLabel.length >= 2, `${lang.code}: missing pauseLabel`);
    assert.ok(labels.resumeLabel.length >= 2, `${lang.code}: missing resumeLabel`);

    const weatherEntries = extractActiveWeatherTickerItems(lang.code);
    assert.ok(weatherEntries.length >= 2, `${lang.code}: expected acute TMD weather alerts (Koh Samui + Pattaya)`);
    assert.ok(
      weatherEntries.every((w) => w.kind === 'weather' && w.targetAnchor === 'service:weather'),
      `${lang.code}: weather ticker alerts must jump to service:weather`
    );

    const resolved = resolveBreakingTickerEntries(activeDefaults, lang.code);
    assert.equal(resolved.length, activeDefaults.items.length + weatherEntries.length);
    assert.ok(resolved.some((e) => e.source === 'editorial'));
    assert.ok(resolved.some((e) => e.source === 'weather-auto'));
  }

  // 2. Editorial CRUD: add, fallback translations, reorder, hide item, remove item, toggle weather & global visibility
  const added = addBreakingNewsItem(activeDefaults, {
    primaryText: 'Eil-Testmeldung für Bangkok Flughafen',
    translations: { en: 'Urgent test alert for Bangkok airport' },
    kind: 'breaking',
    severity: 'urgent',
    timestamp: '19:15 ICT',
    targetAnchor: '#bkk-1',
  });
  assert.equal(added.items.length, defaults.items.length + 1);
  assert.equal(added.items[0].texts.de, 'Eil-Testmeldung für Bangkok Flughafen');
  assert.equal(added.items[0].texts.en, 'Urgent test alert for Bangkok airport');
  assert.equal(
    added.items[0].texts.fr,
    'Eil-Testmeldung für Bangkok Flughafen',
    'Missing language translation must inherit primaryText cleanly'
  );

  // Empty text is rejected safely (no silent empty entry)
  const ignoredEmpty = addBreakingNewsItem(added, { primaryText: '   ' });
  assert.equal(ignoredEmpty.items.length, added.items.length);

  // Move item down & back up
  const addedId = added.items[0].id;
  const movedDown = moveBreakingNewsItem(added, addedId, 1);
  assert.equal(movedDown.items[1].id, addedId);

  // Toggle single item off
  const itemHidden = toggleBreakingNewsItem(movedDown, addedId);
  assert.equal(itemHidden.items[1].enabled, false);
  assert.ok(
    !resolveBreakingTickerEntries(itemHidden, 'de').some((e) => e.id === addedId),
    'Disabled item must not resolve into active ticker entries'
  );

  // Toggle weather alerts off
  const noWeather = toggleTickerWeatherAlerts(itemHidden);
  assert.equal(noWeather.includeWeatherAlerts, false);
  assert.ok(
    resolveBreakingTickerEntries(noWeather, 'de').every((e) => e.source === 'editorial'),
    'Disabling weather alerts must omit automatic TMD alerts'
  );

  // Toggle entire ticker off
  const mutedAll = toggleTickerEnabled(noWeather);
  assert.equal(mutedAll.enabled, false);
  assert.equal(resolveBreakingTickerEntries(mutedAll, 'de').length, 0);

  // Remove item
  const removed = removeBreakingNewsItem(added, addedId);
  assert.equal(removed.items.length, defaults.items.length);
  assert.ok(!removed.items.some((i) => i.id === addedId));

  // 3. Sanitization rejects unsafe anchors (XSS/javascript:)
  const sanitized = sanitizeBreakingTickerConfig({
    enabled: true,
    includeWeatherAlerts: false,
    speedSeconds: 999,
    items: [
      {
        id: 'safe-1',
        kind: 'breaking',
        severity: 'urgent',
        timestamp: '10:00 ICT',
        targetAnchor: 'javascript:alert(1)',
        enabled: true,
        texts: { de: 'Sichere Meldung' },
      },
    ],
  });
  assert.equal(sanitized.speedSeconds, 90, 'Speed must clamp to safe maximum');
  assert.equal(sanitized.items[0].targetAnchor, '#article-nat-1', 'Unsafe anchor must fall back to #article-nat-1');

  // Legacy bare article anchors like #samui-1 or #pty-2 must normalize to #article-<id>
  const normalizedLegacy = sanitizeBreakingTickerConfig({
    enabled: true,
    includeWeatherAlerts: false,
    speedSeconds: 44,
    items: [
      {
        id: 'legacy-1',
        kind: 'breaking',
        severity: 'warning',
        timestamp: '10:05 ICT',
        targetAnchor: '#samui-1',
        enabled: true,
        texts: { de: 'Legacy-Anker Test' },
      },
      {
        id: 'legacy-2',
        kind: 'breaking',
        severity: 'info',
        timestamp: '10:10 ICT',
        targetAnchor: '#pty-2',
        enabled: true,
        texts: { de: 'Pattaya-Anker Test' },
      },
    ],
  });
  assert.equal(normalizedLegacy.items[0].targetAnchor, '#article-samui-1');
  assert.equal(normalizedLegacy.items[1].targetAnchor, '#article-pty-2');

  // 4. Round-trip persistence in shared-media.js & readDiskMediaState
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ta-ticker-test-'));
  try {
    const script = buildSharedMediaScript({}, '', added);
    assert.match(script, /BREAKING_TICKER_JSON_START/);
    fs.writeFileSync(path.join(tmpDir, 'shared-media.js'), script, 'utf8');
    const readBack = readDiskMediaState(tmpDir);
    assert.equal(readBack.breakingTicker.items[0].id, addedId);
    assert.equal(readBack.breakingTicker.items[0].texts.en, 'Urgent test alert for Bangkok airport');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  // 5. Disabled ticker renders hidden in standalone HTML export
  const hiddenHtml = buildStandaloneEditionHtml(EDITIONS.de, {}, '', {
    breakingTicker: { ...defaults, enabled: false },
  });
  assert.match(hiddenHtml, /data-breaking-ticker="true"[^>]+hidden/);

  // 6. All 8 generated static HTML editions in ausgaben/ausgabe-20/ keep the ticker temporarily hidden
  //    AND when re-enabled, every single ticker item href still resolves to a real DOM element id!
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-20/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    const tickerIdx = html.indexOf('data-breaking-ticker="true"');
    const flagBarIdx = html.indexOf('class="flag-bar"');
    const mastheadIdx = html.indexOf('<header class="masthead">');
    assert.ok(
      tickerIdx > 0 && flagBarIdx > tickerIdx && mastheadIdx > flagBarIdx,
      `${lang.code}: Breaking news ticker container must remain positioned above flag bar and masthead`
    );
    assert.match(
      html,
      /data-breaking-ticker="true"[^>]+hidden/,
      `${lang.code}: Breaking news ticker must currently be disabled (hidden) in static HTML`
    );
    assert.match(html, /data-breaking-ticker-pause="true"/, `${lang.code}: Missing Pause/Resume control in ticker`);
    assert.match(html, /data-breaking-ticker-runtime="true"/, `${lang.code}: Missing breaking ticker runtime script`);

    const enabledExportHtml = buildStandaloneEditionHtml(EDITIONS[lang.code], {}, '', {
      breakingTicker: activeDefaults,
    });
    assert.doesNotMatch(enabledExportHtml, /data-breaking-ticker="true"[^>]+hidden/);
    assert.match(
      enabledExportHtml,
      /class="breaking-ticker-item is-weather"[^>]+data-open-service-tab="weather"/,
      `${lang.code}: Acute TMD weather alert in enabled ticker must jump directly to Service Desk Weather Studio`
    );
    const tickerLinks = [...enabledExportHtml.matchAll(/<a class="breaking-ticker-item[^"]*" href="#([^"]+)"/g)];
    assert.ok(tickerLinks.length >= 4, `${lang.code}: Expected breaking ticker links when enabled`);
    for (const match of tickerLinks) {
      const targetId = match[1];
      assert.ok(
        enabledExportHtml.includes(`id="${targetId}"`),
        `${lang.code}: Breaking ticker link #${targetId} must match an existing element id in the page`
      );
    }
  }
});

test('Italian (it) is a first-class 8th language across routing, flags, RSS, sitemap, archive, and static outputs without touching older issues', () => {
  assert.equal(resolveActiveLang({ pathname: '/it.html', search: '' }), 'it');
  assert.equal(resolveActiveLang({ pathname: '/it', search: '' }), 'it');
  assert.equal(resolveActiveLang({ pathname: '/', search: '?lang=it' }), 'it');

  const rootDir = path.resolve(import.meta.dirname, '../..');
  assert.ok(fs.existsSync(path.join(rootDir, 'it.html')), 'Missing SPA entrypoint /it.html');
  assert.ok(fs.existsSync(path.join(rootDir, 'img/flag-it.svg')), 'Missing /img/flag-it.svg');
  assert.ok(fs.existsSync(path.join(rootDir, 'thailand-aktuell-it.html')), 'Missing root thailand-aktuell-it.html');
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-21/thailand-aktuell-it.html')),
    'Missing archived ausgaben/ausgabe-21/thailand-aktuell-it.html'
  );
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-20/thailand-aktuell-it.html')),
    'Preserved ausgaben/ausgabe-20/thailand-aktuell-it.html must remain intact'
  );
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-19/thailand-aktuell-it.html')),
    'Preserved ausgaben/ausgabe-19/thailand-aktuell-it.html must remain intact'
  );
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-18/thailand-aktuell-it.html')),
    'Preserved ausgaben/ausgabe-18/thailand-aktuell-it.html must remain intact'
  );
  assert.ok(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-17/thailand-aktuell-it.html')),
    'Preserved ausgaben/ausgabe-17/thailand-aktuell-it.html must remain intact'
  );
  assert.ok(fs.existsSync(path.join(rootDir, 'ausgaben/feed-it.xml')), 'Missing ausgaben/feed-it.xml');
  assert.equal(
    fs.existsSync(path.join(rootDir, 'ausgaben/ausgabe-16/thailand-aktuell-it.html')),
    false,
    'Older archived Issue 16 must remain untouched without retroactively adding it.html'
  );

  const itHtml = fs.readFileSync(path.join(rootDir, 'ausgaben/ausgabe-21/thailand-aktuell-it.html'), 'utf8');
  assert.match(itHtml, /<html lang="it"/);
  assert.match(itHtml, /Edizione n\. 21/);
  assert.match(itHtml, /THAILANDIA NAZIONALE/);
  assert.match(itHtml, /img\/flag-it\.svg/);
  assert.match(itHtml, /War Room/);
  assert.doesNotMatch(itHtml, /Nahost-Eskalation: Thailands Außenministerium/);

  const itFeed = fs.readFileSync(path.join(rootDir, 'ausgaben/feed-it.xml'), 'utf8');
  assert.match(itFeed, /<language>it<\/language>/);
  assert.match(itFeed, /thailand-aktuell-it\.html/);

  const sitemap = fs.readFileSync(path.join(rootDir, 'ausgaben/sitemap.xml'), 'utf8');
  assert.match(sitemap, /hreflang="it" href="https:\/\/trindo\.de\/ausgabe-21\/thailand-aktuell-it\.html"/);
  assert.match(sitemap, /<loc>https:\/\/trindo\.de\/feed-it\.xml<\/loc>/);

  const latest = JSON.parse(fs.readFileSync(path.join(rootDir, 'ausgaben/latest.json'), 'utf8'));
  assert.equal(latest.targets.it, 'ausgabe-21/thailand-aktuell-it.html');
  assert.equal(latest.byLang.it?.href, '../ausgabe-21/thailand-aktuell-it.html');
});

test('Thai Zodiac Daily Horoscope resolves all 12 Pi Naksat years, persists choice, and renders 1:1 across all 8 static editions', () => {
  // 1. Birth year resolution for full 12-year cycle (1984–1995) + key anchors
  const expectedCycle: Array<[number, string]> = [
    [1984, 'rat'],
    [1985, 'ox'],
    [1986, 'tiger'],
    [1987, 'rabbit'],
    [1988, 'naga'],
    [1989, 'snake'],
    [1990, 'horse'],
    [1991, 'goat'],
    [1992, 'monkey'],
    [1993, 'rooster'],
    [1994, 'dog'],
    [1995, 'pig'],
    [1924, 'rat'],
    [2000, 'naga'],
    [2026, 'horse'],
    [2036, 'naga'],
  ];
  for (const [year, expected] of expectedCycle) {
    assert.equal(resolveThaiZodiacByYear(year), expected, `Year ${year} must resolve to ${expected}`);
    assert.equal(resolveThaiZodiacByYear(`  ${year} `), expected, `String year "${year}" must resolve to ${expected}`);
  }
  assert.equal(resolveThaiZodiacByYear(''), null);
  assert.equal(resolveThaiZodiacByYear('abcd'), null);
  assert.equal(resolveThaiZodiacByYear(1800), null);
  assert.equal(resolveThaiZodiacByYear(2099), null);
  assert.equal(resolveThaiZodiacByYear(1988.5), null);

  // 2. All 12 signs × all 8 languages completeness & engraved SVG emblems
  assert.equal(THAI_ZODIAC_ORDER.length, 12);
  assert.equal(THAI_ZODIAC_SIGNS.length, 12);
  for (const signId of THAI_ZODIAC_ORDER) {
    const sign = getThaiZodiacSign(signId);
    assert.ok(sign.thaiName.startsWith('ปี'), `${signId}: Thai name must start with ปี`);
    assert.ok(isValidThaiZodiacId(sign.compatibleWith), `${signId}: compatibleWith must be valid sign`);
    assert.notEqual(sign.compatibleWith, signId, `${signId}: compatibleWith should reference another sign`);
    assert.equal(sign.luckyNumbers.length, 3, `${signId}: must provide 3 lucky numbers`);
    assert.match(sign.luckyColorHex, /^#[0-9A-Fa-f]{6}$/, `${signId}: luckyColorHex must be valid hex`);
    const svg = renderThaiZodiacSvg(signId, 24);
    assert.match(svg, /^<svg[^>]+viewBox="0 0 28 28"[\s\S]+<\/svg>$/);

    for (const lang of LANGUAGES) {
      assert.ok(sign.names[lang.code].length >= 1, `${signId}/${lang.code}: missing sign name`);
      const r = sign.readings[lang.code];
      assert.ok(r.headline.length >= 6, `${signId}/${lang.code}: missing headline`);
      assert.ok(r.forecast.length >= 40, `${signId}/${lang.code}: forecast too short`);
      assert.ok(r.love.length >= 12, `${signId}/${lang.code}: missing love pillar`);
      assert.ok(r.work.length >= 12, `${signId}/${lang.code}: missing work pillar`);
      assert.ok(r.wellbeing.length >= 12, `${signId}/${lang.code}: missing wellbeing pillar`);
      assert.ok(r.luckyColor.length >= 2, `${signId}/${lang.code}: missing luckyColor`);
      assert.ok(r.direction.length >= 2, `${signId}/${lang.code}: missing direction`);
    }
  }

  // 3. Persistence round-trip & malformed storage fallback
  const mem = createMemoryStorage();
  assert.equal(loadSavedZodiacSign(mem), DEFAULT_ZODIAC_SIGN);
  saveZodiacSign('naga', mem);
  assert.equal(mem.getItem(THAI_ZODIAC_STORAGE_KEY), 'naga');
  assert.equal(loadSavedZodiacSign(mem), 'naga');
  mem.setItem(THAI_ZODIAC_STORAGE_KEY, 'not-a-sign');
  assert.equal(loadSavedZodiacSign(mem), DEFAULT_ZODIAC_SIGN);

  // 4. All 8 generated Issue 20 static HTML editions include the 6th Horoscope tab, 12 signs & valid script
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    assert.ok(SERVICE_DESK_TAB_LABELS[lang.code].horoscopeTab.length > 0);
    assert.ok(THAI_HOROSCOPE_UI_LABELS[lang.code].heading.length > 0);

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-20/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-service-tab="horoscope"/, `${lang.code}: missing horoscope service desk tab`);
    assert.match(html, /data-service-panel="horoscope"/, `${lang.code}: missing horoscope service desk panel`);
    assert.match(html, /data-zodiac-desk="true"/, `${lang.code}: missing zodiac desk container`);
    assert.match(html, /data-zodiac-year-input="true"/, `${lang.code}: missing birth-year finder input`);
    assert.match(html, /data-zodiac-compat-jump=/, `${lang.code}: missing compatible sign jump control`);
    const signButtons = html.match(/data-zodiac-sign="[a-z]+"/g) ?? [];
    assert.equal(signButtons.length, 12, `${lang.code}: expected all 12 Thai zodiac sign buttons`);

    // Validate all inline scripts in the static HTML parse cleanly
    const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    assert.ok(scriptMatches.length >= 1, `${lang.code}: expected inline script blocks`);
    for (const m of scriptMatches) {
      assert.doesNotThrow(() => new vm.Script(m[1]), `${lang.code}: inline script syntax error`);
    }
  }
});

test('homepage automatic browser/smartphone language redirect supports strictly the 8 app languages with ?lang= priority and German fallback', async () => {
  // 1. Pure tag normalization & strict 8-language whitelist
  assert.deepEqual([...SUPPORTED_APP_LANGS], ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es', 'it']);
  assert.equal(normalizeLanguageTagToSupportedLang('de-AT'), 'de');
  assert.equal(normalizeLanguageTagToSupportedLang('th-TH-u-ca-buddhist'), 'th');
  assert.equal(normalizeLanguageTagToSupportedLang('en_GB'), 'en');
  assert.equal(normalizeLanguageTagToSupportedLang('ru-RU'), 'ru');
  assert.equal(normalizeLanguageTagToSupportedLang('zh-Hans-CN'), 'zh');
  assert.equal(normalizeLanguageTagToSupportedLang('zh-TW'), 'zh');
  assert.equal(normalizeLanguageTagToSupportedLang('fr-CH'), 'fr');
  assert.equal(normalizeLanguageTagToSupportedLang('es-419'), 'es');
  assert.equal(normalizeLanguageTagToSupportedLang('it-IT'), 'it');

  // Unsupported browser/smartphone languages must NEVER match
  for (const unsupported of ['ja-JP', 'ko-KR', 'nl-NL', 'pt-BR', 'pl-PL', 'vi-VN', 'ar-SA', 'sv-SE', '', '  ', null, undefined]) {
    assert.equal(
      normalizeLanguageTagToSupportedLang(unsupported),
      null,
      `Expected unsupported tag ${String(unsupported)} to return null`
    );
  }

  // 2. Preference ordering & fallback across navigator.languages + navigator.language
  assert.equal(detectSupportedBrowserLang(['ja-JP', 'it-CH', 'en-US'], 'ja-JP'), 'it');
  assert.equal(detectSupportedBrowserLang(['nl-NL', 'ko-KR'], 'fr-FR'), 'fr');
  assert.equal(detectSupportedBrowserLang(['ja-JP', 'nl-NL', 'pt-BR'], 'ja-JP'), null);
  assert.equal(detectSupportedBrowserLang([], 'th-TH'), 'th');
  assert.equal(detectSupportedBrowserLang(null, 'zh-HK'), 'zh');

  // 3. Homepage language resolver (?lang= priority > browser language > 'de' fallback)
  assert.equal(
    resolveHomepageBrowserLang({ search: '?lang=es', navigatorLanguages: ['en-US', 'fr-FR'], navigatorLanguage: 'en-US' }),
    'es'
  );
  assert.equal(
    resolveHomepageBrowserLang({ search: '?lang=ja', navigatorLanguages: ['it-IT'], navigatorLanguage: 'it-IT' }),
    'it'
  );
  assert.equal(
    resolveHomepageBrowserLang({ search: '', navigatorLanguages: ['ja-JP', 'nl-NL'], navigatorLanguage: 'ja-JP' }),
    'de'
  );
  assert.equal(
    resolveHomepageBrowserLang({ search: '', navigatorLanguages: ['ru-RU'], navigatorLanguage: 'ru-RU' }),
    'ru'
  );

  // 4. SPA homepage redirect target (runs ONLY on '/' and '/index.html', never on explicit '/de.html' or '?lang=...')
  assert.equal(
    resolveSpaHomepageRedirectTarget({ pathname: '/', navigatorLanguages: ['it-IT', 'en-US'] }),
    '/it.html'
  );
  assert.equal(
    resolveSpaHomepageRedirectTarget({ pathname: '/index.html', search: '?utm_source=test', hash: '#bangkok', navigatorLanguages: ['zh-Hans-CN'] }),
    '/zh.html?utm_source=test#bangkok'
  );
  assert.equal(
    resolveSpaHomepageRedirectTarget({ pathname: '/', navigatorLanguages: ['de-DE', 'en-US'] }),
    null
  );
  assert.equal(
    resolveSpaHomepageRedirectTarget({ pathname: '/', navigatorLanguages: ['ja-JP', 'ko-KR'] }),
    null
  );
  assert.equal(
    resolveSpaHomepageRedirectTarget({ pathname: '/de.html', navigatorLanguages: ['en-US', 'it-IT'] }),
    null
  );
  assert.equal(
    resolveSpaHomepageRedirectTarget({ pathname: '/fr.html', navigatorLanguages: ['en-US'] }),
    null
  );
  assert.equal(
    resolveSpaHomepageRedirectTarget({ pathname: '/', search: '?lang=de', navigatorLanguages: ['en-US'] }),
    null
  );

  // 5. Execute actual inline redirect script from root /index.html in a VM sandbox
  const rootDir = path.resolve(import.meta.dirname, '../..');
  const rootIndexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const spaRedirectMatch = rootIndexHtml.match(/<script data-homepage-lang-redirect="true">([\s\S]*?)<\/script>/);
  assert.ok(spaRedirectMatch, 'Root index.html must contain data-homepage-lang-redirect inline script');
  const spaRedirectCode = spaRedirectMatch[1];

  const runSpaRedirect = (opts: {
    pathname: string;
    search?: string;
    hash?: string;
    languages?: string[];
    language?: string;
  }): string | null => {
    let redirectedTo: string | null = null;
    const loc = {
      pathname: opts.pathname,
      search: opts.search ?? '',
      hash: opts.hash ?? '',
      replace(url: string) {
        redirectedTo = url;
      },
    };
    const sandbox = {
      location: loc,
      window: { location: loc },
      navigator: {
        languages: opts.languages ?? [],
        language: opts.language ?? '',
      },
      URLSearchParams,
    };
    vm.runInNewContext(spaRedirectCode, sandbox);
    return redirectedTo;
  };

  assert.equal(runSpaRedirect({ pathname: '/', languages: ['it-IT', 'en-US'], language: 'it-IT' }), '/it.html');
  assert.equal(runSpaRedirect({ pathname: '/index.html', languages: ['ja-JP', 'th-TH'], language: 'ja-JP' }), '/th.html');
  assert.equal(runSpaRedirect({ pathname: '/', languages: ['zh-Hans-CN'], language: 'zh-Hans-CN' }), '/zh.html');
  assert.equal(runSpaRedirect({ pathname: '/', languages: ['de-CH', 'en-US'], language: 'de-CH' }), null);
  assert.equal(runSpaRedirect({ pathname: '/', languages: ['ja-JP', 'ko-KR'], language: 'ja-JP' }), null);
  assert.equal(runSpaRedirect({ pathname: '/de.html', languages: ['en-US'], language: 'en-US' }), null);
  assert.equal(runSpaRedirect({ pathname: '/', search: '?lang=de', languages: ['fr-FR'], language: 'fr-FR' }), null);
  assert.equal(runSpaRedirect({ pathname: '/', search: '?foo=1', hash: '#phuket', languages: ['es-MX'] }), '/es.html?foo=1#phuket');

  // 6. Execute actual generated ausgaben/index.html redirect script in a VM sandbox
  const archiveRootHtml = fs.readFileSync(path.join(rootDir, 'ausgaben/index.html'), 'utf8');
  const archiveScripts = [...archiveRootHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(archiveScripts.length >= 2, 'ausgaben/index.html must contain HTTPS guard and redirect script');
  const latestRedirectCode = archiveScripts[archiveScripts.length - 1][1];
  const latestManifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'ausgaben/latest.json'), 'utf8'));

  const runLatestRedirect = async (opts: {
    search?: string;
    languages?: string[];
    language?: string;
  }): Promise<string | null> => {
    let redirectedTo: string | null = null;
    const loc = {
      protocol: 'https:',
      search: opts.search ?? '',
      replace(url: string) {
        redirectedTo = url;
      },
    };
    const win: Record<string, unknown> = {
      location: loc,
      setTimeout: () => 1,
      clearTimeout: () => {},
      fetch: async () => ({
        ok: true,
        json: async () => latestManifest,
      }),
    };
    const sandbox = {
      window: win,
      navigator: {
        languages: opts.languages ?? [],
        language: opts.language ?? '',
      },
      URLSearchParams,
      Date,
    };
    vm.runInNewContext(latestRedirectCode, sandbox);
    await new Promise((resolve) => setTimeout(resolve, 15));
    return redirectedTo;
  };

  assert.equal(
    await runLatestRedirect({ languages: ['fr-CH', 'de-DE'], language: 'fr-CH' }),
    'ausgabe-21/thailand-aktuell-fr.html'
  );
  assert.equal(
    await runLatestRedirect({ languages: ['ja-JP', 'ru-RU'], language: 'ja-JP' }),
    'ausgabe-21/thailand-aktuell-ru.html'
  );
  assert.equal(
    await runLatestRedirect({ languages: ['nl-NL', 'pt-BR'], language: 'nl-NL' }),
    'ausgabe-21/thailand-aktuell-de.html'
  );
  assert.equal(
    await runLatestRedirect({ search: '?lang=es', languages: ['en-US'], language: 'en-US' }),
    'ausgabe-21/thailand-aktuell-es.html'
  );
  assert.equal(
    await runLatestRedirect({ search: '?lang=de', languages: ['it-IT'], language: 'it-IT' }),
    'ausgabe-21/thailand-aktuell-de.html'
  );

  // 7. Execute actual generated ausgaben/ausgabe-21/index.html redirect script in a VM sandbox
  const issueIndexHtml = fs.readFileSync(path.join(rootDir, 'ausgaben/ausgabe-21/index.html'), 'utf8');
  const issueScripts = [...issueIndexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(issueScripts.length >= 2, 'ausgaben/ausgabe-21/index.html must contain HTTPS guard and redirect script');
  const issueRedirectCode = issueScripts[issueScripts.length - 1][1];

  const runIssueRedirect = (opts: {
    search?: string;
    languages?: string[];
    language?: string;
  }): string | null => {
    let redirectedTo: string | null = null;
    const loc = {
      search: opts.search ?? '',
      replace(url: string) {
        redirectedTo = url;
      },
    };
    vm.runInNewContext(issueRedirectCode, {
      window: { location: loc },
      navigator: {
        languages: opts.languages ?? [],
        language: opts.language ?? '',
      },
      URLSearchParams,
    });
    return redirectedTo;
  };

  assert.equal(runIssueRedirect({ languages: ['th-TH'], language: 'th-TH' }), 'thailand-aktuell-th.html');
  assert.equal(runIssueRedirect({ languages: ['it-CH'], language: 'it-CH' }), 'thailand-aktuell-it.html');
  assert.equal(runIssueRedirect({ languages: ['sv-SE'], language: 'sv-SE' }), 'thailand-aktuell-de.html');
  assert.equal(runIssueRedirect({ search: '?lang=en', languages: ['de-DE'], language: 'de-DE' }), 'thailand-aktuell-en.html');
});

test('historical 7-day market charts cover both SET indices and all 6 major currencies with accurate math, SVG geometry, and 1:1 static HTML parity across all 8 languages', () => {
  // 1. Verified 7-day history structure (Issues 15–21, 27.12.2026–02.01.2027)
  assert.equal(SEVEN_DAY_MARKET_HISTORY.length, 7);
  assert.equal(SEVEN_DAY_MARKET_HISTORY[0].shortDate, '27.12.');
  assert.equal(SEVEN_DAY_MARKET_HISTORY[6].shortDate, '02.01.');
  assert.deepEqual([...SEVEN_DAY_INDEX_SYMBOLS], ['SET', 'SET50']);
  assert.deepEqual([...SEVEN_DAY_CURRENCY_SYMBOLS], ['EUR/THB', 'USD/THB', 'CHF/THB', 'GBP/THB', 'CNY/THB', 'RUB/THB']);
  assert.equal(SEVEN_DAY_ALL_SYMBOLS.length, 8);

  const seriesList = buildSevenDayMarketSeries(THAI_MARKET_DATA);
  assert.equal(seriesList.length, 8);

  // Verify SET & SET50 positive 7-day trajectories and live Issue 21 alignment
  const setSeries = seriesList.find((s) => s.symbol === 'SET');
  const set50Series = seriesList.find((s) => s.symbol === 'SET50');
  const eurSeries = seriesList.find((s) => s.symbol === 'EUR/THB');
  const rubSeries = seriesList.find((s) => s.symbol === 'RUB/THB');
  assert.ok(setSeries && set50Series && eurSeries && rubSeries);

  assert.equal(setSeries.latestValue, 1487.13);
  assert.equal(setSeries.firstValue, 1467.69);
  assert.equal(setSeries.direction, 'up');
  assert.equal(setSeries.points[0].prevDiff, null);
  assert.equal(setSeries.points[6].prevDiff, 0);

  assert.equal(set50Series.latestValue, 1009);
  assert.equal(set50Series.direction, 'up');

  assert.equal(eurSeries.latestValue, 35.96);
  assert.equal(eurSeries.maxValue, 36.69);
  assert.equal(eurSeries.minValue, 35.96);
  assert.equal(eurSeries.direction, 'down');

  // Verify deterministic SVG geometry and zero external URLs for all 8 instruments
  for (const s of seriesList) {
    assert.equal(s.points.length, 7, `${s.symbol}: expected 7 daily points`);
    assert.ok(s.minValue <= s.avgValue && s.avgValue <= s.maxValue, `${s.symbol}: avg must lie within [min, max]`);
    const geom = buildSevenDayChartGeometry(s, 'de');
    assert.equal(geom.points.length, 7);
    assert.equal(geom.gridLines.length, 3);
    assert.equal(geom.polylinePoints.split(' ').length, 7);

    const miniSvg = renderStaticSevenDayMiniSvg(s);
    assert.match(miniSvg, /^<svg\b[^>]+viewBox="0 0 72 22"/);
    assert.doesNotMatch(miniSvg, /https?:\/\//i);

    const detailSvg = renderStaticSevenDayDetailSvg(s, 'de', 5);
    assert.match(detailSvg, /^<svg\b[^>]+viewBox="0 0 540 188"/);
    assert.equal((detailSvg.match(/data-m7-day-node="/g) ?? []).length, 7);
    assert.doesNotMatch(detailSvg, /https?:\/\//i);
  }

  // 2. All 8 languages localized & all 8 static HTML editions render 1:1 interactive 7-day charts
  const rootDir = path.resolve(import.meta.dirname, '../..');
  for (const lang of LANGUAGES) {
    const labels = SEVEN_DAY_CHART_LABELS[lang.code];
    assert.ok(labels.heading.length > 3, `${lang.code}: missing 7-day chart heading`);
    assert.ok(labels.indicesFilterLabel.length > 2, `${lang.code}: missing indicesFilterLabel`);
    assert.ok(labels.currenciesFilterLabel.length > 2, `${lang.code}: missing currenciesFilterLabel`);
    for (const sym of SEVEN_DAY_ALL_SYMBOLS) {
      assert.ok(labels.symbolLabels[sym].length > 2, `${lang.code}/${sym}: missing symbol label`);
    }

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-market-7day-charts="true"/, `${lang.code}: missing 7-day market charts section`);
    assert.ok(html.includes(labels.heading), `${lang.code}: missing localized 7-day heading`);
    assert.equal(
      (html.match(/data-m7-symbol="[^"]+"/g) ?? []).length,
      8,
      `${lang.code}: expected 8 instrument selector rows (2 SET indices + 6 currencies)`
    );
    assert.equal(
      (html.match(/data-m7-day="\d+"/g) ?? []).length,
      7,
      `${lang.code}: expected 7 daily selector buttons`
    );
    assert.match(html, /initSevenDayMarketCharts\(\);/, `${lang.code}: missing initSevenDayMarketCharts call`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(() => new vm.Script(m[1]), `${lang.code}: inline script syntax error`);
    }
  }
});

test('compact language dropdown hides all 8 languages behind active flag + chevron arrow across editions, article pages, and archive', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. All 8 static editions (root & ausgabe-21)
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-lang-dropdown="true"/, `${lang.code}: missing dropdown wrapper`);
    assert.match(
      html,
      new RegExp(
        `data-lang-dropdown-toggle="true"[^>]+aria-expanded="false"[\\s\\S]*?src="img/flag-${lang.code}\\.svg"[\\s\\S]*?lang-dropdown-chevron`
      ),
      `${lang.code}: trigger button must show active flag + chevron arrow`
    );
    assert.match(html, /data-lang-dropdown-menu="true" hidden/, `${lang.code}: menu must start collapsed (hidden)`);
    assert.doesNotMatch(html, /class="flag-list"/, `${lang.code}: inline flag-list bar must be replaced by dropdown`);
    assert.equal(
      (html.match(/class="flag-link(?:\s+is-active)?"/g) ?? []).length,
      8,
      `${lang.code}: dropdown menu must contain all 8 language links`
    );
  }

  // 2. Sample standalone article page
  const firstArticleDe = path.join(
    rootDir,
    'ausgaben/ausgabe-21',
    ARTICLE_PAGES_DIR,
    getArticlePageFilename(EDITIONS.de.rubrics[0].articles[0].id, 'de')
  );
  const articleHtml = fs.readFileSync(firstArticleDe, 'utf8');
  assert.match(articleHtml, /data-lang-dropdown="true"/, 'Standalone article missing language dropdown');
  assert.match(articleHtml, /data-lang-dropdown-toggle="true"[^>]+aria-expanded="false"/);
  assert.match(articleHtml, /data-lang-dropdown-menu="true" hidden/);
  assert.equal((articleHtml.match(/class="flag-link(?:\s+is-active)?"/g) ?? []).length, 8);

  // 3. Archive overview (ausgaben/archiv.html)
  const archiveHtml = fs.readFileSync(path.join(rootDir, 'ausgaben/archiv.html'), 'utf8');
  assert.match(archiveHtml, /data-lang-dropdown="true"/, 'Archive overview missing language dropdown');
  assert.match(archiveHtml, /data-archive-lang-trigger-flag="true"/, 'Archive overview missing dynamic trigger flag');
  assert.match(archiveHtml, /data-lang-dropdown-menu="true" hidden/, 'Archive overview dropdown must start collapsed');
  assert.equal((archiveHtml.match(/data-archive-ui-lang="[a-z]{2}"/g) ?? []).length, 8);
});

test('Live PM2.5 & UV Monitor and collapsible secondary broadsheet widgets work accurately across pure logic, persistence, and all 8 static HTML editions', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. Air Quality & UV pure math, classification, URL builder, and Open-Meteo parser
  assert.equal(DEFAULT_AIR_QUALITY_READINGS.length, 8);
  assert.equal(AIR_QUALITY_REGION_ORDER.length, 8);
  assert.equal(classifyPm25Tier(8), 'good');
  assert.equal(classifyPm25Tier(25), 'moderate');
  assert.equal(classifyPm25Tier(45), 'sensitive');
  assert.equal(classifyPm25Tier(90), 'unhealthy');
  assert.equal(classifyPm25Tier(180), 'very-unhealthy');

  assert.equal(classifyUvTier(2), 'low');
  assert.equal(classifyUvTier(4), 'moderate');
  assert.equal(classifyUvTier(7), 'high');
  assert.equal(classifyUvTier(9), 'very-high');
  assert.equal(classifyUvTier(11.5), 'extreme');

  assert.equal(computeUsAqiFromPm25(12), 50);
  assert.ok(computeUsAqiFromPm25(52) >= 135 && computeUsAqiFromPm25(52) <= 150);
  assert.ok(computePm25MeterPct(60) >= 40 && computePm25MeterPct(60) <= 60);
  assert.equal(computeUvMeterPct(12), 100);

  const summary = summarizeAirQualityNational(DEFAULT_AIR_QUALITY_READINGS);
  assert.equal(summary.totalRegions, 8);
  assert.equal(summary.hotspotRegion.id, 'bangkok');
  assert.equal(summary.cleanestRegion.id, 'koh-samui');
  assert.equal(summary.peakUvRegion.id, 'koh-chang');
  assert.equal(summary.elevatedCount, 0);

  const apiUrl = buildOpenMeteoAirQualityUrl(DEFAULT_AIR_QUALITY_READINGS);
  assert.match(apiUrl, /^https:\/\/air-quality-api\.open-meteo\.com\/v1\/air-quality\?latitude=/);
  assert.match(apiUrl, /current=pm2_5,pm10,us_aqi,uv_index/);

  const livePayload = DEFAULT_AIR_QUALITY_READINGS.map((r, idx) => ({
    current: {
      pm2_5: 10 + idx * 5,
      pm10: 20 + idx * 6,
      us_aqi: 40 + idx * 12,
      uv_index: 6 + (idx % 4),
    },
  }));
  const parsedLive = parseOpenMeteoAirQualityResponse(livePayload, DEFAULT_AIR_QUALITY_READINGS);
  assert.ok(parsedLive && parsedLive.length === 8);
  assert.equal(parsedLive[0].pm25, 10);
  assert.equal(parsedLive[0].usAqi, 40);
  assert.equal(parsedLive[0].uvIndex, 6);
  assert.equal(parseOpenMeteoAirQualityResponse(null), null);
  assert.equal(parseOpenMeteoAirQualityResponse({}), null);

  for (const lang of LANGUAGES) {
    const labels = AIR_QUALITY_UI_LABELS[lang.code];
    assert.ok(labels.heading.length > 4, `${lang.code}: missing air quality heading`);
    assert.ok(labels.refreshButtonLabel.length > 2, `${lang.code}: missing refresh label`);
    for (const rId of AIR_QUALITY_REGION_ORDER) {
      assert.ok(labels.regionNames[rId].length > 1, `${lang.code}: missing region name for ${rId}`);
    }
    const advisory = buildAirQualityAdvisory(summary, lang.code);
    assert.ok(advisory.length > 20, `${lang.code}: advisory text too short`);
  }

  // 2. Collapsible broadsheet widget defaults, sanitization, toggling, and storage persistence
  assert.equal(DEFAULT_COLLAPSIBLE_STATE['front-weather'], true);
  assert.equal(DEFAULT_COLLAPSIBLE_STATE['air-uv'], false);
  assert.equal(DEFAULT_COLLAPSIBLE_STATE['markets-charts'], false);
  assert.equal(DEFAULT_COLLAPSIBLE_STATE.servicebox, false);
  assert.equal(DEFAULT_COLLAPSIBLE_STATE['daily-quiz'], false);
  assert.equal(DEFAULT_COLLAPSIBLE_STATE.archive, false);

  const sanitized = sanitizeCollapsibleWidgetState({
    'air-uv': true,
    servicebox: 'yes',
    unknownKey: true,
  });
  assert.equal(sanitized['air-uv'], true);
  assert.equal(sanitized.servicebox, false);
  assert.equal(sanitized['front-weather'], true);

  const storage = createMemoryStorage();
  assert.deepEqual(loadCollapsibleWidgetState(storage), DEFAULT_COLLAPSIBLE_STATE);
  const toggled = toggleCollapsibleWidget(DEFAULT_COLLAPSIBLE_STATE, 'air-uv');
  assert.equal(toggled['air-uv'], true);
  const openedArchive = setCollapsibleWidgetOpen(toggled, 'archive', true);
  saveCollapsibleWidgetState(openedArchive, storage);
  assert.deepEqual(loadCollapsibleWidgetState(storage), openedArchive);

  for (const lang of LANGUAGES) {
    const cLabels = COLLAPSIBLE_WIDGET_LABELS[lang.code];
    assert.ok(cLabels.expandLabel.length > 1, `${lang.code}: missing expand label`);
    assert.ok(cLabels.collapseLabel.length > 1, `${lang.code}: missing collapse label`);
    assert.ok(cLabels.marketsChartsSummaryLabel.length > 5, `${lang.code}: missing markets charts summary`);
  }

  // 3. Full 1:1 static HTML parity across all 8 Issue 21 editions
  for (const lang of LANGUAGES) {
    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-air-quality-uv="true"/, `${lang.code}: missing Air Quality & UV strip`);
    assert.match(html, /data-air-refresh="true"/, `${lang.code}: missing on-demand Air Quality refresh button`);
    for (const rId of AIR_QUALITY_REGION_ORDER) {
      assert.match(
        html,
        new RegExp(`data-air-region="${rId}"`),
        `${lang.code}: missing static PM2.5/UV region card for ${rId}`
      );
    }
    for (const wId of COLLAPSIBLE_WIDGET_IDS) {
      assert.match(
        html,
        new RegExp(`data-collapsible-widget="${wId}"`),
        `${lang.code}: missing collapsible widget container for ${wId}`
      );
      assert.match(
        html,
        new RegExp(`data-collapsible-toggle="${wId}"`),
        `${lang.code}: missing collapsible toggle button for ${wId}`
      );
      assert.match(
        html,
        new RegExp(`data-collapsible-body="${wId}"`),
        `${lang.code}: missing collapsible body wrapper for ${wId}`
      );
    }
    assert.match(html, /initCollapsibleWidgets\(\);/, `${lang.code}: missing initCollapsibleWidgets() call`);
    assert.match(html, /initAirQualityUv\(\);/, `${lang.code}: missing initAirQualityUv() call`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(() => new vm.Script(m[1]), `${lang.code}: inline script syntax error`);
    }
  }
});

test('TDAC digital arrival card entry guide, 72-hour window calculator, and eligibility checker work accurately across pure logic and all 8 static HTML editions', () => {
  const rootDir = path.resolve(import.meta.dirname, '../..');

  // 1. Pure 72-hour window calculator
  const tooEarly = calculateTdacWindow('2027-01-07', DEFAULT_TDAC_REFERENCE_DATE);
  assert.ok(tooEarly);
  assert.equal(tooEarly.windowStartIsoDate, '2027-01-04');
  assert.equal(tooEarly.daysUntilWindowOpens, 2);
  assert.equal(tooEarly.daysUntilArrival, 5);
  assert.equal(tooEarly.status, 'too_early');

  const openNow = calculateTdacWindow('2027-01-04', DEFAULT_TDAC_REFERENCE_DATE);
  assert.ok(openNow);
  assert.equal(openNow.windowStartIsoDate, '2027-01-01');
  assert.equal(openNow.daysUntilWindowOpens, -1);
  assert.equal(openNow.daysUntilArrival, 2);
  assert.equal(openNow.status, 'open_now');

  const boundaryOpen = calculateTdacWindow('2027-01-05', DEFAULT_TDAC_REFERENCE_DATE);
  assert.ok(boundaryOpen);
  assert.equal(boundaryOpen.windowStartIsoDate, '2027-01-02');
  assert.equal(boundaryOpen.daysUntilWindowOpens, 0);
  assert.equal(boundaryOpen.status, 'open_now');

  const today = calculateTdacWindow('2027-01-02', DEFAULT_TDAC_REFERENCE_DATE);
  assert.ok(today);
  assert.equal(today.status, 'arrival_today');

  const past = calculateTdacWindow('2026-12-30', DEFAULT_TDAC_REFERENCE_DATE);
  assert.ok(past);
  assert.equal(past.status, 'past');

  assert.equal(calculateTdacWindow('2027-02-30', DEFAULT_TDAC_REFERENCE_DATE), null);
  assert.equal(calculateTdacWindow('invalid-date', DEFAULT_TDAC_REFERENCE_DATE), null);

  // 2. Pure traveler eligibility checker (all 6 categories)
  assert.equal(TDAC_TRAVELER_TYPES.length, 6);
  assert.equal(checkTdacRequirement('tourist_visa_exempt').required, true);
  assert.equal(checkTdacRequirement('visa_holder_expat').required, true);
  const familyVerdict = checkTdacRequirement('family_with_children');
  assert.equal(familyVerdict.required, true);
  assert.equal(familyVerdict.groupSubmissionNote, true);
  assert.equal(checkTdacRequirement('airside_transit').required, false);
  assert.equal(checkTdacRequirement('thai_national').required, false);
  assert.equal(checkTdacRequirement('border_pass').required, false);

  // 3. Complete 8-language localization + 1:1 static HTML parity in Issue 21
  assert.equal(TDAC_OFFICIAL_URL, 'https://tdac.immigration.go.th');
  assert.equal(TDAC_OFFICIAL_HOST, 'tdac.immigration.go.th');

  for (const lang of LANGUAGES) {
    const copy = TDAC_GUIDE_LABELS[lang.code];
    assert.ok(copy.heading.length > 6, `${lang.code}: missing TDAC heading`);
    assert.ok(copy.scamWarning.length > 20, `${lang.code}: missing TDAC scam warning`);
    assert.equal(copy.steps.length, 4, `${lang.code}: expected 4 TDAC entry steps`);
    assert.equal(copy.checklist.length, 5, `${lang.code}: expected 5 TDAC checklist items`);
    assert.ok(SERVICE_DESK_TAB_LABELS[lang.code].tdacTab.length > 3, `${lang.code}: missing tdacTab label`);
    assert.ok(
      COLLAPSIBLE_WIDGET_LABELS[lang.code].serviceSummaryLabel.includes('TDAC'),
      `${lang.code}: serviceSummaryLabel should mention TDAC`
    );

    const html = fs.readFileSync(
      path.join(rootDir, `ausgaben/ausgabe-21/thailand-aktuell-${lang.code}.html`),
      'utf8'
    );
    assert.match(html, /data-service-tab="tdac"/, `${lang.code}: missing TDAC Service Desk tab`);
    assert.match(html, /data-service-panel="tdac"/, `${lang.code}: missing TDAC Service Desk panel`);
    assert.match(html, /data-tdac-calc="true"/, `${lang.code}: missing interactive TDAC container`);
    assert.match(html, /href="https:\/\/tdac\.immigration\.go\.th"/, `${lang.code}: missing official TDAC link`);
    assert.match(html, /data-tdac-arrival-date="true"/, `${lang.code}: missing TDAC arrival date input`);
    assert.match(html, /data-tdac-traveler-type="true"/, `${lang.code}: missing TDAC traveler select`);
    assert.ok(html.includes(copy.heading), `${lang.code}: missing localized TDAC heading in static HTML`);
    assert.ok(html.includes(copy.requiredBadge), `${lang.code}: missing localized TDAC required badge`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(() => new vm.Script(m[1]), `${lang.code}: inline script syntax error after TDAC`);
    }
  }
});


