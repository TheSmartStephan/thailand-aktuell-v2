import { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Link2,
  Mail,
  MessageCircle,
  Pause,
  Play,
  Share2,
  Square,
  Volume2,
} from 'lucide-react';
import { CURRENT_ISSUE_SLUG, getEffectivePhotoSlotId } from '../data/sharedMedia';
import { LANGUAGES, type ArticleData, type EditionUI, type LangCode, type MediaSlotId, type RubricSectionData } from '../data/types';
import { ARTICLE_PAGE_UI_LABELS } from '../utils/articlePages';
import {
  CURRENT_ISSUE_ISO_DATE,
  getArticlePageHref,
  getArticlePublicHttpsUrl,
  getArticleSeo,
  stripLeadingDateline,
} from '../utils/articleSeo';
import { BOOKMARK_UI_LABELS } from '../utils/bookmarks';
import { FOCUS_READER_UI_LABELS } from '../utils/focusReader';
import {
  READER_UI_LABELS,
  buildArticleShareLinks,
  estimateReadingMinutes,
  matchesArticleSearch,
} from '../utils/readerTools';
import {
  SPEECH_UI_LABELS,
  buildArticleSpeechText,
  type ArticleSpeechState,
} from '../utils/speechReader';
import { ArticlePhotoSlot } from './ArticlePhotoSlot';
import { RubricWeatherBox } from './WeatherWidgets';
import { VideoPlaceholder } from './VideoPlaceholder';

interface RubricSectionProps {
  rubric: RubricSectionData;
  activeLang: LangCode;
  ui: EditionUI;
  sharedImages: Partial<Record<MediaSlotId, string>>;
  sharedVideoUrl: string;
  searchQuery?: string;
  bookmarkedIds?: ReadonlySet<string>;
  bookmarksOnly?: boolean;
  onToggleBookmark?: (articleId: string) => void;
  readArticleIds?: ReadonlySet<string>;
  onOpenFocusArticle?: (articleId: string) => void;
  onToggleReadArticle?: (articleId: string) => void;
  speechState?: ArticleSpeechState;
  onToggleArticleSpeech?: (articleId: string, text: string) => void;
  onStopArticleSpeech?: () => void;
  isLiveReadOnly?: boolean;
  mediaHydrated?: boolean;
  allowExternalMedia?: boolean;
  onAllowExternalMedia?: () => void;
  onOpenCookieSettings?: () => void;
  onOpenInsertPhoto: (slotId: MediaSlotId, caption: string) => void;
  onRemovePhoto: (slotId: MediaSlotId) => void;
  onSaveVideo: (url: string | null) => void;
  onUploadLocalVideo?: (file: File) => Promise<{ ok: boolean; error?: string }>;
  /** Full-width 3-column markets banner (rendered between Row 1 and Row 2 on THAILAND ÜBERREGIONAL) */
  marketsBanner?: React.ReactNode;
  /** Editorial cartoon paired beside the 2-column video box in a balanced 3-column strip */
  cartoonFeature?: React.ReactNode;
}

