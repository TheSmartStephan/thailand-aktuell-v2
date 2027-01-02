import { useEffect, useMemo, useRef, useState } from 'react';
import { ARCHIVE_LABELS, PUBLISHED_ISSUES_FALLBACK, type PublishedIssueEntry } from './data/archiveCatalog';
import { EDITIONS, resolveActiveLang } from './data/editions';
import {
  CONSENT_STORAGE_KEY,
  createConsentChoice,
  hasExternalMediaConsent,
  loadConsent,
  saveConsent,
  type ConsentPreferences,
} from './data/privacyConsent';
import {
  CURRENT_ISSUE_SLUG,
  SHARED_MEDIA_STORAGE_KEY,
  SHARED_VIDEO_STORAGE_KEY,
  isLocalImgVideoPath,
  loadSharedMedia,
  saveSharedImage,
  saveSharedVideo,
} from './data/sharedMedia';
import { LANGUAGES, type MediaSlotId, type RubricId } from './data/types';
import { Masthead } from './components/Masthead';
import { EditionSearchBar, type BookmarkedArticleItem } from './components/EditionSearchBar';
import { FloatingQuickNav } from './components/FloatingQuickNav';
import { FrontPageDigestStrip } from './components/FrontPageDigestStrip';
import { FrontPageWeatherStrip } from './components/WeatherWidgets';
import { AirQualityUvStrip } from './components/AirQualityUvStrip';
import { MarketsWidget } from './components/MarketsWidget';
import { EditorialCartoon } from './components/EditorialCartoon';
import { RubricSection } from './components/RubricSection';
import { ThailandServiceBox, type ServiceDeskTab } from './components/ThailandServiceBox';
import { DailyQuizWidget } from './components/DailyQuizWidget';
import { ConsentAdSlot } from './components/ConsentAdSlot';
import { SubscribeRssBox } from './components/SubscribeRssBox';
import { OfflineStatusBanner } from './components/PwaInstallControl';
import { PublishedIssuesArchive } from './components/PublishedIssuesArchive';
import { PrivacySection } from './components/PrivacySection';
import { ImpressumFooter } from './components/ImpressumFooter';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { FocusReaderModal } from './components/FocusReaderModal';
import { PhotoInsertModal } from './components/PhotoInsertModal';
import { EditorialMediaHubModal } from './components/EditorialMediaHubModal';
import { BreakingNewsTicker } from './components/BreakingNewsTicker';
import { BreakingTickerEditorModal } from './components/BreakingTickerEditorModal';
import {
  BREAKING_TICKER_STORAGE_KEY,
  loadBreakingTickerFromStorage,
  resolveBreakingTickerEntries,
  sanitizeBreakingTickerConfig,
  saveBreakingTickerToStorage,
  type BreakingTickerConfig,
} from './utils/breakingNewsTicker';
import { OG_LOCALES, buildEditionJsonLd, getArticleSeo } from './utils/articleSeo';
import {
  BOOKMARKS_STORAGE_KEY,
  BOOKMARK_UI_LABELS,
  loadBookmarksForIssue,
  saveBookmarksForIssue,
  toggleBookmarkId,
} from './utils/bookmarks';
import {
  COLLAPSIBLE_WIDGET_STORAGE_KEY,
  loadCollapsibleWidgetState,
  saveCollapsibleWidgetState,
  setCollapsibleWidgetOpen,
  toggleCollapsibleWidget,
  type CollapsibleWidgetId,
  type CollapsibleWidgetState,
} from './utils/collapsibleWidgets';
import {
  READ_ARTICLES_STORAGE_KEY,
  buildFocusArticleSequence,
  calculateReadingProgress,
  findFirstUnreadArticleId,
  loadReadArticlesForIssue,
  markArticleReadId,
  resolveAdjacentFocusArticles,
  saveReadArticlesForIssue,
  toggleArticleReadId,
} from './utils/focusReader';
import { extractFrontPageDigest } from './utils/frontPageDigest';
import { extractFrontPageCityForecasts } from './utils/frontWeatherForecast';
import { buildStandaloneEditionHtml, triggerHtmlDownload } from './utils/htmlExporter';
import {
  MY_THAILAND_STORAGE_KEY,
  VALID_RUBRIC_IDS,
  isRubricVisibleInMyThailand,
  loadMyThailandPrefs,
  saveMyThailandPrefs,
  toggleMyThailandRubric,
  type MyThailandPrefs,
} from './utils/myThailandFilter';
import { READER_UI_LABELS, estimateReadingMinutes, matchesArticleSearch } from './utils/readerTools';
import {
  applyReadingPrefsToDocument,
  loadReadingPrefs,
  saveReadingPrefs,
  stepFontSize,
  type ReadingPreferences,
  type ReadingTheme,
} from './utils/readingExperience';
import {
  buildAllEditionAudioItems,
  buildAudioQueueForMode,
  buildDailyBriefingItems,
  getSpeechTextForQueueMode,
  loadSavedPlaybackRate,
  savePlaybackRate,
  type BriefingPlaybackRate,
  type BriefingQueueMode,
} from './utils/audioBriefing';
import {
  createArticleSpeechController,
  type ArticleSpeechController,
  type ArticleSpeechState,
} from './utils/speechReader';
import { buildThailandMapRegions } from './utils/thailandMap';
import { downloadWebPackageZip } from './utils/zipExporter';

