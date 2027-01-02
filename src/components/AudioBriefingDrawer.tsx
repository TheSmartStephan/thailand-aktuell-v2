import { useEffect } from 'react';
import {
  ArrowRight,
  Clock,
  Gauge,
  Headphones,
  Minus,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Square,
  X,
} from 'lucide-react';
import type { LangCode } from '../data/types';
import {
  BRIEFING_PLAYBACK_RATES,
  BRIEFING_QUEUE_MODES,
  BRIEFING_UI_LABELS,
  MAX_PLAYBACK_RATE,
  MIN_PLAYBACK_RATE,
  computeWaveformProgressRatio,
  estimateQueueMinutes,
  formatPlaybackRate,
  isPresetPlaybackRate,
  stepPlaybackRate,
  type BriefingItem,
  type BriefingPlaybackRate,
  type BriefingQueueMode,
} from '../utils/audioBriefing';
import { READER_UI_LABELS } from '../utils/readerTools';
import type { ArticleSpeechState } from '../utils/speechReader';
import { AudioWaveform, type WaveformVisualState } from './AudioWaveform';

interface AudioBriefingDrawerProps {
  activeLang: LangCode;
  mode: BriefingQueueMode;
  onChangeMode: (mode: BriefingQueueMode) => void;
  briefingItems: BriefingItem[];
  bookmarkItems: BriefingItem[];
  editionItems: BriefingItem[];
  speechState: ArticleSpeechState;
  onPlayQueueFromIndex: (mode: BriefingQueueMode, startIndex: number) => void;
  onTogglePlayPause: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onStopSpeech: () => void;
  onChangeRate: (rate: BriefingPlaybackRate) => void;
  onClose: () => void;
  onJumpToAnchor?: (anchorId: string) => void;
}