function ArticleCard({
  article,
  rubricTitle,
  activeLang,
  ui,
  sharedImages,
  isLiveReadOnly,
  mediaHydrated,
  forceCompact = false,
  speechState,
  onToggleArticleSpeech,
  onStopArticleSpeech,
  isBookmarked = false,
  onToggleBookmark,
  isRead = false,
  onOpenFocusArticle,
  onToggleReadArticle,
  onOpenInsertPhoto,
  onRemovePhoto,
}: {
  article: ArticleData;
  rubricTitle: string;
  activeLang: LangCode;
  ui: EditionUI;
  sharedImages: Partial<Record<MediaSlotId, string>>;
  isLiveReadOnly: boolean;
  mediaHydrated: boolean;
  forceCompact?: boolean;
  speechState?: ArticleSpeechState;
  onToggleArticleSpeech?: (articleId: string, text: string) => void;
  onStopArticleSpeech?: () => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (articleId: string) => void;
  isRead?: boolean;
  onOpenFocusArticle?: (articleId: string) => void;
  onToggleReadArticle?: (articleId: string) => void;
  onOpenInsertPhoto: (slotId: MediaSlotId, caption: string) => void;
  onRemovePhoto: (slotId: MediaSlotId) => void;
}) {
  const [copied, setCopied] = useState(false);
  const isFeature = !forceCompact && Boolean(article.spanTwoColumns);
  const seo = getArticleSeo(article, rubricTitle, activeLang);
  const htmlLang = LANGUAGES.find((l) => l.code === activeLang)?.htmlLang ?? activeLang;
  const readerLabels = READER_UI_LABELS[activeLang];
  const articlePageLabels = ARTICLE_PAGE_UI_LABELS[activeLang];
  const speechLabels = SPEECH_UI_LABELS[activeLang];
  const bookmarkLabels = BOOKMARK_UI_LABELS[activeLang];
  const focusLabels = FOCUS_READER_UI_LABELS[activeLang];
  const readingMinutes = estimateReadingMinutes(article, activeLang);
  const isThisArticleActive = speechState?.activeArticleId === article.id;
  const isThisPlaying = isThisArticleActive && speechState?.status === 'playing';
  const isThisPaused = isThisArticleActive && speechState?.status === 'paused';
  const speechSupported = Boolean(speechState?.supported && onToggleArticleSpeech);
  const effectiveSlotId = getEffectivePhotoSlotId(article);
  const canonicalArticleUrl = getArticlePublicHttpsUrl(article.id, activeLang, CURRENT_ISSUE_SLUG);
  const articlePageHref = getArticlePageHref(article.id, activeLang, 'spa', CURRENT_ISSUE_SLUG);
  const shareLinks = buildArticleShareLinks(canonicalArticleUrl, article.headline, ui.mastheadTitle);

  async function handleCopyArticleLink() {
    let copiedOk = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(canonicalArticleUrl);
        copiedOk = true;
      }
    } catch {
      copiedOk = false;
    }

    if (!copiedOk) {
      try {
        const tmp = document.createElement('textarea');
        tmp.value = canonicalArticleUrl;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
        copiedOk = true;
      } catch {
        // Ignore clipboard errors silently
      }
    }

    if (copiedOk) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <article
      id={seo.anchorId}
      itemScope
      itemType="https://schema.org/NewsArticle"
      data-meta-title={seo.metaTitle}
      data-meta-description={seo.metaDescription}
      data-article-read={isRead ? 'true' : 'false'}
      className={`pb-6 mb-2 border-b border-[#CBC4B6] lg:border-b-0 scroll-mt-16 ${
        isFeature ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <meta itemProp="headline" content={seo.metaTitle} />
      <meta itemProp="description" content={seo.metaDescription} />
      <meta itemProp="articleSection" content={rubricTitle} />
      <meta itemProp="inLanguage" content={htmlLang} />
      <meta itemProp="datePublished" content={CURRENT_ISSUE_ISO_DATE} />
      <meta itemProp="author" content={article.byline} />

      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-sans text-[#6E665B] mb-1.5">
        <span className="font-semibold uppercase tracking-[0.12em] text-[#8B1E24]">{article.kicker}</span>
        <span aria-hidden="true">·</span>
        <span>{article.location}</span>
        <span aria-hidden="true">·</span>
        <span>{article.byline}</span>
        <span aria-hidden="true">·</span>
        <span
          className="inline-flex items-center gap-1 text-[#524B42] font-mono text-[10.5px]"
          data-testid={`reading-time-${article.id}`}
        >
          <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
          {readerLabels.readingTimeLabel(readingMinutes)}
        </span>
        {speechSupported && (
          <span className="no-print inline-flex items-center gap-1 ml-0.5">
            <button
              type="button"
              onClick={() => onToggleArticleSpeech?.(article.id, buildArticleSpeechText(article))}
              aria-pressed={isThisPlaying || isThisPaused}
              aria-label={
                isThisPlaying
                  ? `${speechLabels.pauseLabel}: ${article.headline}`
                  : isThisPaused
                    ? `${speechLabels.resumeLabel}: ${article.headline}`
                    : speechLabels.readArticleAria(article.headline)
              }
              data-testid={`speech-toggle-${article.id}`}
              data-speech-state={isThisPlaying ? 'playing' : isThisPaused ? 'paused' : 'idle'}
              className={`inline-flex items-center gap-1 px-1.5 py-0.5 border text-[10.5px] font-sans font-semibold transition-colors cursor-pointer ${
                isThisPlaying
                  ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                  : isThisPaused
                    ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                    : 'border-[#CBC4B6] bg-[#EFECE3]/80 text-[#3A352E] hover:border-[#8B1E24] hover:text-[#8B1E24]'
              }`}
            >
              {isThisPlaying ? (
                <Pause className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
              ) : isThisPaused ? (
                <Play className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isThisPlaying
                  ? speechLabels.pauseLabel
                  : isThisPaused
                    ? speechLabels.resumeLabel
                    : speechLabels.listenLabel}
              </span>
            </button>
            {(isThisPlaying || isThisPaused) && onStopArticleSpeech && (
              <button
                type="button"
                onClick={onStopArticleSpeech}
                aria-label={`${speechLabels.stopLabel}: ${article.headline}`}
                data-testid={`speech-stop-${article.id}`}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:text-[#161412] text-[10.5px] font-sans font-semibold transition-colors cursor-pointer"
              >
                <Square className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                <span>{speechLabels.stopLabel}</span>
              </button>
            )}
          </span>
        )}
        {onToggleBookmark && (
          <button
            type="button"
            onClick={() => onToggleBookmark(article.id)}
            aria-pressed={isBookmarked}
            aria-label={bookmarkLabels.bookmarkArticleAria(article.headline, isBookmarked)}
            data-testid={`bookmark-toggle-${article.id}`}
            data-bookmarked={isBookmarked ? 'true' : 'false'}
            className={`no-print inline-flex items-center gap-1 px-1.5 py-0.5 border text-[10.5px] font-sans font-semibold transition-colors cursor-pointer ${
              isBookmarked
                ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                : 'border-[#CBC4B6] bg-[#EFECE3]/80 text-[#3A352E] hover:border-[#8B1E24] hover:text-[#8B1E24]'
            }`}
          >
            <Bookmark
              className="w-2.5 h-2.5 shrink-0"
              fill={isBookmarked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{isBookmarked ? bookmarkLabels.bookmarkedLabel : bookmarkLabels.bookmarkLabel}</span>
          </button>
        )}
        {onOpenFocusArticle && (
          <button
            type="button"
            onClick={() => onOpenFocusArticle(article.id)}
            aria-label={focusLabels.openFocusAria(article.headline)}
            data-testid={`focus-open-${article.id}`}
            className="no-print inline-flex items-center gap-1 px-1.5 py-0.5 border border-[#CBC4B6] bg-[#EFECE3]/80 text-[#3A352E] hover:border-[#161412] hover:text-[#161412] text-[10.5px] font-sans font-semibold transition-colors cursor-pointer"
          >
            <BookOpen className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
            <span>{focusLabels.openFocusButtonLabel}</span>
          </button>
        )}
        {onToggleReadArticle && isRead && (
          <button
            type="button"
            onClick={() => onToggleReadArticle(article.id)}
            aria-pressed={true}
            aria-label={focusLabels.markUnreadAria(article.headline)}
            data-testid={`read-badge-${article.id}`}
            className="no-print inline-flex items-center gap-1 px-1.5 py-0.5 border border-[#185A37]/40 bg-[#185A37]/10 text-[#185A37] hover:border-[#185A37] text-[10.5px] font-sans font-semibold transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
            <span>{focusLabels.readBadgeLabel}</span>
          </button>
        )}
      </div>

      <h3
        itemProp="name"
        className={`font-display font-bold text-[#161412] leading-[1.15] text-balance ${
          isFeature ? 'text-2xl sm:text-3xl lg:text-[2rem]' : 'text-xl sm:text-[1.35rem]'
        }`}
      >
        {article.headline}
      </h3>

      {article.subheadline && (
        <p className="font-serif italic text-base text-[#3A352E] leading-snug mt-2">
          {article.subheadline}
        </p>
      )}

      {effectiveSlotId && (
        <ArticlePhotoSlot
          slotId={effectiveSlotId}
          caption={article.photoCaption || article.headline}
          imageUrl={sharedImages[effectiveSlotId]}
          activeLang={activeLang}
          ui={ui}
          isOptionalSlot={!article.photoSlotId}
          isLiveReadOnly={isLiveReadOnly}
          mediaHydrated={mediaHydrated}
          onOpenInsert={onOpenInsertPhoto}
          onRemoveImage={onRemovePhoto}
        />
      )}

      {article.pullQuote && (
        <blockquote className="my-4 py-3 border-y border-[#161412] text-center px-3">
          <p className="font-display italic text-lg sm:text-xl text-[#161412] leading-snug">
            {article.pullQuote}
          </p>
        </blockquote>
      )}

      <div
        itemProp="articleBody"
        className={`mt-3 font-serif text-[15px] leading-[1.68] text-[#1E1B18] space-y-3 text-justify hyphens-auto ${
          isFeature ? 'md:columns-2 md:gap-7 md:[column-rule:1px_solid_#D6D0C4]' : ''
        }`}
      >
        {article.paragraphs.map((para, idx) => (
          <p
            key={idx}
            className={
              isFeature && idx === 0
                ? 'first-letter:float-left first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.82] first-letter:mr-2.5 first-letter:mt-1 first-letter:text-[#161412]'
                : ''
            }
          >
            {idx === 0 && (
              <span className="font-sans font-bold uppercase tracking-[0.06em] text-xs text-[#161412] mr-1.5">
                {article.location} —
              </span>
            )}
            {idx === 0 ? stripLeadingDateline(para) : para}
          </p>
        ))}
      </div>

      {/* Unobtrusive Broadsheet Share & Permalink Strip */}
      <div
        className="no-print mt-4 pt-2.5 border-t border-[#E0D9CB] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-sans text-[#5C554B]"
        aria-label={readerLabels.shareLabel}
      >
        <a
          href={articlePageHref}
          data-testid={`article-page-link-${article.id}`}
          className="inline-flex items-center gap-1 font-semibold text-[#8B1E24] hover:underline transition-colors"
        >
          <span>{articlePageLabels.articlePageLinkLabel}</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
        <span aria-hidden="true" className="text-[#CBC4B6]">·</span>
        <span className="inline-flex items-center gap-1 uppercase tracking-[0.08em] text-[10px] font-semibold text-[#6E665B]">
          <Share2 className="w-3 h-3" aria-hidden="true" />
          {readerLabels.shareLabel}
        </span>
        <button
          type="button"
          onClick={() => void handleCopyArticleLink()}
          data-testid={`share-copy-${article.id}`}
          className={`inline-flex items-center gap-1 font-medium transition-colors cursor-pointer ${
            copied ? 'text-[#8B1E24] font-semibold' : 'text-[#3A352E] hover:text-[#8B1E24]'
          }`}
        >
          {copied ? (
            <Check className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Link2 className="w-3 h-3" aria-hidden="true" />
          )}
          <span>{copied ? readerLabels.copiedLabel : readerLabels.copyLinkLabel}</span>
        </button>
        <span aria-hidden="true" className="text-[#CBC4B6]">·</span>
        <a
          href={shareLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#3A352E] hover:text-[#8B1E24] transition-colors"
        >
          <MessageCircle className="w-3 h-3" aria-hidden="true" />
          <span>{readerLabels.whatsappLabel}</span>
        </a>
        <span aria-hidden="true" className="text-[#CBC4B6]">·</span>
        <a
          href={shareLinks.x}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#3A352E] hover:text-[#8B1E24] transition-colors font-semibold"
        >
          {readerLabels.xLabel}
        </a>
        <span aria-hidden="true" className="text-[#CBC4B6]">·</span>
        <a
          href={shareLinks.email}
          className="inline-flex items-center gap-1 text-[#3A352E] hover:text-[#8B1E24] transition-colors"
        >
          <Mail className="w-3 h-3" aria-hidden="true" />
          <span>{readerLabels.emailLabel}</span>
        </a>
      </div>
    </article>
  );
}

export function RubricSection({
  rubric,
  activeLang,
  ui,
  sharedImages,
  sharedVideoUrl,
  searchQuery = '',
  bookmarkedIds,
  bookmarksOnly = false,
  onToggleBookmark,
  readArticleIds,
  onOpenFocusArticle,
  onToggleReadArticle,
  speechState,
  onToggleArticleSpeech,
  onStopArticleSpeech,
  isLiveReadOnly = false,
  mediaHydrated = true,
  allowExternalMedia = false,
  onAllowExternalMedia,
  onOpenCookieSettings,
  onOpenInsertPhoto,
  onRemovePhoto,
  onSaveVideo,
  onUploadLocalVideo,
  marketsBanner,
  cartoonFeature,
}: RubricSectionProps) {
  const isSearching = searchQuery.trim().length > 0;
  const isFiltering = isSearching || bookmarksOnly;
  const matchedArticles = isFiltering
    ? rubric.articles.filter((article) => {
        if (bookmarksOnly && !bookmarkedIds?.has(article.id)) return false;
        if (isSearching && !matchesArticleSearch(article, rubric.title, searchQuery)) return false;
        return true;
      })
    : rubric.articles;

  if (isFiltering && matchedArticles.length === 0) {
    return null;
  }

  const [leadArticle, secondArticle, ...bottomArticles] = matchedArticles;
  const showVideoBlock = Boolean(
    !isFiltering && rubric.includeVideoPlaceholder && (!isLiveReadOnly || Boolean(sharedVideoUrl.trim()))
  );

  return (
    <section
      id={rubric.id}
      aria-labelledby={`heading-${rubric.id}`}
      className="pt-8 pb-6 border-t-[3px] border-[#161412] scroll-mt-14"
    >
      {/* Rubric Banner Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-4 border-b border-[#161412]">
        <div>
          <h2
            id={`heading-${rubric.id}`}
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161412]"
          >
            {rubric.title}
          </h2>
          <p className="font-serif italic text-sm text-[#524B42] mt-0.5">{rubric.subtitle}</p>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#524B42]">
          {rubric.editionPage}
        </span>
      </div>

      {isFiltering ? (
        /* Clean, balanced grid when full-text edition search or bookmarks filter is active */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-x-0 lg:gap-y-7">
          {matchedArticles.map((article, index) => {
            const colPos = index % 3;
            return (
              <div
                key={article.id}
                className={`${colPos > 0 ? 'lg:pl-6 lg:border-l lg:border-[#CBC4B6]' : ''} ${
                  colPos < 2 ? 'lg:pr-6' : ''
                } ${index >= 3 ? 'lg:pt-7 lg:border-t lg:border-[#CBC4B6]' : ''}`}
              >
                <ArticleCard
                  article={article}
                  rubricTitle={rubric.title}
                  activeLang={activeLang}
                  ui={ui}
                  sharedImages={sharedImages}
                  isLiveReadOnly={isLiveReadOnly}
                  mediaHydrated={mediaHydrated}
                  forceCompact
                  speechState={speechState}
                  onToggleArticleSpeech={onToggleArticleSpeech}
                  onStopArticleSpeech={onStopArticleSpeech}
                  isBookmarked={Boolean(bookmarkedIds?.has(article.id))}
                  onToggleBookmark={onToggleBookmark}
                  isRead={Boolean(readArticleIds?.has(article.id))}
                  onOpenFocusArticle={onOpenFocusArticle}
                  onToggleReadArticle={onToggleReadArticle}
                  onOpenInsertPhoto={onOpenInsertPhoto}
                  onRemovePhoto={onRemovePhoto}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <>
          {/* Per-Rubric 3-Day Regional Weather Box */}
          <RubricWeatherBox weather={rubric.weather} forecastLabel={ui.forecastLabel} />

          {/* Top Row: Lead 2-Column Feature + 2nd Article (always fills 3 columns evenly) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-0 lg:divide-x lg:divide-[#CBC4B6]">
            {leadArticle && (
              <div className="lg:col-span-2 lg:pr-7">
                <ArticleCard
                  article={leadArticle}
                  rubricTitle={rubric.title}
                  activeLang={activeLang}
                  ui={ui}
                  sharedImages={sharedImages}
                  isLiveReadOnly={isLiveReadOnly}
                  mediaHydrated={mediaHydrated}
                  speechState={speechState}
                  onToggleArticleSpeech={onToggleArticleSpeech}
                  onStopArticleSpeech={onStopArticleSpeech}
                  isBookmarked={Boolean(bookmarkedIds?.has(leadArticle.id))}
                  onToggleBookmark={onToggleBookmark}
                  isRead={Boolean(readArticleIds?.has(leadArticle.id))}
                  onOpenFocusArticle={onOpenFocusArticle}
                  onToggleReadArticle={onToggleReadArticle}
                  onOpenInsertPhoto={onOpenInsertPhoto}
                  onRemovePhoto={onRemovePhoto}
                />
              </div>
            )}

            <div className="lg:col-span-1 lg:pl-7">
              {secondArticle && (
                <ArticleCard
                  article={secondArticle}
                  rubricTitle={rubric.title}
                  activeLang={activeLang}
                  ui={ui}
                  sharedImages={sharedImages}
                  isLiveReadOnly={isLiveReadOnly}
                  mediaHydrated={mediaHydrated}
                  speechState={speechState}
                  onToggleArticleSpeech={onToggleArticleSpeech}
                  onStopArticleSpeech={onStopArticleSpeech}
                  isBookmarked={Boolean(bookmarkedIds?.has(secondArticle.id))}
                  onToggleBookmark={onToggleBookmark}
                  isRead={Boolean(readArticleIds?.has(secondArticle.id))}
                  onOpenFocusArticle={onOpenFocusArticle}
                  onToggleReadArticle={onToggleReadArticle}
                  onOpenInsertPhoto={onOpenInsertPhoto}
                  onRemovePhoto={onRemovePhoto}
                />
              )}
            </div>
          </div>

          {/* Full-Width 3-Column Markets Banner (THAILAND ÜBERREGIONAL) */}
          {marketsBanner}

          {/* Remaining Articles in Clean 3-Column Broadsheet Grid with Vertical Column Dividers */}
          <div className="mt-7 pt-7 border-t border-[#CBC4B6] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-x-0 lg:gap-y-7">
            {bottomArticles.map((article, index) => {
              const colPos = index % 3;
              return (
                <div
                  key={article.id}
                  className={`${colPos > 0 ? 'lg:pl-6 lg:border-l lg:border-[#CBC4B6]' : ''} ${
                    colPos < 2 ? 'lg:pr-6' : ''
                  } ${index >= 3 ? 'lg:pt-7 lg:border-t lg:border-[#CBC4B6]' : ''}`}
                >
                  <ArticleCard
                    article={article}
                    rubricTitle={rubric.title}
                    activeLang={activeLang}
                    ui={ui}
                    sharedImages={sharedImages}
                    isLiveReadOnly={isLiveReadOnly}
                    mediaHydrated={mediaHydrated}
                    speechState={speechState}
                    onToggleArticleSpeech={onToggleArticleSpeech}
                    onStopArticleSpeech={onStopArticleSpeech}
                    isBookmarked={Boolean(bookmarkedIds?.has(article.id))}
                    onToggleBookmark={onToggleBookmark}
                    isRead={Boolean(readArticleIds?.has(article.id))}
                    onOpenFocusArticle={onOpenFocusArticle}
                    onToggleReadArticle={onToggleReadArticle}
                    onOpenInsertPhoto={onOpenInsertPhoto}
                    onRemovePhoto={onRemovePhoto}
                  />
                </div>
              );
            })}
          </div>

          {/* Balanced 3-Column Media & Satire Row: Video (2 cols) + Editorial Cartoon (1 col) */}
          {(showVideoBlock || cartoonFeature) && (
            <div
              className={`mt-7 pt-7 border-t border-[#CBC4B6] ${
                showVideoBlock
                  ? 'grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch'
                  : 'flex justify-center'
              }`}
            >
              {showVideoBlock && (
                <div className={cartoonFeature ? 'lg:col-span-2' : 'lg:col-span-3'}>
                  <VideoPlaceholder
                    activeLang={activeLang}
                    ui={ui}
                    videoUrl={sharedVideoUrl}
                    isLiveReadOnly={isLiveReadOnly}
                    allowExternalMedia={allowExternalMedia}
                    onAllowExternalMedia={onAllowExternalMedia}
                    onOpenCookieSettings={onOpenCookieSettings}
                    onSaveVideo={onSaveVideo}
                    onUploadLocalVideo={onUploadLocalVideo}
                  />
                </div>
              )}
              {cartoonFeature && (
                <div className={showVideoBlock ? 'lg:col-span-1' : 'max-w-[560px] w-full'}>
                  {cartoonFeature}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}

