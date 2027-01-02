import { useEffect, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Clock,
  Filter,
  Headphones,
  MapPin,
  Moon,
  Pause,
  Play,
  Search,
  SkipForward,
  SlidersHorizontal,
  Square,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import type { LangCode, RubricId, RubricSectionData } from '../data/types';
import {
  BRIEFING_UI_LABELS,
  cycleNextPlaybackRate,
  formatPlaybackRate,
  type BriefingItem,
  type BriefingPlaybackRate,
  type BriefingQueueMode,
} from '../utils/audioBriefing';
import { BOOKMARK_UI_LABELS } from '../utils/bookmarks';
import { FOCUS_READER_UI_LABELS, type ReadingProgressStats } from '../utils/focusReader';
import { MY_THAILAND_LABELS, type MyThailandPrefs } from '../utils/myThailandFilter';
import { READER_UI_LABELS } from '../utils/readerTools';
import {
  READING_FONT_SIZES,
  READING_PREFS_LABELS,
  READING_THEMES,
  type ReadingPreferences,
  type ReadingTheme,
} from '../utils/readingExperience';
import type { ArticleSpeechState } from '../utils/speechReader';
import { THAILAND_MAP_UI_LABELS, type ThailandMapRegionSummary } from '../utils/thailandMap';
import { AudioBriefingDrawer } from './AudioBriefingDrawer';
import { AudioWaveform } from './AudioWaveform';
import { ThailandMapDrawer } from './ThailandMapDrawer';

export interface BookmarkedArticleItem {
  id: string;
  anchorId: string;
  headline: string;
  rubricTitle: string;
  readingMinutes: number;
}

interface EditionSearchBarProps {
  activeLang: LangCode;
  query: string;
  visibleCount: number;
  totalCount: number;
  onChange: (next: string) => void;
  readingPrefs: ReadingPreferences;
  onStepFontSize: (delta: -1 | 1) => void;
  onChangeTheme: (theme: ReadingTheme) => void;
  bookmarkedArticles: BookmarkedArticleItem[];
  bookmarksOnly: boolean;
  onToggleBookmarksOnly: () => void;
  onRemoveBookmark: (articleId: string) => void;
  onClearBookmarks: () => void;
  mapRegions: ThailandMapRegionSummary[];
  mapOpen: boolean;
  onToggleMap: () => void;
  onCloseMap: () => void;
  briefingOpen: boolean;
  briefingMode: BriefingQueueMode;
  briefingItems: BriefingItem[];
  bookmarkAudioItems: BriefingItem[];
  editionAudioItems: BriefingItem[];
  speechState: ArticleSpeechState;
  onToggleBriefing: () => void;
  onCloseBriefing: () => void;
  onChangeBriefingMode: (mode: BriefingQueueMode) => void;
  onPlayQueueFromIndex: (mode: BriefingQueueMode, startIndex: number) => void;
  onToggleQueuePlayPause: () => void;
  onPrevQueueTrack: () => void;
  onNextQueueTrack: () => void;
  onStopSpeech: () => void;
  onChangeSpeechRate: (rate: BriefingPlaybackRate) => void;
  readProgress: ReadingProgressStats;
  onOpenFocusMode: () => void;
  onJumpToAnchor?: (anchorId: string) => void;
  rubrics: RubricSectionData[];
  myThailandPrefs: MyThailandPrefs;
  onToggleMyThailandRubric: (rubricId: RubricId) => void;
  onToggleMyThailandEnabled: () => void;
  onSelectAllMyThailand: () => void;
  onResetMyThailand: () => void;
}

function ThemeIcon({ theme }: { theme: ReadingTheme }) {
  switch (theme) {
    case 'paper':
      return <Sun className="w-3 h-3 shrink-0" aria-hidden="true" />;
    case 'sepia':
      return <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />;
    case 'dark':
      return <Moon className="w-3 h-3 shrink-0" aria-hidden="true" />;
  }
}

export function EditionSearchBar({
  activeLang,
  query,
  visibleCount,
  totalCount,
  onChange,
  readingPrefs,
  onStepFontSize,
  onChangeTheme,
  bookmarkedArticles,
  bookmarksOnly,
  onToggleBookmarksOnly,
  onRemoveBookmark,
  onClearBookmarks,
  mapRegions,
  mapOpen,
  onToggleMap,
  onCloseMap,
  briefingOpen,
  briefingMode,
  briefingItems,
  bookmarkAudioItems,
  editionAudioItems,
  speechState,
  onToggleBriefing,
  onCloseBriefing,
  onChangeBriefingMode,
  onPlayQueueFromIndex,
  onToggleQueuePlayPause,
  onPrevQueueTrack,
  onNextQueueTrack,
  onStopSpeech,
  onChangeSpeechRate,
  readProgress,
  onOpenFocusMode,
  onJumpToAnchor,
  rubrics,
  myThailandPrefs,
  onToggleMyThailandRubric,
  onToggleMyThailandEnabled,
  onSelectAllMyThailand,
  onResetMyThailand,
}: EditionSearchBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [myThailandOpen, setMyThailandOpen] = useState(false);
  const labels = READER_UI_LABELS[activeLang];
  const prefsLabels = READING_PREFS_LABELS[activeLang];
  const bookmarkLabels = BOOKMARK_UI_LABELS[activeLang];
  const mapLabels = THAILAND_MAP_UI_LABELS[activeLang];
  const briefingLabels = BRIEFING_UI_LABELS[activeLang];
  const focusLabels = FOCUS_READER_UI_LABELS[activeLang];
  const myThLabels = MY_THAILAND_LABELS[activeLang];
  const myThailandActive = myThailandPrefs.enabled && myThailandPrefs.rubrics.length > 0;
  const isFiltering = query.trim().length > 0 || bookmarksOnly || myThailandActive;
  const isMinFont = readingPrefs.fontSize === READING_FONT_SIZES[0];
  const isMaxFont = readingPrefs.fontSize === READING_FONT_SIZES[READING_FONT_SIZES.length - 1];
  const savedCount = bookmarkedArticles.length;
  const isQueueActive =
    speechState.queueActive && (speechState.status === 'playing' || speechState.status === 'paused');

  const activeQueueItem: BriefingItem | null = isQueueActive
    ? (speechState.queueMode === 'briefing'
        ? briefingItems
        : speechState.queueMode === 'bookmarks'
          ? bookmarkAudioItems
          : editionAudioItems)[speechState.queueIndex] ?? null
    : null;

  useEffect(() => {
    if (mapOpen || briefingOpen) {
      setDrawerOpen(false);
      setMyThailandOpen(false);
    }
  }, [mapOpen, briefingOpen]);

  return (
    <div className="no-print mb-5">
      <div
        role="search"
        aria-label={labels.searchAriaLabel}
        className="border-y border-[#CBC4B6] bg-[#EFECE3]/70 px-3 sm:px-4 py-2.5 flex flex-wrap items-center gap-2.5 sm:gap-3"
      >
        <div className="relative flex-1 min-w-[200px] flex items-center bg-[#F8F5EE] border border-[#CBC4B6] focus-within:border-[#161412] transition-colors">
          <Search
            className="w-4 h-4 text-[#6E665B] ml-2.5 shrink-0 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && query) {
                e.preventDefault();
                onChange('');
              }
            }}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchAriaLabel}
            data-testid="edition-search-input"
            className="w-full bg-transparent px-2.5 py-1.5 text-sm font-sans text-[#161412] placeholder:text-[#787064] focus:outline-none"
          />
          {query.trim().length > 0 && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label={labels.clearSearchLabel}
              data-testid="edition-search-clear"
              className="mr-1.5 p-1 text-[#5C554B] hover:text-[#8B1E24] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 ml-auto">
          {isFiltering ? (
            <span
              aria-live="polite"
              data-testid="edition-search-count"
              className="font-mono text-xs whitespace-nowrap font-bold text-[#8B1E24]"
            >
              {labels.matchCountLabel(visibleCount, totalCount)}
            </span>
          ) : (
            <button
              type="button"
              onClick={onOpenFocusMode}
              title={focusLabels.toolbarOpenFocusTitle}
              aria-label={focusLabels.toolbarOpenFocusAria(readProgress.readCount, readProgress.totalCount)}
              data-testid="focus-progress-btn"
              className="group relative overflow-hidden inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24] transition-colors whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-3 h-3 shrink-0 text-[#8B1E24]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold" data-testid="edition-search-count">
                {focusLabels.toolbarProgressLabel(readProgress.readCount, readProgress.totalCount)}
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E0D9CB]"
              >
                <span
                  data-testid="focus-progress-bar"
                  className="block h-full bg-[#8B1E24] transition-[width] duration-200"
                  style={{ width: `${readProgress.percent}%` }}
                />
              </span>
            </button>
          )}

          <span aria-hidden="true" className="hidden sm:inline text-[#CBC4B6]">
            |
          </span>

          {/* 60-Second Briefing & Audio Queue Toggle */}
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              setMyThailandOpen(false);
              if (mapOpen) onCloseMap();
              onToggleBriefing();
            }}
            aria-expanded={briefingOpen}
            aria-controls="audio-briefing-drawer"
            data-testid="briefing-drawer-toggle"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              briefingOpen
                ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                : isQueueActive
                  ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                  : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:bg-[#EFECE3]'
            }`}
          >
            <Headphones
              className={`w-3 h-3 shrink-0 ${briefingOpen || isQueueActive ? '' : 'text-[#8B1E24]'}`}
              aria-hidden="true"
            />
            <span>{briefingLabels.toolbarButtonLabel}</span>
            {isQueueActive && (
              <span className="font-mono text-[10px] leading-none">
                {speechState.queueIndex + 1}/{speechState.queueTotal}
              </span>
            )}
          </button>

          {/* Interactive Thailand Map Toggle */}
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              setMyThailandOpen(false);
              if (briefingOpen) onCloseBriefing();
              onToggleMap();
            }}
            aria-expanded={mapOpen}
            aria-controls="thailand-map-drawer"
            data-testid="map-drawer-toggle"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mapOpen
                ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:bg-[#EFECE3]'
            }`}
          >
            <MapPin className="w-3 h-3 shrink-0 text-[#8B1E24]" aria-hidden="true" />
            <span>{mapLabels.toolbarButtonLabel}</span>
          </button>

          {/* Personal "Mein Thailand" Rubric Filter Toggle */}
          <button
            type="button"
            onClick={() => {
              if (!myThailandOpen) {
                setDrawerOpen(false);
                if (mapOpen) onCloseMap();
                if (briefingOpen) onCloseBriefing();
              }
              setMyThailandOpen((prev) => !prev);
            }}
            aria-expanded={myThailandOpen}
            aria-controls="my-thailand-panel"
            data-testid="my-thailand-toggle"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              myThailandOpen
                ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                : myThailandActive
                  ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                  : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:bg-[#EFECE3]'
            }`}
          >
            <SlidersHorizontal
              className={`w-3 h-3 shrink-0 ${myThailandOpen || myThailandActive ? '' : 'text-[#8B1E24]'}`}
              aria-hidden="true"
            />
            <span>{myThLabels.toolbarButtonLabel}</span>
            {myThailandPrefs.rubrics.length > 0 && (
              <span
                data-testid="my-thailand-count-badge"
                className={`font-mono text-[10px] px-1 py-0.25 border leading-none ${
                  myThailandOpen || myThailandActive
                    ? 'border-[#F8F5EE]/60 text-[#F8F5EE]'
                    : 'border-[#CBC4B6] text-[#524B42]'
                }`}
              >
                {myThailandPrefs.rubrics.length}/{rubrics.length}
              </span>
            )}
          </button>

          {/* Reading List (Bookmarks) Drawer Toggle + Saved-Only Filter */}
          <div className="inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE]">
            <button
              type="button"
              onClick={() => {
                if (!drawerOpen) {
                  setMyThailandOpen(false);
                  if (mapOpen) onCloseMap();
                  if (briefingOpen) onCloseBriefing();
                }
                setDrawerOpen((prev) => !prev);
              }}
              aria-expanded={drawerOpen}
              aria-controls="bookmarks-drawer-panel"
              aria-label={bookmarkLabels.drawerToggleAria(savedCount, drawerOpen)}
              data-testid="bookmarks-drawer-toggle"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                drawerOpen
                  ? 'bg-[#161412] text-[#F8F5EE]'
                  : 'text-[#161412] hover:bg-[#EFECE3]'
              }`}
            >
              <Bookmark
                className="w-3 h-3 shrink-0"
                fill={savedCount > 0 ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{bookmarkLabels.drawerToggleLabel}</span>
              <span
                data-testid="bookmarks-count-badge"
                className={`font-mono text-[10.5px] px-1 py-0.25 border leading-none ${
                  drawerOpen
                    ? 'border-[#CBC4B6] text-[#F8F5EE]'
                    : savedCount > 0
                      ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                      : 'border-[#CBC4B6] text-[#524B42]'
                }`}
              >
                {savedCount}
              </span>
            </button>
            <button
              type="button"
              onClick={onToggleBookmarksOnly}
              aria-pressed={bookmarksOnly}
              data-testid="bookmarks-filter-toggle"
              className={`inline-flex items-center gap-1 px-2 py-1 border-l border-[#CBC4B6] text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                bookmarksOnly
                  ? 'bg-[#8B1E24] text-[#F8F5EE]'
                  : 'text-[#3A352E] hover:bg-[#EFECE3]'
              }`}
            >
              <Filter className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{bookmarkLabels.filterOnlyLabel}</span>
            </button>
          </div>

          <span aria-hidden="true" className="hidden sm:inline text-[#CBC4B6]">
            |
          </span>

          <div
            role="group"
            aria-label={prefsLabels.toolbarAriaLabel}
            data-testid="reading-prefs-bar"
            className="flex flex-wrap items-center gap-1.5"
          >
            {/* Font size stepper: A- / A+ */}
            <div
              role="group"
              aria-label={prefsLabels.fontSizeGroupLabel}
              className="inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE]"
            >
              <button
                type="button"
                onClick={() => onStepFontSize(-1)}
                disabled={isMinFont}
                aria-label={prefsLabels.decreaseFontLabel}
                data-testid="font-size-decrease"
                className="px-2 py-1 text-xs font-serif font-bold text-[#161412] hover:bg-[#EFECE3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                A−
              </button>
              <span aria-hidden="true" className="w-px h-4 bg-[#CBC4B6]" />
              <button
                type="button"
                onClick={() => onStepFontSize(1)}
                disabled={isMaxFont}
                aria-label={prefsLabels.increaseFontLabel}
                data-testid="font-size-increase"
                className="px-2 py-1 text-xs font-serif font-bold text-[#161412] hover:bg-[#EFECE3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                A+
              </button>
            </div>

            {/* Reading color mode: Paper / Sepia / Dark */}
            <div
              role="group"
              aria-label={prefsLabels.themeGroupLabel}
              className="inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE]"
            >
              {READING_THEMES.map((theme, idx) => {
                const active = readingPrefs.theme === theme;
                return (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => onChangeTheme(theme)}
                    aria-pressed={active}
                    data-testid={`theme-btn-${theme}`}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                      idx > 0 ? 'border-l border-[#CBC4B6]' : ''
                    } ${
                      active
                        ? 'bg-[#8B1E24] text-[#F8F5EE]'
                        : 'text-[#3A352E] hover:bg-[#EFECE3]'
                    }`}
                  >
                    <ThemeIcon theme={theme} />
                    <span>{prefsLabels.themeLabels[theme]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Compact Active Strip for "Mein Thailand" when enabled & drawer is closed */}
      {myThailandActive && !myThailandOpen && (
        <div
          data-testid="my-thailand-active-strip"
          role="region"
          aria-label={myThLabels.panelHeading}
          className="border-x border-b border-[#CBC4B6] bg-[#F4F1E9] px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#8B1E24]">
              {myThLabels.activeSummaryLabel(myThailandPrefs.rubrics.length, rubrics.length)}
            </span>
            <span className="font-serif text-[12px] text-[#3A352E] truncate">
              {rubrics
                .filter((r) => myThailandPrefs.rubrics.includes(r.id))
                .map((r) => r.title)
                .join(' · ')}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setMyThailandOpen(true)}
              className="px-2 py-0.5 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#161412] font-sans text-[11px] font-semibold text-[#161412] transition-colors cursor-pointer"
            >
              {myThLabels.toolbarButtonLabel}
            </button>
            <button
              type="button"
              onClick={onToggleMyThailandEnabled}
              data-testid="my-thailand-show-all-inline"
              className="px-2 py-0.5 border border-[#161412] bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] hover:border-[#8B1E24] font-sans text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {myThLabels.showAllLabel}
            </button>
          </div>
        </div>
      )}

      {/* Collapsible "Mein Thailand" Personal Rubric Picker */}
      {myThailandOpen && (
        <section
          id="my-thailand-panel"
          aria-label={myThLabels.panelHeading}
          data-testid="my-thailand-panel"
          className="border-x border-b border-[#CBC4B6] bg-[#F4F1E9] px-3 sm:px-5 py-3.5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-[#CBC4B6]">
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h2 className="font-display text-base sm:text-lg font-bold text-[#161412]">
                  {myThLabels.panelHeading}
                </h2>
                <span className="font-mono text-[11px] text-[#524B42]">
                  ({myThLabels.selectedCountLabel(myThailandPrefs.rubrics.length, rubrics.length)})
                </span>
              </div>
              <p className="font-serif text-xs sm:text-[13px] text-[#524B42] mt-0.5">
                {myThLabels.panelSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {myThailandPrefs.rubrics.length > 0 && (
                <button
                  type="button"
                  onClick={onToggleMyThailandEnabled}
                  aria-pressed={myThailandActive}
                  data-testid="my-thailand-apply-toggle"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                    myThailandActive
                      ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                      : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24]'
                  }`}
                >
                  <Filter className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>
                    {myThailandActive ? myThLabels.showAllLabel : myThLabels.applyFilterLabel}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={onSelectAllMyThailand}
                data-testid="my-thailand-select-all"
                className="px-2 py-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:text-[#161412] text-[11px] font-sans font-semibold transition-colors cursor-pointer"
              >
                {myThLabels.selectAllLabel}
              </button>
              {myThailandPrefs.rubrics.length > 0 && (
                <button
                  type="button"
                  onClick={onResetMyThailand}
                  data-testid="my-thailand-reset"
                  className="px-2 py-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#524B42] hover:border-[#8B1E24] hover:text-[#8B1E24] text-[11px] font-sans font-semibold transition-colors cursor-pointer"
                >
                  {myThLabels.resetLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => setMyThailandOpen(false)}
                aria-label={myThLabels.closeLabel}
                data-testid="my-thailand-close"
                className="p-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:text-[#161412] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {rubrics.map((rubric) => {
              const selected = myThailandPrefs.rubrics.includes(rubric.id);
              return (
                <button
                  key={rubric.id}
                  type="button"
                  onClick={() => onToggleMyThailandRubric(rubric.id)}
                  aria-pressed={selected}
                  data-testid={`my-thailand-rubric-${rubric.id}`}
                  className={`px-2.5 py-2 border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    selected
                      ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                      : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24]'
                  }`}
                >
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.06em] truncate">
                    {rubric.title}
                  </span>
                  <span
                    className={`font-mono text-[10px] shrink-0 ${
                      selected ? 'text-[#D8B48A]' : 'text-[#6E665B]'
                    }`}
                  >
                    {selected ? '✓' : rubric.articles.length}
                  </span>
                </button>
              );
            })}
          </div>

          {myThailandPrefs.rubrics.length === 0 && (
            <p className="mt-2.5 font-serif text-xs text-[#524B42] italic">
              {myThLabels.emptySelectionHint}
            </p>
          )}
        </section>
      )}

      {/* Collapsible Broadsheet Reading List Drawer */}
      {drawerOpen && (
        <section
          id="bookmarks-drawer-panel"
          aria-label={bookmarkLabels.drawerHeading}
          data-testid="bookmarks-drawer-panel"
          className="border-x border-b border-[#CBC4B6] bg-[#F4F1E9] px-3 sm:px-5 py-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#CBC4B6]">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#161412]">
                {bookmarkLabels.drawerHeading}
              </h2>
              <span className="font-mono text-[11px] text-[#524B42]">
                ({bookmarkLabels.savedCountLabel(savedCount)})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {savedCount > 0 && (
                <>
                  <button
                    type="button"
                    onClick={onToggleBookmarksOnly}
                    data-testid="bookmarks-drawer-filter-btn"
                    className={`inline-flex items-center gap-1 px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                      bookmarksOnly
                        ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                        : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24]'
                    }`}
                  >
                    <Filter className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>
                      {bookmarksOnly ? bookmarkLabels.showAllLabel : bookmarkLabels.filterOnlyLabel}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onClearBookmarks}
                    data-testid="bookmarks-clear-all"
                    className="inline-flex items-center gap-1 px-2 py-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#524B42] hover:border-[#8B1E24] hover:text-[#8B1E24] text-[11px] font-sans font-semibold transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{bookmarkLabels.clearAllLabel}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={bookmarkLabels.closeDrawerLabel}
                data-testid="bookmarks-drawer-close"
                className="p-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:text-[#161412] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {savedCount === 0 ? (
            <p
              data-testid="bookmarks-drawer-empty"
              className="py-3 font-serif text-sm text-[#524B42]"
            >
              {bookmarkLabels.emptyDrawerText}
            </p>
          ) : (
            <ul
              data-testid="bookmarks-drawer-list"
              className="mt-2.5 divide-y divide-[#DDD7C9] max-h-[260px] overflow-y-auto pr-1"
            >
              {bookmarkedArticles.map((item) => (
                <li
                  key={item.id}
                  data-testid={`bookmark-drawer-item-${item.id}`}
                  className="py-2 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-sans">
                      <span className="font-semibold uppercase tracking-[0.1em] text-[#8B1E24]">
                        {item.rubricTitle}
                      </span>
                      <span aria-hidden="true" className="text-[#CBC4B6]">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[#524B42]">
                        <Clock className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                        {labels.readingTimeLabel(item.readingMinutes)}
                      </span>
                    </div>
                    <a
                      href={`#${item.anchorId}`}
                      onClick={() => setDrawerOpen(false)}
                      className="block mt-0.5 font-display text-sm sm:text-[15px] font-bold text-[#161412] hover:text-[#8B1E24] leading-snug transition-colors"
                    >
                      {item.headline}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(item.id)}
                    aria-label={`${bookmarkLabels.removeLabel}: ${item.headline}`}
                    data-testid={`bookmark-drawer-remove-${item.id}`}
                    className="shrink-0 mt-0.5 p-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#524B42] hover:border-[#8B1E24] hover:text-[#8B1E24] transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Compact Collapsed Now-Playing Strip (visible only while audio queue plays & drawer is closed) */}
      {isQueueActive && !briefingOpen && activeQueueItem && (
        <div
          data-testid="briefing-mini-bar"
          role="region"
          aria-label={briefingLabels.nowPlayingLabel}
          className="border-x border-b border-[#CBC4B6] bg-[#161412] text-[#F8F5EE] px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2"
        >
          <div className="min-w-0 flex items-center gap-2.5 text-xs font-sans">
            <AudioWaveform
              trackId={activeQueueItem.id}
              state={speechState.status === 'playing' ? 'playing' : 'paused'}
              rate={speechState.rate}
              variant="mini"
              testId="briefing-mini-waveform"
            />
            <span className="font-mono tabular-nums text-[11px] text-[#D8B48A] whitespace-nowrap">
              {speechState.queueIndex + 1}/{speechState.queueTotal}
            </span>
            <span className="font-semibold uppercase tracking-[0.08em] text-[10px] text-[#CBC4B6] hidden sm:inline whitespace-nowrap">
              {activeQueueItem.rubricTitle}
            </span>
            <span className="truncate font-serif text-xs sm:text-[13px] text-[#F8F5EE]">
              {activeQueueItem.headline}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onChangeSpeechRate(cycleNextPlaybackRate(speechState.rate))}
              aria-label={`${briefingLabels.cycleSpeedLabel}: ${formatPlaybackRate(speechState.rate)}`}
              title={briefingLabels.cycleSpeedLabel}
              data-testid="briefing-mini-rate"
              className="px-2 py-1 border border-[#474139] font-mono tabular-nums text-[10.5px] font-semibold text-[#D8B48A] hover:border-[#D8B48A] hover:text-[#F8F5EE] whitespace-nowrap transition-colors cursor-pointer"
            >
              {formatPlaybackRate(speechState.rate)}
            </button>
            <button
              type="button"
              onClick={onToggleQueuePlayPause}
              aria-label={
                speechState.status === 'playing'
                  ? briefingLabels.pauseLabel
                  : briefingLabels.resumeLabel
              }
              data-testid="briefing-mini-play-pause"
              className="inline-flex items-center gap-1 px-2 py-1 border border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE] hover:bg-[#6E161B] text-[11px] font-sans font-semibold whitespace-nowrap cursor-pointer"
            >
              {speechState.status === 'playing' ? (
                <Pause className="w-3 h-3" aria-hidden="true" />
              ) : (
                <Play className="w-3 h-3" aria-hidden="true" />
              )}
              <span>
                {speechState.status === 'playing'
                  ? briefingLabels.pauseLabel
                  : briefingLabels.resumeLabel}
              </span>
            </button>
            <button
              type="button"
              onClick={onNextQueueTrack}
              disabled={speechState.queueIndex + 1 >= speechState.queueTotal}
              aria-label={briefingLabels.nextTrackLabel}
              className="p-1 border border-[#474139] text-[#F8F5EE] hover:border-[#D8B48A] disabled:opacity-40 cursor-pointer"
            >
              <SkipForward className="w-3 h-3" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onStopSpeech}
              aria-label={briefingLabels.stopLabel}
              className="p-1 border border-[#474139] text-[#CBC4B6] hover:text-white cursor-pointer"
            >
              <Square className="w-3 h-3" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                if (mapOpen) onCloseMap();
                onToggleBriefing();
              }}
              className="px-2 py-1 border border-[#474139] text-[11px] font-sans font-semibold text-[#F8F5EE] hover:border-[#D8B48A] whitespace-nowrap cursor-pointer"
            >
              {briefingLabels.openDrawerLabel}
            </button>
          </div>
        </div>
      )}

      {/* Collapsible 60-Second Briefing & Audio Queue Drawer */}
      {briefingOpen && (
        <AudioBriefingDrawer
          activeLang={activeLang}
          mode={briefingMode}
          onChangeMode={onChangeBriefingMode}
          briefingItems={briefingItems}
          bookmarkItems={bookmarkAudioItems}
          editionItems={editionAudioItems}
          speechState={speechState}
          onPlayQueueFromIndex={onPlayQueueFromIndex}
          onTogglePlayPause={onToggleQueuePlayPause}
          onPrevTrack={onPrevQueueTrack}
          onNextTrack={onNextQueueTrack}
          onStopSpeech={onStopSpeech}
          onChangeRate={onChangeSpeechRate}
          onClose={onCloseBriefing}
          onJumpToAnchor={onJumpToAnchor}
        />
      )}

      {/* Collapsible Interactive Thailand Map Drawer */}
      {mapOpen && (
        <ThailandMapDrawer
          activeLang={activeLang}
          regions={mapRegions}
          onClose={onCloseMap}
          onJumpToAnchor={onJumpToAnchor}
        />
      )}
    </div>
  );
}
