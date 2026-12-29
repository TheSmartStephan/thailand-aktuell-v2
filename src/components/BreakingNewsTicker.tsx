import { useState } from 'react';
import { CloudLightning, Pause, Play, SlidersHorizontal, Zap } from 'lucide-react';
import type { LangCode } from '../data/types';
import {
  BREAKING_TICKER_LABELS,
  resolveBreakingTickerEntries,
  sanitizeTargetAnchor,
  type BreakingTickerConfig,
  type ResolvedTickerEntry,
} from '../utils/breakingNewsTicker';

interface BreakingNewsTickerProps {
  activeLang: LangCode;
  config: BreakingTickerConfig;
  showEditorialControls: boolean;
  onOpenEditor: () => void;
  onJumpToAnchor: (anchorId: string) => void;
  onOpenWeatherStudio: () => void;
}

export function BreakingNewsTicker({
  activeLang,
  config,
  showEditorialControls,
  onOpenEditor,
  onJumpToAnchor,
  onOpenWeatherStudio,
}: BreakingNewsTickerProps) {
  const [paused, setPaused] = useState(false);
  const labels = BREAKING_TICKER_LABELS[activeLang];
  const entries = resolveBreakingTickerEntries(config, activeLang);

  if (!config.enabled || entries.length === 0) {
    return null;
  }

  const durationSeconds = Math.max(20, Math.min(90, config.speedSeconds || 44));

  function handleEntryClick(entry: ResolvedTickerEntry) {
    const normalized = sanitizeTargetAnchor(entry.targetAnchor);
    if (normalized === 'service:weather') {
      onOpenWeatherStudio();
      return;
    }
    const cleanId = normalized.replace(/^#/, '');
    if (cleanId) {
      onJumpToAnchor(cleanId);
    }
  }

  function renderTrackGroup(isClone: boolean) {
    return (
      <div
        className="ta-ticker-group inline-flex items-center shrink-0"
        data-ticker-clone={isClone ? 'true' : undefined}
        aria-hidden={isClone ? 'true' : undefined}
      >
        {entries.map((entry) => {
          const isWeather = entry.kind === 'weather';
          const tagLabel = isWeather
            ? labels.weatherTag
            : entry.severity === 'info'
              ? labels.infoTag
              : labels.breakingTag;
          return (
            <span key={`${isClone ? 'clone' : 'orig'}-${entry.id}`} className="inline-flex items-center shrink-0">
              <button
                type="button"
                tabIndex={isClone ? -1 : 0}
                onClick={() => handleEntryClick(entry)}
                title={isWeather ? labels.jumpWeatherHint : labels.jumpArticleHint}
                data-testid={isClone ? undefined : `ticker-item-${entry.id}`}
                data-ticker-item-id={entry.id}
                data-ticker-target={entry.targetAnchor}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 text-left text-xs font-sans whitespace-nowrap cursor-pointer text-[#F8F5EE] hover:text-[#F2C57C] focus-visible:text-[#F2C57C] transition-colors"
              >
                {isWeather && (
                  <CloudLightning
                    className="w-3.5 h-3.5 text-[#F2C57C] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.08em] ${
                    isWeather ? 'text-[#F2C57C]' : 'text-[#E88A84]'
                  }`}
                >
                  {tagLabel}
                </span>
                <span aria-hidden="true" className="text-[#6F675C]">
                  ·
                </span>
                <span className="font-mono text-[10.5px] tabular-nums text-[#B9B1A4]">
                  {entry.timestamp}
                </span>
                <span className="font-medium text-[#F8F5EE] group-hover:text-[#F2C57C] group-hover:underline underline-offset-2">
                  {entry.text}
                </span>
              </button>
              <span
                aria-hidden="true"
                className="font-mono text-[10px] text-[#5B544A] select-none px-0.5"
              >
                ///
              </span>
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <section
      role="region"
      aria-label={labels.regionAriaLabel}
      data-testid="breaking-news-ticker"
      data-ticker-paused={paused ? 'true' : 'false'}
      className={`ta-breaking-ticker no-print flex items-stretch bg-[#161412] text-[#F8F5EE] border-b border-[#352F29] min-h-[36px] overflow-hidden ${
        paused ? 'is-paused' : ''
      }`}
      style={{ ['--ta-ticker-duration' as string]: `${durationSeconds}s` }}
    >
      {/* Archival Crimson Broadsheet Lead Stamp */}
      <div className="ta-ticker-badge inline-flex items-center gap-1.5 px-2.5 sm:px-3 bg-[#8B1E24] text-[#F8F5EE] font-sans text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 border-r border-[#F8F5EE]/15">
        <Zap className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>{labels.tickerBadge}</span>
      </div>

      {/* Smooth Continuous Marquee Viewport (Pauses on Hover, Focus, or Toggle) */}
      <div className="ta-ticker-viewport relative flex-1 min-w-0 overflow-hidden flex items-center">
        <div className="ta-ticker-track inline-flex items-center w-max">
          {renderTrackGroup(false)}
          {renderTrackGroup(true)}
        </div>
      </div>

      {/* Right Control Cluster: Pause/Resume + Editorial Edit Button */}
      <div className="ta-ticker-controls inline-flex items-stretch shrink-0 border-l border-[#352F29] bg-[#161412]">
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? labels.resumeAriaLabel : labels.pauseAriaLabel}
          title={paused ? labels.resumeAriaLabel : labels.pauseAriaLabel}
          data-testid="ticker-pause-btn"
          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 text-[11px] font-sans font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            paused
              ? 'bg-[#8B1E24] text-[#F8F5EE] hover:bg-[#A6282F]'
              : 'text-[#E4DED2] hover:bg-[#2A2622] hover:text-white'
          }`}
        >
          {paused ? (
            <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
          ) : (
            <Pause className="w-3 h-3 shrink-0" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {paused ? labels.resumeLabel : labels.pauseLabel}
          </span>
        </button>

        {showEditorialControls && (
          <button
            type="button"
            onClick={onOpenEditor}
            aria-label={labels.editButtonLabel}
            title={labels.editButtonLabel}
            data-testid="ticker-edit-btn"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 border-l border-[#352F29] text-[11px] font-sans font-semibold text-[#E4DED2] hover:bg-[#2A2622] hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <SlidersHorizontal className="w-3 h-3 text-[#F2C57C] shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{labels.editButtonLabel}</span>
          </button>
        )}
      </div>
    </section>
  );
}
