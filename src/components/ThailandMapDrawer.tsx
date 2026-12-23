import { useEffect, useState } from 'react';
import { ArrowRight, Clock, CloudRain, Compass, Sun, Thermometer, X } from 'lucide-react';
import type { LangCode, RubricId } from '../data/types';
import { READER_UI_LABELS } from '../utils/readerTools';
import {
  THAILAND_ISLAND_PATHS,
  THAILAND_MAINLAND_PATH,
  THAILAND_MAP_UI_LABELS,
  THAILAND_MAP_VIEWBOX,
  resolveMapRegion,
  type ThailandMapRegionSummary,
} from '../utils/thailandMap';

interface ThailandMapDrawerProps {
  activeLang: LangCode;
  regions: ThailandMapRegionSummary[];
  onClose: () => void;
  onJumpToAnchor?: (anchorId: string) => void;
}

export function ThailandMapDrawer({
  activeLang,
  regions,
  onClose,
  onJumpToAnchor,
}: ThailandMapDrawerProps) {
  const [selectedId, setSelectedId] = useState<RubricId>('bangkok');
  const labels = THAILAND_MAP_UI_LABELS[activeLang];
  const readerLabels = READER_UI_LABELS[activeLang];
  const activeRegion = resolveMapRegion(regions, selectedId);
  const nationalRegion = regions.find((r) => r.rubricId === 'ueberregional');
  const isNationalActive = activeRegion.rubricId === 'ueberregional';

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function handleNavigate(anchorId: string) {
    onClose();
    if (onJumpToAnchor) {
      onJumpToAnchor(anchorId);
    }
  }

  return (
    <section
      id="thailand-map-drawer"
      aria-label={labels.drawerHeading}
      data-testid="thailand-map-drawer"
      className="border-x border-b border-[#CBC4B6] bg-[#F4F1E9] px-3.5 sm:px-6 py-4 sm:py-5"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#CBC4B6]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#161412]">
              {labels.drawerHeading}
            </h2>
            <span className="font-sans text-xs text-[#524B42]">{labels.drawerSubtitle}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={labels.closeLabel}
          data-testid="thailand-map-close"
          className="p-1.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:text-[#161412] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Quick Region Tabs (All 8 Rubrics including National Overview) */}
      <div
        role="tablist"
        aria-label={labels.mapAriaLabel}
        className="mt-3 flex flex-wrap items-center gap-1.5"
      >
        {regions.map((region) => {
          const isSelected = region.rubricId === activeRegion.rubricId;
          return (
            <button
              key={region.rubricId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(region.rubricId)}
              data-testid={`map-region-tab-${region.rubricId}`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                  : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#26221E] hover:border-[#161412] hover:bg-[#EFECE3]'
              }`}
            >
              <span>{region.shortLabel}</span>
              <span
                className={`font-mono text-[10.5px] tabular-nums ${
                  isSelected ? 'text-[#F8F5EE]/90' : 'text-[#524B42]'
                }`}
              >
                {region.currentC}°
              </span>
            </button>
          );
        })}
      </div>

      {/* Two-Column Editorial Cartography + Region Dossier */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-[minmax(280px,350px)_1fr] gap-5 items-start">
        {/* Left: Engraved Broadsheet SVG Map of Thailand */}
        <div className="border border-[#CBC4B6] bg-[#F8F5EE] p-3">
          <div className="th-map-stage relative mx-auto max-w-[330px]">
            <svg
              viewBox={THAILAND_MAP_VIEWBOX}
              role="img"
              aria-label={labels.mapAriaLabel}
              data-testid="thailand-map-svg"
              className="w-full h-auto block select-none"
            >
              {/* Archival Sea Canvas */}
              <rect
                x="0"
                y="0"
                width="380"
                height="560"
                className="th-map-sea"
              />

              {/* Subtle Editorial Graticule Lines */}
              <g className="th-map-graticule" strokeDasharray="2 3" strokeWidth="0.75">
                <line x1="152" y1="14" x2="152" y2="546" />
                <line x1="216" y1="14" x2="216" y2="546" />
                <line x1="280" y1="14" x2="280" y2="546" />
                <line x1="14" y1="113" x2="366" y2="113" />
                <line x1="14" y1="247" x2="366" y2="247" />
                <line x1="14" y1="380" x2="366" y2="380" />
                <line x1="14" y1="480" x2="366" y2="480" />
              </g>

              {/* Coordinate Ticks */}
              <g className="th-map-coord" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                <text x="14" y="109">18°N</text>
                <text x="14" y="243">14°N</text>
                <text x="14" y="376">10°N</text>
                <text x="14" y="476">7°N</text>
              </g>

              {/* Compass Rose (Top Right) */}
              <g transform="translate(342, 42)" className="th-map-compass">
                <circle cx="0" cy="0" r="14" fill="none" strokeWidth="0.8" />
                <path d="M 0 -10 L 3 0 L 0 -2 L -3 0 Z" className="th-map-compass-needle" />
                <path d="M 0 10 L 2.2 0 L -2.2 0 Z" fill="none" strokeWidth="0.7" />
                <text
                  x="0"
                  y="-17"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="Public Sans, system-ui, sans-serif"
                >
                  {labels.northLabel}
                </text>
              </g>

              {/* Sea Labels */}
              <text
                x="56"
                y="404"
                fontSize="8.5"
                letterSpacing="1.6"
                fontFamily="Source Serif 4, Georgia, serif"
                fontStyle="italic"
                textAnchor="middle"
                transform="rotate(-68 56 404)"
                className="th-map-sea-label"
              >
                {labels.andamanSeaLabel}
              </text>
              <text
                x="248"
                y="386"
                fontSize="8.5"
                letterSpacing="1.5"
                fontFamily="Source Serif 4, Georgia, serif"
                fontStyle="italic"
                textAnchor="middle"
                className="th-map-sea-label"
              >
                {labels.gulfOfThailandLabel}
              </text>

              {/* Thailand Mainland Silhouette */}
              <path
                d={THAILAND_MAINLAND_PATH}
                className={`th-map-land ${isNationalActive ? 'is-national-active' : ''}`}
                strokeWidth={isNationalActive ? '1.8' : '1.25'}
                strokeLinejoin="round"
                onClick={() => nationalRegion && setSelectedId('ueberregional')}
              />

              {/* Distinct Island Silhouettes */}
              {(Object.entries(THAILAND_ISLAND_PATHS) as Array<
                ['phuket' | 'koh-samui' | 'koh-chang', string]
              >).map(([islandId, d]) => (
                <path
                  key={islandId}
                  d={d}
                  className={`th-map-land ${
                    activeRegion.rubricId === islandId || isNationalActive
                      ? 'is-national-active'
                      : ''
                  }`}
                  strokeWidth="1.2"
                  onClick={() => setSelectedId(islandId)}
                />
              ))}

              {/* Interactive Regional Pins */}
              {regions.map((region) => {
                if (!region.pin) return null;
                const { x, y, labelDx, labelDy, labelAnchor } = region.pin;
                const isActive = region.rubricId === activeRegion.rubricId;
                return (
                  <g
                    key={region.rubricId}
                    transform={`translate(${x}, ${y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${region.title} — ${region.currentC}°C`}
                    aria-pressed={isActive}
                    data-testid={`map-pin-${region.rubricId}`}
                    className={`th-map-pin ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedId(region.rubricId)}
                    onDoubleClick={() => handleNavigate(region.rubricId)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(region.rubricId);
                      }
                    }}
                  >
                    {/* Generous invisible hit area for effortless touch/mouse selection */}
                    <circle cx="0" cy="0" r="15" fill="transparent" />
                    {isActive && (
                      <circle cx="0" cy="0" r="10.5" fill="none" className="th-map-pin-halo" strokeWidth="1.5" />
                    )}
                    <circle
                      cx="0"
                      cy="0"
                      r={isActive ? '5.8' : '4.4'}
                      className="th-map-pin-dot"
                      strokeWidth="1.6"
                    />
                    <text
                      x={labelDx}
                      y={labelDy}
                      textAnchor={labelAnchor}
                      fontSize={isActive ? '11' : '10.2'}
                      fontWeight={isActive ? '700' : '600'}
                      fontFamily="Public Sans, Noto Sans Thai, Noto Sans SC, system-ui, sans-serif"
                      className="th-map-pin-label"
                    >
                      {region.shortLabel} {region.currentC}°
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="mt-2 pt-2 border-t border-[#DDD7C9] font-sans text-[11px] text-[#524B42] leading-snug">
            {labels.hintText}
          </p>
        </div>

        {/* Right: Active Region Weather & Headlines Dossier */}
        <div
          data-testid="thailand-map-dossier"
          className="border border-[#CBC4B6] bg-[#F8F5EE] p-4 sm:p-5 flex flex-col gap-4"
        >
          {/* Region Title + Jump CTA */}
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#CBC4B6]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-[#524B42]">
                <span className="inline-flex items-center gap-1 uppercase tracking-[0.08em] font-semibold text-[#8B1E24]">
                  <Compass className="w-3 h-3 shrink-0" aria-hidden="true" />
                  {activeRegion.editionPage}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {labels.articleCountLabel(activeRegion.articleCount)}
                </span>
              </div>
              <h3
                data-testid="thailand-map-active-title"
                className="font-display text-2xl font-bold text-[#161412] mt-1 leading-tight"
              >
                {activeRegion.title}
              </h3>
              <p className="font-serif text-sm text-[#524B42] mt-1">{activeRegion.subtitle}</p>
            </div>

            <a
              href={`#${activeRegion.rubricId}`}
              onClick={() => handleNavigate(activeRegion.rubricId)}
              data-testid="thailand-map-jump-rubric"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] font-sans text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>{labels.jumpToRubricLabel(activeRegion.shortLabel)}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Regional Weather & 3-Day Forecast */}
          <div className="border border-[#DDD7C9] bg-[#EFECE3]/70 p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#DDD7C9]">
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-[#8B1E24] shrink-0" aria-hidden="true" />
                <span
                  data-testid="thailand-map-active-temp"
                  className="font-mono text-lg font-bold text-[#161412] tabular-nums"
                >
                  {activeRegion.currentC}°C
                </span>
                <span className="font-serif text-sm text-[#3A352E]">
                  {activeRegion.weatherSummary}
                </span>
              </div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#524B42]">
                {labels.forecastHeading}
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeRegion.days.map((day, idx) => (
                <div
                  key={`${activeRegion.rubricId}-day-${idx}`}
                  className="border border-[#DDD7C9] bg-[#F8F5EE] px-2.5 py-2"
                >
                  <div className="flex items-center justify-between gap-1 text-xs">
                    <span className="font-sans font-semibold text-[#161412]">{day.dayLabel}</span>
                    <span className="font-mono font-bold text-[#161412] tabular-nums">
                      {day.highC}° / {day.lowC}°
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-[#524B42]">
                    <span className="inline-flex items-center gap-1 min-w-0 truncate">
                      {day.conditionKey === 'rain' || day.conditionKey === 'storm' ? (
                        <CloudRain className="w-3 h-3 text-[#294D6E] shrink-0" aria-hidden="true" />
                      ) : (
                        <Sun className="w-3 h-3 text-[#A15E14] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{day.conditionText}</span>
                    </span>
                    <span className="font-mono tabular-nums shrink-0">
                      {labels.rainChanceShort} {day.rainPct}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Headlines in Selected Rubric */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#524B42] mb-2">
              {labels.articlesHeading}
            </h4>
            <ul className="divide-y divide-[#DDD7C9]" data-testid="thailand-map-articles">
              {activeRegion.articles.map((article) => (
                <li key={article.id} className="py-2 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-sans text-[#524B42]">
                    <span className="font-semibold uppercase tracking-[0.08em] text-[#8B1E24]">
                      {article.kicker}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Clock className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                      {readerLabels.readingTimeLabel(article.readingMinutes)}
                    </span>
                  </div>
                  <a
                    href={`#${article.anchorId}`}
                    onClick={() => handleNavigate(article.anchorId)}
                    className="block mt-0.5 font-display text-sm sm:text-[15px] font-bold text-[#161412] hover:text-[#8B1E24] leading-snug transition-colors"
                  >
                    {article.headline}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
