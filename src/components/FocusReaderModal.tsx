import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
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
  Volume2,
  X,
} from 'lucide-react';
import { CURRENT_ISSUE_SLUG, getEffectivePhotoSlotId } from '../data/sharedMedia';
import type { EditionUI, LangCode, MediaSlotId } from '../data/types';
import { getArticlePublicHttpsUrl, stripLeadingDateline } from '../utils/articleSeo';
import { BOOKMARK_UI_LABELS } from '../utils/bookmarks';
import {
  FOCUS_READER_UI_LABELS,
  type FocusArticleEntry,
} from '../utils/focusReader';
import { READER_UI_LABELS, buildArticleShareLinks } from '../utils/readerTools';
import {
  READING_FONT_SIZES,
  READING_PREFS_LABELS,
  type ReadingPreferences,
} from '../utils/readingExperience';
import {
  SPEECH_UI_LABELS,
  buildArticleSpeechText,
  type ArticleSpeechState,
} from '../utils/speechReader';

interface FocusReaderModalProps {
  activeLang: LangCode;
  ui: EditionUI;
  current: FocusArticleEntry | null;
  prev: FocusArticleEntry | null;
  next: FocusArticleEntry | null;
  sharedImages: Partial<Record<MediaSlotId, string>>;
  isBookmarked: boolean;
  isRead: boolean;
  readingPrefs: ReadingPreferences;
  speechState: ArticleSpeechState;
  onSelectArticle: (articleId: string) => void;
  onClose: () => void;
  onToggleBookmark: (articleId: string) => void;
  onToggleRead: (articleId: string) => void;
  onStepFontSize: (delta: -1 | 1) => void;
  onToggleArticleSpeech: (articleId: string, text: string) => void;
  onJumpToAnchor: (anchorId: string) => void;
}