export default function App() {
  const activeLang = resolveActiveLang();
  const edition = EDITIONS[activeLang];
  const { ui } = edition;

  const [sharedImages, setSharedImages] = useState<Partial<Record<MediaSlotId, string>>>(
    () => loadSharedMedia().images
  );
  const [sharedVideoUrl, setSharedVideoUrl] = useState<string>(() => loadSharedMedia().videoUrl);

  const [modalSlot, setModalSlot] = useState<{ slotId: MediaSlotId; caption: string } | null>(null);
  const [mediaHubOpen, setMediaHubOpen] = useState<boolean>(false);
  const [breakingTicker, setBreakingTicker] = useState<BreakingTickerConfig>(() =>
    loadBreakingTickerFromStorage()
  );
  const [tickerEditorOpen, setTickerEditorOpen] = useState<boolean>(false);
  const [tickerSaving, setTickerSaving] = useState<boolean>(false);
  const tickerSyncSeqRef = useRef<number>(0);
  const tickerSyncInFlightRef = useRef<boolean>(false);
  const pendingTickerSyncRef = useRef<{
    config: BreakingTickerConfig;
    statusText: string;
    seq: number;
  } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [zipBusy, setZipBusy] = useState<boolean>(false);
  const [archivedIssues, setArchivedIssues] = useState<PublishedIssueEntry[]>(PUBLISHED_ISSUES_FALLBACK);
  const [isLiveReadOnly, setIsLiveReadOnly] = useState<boolean>(false);
  const [previewLiveMode, setPreviewLiveMode] = useState<boolean>(false);
  const [mediaHydrated, setMediaHydrated] = useState<boolean>(false);
  const effectiveLiveReadOnly = isLiveReadOnly || previewLiveMode;
  const [consent, setConsent] = useState<ConsentPreferences | null>(() => loadConsent());
  const [consentModalOpen, setConsentModalOpen] = useState<boolean>(false);
  const [editionSearchQuery, setEditionSearchQuery] = useState<string>('');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadBookmarksForIssue(CURRENT_ISSUE_SLUG)
  );
  const [readArticleIds, setReadArticleIds] = useState<string[]>(() =>
    loadReadArticlesForIssue(CURRENT_ISSUE_SLUG)
  );
  const [focusArticleId, setFocusArticleId] = useState<string | null>(null);
  const [bookmarksOnly, setBookmarksOnly] = useState<boolean>(false);
  const [myThailandPrefs, setMyThailandPrefs] = useState<MyThailandPrefs>(() =>
    loadMyThailandPrefs()
  );
  const [mapDrawerOpen, setMapDrawerOpen] = useState<boolean>(false);
  const [serviceTabRequest, setServiceTabRequest] = useState<{
    tab: ServiceDeskTab;
    nonce: number;
  } | null>(null);
  const [briefingDrawerOpen, setBriefingDrawerOpen] = useState<boolean>(false);
  const [briefingMode, setBriefingMode] = useState<BriefingQueueMode>('briefing');
  const [readingPrefs, setReadingPrefs] = useState<ReadingPreferences>(() => loadReadingPrefs());
  const [widgetState, setWidgetState] = useState<CollapsibleWidgetState>(() =>
    loadCollapsibleWidgetState()
  );
  const speechControllerRef = useRef<ArticleSpeechController | null>(null);
  const [speechState, setSpeechState] = useState<ArticleSpeechState>(() => ({
    activeArticleId: null,
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    supported:
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.SpeechSynthesisUtterance !== 'undefined',
    queueActive: false,
    queueMode: null,
    queueIndex: 0,
    queueTotal: 0,
    rate: loadSavedPlaybackRate(),
  }));

  useEffect(() => {
    const controller = createArticleSpeechController({
      initialRate: loadSavedPlaybackRate(),
    });
    speechControllerRef.current = controller;
    const unsubscribe = controller.subscribe(setSpeechState);
    return () => {
      unsubscribe();
      controller.dispose();
      speechControllerRef.current = null;
    };
  }, [activeLang]);

  function handleToggleArticleSpeech(articleId: string, text: string) {
    speechControllerRef.current?.toggleArticle(articleId, text, activeLang);
  }

  function handleStopArticleSpeech() {
    speechControllerRef.current?.stop();
  }

  function handlePlayQueueFromIndex(mode: BriefingQueueMode, startIndex: number) {
    const items = buildAudioQueueForMode(edition, mode, bookmarkedIds);
    if (items.length === 0) return;
    const tracks = items.map((item) => ({
      id: item.id,
      text: getSpeechTextForQueueMode(item, mode),
    }));
    speechControllerRef.current?.playQueue(tracks, startIndex, activeLang, mode, speechState.rate);
  }

  function handleToggleQueuePlayPause() {
    speechControllerRef.current?.togglePlayPause();
  }

  function handlePrevQueueTrack() {
    speechControllerRef.current?.prevTrack();
  }

  function handleNextQueueTrack() {
    speechControllerRef.current?.nextTrack();
  }

  function handleChangeSpeechRate(rate: BriefingPlaybackRate) {
    const normalized = savePlaybackRate(rate);
    speechControllerRef.current?.setRate(normalized);
  }

  useEffect(() => {
    applyReadingPrefsToDocument(readingPrefs);
  }, [readingPrefs]);

  function handleStepFontSize(delta: -1 | 1) {
    setReadingPrefs((prev) =>
      saveReadingPrefs({ ...prev, fontSize: stepFontSize(prev.fontSize, delta) })
    );
  }

  function handleChangeTheme(theme: ReadingTheme) {
    setReadingPrefs((prev) => saveReadingPrefs({ ...prev, theme }));
  }

  function resolveWidgetForAnchor(rawAnchor: string): CollapsibleWidgetId | null {
    const clean = rawAnchor.replace(/^#/, '');
    if (clean === 'servicebox') return 'servicebox';
    if (clean === 'tages-quiz') return 'daily-quiz';
    if (clean === 'archiv') return 'archive';
    if (clean === 'air-quality-uv') return 'air-uv';
    if (clean === 'markets-charts') return 'markets-charts';
    return null;
  }

  function handleToggleWidget(id: CollapsibleWidgetId) {
    setWidgetState((prev) => saveCollapsibleWidgetState(toggleCollapsibleWidget(prev, id)));
  }

  function handleEnsureWidgetOpen(id: CollapsibleWidgetId) {
    setWidgetState((prev) =>
      prev[id] ? prev : saveCollapsibleWidgetState(setCollapsibleWidgetOpen(prev, id, true))
    );
  }

  useEffect(() => {
    const openFromHash = (hash: string) => {
      const targetWidget = resolveWidgetForAnchor(hash);
      if (targetWidget) {
        setWidgetState((prev) =>
          prev[targetWidget]
            ? prev
            : saveCollapsibleWidgetState(setCollapsibleWidgetOpen(prev, targetWidget, true))
        );
      }
    };
    openFromHash(window.location.hash);
    const onHashChange = () => openFromHash(window.location.hash);
    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      const href = anchor?.getAttribute('href');
      if (href) openFromHash(href);
    };
    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('click', onAnchorClick);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('click', onAnchorClick);
    };
  }, []);

  function handleToggleBookmark(articleId: string) {
    setBookmarkedIds((prev) => saveBookmarksForIssue(CURRENT_ISSUE_SLUG, toggleBookmarkId(prev, articleId)));
  }

  function handleRemoveBookmark(articleId: string) {
    setBookmarkedIds((prev) =>
      saveBookmarksForIssue(
        CURRENT_ISSUE_SLUG,
        prev.filter((id) => id !== articleId)
      )
    );
  }

  function handleClearBookmarks() {
    setBookmarkedIds(saveBookmarksForIssue(CURRENT_ISSUE_SLUG, []));
    setBookmarksOnly(false);
  }

  function handleToggleMyThailandRubric(rubricId: RubricId) {
    setMyThailandPrefs((prev) => saveMyThailandPrefs(toggleMyThailandRubric(prev, rubricId)));
  }

  function handleToggleMyThailandEnabled() {
    setMyThailandPrefs((prev) =>
      saveMyThailandPrefs({
        rubrics: prev.rubrics,
        enabled: !prev.enabled && prev.rubrics.length > 0,
      })
    );
  }

  function handleSelectAllMyThailand() {
    setMyThailandPrefs(
      saveMyThailandPrefs({
        rubrics: [...VALID_RUBRIC_IDS],
        enabled: false,
      })
    );
  }

  function handleResetMyThailand() {
    setMyThailandPrefs(saveMyThailandPrefs({ rubrics: [], enabled: false }));
  }

  function handleMarkArticleRead(articleId: string) {
    setReadArticleIds((prev) =>
      saveReadArticlesForIssue(CURRENT_ISSUE_SLUG, markArticleReadId(prev, articleId))
    );
  }

  function handleToggleReadArticle(articleId: string) {
    setReadArticleIds((prev) =>
      saveReadArticlesForIssue(CURRENT_ISSUE_SLUG, toggleArticleReadId(prev, articleId))
    );
  }

  function handleOpenFocusArticle(articleId: string) {
    setFocusArticleId(articleId);
    handleMarkArticleRead(articleId);
  }

  const readerLabels = READER_UI_LABELS[activeLang];
  const bookmarkLabels = BOOKMARK_UI_LABELS[activeLang];
  const archiveLabels = ARCHIVE_LABELS[activeLang];
  const mapRegions = useMemo(() => buildThailandMapRegions(edition), [edition]);
  const briefingItems = useMemo(() => buildDailyBriefingItems(edition), [edition]);
  const editionAudioItems = useMemo(() => buildAllEditionAudioItems(edition), [edition]);
  const bookmarkAudioItems = useMemo(
    () => buildAudioQueueForMode(edition, 'bookmarks', bookmarkedIds),
    [edition, bookmarkedIds]
  );
  const focusSequence = useMemo(() => buildFocusArticleSequence(edition), [edition]);
  const readArticleIdSet = useMemo(() => new Set(readArticleIds), [readArticleIds]);
  const readProgress = useMemo(
    () =>
      calculateReadingProgress(
        readArticleIdSet,
        focusSequence.map((entry) => entry.id)
      ),
    [readArticleIdSet, focusSequence]
  );
  const focusAdjacent = useMemo(
    () =>
      focusArticleId
        ? resolveAdjacentFocusArticles(focusSequence, focusArticleId)
        : { current: null, prev: null, next: null, index: -1 },
    [focusSequence, focusArticleId]
  );

  function handleOpenNextUnreadFocus() {
    const nextId = findFirstUnreadArticleId(focusSequence, readArticleIdSet);
    if (nextId) {
      handleOpenFocusArticle(nextId);
    }
  }

  function handleJumpFromMap(anchorId: string) {
    const cleanId = anchorId.replace(/^#/, '');
    const widgetId = resolveWidgetForAnchor(cleanId);
    if (widgetId) {
      handleEnsureWidgetOpen(widgetId);
    }
    if (editionSearchQuery.trim() || bookmarksOnly) {
      setEditionSearchQuery('');
      setBookmarksOnly(false);
    }
    if (myThailandPrefs.enabled) {
      setMyThailandPrefs((prev) => saveMyThailandPrefs({ ...prev, enabled: false }));
    }
    const scrollTarget = () => {
      const el =
        document.getElementById(cleanId) ??
        document.getElementById(`article-${cleanId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(scrollTarget);
    });
  }

  const bookmarkedIdSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const bookmarkedArticles = useMemo<BookmarkedArticleItem[]>(() => {
    const byId = new Map<string, BookmarkedArticleItem>();
    for (const rubric of edition.rubrics) {
      for (const article of rubric.articles) {
        if (!bookmarkedIdSet.has(article.id)) continue;
        const seo = getArticleSeo(article, rubric.title, activeLang);
        byId.set(article.id, {
          id: article.id,
          anchorId: seo.anchorId,
          headline: article.headline,
          rubricTitle: rubric.title,
          readingMinutes: estimateReadingMinutes(article, activeLang),
        });
      }
    }
    const ordered: BookmarkedArticleItem[] = [];
    for (const id of bookmarkedIds) {
      const item = byId.get(id);
      if (item) ordered.push(item);
    }
    return ordered;
  }, [activeLang, bookmarkedIds, bookmarkedIdSet, edition.rubrics]);

  const myThailandActive = myThailandPrefs.enabled && myThailandPrefs.rubrics.length > 0;

  const { totalArticlesCount, visibleArticlesCount } = useMemo(() => {
    let total = 0;
    let visible = 0;
    const isSearching = editionSearchQuery.trim().length > 0;
    for (const rubric of edition.rubrics) {
      total += rubric.articles.length;
      if (!isRubricVisibleInMyThailand(rubric.id, myThailandPrefs)) continue;
      if (!isSearching && !bookmarksOnly) {
        visible += rubric.articles.length;
      } else {
        for (const article of rubric.articles) {
          if (bookmarksOnly && !bookmarkedIdSet.has(article.id)) continue;
          if (isSearching && !matchesArticleSearch(article, rubric.title, editionSearchQuery)) continue;
          visible += 1;
        }
      }
    }
    return { totalArticlesCount: total, visibleArticlesCount: visible };
  }, [edition.rubrics, editionSearchQuery, bookmarksOnly, bookmarkedIdSet, myThailandPrefs]);

  // Keep <title>, <html lang>, meta description, OpenGraph/Twitter tags, and NewsArticle JSON-LD synced
  useEffect(() => {
    const langMeta = LANGUAGES.find((l) => l.code === activeLang);
    document.title = edition.metaTitle;
    if (langMeta) {
      document.documentElement.lang = langMeta.htmlLang;
      document.documentElement.setAttribute('data-edition-lang', activeLang);
    }

    const upsertMeta = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    upsertMeta('name', 'description', edition.metaDescription);
    upsertMeta('property', 'og:title', edition.metaTitle);
    upsertMeta('property', 'og:description', edition.metaDescription);
    upsertMeta('property', 'og:site_name', edition.ui.mastheadTitle);
    upsertMeta('property', 'og:locale', OG_LOCALES[activeLang]);
    upsertMeta('name', 'twitter:title', edition.metaTitle);
    upsertMeta('name', 'twitter:description', edition.metaDescription);

    let rssLink = document.getElementById('thailand-aktuell-rss') as HTMLLinkElement | null;
    if (!rssLink) {
      rssLink = document.createElement('link');
      rssLink.id = 'thailand-aktuell-rss';
      rssLink.rel = 'alternate';
      rssLink.type = 'application/rss+xml';
      document.head.appendChild(rssLink);
    }
    rssLink.title = `${edition.metaTitle} (RSS)`;
    rssLink.href = `/feed-${activeLang}.xml`;

    let jsonLdScript = document.getElementById('thailand-aktuell-jsonld') as HTMLScriptElement | null;
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'thailand-aktuell-jsonld';
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }
    const pageUrl = `${window.location.origin}${window.location.pathname}`;
    jsonLdScript.textContent = JSON.stringify(
      buildEditionJsonLd(edition, sharedImages, { pageUrl })
    );
  }, [activeLang, edition, sharedImages]);

  function writeImagesToLocalStorage(nextImages: Partial<Record<MediaSlotId, string>>) {
    try {
      window.localStorage.setItem(SHARED_MEDIA_STORAGE_KEY, JSON.stringify(nextImages));
    } catch {
      // Ignore storage errors
    }
  }

  async function postMediaSync(patch: {
    images?: Partial<Record<MediaSlotId, string | null>>;
    videoUrl?: string | null;
    breakingTicker?: BreakingTickerConfig;
  }): Promise<{
    images: Partial<Record<MediaSlotId, string>>;
    videoUrl: string;
    breakingTicker?: BreakingTickerConfig;
    savedSlots: MediaSlotId[];
  } | null> {
    try {
      const res = await fetch('/api/media/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'thailand-aktuell-editor',
        },
        body: JSON.stringify(patch),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        ok?: boolean;
        images?: Partial<Record<MediaSlotId, string>>;
        videoUrl?: string;
        breakingTicker?: BreakingTickerConfig;
        savedSlots?: MediaSlotId[];
      };
      if (!data.ok || !data.images) return null;
      return {
        images: data.images,
        videoUrl: data.videoUrl ?? '',
        breakingTicker: data.breakingTicker
          ? sanitizeBreakingTickerConfig(data.breakingTicker)
          : undefined,
        savedSlots: data.savedSlots ?? [],
      };
    } catch {
      return null;
    }
  }

  // On mount: load persisted /img/ files from server and automatically migrate any
  // photos already uploaded in browser localStorage straight into the project's /img/ folder
  useEffect(() => {
    let cancelled = false;
    async function hydrateAndMigrate() {
      try {
        const res = await fetch('/api/media', { cache: 'no-store' });
        if (!res.ok || cancelled) return;
        const serverData = (await res.json()) as {
          images?: Partial<Record<MediaSlotId, string>>;
          videoUrl?: string;
          breakingTicker?: BreakingTickerConfig;
          writable?: boolean;
        };
        const diskImages = serverData.images ?? {};
        const diskVideo = serverData.videoUrl ?? '';
        const diskTicker = serverData.breakingTicker
          ? sanitizeBreakingTickerConfig(serverData.breakingTicker)
          : null;
        const writable = serverData.writable !== false;
        if (!cancelled) {
          setIsLiveReadOnly(!writable);
          if (diskTicker && tickerSyncSeqRef.current === 0) {
            setBreakingTicker(diskTicker);
            if (writable) {
              saveBreakingTickerToStorage(diskTicker);
            }
          }
        }
        const local = loadSharedMedia();

        // Find photos present in browser localStorage (e.g. uploaded earlier) not yet persisted in /img/
        const pendingUploads: Partial<Record<MediaSlotId, string>> = {};
        for (const [k, val] of Object.entries(local.images)) {
          const slotId = k as MediaSlotId;
          if (!val) continue;
          if (val.startsWith('data:image/') || (!diskImages[slotId] && !val.startsWith('/img/'))) {
            pendingUploads[slotId] = val;
          }
        }
        const pendingVideo =
          local.videoUrl && !diskVideo && !isLocalImgVideoPath(local.videoUrl)
            ? local.videoUrl
            : undefined;

        if (writable && (Object.keys(pendingUploads).length > 0 || pendingVideo)) {
          const synced = await postMediaSync({
            images: pendingUploads,
            ...(pendingVideo !== undefined ? { videoUrl: pendingVideo } : {}),
          });
          if (synced && !cancelled) {
            setSharedImages(synced.images);
            setSharedVideoUrl(synced.videoUrl);
            writeImagesToLocalStorage(synced.images);
            if (synced.videoUrl) saveSharedVideo(synced.videoUrl);
            if (synced.savedSlots.length > 0) {
              setStatusMessage(
                `${synced.savedSlots.length} Foto${synced.savedSlots.length === 1 ? '' : 's'} automatisch im /img-Ordner gespeichert & in allen 8 HTML-Ausgaben verknüpft.`
              );
            }
            setMediaHydrated(true);
            return;
          }
        }

        // In read-only live view, trust persisted disk media only; in editor mode, merge with local state
        const mergedImages: Partial<Record<MediaSlotId, string>> = writable
          ? { ...local.images, ...diskImages }
          : diskImages;
        const safeLocalVideo = isLocalImgVideoPath(local.videoUrl) ? '' : local.videoUrl;
        const mergedVideo = writable ? diskVideo || safeLocalVideo : diskVideo;
        if (!cancelled) {
          setSharedImages(mergedImages);
          setSharedVideoUrl(mergedVideo);
          if (writable) {
            writeImagesToLocalStorage(mergedImages);
            saveSharedVideo(mergedVideo || null);
          }
          setMediaHydrated(true);
        }
      } catch {
        // Fallback to localStorage only
        if (!cancelled) {
          setMediaHydrated(true);
        }
      }
    }
    void hydrateAndMigrate();
    return () => {
      cancelled = true;
    };
  }, []);

  // Load dynamically discovered archived issues from /api/archive
  useEffect(() => {
    let cancelled = false;
    async function loadArchive() {
      try {
        const res = await fetch('/api/archive', { cache: 'no-store' });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as { issues?: PublishedIssueEntry[] };
        if (!cancelled && Array.isArray(data.issues) && data.issues.length > 0) {
          setArchivedIssues(data.issues);
        }
      } catch {
        // Keep PUBLISHED_ISSUES_FALLBACK when running without API server
      }
    }
    void loadArchive();
    return () => {
      cancelled = true;
    };
  }, []);

  // Live sync across tabs/editions whenever images, video, or cookie consent are updated
  useEffect(() => {
    function handleStorage(e: StorageEvent) {
      if (e.key === SHARED_MEDIA_STORAGE_KEY || e.key === SHARED_VIDEO_STORAGE_KEY || e.key === null) {
        const latest = loadSharedMedia();
        setSharedImages(latest.images);
        setSharedVideoUrl(latest.videoUrl);
      }
      if (e.key === CONSENT_STORAGE_KEY || e.key === null) {
        setConsent(loadConsent());
      }
      if (e.key === BOOKMARKS_STORAGE_KEY || e.key === null) {
        setBookmarkedIds(loadBookmarksForIssue(CURRENT_ISSUE_SLUG));
      }
      if (e.key === READ_ARTICLES_STORAGE_KEY || e.key === null) {
        setReadArticleIds(loadReadArticlesForIssue(CURRENT_ISSUE_SLUG));
      }
      if (e.key === MY_THAILAND_STORAGE_KEY || e.key === null) {
        setMyThailandPrefs(loadMyThailandPrefs());
      }
      if (e.key === BREAKING_TICKER_STORAGE_KEY || e.key === null) {
        setBreakingTicker(loadBreakingTickerFromStorage());
      }
      if (e.key === COLLAPSIBLE_WIDGET_STORAGE_KEY || e.key === null) {
        setWidgetState(loadCollapsibleWidgetState());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  function handleSaveConsent(next: ConsentPreferences) {
    const saved = saveConsent(next);
    setConsent(saved);
    if (typeof window !== 'undefined') {
      (window as unknown as { THAILAND_AKTUELL_CONSENT?: ConsentPreferences }).THAILAND_AKTUELL_CONSENT = saved;
      window.dispatchEvent(new CustomEvent('thailand-aktuell:consent', { detail: saved }));
    }
  }

  function handleAllowExternalMedia() {
    handleSaveConsent(
      createConsentChoice('custom', {
        externalMedia: true,
        analyticsAds: Boolean(consent?.analyticsAds),
      })
    );
  }

  function flashStatus(msg: string) {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(''), 4200);
  }

  async function handleSavePhoto(slotId: MediaSlotId, imageUrl: string) {
    const localUpdated = saveSharedImage(slotId, imageUrl);
    setSharedImages(localUpdated);

    const synced = await postMediaSync({ images: { [slotId]: imageUrl } });
    if (synced) {
      setSharedImages(synced.images);
      writeImagesToLocalStorage(synced.images);
      flashStatus(`Foto direkt in /img/${slotId} gespeichert & in allen 8 HTML-Ausgaben aktiv.`);
    } else {
      flashStatus('Foto im Browser gespeichert — in allen 8 Sprachausgaben aktiv.');
    }
  }

  async function handleRemovePhoto(slotId: MediaSlotId) {
    const localUpdated = saveSharedImage(slotId, null);
    setSharedImages(localUpdated);

    const synced = await postMediaSync({ images: { [slotId]: null } });
    if (synced) {
      setSharedImages(synced.images);
      writeImagesToLocalStorage(synced.images);
      flashStatus('Foto aus /img entfernt — Nano-Banana-3-Prompt wieder sichtbar.');
    } else {
      flashStatus('Foto entfernt — Nano-Banana-3-Prompt wieder sichtbar.');
    }
  }

  async function handleSaveVideo(url: string | null) {
    const updated = saveSharedVideo(url);
    setSharedVideoUrl(updated);

    const synced = await postMediaSync({ videoUrl: updated || null });
    if (synced) {
      setSharedVideoUrl(synced.videoUrl);
      saveSharedVideo(synced.videoUrl || null);
    }
    flashStatus(updated ? 'Video eingebettet — in allen 8 Ausgaben aktiv.' : 'Video entfernt.');
  }

  async function handleUploadLocalVideo(file: File): Promise<{ ok: boolean; error?: string }> {
    const extMatch = file.name.toLowerCase().match(/\.(mp4|webm|ogg|mov)$/);
    const extHint = extMatch ? extMatch[1] : '';
    const contentType =
      file.type && /^video\/(mp4|webm|ogg|quicktime)$/i.test(file.type)
        ? file.type
        : 'application/octet-stream';

    try {
      const res = await fetch('/api/media/video', {
        method: 'POST',
        headers: {
          'Content-Type': contentType,
          'X-Requested-With': 'thailand-aktuell-editor',
          ...(extHint ? { 'X-Video-Ext': extHint } : {}),
        },
        body: file,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        videoUrl?: string;
        images?: Partial<Record<MediaSlotId, string>>;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.videoUrl) {
        return {
          ok: false,
          error: data.error || 'Hochladen fehlgeschlagen. Bitte prüfen Sie Dateiformat und Größe (max. 50 MB).',
        };
      }
      setSharedVideoUrl(data.videoUrl);
      saveSharedVideo(data.videoUrl);
      if (data.images) {
        setSharedImages(data.images);
        writeImagesToLocalStorage(data.images);
      }
      flashStatus(`Lokales Video direkt in ${data.videoUrl} gespeichert & in allen 8 HTML-Ausgaben aktiv.`);
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Verbindungsfehler beim Hochladen der Videodatei.',
      };
    }
  }

  async function handleUpdateBreakingTicker(next: BreakingTickerConfig, statusText: string) {
    const saved = saveBreakingTickerToStorage(next);
    setBreakingTicker(saved);
    const seq = ++tickerSyncSeqRef.current;
    pendingTickerSyncRef.current = { config: saved, statusText, seq };

    if (tickerSyncInFlightRef.current) {
      return;
    }

    tickerSyncInFlightRef.current = true;
    setTickerSaving(true);
    try {
      while (pendingTickerSyncRef.current) {
        const job = pendingTickerSyncRef.current;
        pendingTickerSyncRef.current = null;
        const synced = await postMediaSync({ breakingTicker: job.config });
        if (job.seq === tickerSyncSeqRef.current) {
          if (synced?.breakingTicker) {
            const canonical = saveBreakingTickerToStorage(synced.breakingTicker);
            setBreakingTicker(canonical);
          }
          flashStatus(job.statusText);
        }
      }
    } finally {
      tickerSyncInFlightRef.current = false;
      setTickerSaving(false);
    }
  }

  function handleOpenWeatherStudio() {
    handleEnsureWidgetOpen('servicebox');
    setServiceTabRequest({ tab: 'weather', nonce: Date.now() });
    window.setTimeout(() => {
      const el = document.getElementById('servicebox');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }

  function handleExportCurrentHtml() {
    const html = buildStandaloneEditionHtml(edition, sharedImages, sharedVideoUrl, {
      archivedIssues,
      linkContext: 'archive-issue',
      breakingTicker,
    });
    triggerHtmlDownload(`thailand-aktuell-${activeLang}.html`, html);
    flashStatus(`Exportiert: thailand-aktuell-${activeLang}.html`);
  }

  async function handleExportWebZip() {
    if (zipBusy) return;
    setZipBusy(true);
    try {
      const { extractedPhotoCount, filename } = await downloadWebPackageZip(
        sharedImages,
        sharedVideoUrl,
        archivedIssues,
        breakingTicker
      );
      flashStatus(
        `Web-Paket (${filename}) heruntergeladen — 8 HTML-Ausgaben, shared-media.js + ${extractedPhotoCount} Fotos im /img-Ordner.`
      );
    } catch {
      flashStatus('Fehler beim Erstellen des ZIP-Pakets. Bitte erneut versuchen.');
    } finally {
      setZipBusy(false);
    }
  }

  const activeTickerCount = useMemo(
    () => resolveBreakingTickerEntries(breakingTicker, activeLang).length,
    [breakingTicker, activeLang]
  );

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#161412] overflow-x-clip">
      <div className="max-w-[1360px] mx-auto px-3.5 sm:px-6 lg:px-8 pb-14">
        {/* Urgent Breaking News & Acute TMD Weather Alert Ticker Bar right above the Masthead */}
        <BreakingNewsTicker
          activeLang={activeLang}
          config={breakingTicker}
          showEditorialControls={!effectiveLiveReadOnly}
          onOpenEditor={() => setTickerEditorOpen(true)}
          onJumpToAnchor={handleJumpFromMap}
          onOpenWeatherStudio={handleOpenWeatherStudio}
        />

        <Masthead
          activeLang={activeLang}
          ui={ui}
          rubrics={edition.rubrics}
          zipBusy={zipBusy}
          uploadedPhotoCount={Object.keys(sharedImages).length}
          totalPhotoSlots={totalArticlesCount}
          hasVideo={Boolean(sharedVideoUrl)}
          isLiveReadOnly={isLiveReadOnly}
          previewLiveMode={previewLiveMode}
          onTogglePreviewLiveMode={() => setPreviewLiveMode((prev) => !prev)}
          onOpenMediaHub={() => setMediaHubOpen(true)}
          tickerEnabled={breakingTicker.enabled}
          tickerActiveCount={activeTickerCount}
          onOpenTickerEditor={() => setTickerEditorOpen(true)}
          mapOpen={mapDrawerOpen}
          onToggleMap={() => {
            setBriefingDrawerOpen(false);
            setMapDrawerOpen((prev) => !prev);
          }}
          onExportCurrentHtml={handleExportCurrentHtml}
          onExportWebZip={handleExportWebZip}
        />

        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className="no-print mb-4 px-4 py-2 bg-[#161412] text-[#F8F5EE] font-sans text-xs flex items-center justify-between"
          >
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage('')}
              className="text-[#CBC4B6] hover:text-white ml-4 text-xs font-semibold"
            >
              OK
            </button>
          </div>
        )}

        {/* Full-Text Live Search, 60-Sec Briefing, Interactive Thailand Map, Reading List & Comfort Controls */}
        <EditionSearchBar
          activeLang={activeLang}
          query={editionSearchQuery}
          visibleCount={visibleArticlesCount}
          totalCount={totalArticlesCount}
          onChange={setEditionSearchQuery}
          readingPrefs={readingPrefs}
          onStepFontSize={handleStepFontSize}
          onChangeTheme={handleChangeTheme}
          bookmarkedArticles={bookmarkedArticles}
          bookmarksOnly={bookmarksOnly}
          onToggleBookmarksOnly={() => setBookmarksOnly((prev) => !prev)}
          onRemoveBookmark={handleRemoveBookmark}
          onClearBookmarks={handleClearBookmarks}
          mapRegions={mapRegions}
          mapOpen={mapDrawerOpen}
          onToggleMap={() => {
            setBriefingDrawerOpen(false);
            setMapDrawerOpen((prev) => !prev);
          }}
          onCloseMap={() => setMapDrawerOpen(false)}
          briefingOpen={briefingDrawerOpen}
          briefingMode={briefingMode}
          briefingItems={briefingItems}
          bookmarkAudioItems={bookmarkAudioItems}
          editionAudioItems={editionAudioItems}
          speechState={speechState}
          onToggleBriefing={() => {
            setMapDrawerOpen(false);
            setBriefingDrawerOpen((prev) => !prev);
          }}
          onCloseBriefing={() => setBriefingDrawerOpen(false)}
          onChangeBriefingMode={setBriefingMode}
          onPlayQueueFromIndex={handlePlayQueueFromIndex}
          onToggleQueuePlayPause={handleToggleQueuePlayPause}
          onPrevQueueTrack={handlePrevQueueTrack}
          onNextQueueTrack={handleNextQueueTrack}
          onStopSpeech={handleStopArticleSpeech}
          onChangeSpeechRate={handleChangeSpeechRate}
          readProgress={readProgress}
          onOpenFocusMode={handleOpenNextUnreadFocus}
          onJumpToAnchor={handleJumpFromMap}
          rubrics={edition.rubrics}
          myThailandPrefs={myThailandPrefs}
          onToggleMyThailandRubric={handleToggleMyThailandRubric}
          onToggleMyThailandEnabled={handleToggleMyThailandEnabled}
          onSelectAllMyThailand={handleSelectAllMyThailand}
          onResetMyThailand={handleResetMyThailand}
        />

        {/* Front-Page Top-5 Headlines Digest & Classic Regions Weather Overview */}
        {!editionSearchQuery.trim() && !bookmarksOnly && (
          <>
            <FrontPageDigestStrip
              activeLang={activeLang}
              items={extractFrontPageDigest(edition)}
              onJumpToAnchor={handleJumpFromMap}
            />
            <FrontPageWeatherStrip
              ui={ui}
              cities={edition.frontWeatherCities}
              lang={activeLang}
              onOpenWeatherStudio={handleOpenWeatherStudio}
              isOpen={widgetState['front-weather']}
              onToggleOpen={() => handleToggleWidget('front-weather')}
            />
            <AirQualityUvStrip
              activeLang={activeLang}
              isOpen={widgetState['air-uv']}
              onToggleOpen={() => handleToggleWidget('air-uv')}
              onJumpToRubric={handleJumpFromMap}
            />
          </>
        )}

        {/* Main Broadsheet Content: All 8 Strictly Structured Rubrics */}
        <main>
          {(editionSearchQuery.trim() || bookmarksOnly || myThailandActive) && visibleArticlesCount === 0 ? (
            <div
              data-testid="edition-search-empty"
              className="my-8 p-6 sm:p-8 border border-[#CBC4B6] bg-[#EFECE3]/80 text-center"
            >
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#161412]">
                {bookmarksOnly ? bookmarkLabels.emptyFilterHeading : readerLabels.noMatchHeading}
              </h2>
              <p className="font-serif text-sm text-[#524B42] mt-2 max-w-lg mx-auto">
                {bookmarksOnly ? bookmarkLabels.emptyFilterBody : readerLabels.noMatchBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setEditionSearchQuery('');
                  setBookmarksOnly(false);
                  if (myThailandPrefs.enabled) {
                    setMyThailandPrefs((prev) => saveMyThailandPrefs({ ...prev, enabled: false }));
                  }
                }}
                data-testid="edition-search-reset"
                className="mt-4 inline-flex items-center px-4 py-2 bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] font-sans text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
              >
                {bookmarksOnly ? bookmarkLabels.showAllLabel : readerLabels.resetSearchLabel}
              </button>
            </div>
          ) : (
            edition.rubrics.map((rubric, idx) => {
              if (!isRubricVisibleInMyThailand(rubric.id, myThailandPrefs)) {
                return null;
              }
              return (
                <div key={rubric.id}>
                  <RubricSection
                    rubric={rubric}
                    activeLang={activeLang}
                    ui={ui}
                    sharedImages={sharedImages}
                    sharedVideoUrl={sharedVideoUrl}
                    searchQuery={editionSearchQuery}
                    bookmarkedIds={bookmarkedIdSet}
                    bookmarksOnly={bookmarksOnly}
                    onToggleBookmark={handleToggleBookmark}
                    readArticleIds={readArticleIdSet}
                    onOpenFocusArticle={handleOpenFocusArticle}
                    onToggleReadArticle={handleToggleReadArticle}
                    speechState={speechState}
                    onToggleArticleSpeech={handleToggleArticleSpeech}
                    onStopArticleSpeech={handleStopArticleSpeech}
                    isLiveReadOnly={effectiveLiveReadOnly}
                    mediaHydrated={mediaHydrated}
                    allowExternalMedia={hasExternalMediaConsent(consent)}
                    onAllowExternalMedia={handleAllowExternalMedia}
                    onOpenCookieSettings={() => setConsentModalOpen(true)}
                    onOpenInsertPhoto={(slotId, caption) => setModalSlot({ slotId, caption })}
                    onRemovePhoto={handleRemovePhoto}
                    onSaveVideo={handleSaveVideo}
                    onUploadLocalVideo={handleUploadLocalVideo}
                    marketsBanner={
                      idx === 0 ? (
                        <MarketsWidget
                          ui={ui}
                          activeLang={activeLang}
                          chartsOpen={widgetState['markets-charts']}
                          onToggleCharts={() => handleToggleWidget('markets-charts')}
                        />
                      ) : undefined
                    }
                    cartoonFeature={idx === 0 ? <EditorialCartoon ui={ui} /> : undefined}
                  />
                  {idx === 3 && !editionSearchQuery.trim() && !bookmarksOnly && !myThailandActive && (
                    <ConsentAdSlot
                      activeLang={activeLang}
                      placement="editionMid"
                      consent={consent}
                      isLiveReadOnly={effectiveLiveReadOnly}
                      onOpenCookieSettings={() => setConsentModalOpen(true)}
                    />
                  )}
                </div>
              );
            })
          )}
        </main>

        {/* Thailand Practical Service Box: Holidays, Visas, Emergency Numbers & Weather Studio */}
        <ThailandServiceBox
          activeLang={activeLang}
          forecasts={extractFrontPageCityForecasts(edition)}
          forecastLabel={ui.forecastLabel}
          onJumpToRubric={handleJumpFromMap}
          requestedTab={serviceTabRequest}
          isOpen={widgetState.servicebox}
          onToggleOpen={() => handleToggleWidget('servicebox')}
        />

        {/* Interactive Daily Edition Quiz */}
        <DailyQuizWidget
          activeLang={activeLang}
          edition={edition}
          onJumpToAnchor={handleJumpFromMap}
          isOpen={widgetState['daily-quiz']}
          onToggleOpen={() => handleToggleWidget('daily-quiz')}
        />

        {/* Privacy-Friendly RSS & Editorial Subscription Box */}
        <SubscribeRssBox activeLang={activeLang} />

        {/* Consent-Gated AdSense Slot before Archive */}
        <ConsentAdSlot
          activeLang={activeLang}
          placement="editionBottom"
          consent={consent}
          isLiveReadOnly={effectiveLiveReadOnly}
          onOpenCookieSettings={() => setConsentModalOpen(true)}
        />

        {/* Published Issues Archive across all 7 language editions */}
        <PublishedIssuesArchive
          activeLang={activeLang}
          issues={archivedIssues}
          isOpen={widgetState.archive}
          onToggleOpen={() => handleToggleWidget('archive')}
        />

        {/* GDPR / TDDDG Mandatory Privacy & Cookie Disclosures */}
        <PrivacySection
          activeLang={activeLang}
          consent={consent}
          onOpenCookieSettings={() => setConsentModalOpen(true)}
        />

        {/* Legally Required Impressum & Linked Editions Footer */}
        <ImpressumFooter
          activeLang={activeLang}
          ui={ui}
          onOpenCookieSettings={() => setConsentModalOpen(true)}
        />
      </div>

      {/* Compact Floating Rubric Quick-Nav & Back-to-Top Bar */}
      <FloatingQuickNav
        activeLang={activeLang}
        rubrics={edition.rubrics}
        archiveHeading={archiveLabels.heading}
        impressumHeading={ui.impressumHeading}
        cookieBannerVisible={consent === null}
      />

      {/* GDPR / TDDDG Cookie Consent Banner & Preferences Modal */}
      <CookieConsentBanner
        activeLang={activeLang}
        consent={consent}
        modalOpen={consentModalOpen}
        onOpenModal={() => setConsentModalOpen(true)}
        onCloseModal={() => setConsentModalOpen(false)}
        onSaveConsent={handleSaveConsent}
      />

      {/* Distraction-Free Broadsheet Focus Reader Overlay */}
      <FocusReaderModal
        activeLang={activeLang}
        ui={ui}
        current={focusAdjacent.current}
        prev={focusAdjacent.prev}
        next={focusAdjacent.next}
        sharedImages={sharedImages}
        isBookmarked={Boolean(focusAdjacent.current && bookmarkedIdSet.has(focusAdjacent.current.id))}
        isRead={Boolean(focusAdjacent.current && readArticleIdSet.has(focusAdjacent.current.id))}
        readingPrefs={readingPrefs}
        speechState={speechState}
        onSelectArticle={handleOpenFocusArticle}
        onClose={() => setFocusArticleId(null)}
        onToggleBookmark={handleToggleBookmark}
        onToggleRead={handleToggleReadArticle}
        onStepFontSize={handleStepFontSize}
        onToggleArticleSpeech={handleToggleArticleSpeech}
        onJumpToAnchor={handleJumpFromMap}
      />

      {/* Offline Connectivity Indicator */}
      <OfflineStatusBanner activeLang={activeLang} />

      {/* Shared Photo Upload / URL Modal */}
      <PhotoInsertModal
        isOpen={Boolean(modalSlot)}
        slotId={modalSlot?.slotId ?? null}
        caption={modalSlot?.caption}
        currentUrl={modalSlot ? sharedImages[modalSlot.slotId] : undefined}
        ui={ui}
        onClose={() => setModalSlot(null)}
        onSave={handleSavePhoto}
      />

      {/* Centralized Editorial Media Hub & Breaking News Ticker Editor (Editor Mode Only) */}
      {!effectiveLiveReadOnly && (
        <>
          <EditorialMediaHubModal
            isOpen={mediaHubOpen}
            edition={edition}
            sharedImages={sharedImages}
            sharedVideoUrl={sharedVideoUrl}
            onClose={() => setMediaHubOpen(false)}
            onOpenInsertPhoto={(slotId, caption) => setModalSlot({ slotId, caption })}
            onQuickSavePhoto={handleSavePhoto}
            onRemovePhoto={handleRemovePhoto}
            onJumpToVideo={() => {
              const el = document.getElementById('ueberregional');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          />
          <BreakingTickerEditorModal
            open={tickerEditorOpen}
            activeLang={activeLang}
            config={breakingTicker}
            rubrics={edition.rubrics}
            saving={tickerSaving}
            onUpdateConfig={handleUpdateBreakingTicker}
            onClose={() => setTickerEditorOpen(false)}
          />
        </>
      )}
    </div>
  );
}