export function AudioBriefingDrawer({
  activeLang,
  mode,
  onChangeMode,
  briefingItems,
  bookmarkItems,
  editionItems,
  speechState,
  onPlayQueueFromIndex,
  onTogglePlayPause,
  onPrevTrack,
  onNextTrack,
  onStopSpeech,
  onChangeRate,
  onClose,
  onJumpToAnchor,
}: AudioBriefingDrawerProps) {
  const labels = BRIEFING_UI_LABELS[activeLang];
  const readerLabels = READER_UI_LABELS[activeLang];

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const activeList =
    mode === 'briefing' ? briefingItems : mode === 'bookmarks' ? bookmarkItems : editionItems;

  const isQueuePlayingThisMode =
    speechState.queueActive &&
    speechState.queueMode === mode &&
    (speechState.status === 'playing' || speechState.status === 'paused');

  const isAnyQueueActive =
    speechState.queueActive && (speechState.status === 'playing' || speechState.status === 'paused');

  const activeTrackIndex = isQueuePlayingThisMode
    ? Math.max(0, Math.min(speechState.queueIndex, Math.max(0, activeList.length - 1)))
    : 0;

  const activeTrack: BriefingItem | null = isAnyQueueActive
    ? (speechState.queueMode === 'briefing'
        ? briefingItems
        : speechState.queueMode === 'bookmarks'
          ? bookmarkItems
          : editionItems)[speechState.queueIndex] ?? activeList[0] ?? null
    : activeList[0] ?? null;

  const displayTrackNum = isAnyQueueActive ? speechState.queueIndex + 1 : activeList.length > 0 ? 1 : 0;
  const displayTrackTotal = isAnyQueueActive ? speechState.queueTotal : activeList.length;

  const approxMinutes = estimateQueueMinutes(activeList, mode, speechState.rate);
  const canPlayCurrentMode = speechState.supported && activeList.length > 0;

  const waveState: WaveformVisualState =
    speechState.queueActive && speechState.status === 'playing'
      ? 'playing'
      : speechState.queueActive && speechState.status === 'paused'
        ? 'paused'
        : 'idle';

  const waveProgress = computeWaveformProgressRatio(
    speechState.chunkIndex,
    speechState.totalChunks,
    waveState
  );

  const canDecreaseRate = speechState.rate > MIN_PLAYBACK_RATE + 0.005;
  const canIncreaseRate = speechState.rate < MAX_PLAYBACK_RATE - 0.005;
  const hasCustomRate = !isPresetPlaybackRate(speechState.rate);

  const statusText =
    waveState === 'playing'
      ? labels.playingStatusLabel
      : waveState === 'paused'
        ? labels.pausedStatusLabel
        : labels.readyStatusLabel;

  function handlePrimaryPlayClick() {
    if (!speechState.supported) return;
    if (isQueuePlayingThisMode) {
      onTogglePlayPause();
      return;
    }
    if (activeList.length > 0) {
      onPlayQueueFromIndex(mode, 0);
    }
  }

  function handleItemJump(anchorId: string) {
    onClose();
    onJumpToAnchor?.(anchorId);
  }

  return (
    <section
      id="audio-briefing-drawer"
      aria-label={labels.drawerHeading}
      data-testid="audio-briefing-drawer"
      className="border-x border-b border-[#CBC4B6] bg-[#F4F1E9] px-3 sm:px-5 py-4"
    >
      {/* Drawer Header */}
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#CBC4B6]">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#161412] inline-flex items-center gap-1.5">
            <Headphones className="w-4 h-4 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <span>{labels.drawerHeading}</span>
          </h2>
          <span className="font-serif italic text-xs text-[#524B42]">{labels.drawerSubtitle}</span>
        </div>

        <div className="flex items-center gap-2">
          {approxMinutes > 0 && (
            <span
              data-testid="briefing-duration-badge"
              className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#CBC4B6] bg-[#F8F5EE] font-mono tabular-nums text-[10.5px] text-[#524B42] whitespace-nowrap"
            >
              <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
              {labels.durationApproxLabel(approxMinutes)}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeLabel}
            data-testid="briefing-drawer-close"
            className="p-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:text-[#161412] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Compact Broadsheet Audio Player Strip */}
      <div
        data-testid="briefing-player-bar"
        className="mt-3 p-3 sm:p-3.5 border border-[#CBC4B6] bg-[#F8F5EE] flex flex-col gap-3"
      >
        {/* Row 1: Track Metadata & Primary Transport */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] font-sans">
              <span
                data-testid="briefing-status-badge"
                className={`px-1.5 py-0.5 font-mono uppercase tracking-[0.08em] font-semibold border whitespace-nowrap ${
                  waveState === 'playing'
                    ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                    : waveState === 'paused'
                      ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                      : 'border-[#CBC4B6] bg-[#EFECE3] text-[#524B42]'
                }`}
              >
                {statusText}
              </span>
              {displayTrackTotal > 0 && (
                <span data-testid="briefing-track-progress" className="font-mono tabular-nums text-[#524B42] whitespace-nowrap">
                  {labels.trackProgressLabel(displayTrackNum, displayTrackTotal)}
                </span>
              )}
              {activeTrack && (
                <>
                  <span aria-hidden="true" className="hidden sm:inline text-[#CBC4B6]">
                    ·
                  </span>
                  <span className="font-semibold uppercase tracking-[0.1em] text-[#8B1E24]">
                    {activeTrack.rubricTitle}
                  </span>
                </>
              )}
            </div>
            <p
              data-testid="briefing-active-headline"
              className="mt-1 font-display text-sm sm:text-[15px] font-bold text-[#161412] leading-snug truncate"
            >
              {activeTrack ? activeTrack.headline : labels.emptyBookmarksHeading}
            </p>
          </div>

          {/* Primary Transport Controls */}
          <div className="inline-flex items-center self-start lg:self-auto border border-[#CBC4B6] bg-[#F4F1E9] shrink-0">
            <button
              type="button"
              onClick={onPrevTrack}
              disabled={!isAnyQueueActive || speechState.queueIndex <= 0}
              aria-label={labels.prevTrackLabel}
              data-testid="briefing-prev-btn"
              className="px-2.5 py-1.5 text-[#161412] hover:bg-[#EFECE3] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handlePrimaryPlayClick}
              disabled={!canPlayCurrentMode}
              data-testid="briefing-play-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border-x border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE] hover:bg-[#6E161B] disabled:opacity-40 disabled:cursor-not-allowed text-[11px] font-sans font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer"
            >
              {isQueuePlayingThisMode && speechState.status === 'playing' ? (
                <>
                  <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{labels.pauseLabel}</span>
                </>
              ) : isQueuePlayingThisMode && speechState.status === 'paused' ? (
                <>
                  <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{labels.resumeLabel}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{mode === 'briefing' ? labels.playBriefingLabel : labels.playQueueLabel}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onNextTrack}
              disabled={!isAnyQueueActive || speechState.queueIndex + 1 >= speechState.queueTotal}
              aria-label={labels.nextTrackLabel}
              data-testid="briefing-next-btn"
              className="px-2.5 py-1.5 text-[#161412] hover:bg-[#EFECE3] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {isAnyQueueActive && (
              <button
                type="button"
                onClick={onStopSpeech}
                aria-label={labels.stopLabel}
                data-testid="briefing-stop-btn"
                className="px-2.5 py-1.5 border-l border-[#CBC4B6] text-[#524B42] hover:bg-[#EFECE3] hover:text-[#8B1E24] transition-colors cursor-pointer"
              >
                <Square className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Acoustic Visual Waveform & Playback Speed Console */}
        <div className="pt-2.5 border-t border-[#E0D9CB] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Editorial Visual Waveform Visualizer */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <AudioWaveform
              trackId={activeTrack?.id ?? 'briefing-default'}
              state={waveState}
              rate={speechState.rate}
              progressRatio={waveProgress}
              variant="full"
              ariaLabel={`${labels.waveformAriaLabel}: ${statusText} · ${formatPlaybackRate(speechState.rate)}`}
              testId="briefing-waveform"
            />
            <div className="shrink-0 flex items-center gap-2 font-mono tabular-nums text-[10.5px] text-[#524B42] whitespace-nowrap">
              {isAnyQueueActive && speechState.totalChunks > 0 && (
                <>
                  <span data-testid="briefing-chunk-progress">
                    {Math.min(speechState.chunkIndex + 1, speechState.totalChunks)}/{speechState.totalChunks}
                  </span>
                  <span aria-hidden="true" className="text-[#CBC4B6]">
                    ·
                  </span>
                </>
              )}
              <span
                data-testid="briefing-current-rate"
                className="inline-flex items-center gap-1 font-semibold text-[#161412]"
              >
                <Gauge className="w-3 h-3 text-[#8B1E24] shrink-0" aria-hidden="true" />
                <span>{formatPlaybackRate(speechState.rate)}</span>
              </span>
            </div>
          </div>

          {/* Enhanced Playback Speed Controls: Fine Step (− / +) + 7 Speed Presets */}
          <div
            data-testid="briefing-speed-controls"
            className="flex flex-wrap items-center gap-1.5 shrink-0"
          >
            <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.08em] text-[#524B42] hidden sm:inline whitespace-nowrap">
              {labels.speedLabel}
            </span>

            <div
              role="group"
              aria-label={labels.speedLabel}
              className="inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE] max-w-full overflow-x-auto"
            >
              <button
                type="button"
                onClick={() => onChangeRate(stepPlaybackRate(speechState.rate, -1))}
                disabled={!canDecreaseRate}
                aria-label={labels.decreaseSpeedLabel}
                title={labels.decreaseSpeedLabel}
                data-testid="briefing-rate-decrease"
                className="px-1.5 sm:px-2 py-1.5 text-[#3A352E] hover:bg-[#EFECE3] hover:text-[#161412] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
              >
                <Minus className="w-3 h-3" aria-hidden="true" />
              </button>

              {BRIEFING_PLAYBACK_RATES.map((rateOption) => {
                const active = Math.abs(speechState.rate - rateOption) < 0.005;
                return (
                  <button
                    key={rateOption}
                    type="button"
                    onClick={() => onChangeRate(rateOption)}
                    aria-pressed={active}
                    data-testid={`briefing-rate-${String(rateOption).replace('.', '_')}`}
                    className={`px-1.5 sm:px-2 py-1.5 border-l border-[#CBC4B6] font-mono tabular-nums text-[10px] sm:text-[10.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#161412] text-[#F8F5EE]'
                        : 'text-[#3A352E] hover:bg-[#EFECE3]'
                    }`}
                  >
                    {formatPlaybackRate(rateOption)}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onChangeRate(stepPlaybackRate(speechState.rate, 1))}
                disabled={!canIncreaseRate}
                aria-label={labels.increaseSpeedLabel}
                title={labels.increaseSpeedLabel}
                data-testid="briefing-rate-increase"
                className="px-1.5 sm:px-2 py-1.5 border-l border-[#CBC4B6] text-[#3A352E] hover:bg-[#EFECE3] hover:text-[#161412] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>

            {hasCustomRate && (
              <button
                type="button"
                onClick={() => onChangeRate(1)}
                aria-label={labels.speedResetLabel}
                data-testid="briefing-rate-reset"
                className="px-2 py-1 border border-[#8B1E24] bg-[#F4F1E9] font-mono tabular-nums text-[10.5px] font-semibold text-[#8B1E24] hover:bg-[#8B1E24] hover:text-[#F8F5EE] whitespace-nowrap transition-colors cursor-pointer"
              >
                1×
              </button>
            )}
          </div>
        </div>
      </div>

      {!speechState.supported && (
        <p className="mt-2.5 px-3 py-2 border border-[#CBC4B6] bg-[#EFECE3] font-sans text-xs text-[#524B42]">
          {labels.unsupportedNotice}
        </p>
      )}

      {/* Mode Switcher Tabs: 60-Sec Briefing | Reading List | Full Edition */}
      <div
        role="tablist"
        aria-label={labels.modeTabsAriaLabel}
        className="mt-3 flex flex-wrap items-center gap-1.5 border-b border-[#CBC4B6] pb-3"
      >
        {BRIEFING_QUEUE_MODES.map((tabMode) => {
          const isSelected = mode === tabMode;
          const labelText =
            tabMode === 'briefing'
              ? labels.modeBriefingLabel(briefingItems.length)
              : tabMode === 'bookmarks'
                ? labels.modeBookmarksLabel(bookmarkItems.length)
                : labels.modeEditionLabel(editionItems.length);
          return (
            <button
              key={tabMode}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onChangeMode(tabMode)}
              data-testid={`briefing-tab-${tabMode}`}
              className={`px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                  : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#8B1E24] hover:text-[#8B1E24]'
              }`}
            >
              {labelText}
            </button>
          );
        })}
      </div>

      {/* Queue Body */}
      {activeList.length === 0 ? (
        <div
          data-testid="briefing-bookmarks-empty"
          className="mt-3 p-4 border border-[#CBC4B6] bg-[#F8F5EE]"
        >
          <p className="font-display text-sm font-bold text-[#161412]">{labels.emptyBookmarksHeading}</p>
          <p className="mt-1 font-serif text-xs sm:text-sm text-[#524B42]">{labels.emptyBookmarksBody}</p>
        </div>
      ) : mode === 'briefing' ? (
        <ol
          data-testid="briefing-digest-grid"
          className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5"
        >
          {activeList.map((item, idx) => {
            const isCurrentTrack =
              isQueuePlayingThisMode && activeTrackIndex === idx && speechState.activeArticleId === item.id;
            const isTrackPlaying = isCurrentTrack && speechState.status === 'playing';
            return (
              <li
                key={item.id}
                data-testid={`briefing-item-${idx}`}
                data-active-track={isCurrentTrack ? 'true' : 'false'}
                className={`border bg-[#F8F5EE] p-3 flex flex-col justify-between gap-2 transition-colors ${
                  isCurrentTrack
                    ? 'border-[#8B1E24] border-l-[3px]'
                    : 'border-[#CBC4B6]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-sans">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="font-mono font-bold text-[#524B42]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-semibold uppercase tracking-[0.1em] text-[#8B1E24]">
                        {item.rubricTitle}
                      </span>
                    </span>
                    <span className="font-mono text-[#6E665B]">{item.location}</span>
                  </div>

                  <h3 className="mt-1 font-display text-sm sm:text-[15px] font-bold text-[#161412] leading-snug">
                    <a
                      href={`#${item.anchorId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleItemJump(item.anchorId);
                      }}
                      className="hover:text-[#8B1E24] transition-colors"
                    >
                      {item.headline}
                    </a>
                  </h3>

                  {item.summary && (
                    <p className="mt-1 font-serif text-xs sm:text-[13px] text-[#3A352E] leading-relaxed">
                      {item.summary}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-[#E0D9CB] flex items-center justify-between gap-2 text-[11px] font-sans">
                  <button
                    type="button"
                    disabled={!speechState.supported}
                    onClick={() => {
                      if (isCurrentTrack) {
                        onTogglePlayPause();
                      } else {
                        onPlayQueueFromIndex('briefing', idx);
                      }
                    }}
                    data-testid={`briefing-play-item-${idx}`}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 border font-semibold transition-colors disabled:opacity-40 cursor-pointer ${
                      isTrackPlaying
                        ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                        : 'border-[#CBC4B6] bg-[#EFECE3]/80 text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24]'
                    }`}
                  >
                    {isTrackPlaying ? (
                      <>
                        <Pause className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                        <span>{labels.pauseLabel}</span>
                        <AudioWaveform
                          trackId={item.id}
                          state="playing"
                          rate={speechState.rate}
                          variant="card"
                        />
                      </>
                    ) : (
                      <>
                        <Play className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                        <span>{labels.playFromHereLabel}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`#${item.anchorId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleItemJump(item.anchorId);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#524B42] hover:text-[#8B1E24] transition-colors"
                  >
                    <span>{labels.readArticleLabel}</span>
                    <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <ol
          data-testid="briefing-queue-list"
          className="mt-3 border border-[#CBC4B6] bg-[#F8F5EE] divide-y divide-[#DDD7C9] max-h-[300px] overflow-y-auto"
        >
          {activeList.map((item, idx) => {
            const isCurrentTrack =
              isQueuePlayingThisMode && activeTrackIndex === idx && speechState.activeArticleId === item.id;
            const isTrackPlaying = isCurrentTrack && speechState.status === 'playing';
            return (
              <li
                key={`${mode}-${item.id}`}
                data-testid={`briefing-queue-row-${idx}`}
                data-active-track={isCurrentTrack ? 'true' : 'false'}
                className={`px-3 py-2 flex items-center justify-between gap-3 ${
                  isCurrentTrack ? 'bg-[#EFECE3] border-l-[3px] border-l-[#8B1E24]' : ''
                }`}
              >
                <div className="min-w-0 flex items-start gap-2.5">
                  <button
                    type="button"
                    disabled={!speechState.supported}
                    onClick={() => {
                      if (isCurrentTrack) {
                        onTogglePlayPause();
                      } else {
                        onPlayQueueFromIndex(mode, idx);
                      }
                    }}
                    aria-label={`${isTrackPlaying ? labels.pauseLabel : labels.playFromHereLabel}: ${item.headline}`}
                    className={`mt-0.5 shrink-0 p-1.5 border transition-colors disabled:opacity-40 cursor-pointer ${
                      isTrackPlaying
                        ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                        : 'border-[#CBC4B6] bg-[#F4F1E9] text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24]'
                    }`}
                  >
                    {isTrackPlaying ? (
                      <Pause className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Play className="w-3 h-3" aria-hidden="true" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-sans">
                      <span className="font-mono text-[#6E665B]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-semibold uppercase tracking-[0.1em] text-[#8B1E24]">
                        {item.rubricTitle}
                      </span>
                      <span aria-hidden="true" className="text-[#CBC4B6]">
                        ·
                      </span>
                      <span className="font-mono text-[#524B42]">
                        {readerLabels.readingTimeLabel(item.readingMinutes)}
                      </span>
                      {isTrackPlaying && (
                        <span className="text-[#8B1E24] inline-flex items-center">
                          <AudioWaveform
                            trackId={item.id}
                            state="playing"
                            rate={speechState.rate}
                            variant="card"
                          />
                        </span>
                      )}
                    </div>
                    <a
                      href={`#${item.anchorId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleItemJump(item.anchorId);
                      }}
                      className="block mt-0.5 font-display text-sm font-bold text-[#161412] hover:text-[#8B1E24] leading-snug truncate"
                    >
                      {item.headline}
                    </a>
                  </div>
                </div>

                <a
                  href={`#${item.anchorId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleItemJump(item.anchorId);
                  }}
                  className="shrink-0 hidden sm:inline-flex items-center gap-1 text-[11px] font-sans font-semibold text-[#524B42] hover:text-[#8B1E24] transition-colors"
                >
                  <span>{labels.readArticleLabel}</span>
                  <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