export function FocusReaderModal({
  activeLang,
  ui,
  current,
  prev,
  next,
  sharedImages,
  isBookmarked,
  isRead,
  readingPrefs,
  speechState,
  onSelectArticle,
  onClose,
  onToggleBookmark,
  onToggleRead,
  onStepFontSize,
  onToggleArticleSpeech,
  onJumpToAnchor,
}: FocusReaderModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [copied, setCopied] = useState(false);

  const labels = FOCUS_READER_UI_LABELS[activeLang];
  const readerLabels = READER_UI_LABELS[activeLang];
  const speechLabels = SPEECH_UI_LABELS[activeLang];
  const bookmarkLabels = BOOKMARK_UI_LABELS[activeLang];
  const prefsLabels = READING_PREFS_LABELS[activeLang];

  // Lock page scroll while Focus Reader is open
  useEffect(() => {
    if (!current) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [Boolean(current)]);

  // Reset scroll to top & progress bar whenever article changes
  useEffect(() => {
    if (!current) return;
    setScrollPercent(0);
    setCopied(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [current?.id]);

  // Keyboard navigation: Esc to close, ArrowLeft / ArrowRight to flip articles
  useEffect(() => {
    if (!current) return;
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && prev) {
        e.preventDefault();
        onSelectArticle(prev.id);
      } else if (e.key === 'ArrowRight' && next) {
        e.preventDefault();
        onSelectArticle(next.id);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current, prev, next, onClose, onSelectArticle]);

  if (!current) return null;

  const { article } = current;
  const effectiveSlotId = getEffectivePhotoSlotId(article);
  const imageUrl = effectiveSlotId ? sharedImages[effectiveSlotId] : undefined;
  const isThisArticleActive = speechState.activeArticleId === article.id;
  const isThisPlaying = isThisArticleActive && speechState.status === 'playing';
  const isThisPaused = isThisArticleActive && speechState.status === 'paused';
  const isMinFont = readingPrefs.fontSize === READING_FONT_SIZES[0];
  const isMaxFont = readingPrefs.fontSize === READING_FONT_SIZES[READING_FONT_SIZES.length - 1];

  const canonicalArticleUrl = getArticlePublicHttpsUrl(article.id, activeLang, CURRENT_ISSUE_SLUG);
  const shareLinks = buildArticleShareLinks(canonicalArticleUrl, article.headline, ui.mastheadTitle);

  function handleBodyScroll() {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 4) {
      setScrollPercent(100);
      return;
    }
    const pct = Math.max(0, Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
    setScrollPercent(pct);
  }

  async function handleCopyLink() {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(canonicalArticleUrl);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${labels.modalAriaLabel}: ${article.headline}`}
      data-testid="focus-reader-modal"
      className="no-print fixed inset-0 z-50 bg-[#161412]/70 backdrop-blur-[2px] flex items-center justify-center p-0 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[820px] h-screen sm:h-auto sm:max-h-[92vh] flex flex-col border-0 sm:border-2 border-[#161412] bg-[#F8F5EE] text-[#161412] shadow-2xl overflow-hidden">
        {/* Top 3px Crimson Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-[#CBC4B6] shrink-0 overflow-hidden"
        >
          <div
            data-testid="focus-scroll-progress"
            className="h-full bg-[#8B1E24] transition-[width] duration-150"
            style={{ width: `${scrollPercent}%` }}
          />
        </div>

        {/* Broadsheet Modal Top Bar */}
        <div className="shrink-0 border-b border-[#CBC4B6] bg-[#EFECE3] px-3 sm:px-4 py-2 flex flex-wrap md:flex-nowrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-sans min-w-0">
            <span className="font-semibold uppercase tracking-[0.1em] text-[#8B1E24] truncate">
              {current.rubricTitle}
            </span>
            <span aria-hidden="true" className="text-[#CBC4B6]">
              ·
            </span>
            <span
              data-testid="focus-article-counter"
              className="font-mono text-[11px] text-[#524B42] whitespace-nowrap"
            >
              {labels.articleCounterLabel(current.index + 1, current.total)}
            </span>
            <span aria-hidden="true" className="hidden lg:inline text-[#CBC4B6]">
              ·
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 font-mono text-[10.5px] text-[#524B42] whitespace-nowrap">
              <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
              {readerLabels.readingTimeLabel(current.readingMinutes)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 shrink-0">
            {/* Compact Font Stepper */}
            <div className="hidden sm:inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE]">
              <button
                type="button"
                onClick={() => onStepFontSize(-1)}
                disabled={isMinFont}
                aria-label={prefsLabels.decreaseFontLabel}
                className="px-2 py-1 text-[11px] font-serif font-bold text-[#161412] hover:bg-[#EFECE3] disabled:opacity-40 cursor-pointer"
              >
                A−
              </button>
              <span aria-hidden="true" className="w-px h-3.5 bg-[#CBC4B6]" />
              <button
                type="button"
                onClick={() => onStepFontSize(1)}
                disabled={isMaxFont}
                aria-label={prefsLabels.increaseFontLabel}
                className="px-2 py-1 text-[11px] font-serif font-bold text-[#161412] hover:bg-[#EFECE3] disabled:opacity-40 cursor-pointer"
              >
                A+
              </button>
            </div>

            {/* Listen / Pause */}
            {speechState.supported && (
              <button
                type="button"
                onClick={() => onToggleArticleSpeech(article.id, buildArticleSpeechText(article))}
                data-testid="focus-speech-btn"
                className={`inline-flex items-center gap-1 px-2 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                  isThisPlaying
                    ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                    : isThisPaused
                      ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                      : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#8B1E24] hover:text-[#8B1E24]'
                }`}
              >
                {isThisPlaying ? (
                  <Pause className="w-3 h-3 shrink-0" aria-hidden="true" />
                ) : isThisPaused ? (
                  <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {isThisPlaying
                    ? speechLabels.pauseLabel
                    : isThisPaused
                      ? speechLabels.resumeLabel
                      : speechLabels.listenLabel}
                </span>
              </button>
            )}

            {/* Bookmark */}
            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              aria-pressed={isBookmarked}
              aria-label={bookmarkLabels.bookmarkArticleAria(article.headline, isBookmarked)}
              data-testid="focus-bookmark-btn"
              className={`inline-flex items-center gap-1 px-2 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                isBookmarked
                  ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                  : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#8B1E24] hover:text-[#8B1E24]'
              }`}
            >
              <Bookmark
                className="w-3 h-3 shrink-0"
                fill={isBookmarked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {isBookmarked ? bookmarkLabels.bookmarkedLabel : bookmarkLabels.bookmarkLabel}
              </span>
            </button>

            {/* Read / Unread Toggle */}
            <button
              type="button"
              onClick={() => onToggleRead(article.id)}
              aria-pressed={isRead}
              aria-label={
                isRead
                  ? labels.markUnreadAria(article.headline)
                  : labels.markReadAria(article.headline)
              }
              data-testid="focus-read-toggle-btn"
              className={`inline-flex items-center gap-1 px-2 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                isRead
                  ? 'border-[#185A37] bg-[#185A37]/10 text-[#185A37]'
                  : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412]'
              }`}
            >
              <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{isRead ? labels.markedReadLabel : labels.markReadLabel}</span>
            </button>

            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.closeLabel}
              data-testid="focus-reader-close"
              className="p-1.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Serene Single-Column Editorial Body */}
        <div
          ref={scrollContainerRef}
          onScroll={handleBodyScroll}
          data-testid="focus-reader-body"
          className="flex-1 overflow-y-auto px-5 sm:px-10 py-6 sm:py-8"
        >
          <article className="max-w-[660px] mx-auto">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] font-sans text-[#6E665B]">
              <span className="font-semibold uppercase tracking-[0.12em] text-[#8B1E24]">
                {article.kicker}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.location}</span>
              <span aria-hidden="true">·</span>
              <span>{article.byline}</span>
            </div>

            <h2
              data-testid="focus-article-headline"
              className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-[2.15rem] text-[#161412] leading-[1.16] text-balance"
            >
              {article.headline}
            </h2>

            {article.subheadline && (
              <p className="mt-3 font-serif italic text-base sm:text-lg text-[#3A352E] leading-snug">
                {article.subheadline}
              </p>
            )}

            {imageUrl && (
              <figure className="my-5 border border-[#CBC4B6] bg-[#F4F1E9] p-1.5">
                <img
                  src={imageUrl}
                  alt={article.photoCaption || article.headline}
                  className="w-full max-h-[380px] object-cover block"
                />
                <figcaption className="mt-1.5 px-1 text-[11.5px] font-sans text-[#524B42] leading-snug">
                  <span className="italic">{article.photoCaption || article.headline}</span>
                  <span className="text-[#787064]"> · {ui.aiGeneratedCredit}</span>
                </figcaption>
              </figure>
            )}

            {article.pullQuote && (
              <blockquote className="my-5 py-3.5 border-y border-[#161412] text-center px-4">
                <p className="font-display italic text-lg sm:text-xl text-[#161412] leading-snug">
                  {article.pullQuote}
                </p>
              </blockquote>
            )}

            <div
              data-focus-article-body="true"
              className="mt-5 font-serif text-[16.5px] sm:text-[17.5px] leading-[1.78] text-[#1E1B18] space-y-4 text-justify hyphens-auto"
            >
              {article.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 && activeLang !== 'th' && activeLang !== 'zh'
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

            {/* Footer Share + Jump to Paper */}
            <div className="mt-7 pt-3 border-t border-[#CBC4B6] flex flex-wrap items-center justify-between gap-3 text-[11.5px] font-sans text-[#5C554B]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1 uppercase tracking-[0.08em] text-[10px] font-semibold text-[#6E665B]">
                  <Share2 className="w-3 h-3" aria-hidden="true" />
                  {readerLabels.shareLabel}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyLink()}
                  className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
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
                <span aria-hidden="true" className="text-[#CBC4B6]">
                  ·
                </span>
                <a
                  href={shareLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#3A352E] hover:text-[#8B1E24]"
                >
                  <MessageCircle className="w-3 h-3" aria-hidden="true" />
                  <span>{readerLabels.whatsappLabel}</span>
                </a>
                <span aria-hidden="true" className="text-[#CBC4B6]">
                  ·
                </span>
                <a
                  href={shareLinks.email}
                  className="inline-flex items-center gap-1 text-[#3A352E] hover:text-[#8B1E24]"
                >
                  <Mail className="w-3 h-3" aria-hidden="true" />
                  <span>{readerLabels.emailLabel}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToAnchor(current.anchorId);
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#3A352E] hover:text-[#8B1E24] cursor-pointer"
              >
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                <span>{labels.jumpToPaperLabel}</span>
              </button>
            </div>
          </article>
        </div>

        {/* Broadsheet Prev / Next Article Pager */}
        <div className="shrink-0 border-t border-[#CBC4B6] bg-[#EFECE3] px-3 sm:px-5 py-2.5 grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
          <div className="min-w-0">
            {prev ? (
              <button
                type="button"
                onClick={() => onSelectArticle(prev.id)}
                data-testid="focus-prev-article"
                className="w-full text-left group flex items-center gap-2 px-2.5 py-1.5 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#8B1E24] transition-colors cursor-pointer"
              >
                <ArrowLeft
                  className="w-3.5 h-3.5 shrink-0 text-[#524B42] group-hover:text-[#8B1E24]"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-[9.5px] font-sans font-semibold uppercase tracking-[0.09em] text-[#6E665B]">
                    {labels.prevArticleLabel}
                  </span>
                  <span className="block font-display text-xs sm:text-[13px] font-bold text-[#161412] group-hover:text-[#8B1E24] truncate">
                    {prev.article.headline}
                  </span>
                </span>
              </button>
            ) : (
              <div className="px-2.5 py-1.5 text-[10.5px] font-mono text-[#787064] opacity-60">
                —
              </div>
            )}
          </div>

          <span className="hidden lg:block font-mono text-[10.5px] text-[#6E665B] whitespace-nowrap">
            {labels.keyboardHint}
          </span>

          <div className="min-w-0">
            {next ? (
              <button
                type="button"
                onClick={() => onSelectArticle(next.id)}
                data-testid="focus-next-article"
                className="w-full text-right group flex items-center justify-end gap-2 px-2.5 py-1.5 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#8B1E24] transition-colors cursor-pointer"
              >
                <span className="min-w-0">
                  <span className="block text-[9.5px] font-sans font-semibold uppercase tracking-[0.09em] text-[#6E665B]">
                    {labels.nextArticleLabel}
                  </span>
                  <span className="block font-display text-xs sm:text-[13px] font-bold text-[#161412] group-hover:text-[#8B1E24] truncate">
                    {next.article.headline}
                  </span>
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 shrink-0 text-[#524B42] group-hover:text-[#8B1E24]"
                  aria-hidden="true"
                />
              </button>
            ) : (
              <div className="px-2.5 py-1.5 text-right text-[10.5px] font-mono text-[#787064] opacity-60">
                —
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
