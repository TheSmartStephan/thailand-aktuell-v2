import { useMemo, useState } from 'react';
import { THAI_MARKET_DATA } from '../data/marketWeather';
import type { LangCode } from '../data/types';
import {
  SEVEN_DAY_CHART_LABELS,
  buildSevenDayChartGeometry,
  buildSevenDayMarketSeries,
  buildSparklineGeometry,
  formatSignedTrendAbs,
  formatTrendNumber,
  formatTrendPct,
  type SevenDayMarketCategory,
  type SevenDayMarketSeries,
  type SevenDayMarketSymbol,
} from '../utils/marketHistory';

type CategoryFilter = 'all' | SevenDayMarketCategory;

interface MarketSevenDayChartsProps {
  activeLang: LangCode;
}

function getDirectionTone(direction: 'up' | 'down' | 'flat'): string {
  if (direction === 'up') return 'text-[#185A37]';
  if (direction === 'down') return 'text-[#8B1E24]';
  return 'text-[#5C554B]';
}

function getDirectionArrow(direction: 'up' | 'down' | 'flat'): string {
  if (direction === 'up') return '▲';
  if (direction === 'down') return '▼';
  return '–';
}

function MiniSparkline({ series }: { series: SevenDayMarketSeries }) {
  const geom = useMemo(
    () =>
      buildSparklineGeometry(
        series.points.map((p) => p.value),
        72,
        22,
        3,
        3
      ),
    [series]
  );

  return (
    <svg
      viewBox="0 0 72 22"
      width={72}
      height={22}
      className={`shrink-0 block overflow-visible ${getDirectionTone(series.direction)}`}
      aria-hidden="true"
    >
      <polygon points={geom.areaPoints} fill="currentColor" opacity="0.11" />
      <polyline
        points={geom.polylinePoints}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={geom.lastX} cy={geom.lastY} r="2.2" fill="currentColor" />
    </svg>
  );
}

export function MarketSevenDayCharts({ activeLang }: MarketSevenDayChartsProps) {
  const allSeries = useMemo(() => buildSevenDayMarketSeries(THAI_MARKET_DATA), []);
  const copy = SEVEN_DAY_CHART_LABELS[activeLang];

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedSymbol, setSelectedSymbol] = useState<SevenDayMarketSymbol>('SET');
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(6);

  const visibleSeries = useMemo(() => {
    if (categoryFilter === 'all') return allSeries;
    return allSeries.filter((s) => s.category === categoryFilter);
  }, [allSeries, categoryFilter]);

  const activeSeries = useMemo(() => {
    const found = visibleSeries.find((s) => s.symbol === selectedSymbol);
    return found ?? visibleSeries[0] ?? allSeries[0];
  }, [visibleSeries, selectedSymbol, allSeries]);

  const safeDayIdx = Math.max(0, Math.min(activeSeries.points.length - 1, selectedDayIdx));
  const activePoint = activeSeries.points[safeDayIdx] ?? activeSeries.points[activeSeries.points.length - 1];

  const chartGeom = useMemo(
    () => buildSevenDayChartGeometry(activeSeries, activeLang, 540, 188),
    [activeSeries, activeLang]
  );

  const activeCoord = chartGeom.points[safeDayIdx] ?? chartGeom.points[chartGeom.points.length - 1];
  const suffix = activeSeries.unit ? ` ${activeSeries.unit}` : '';
  const seriesTone = getDirectionTone(activeSeries.direction);
  const seriesArrow = getDirectionArrow(activeSeries.direction);

  const handleFilterChange = (next: CategoryFilter) => {
    setCategoryFilter(next);
    if (next !== 'all') {
      const nextList = allSeries.filter((s) => s.category === next);
      if (nextList.length > 0 && !nextList.some((s) => s.symbol === selectedSymbol)) {
        setSelectedSymbol(nextList[0].symbol);
      }
    }
  };

  const handleSelectInstrument = (sym: SevenDayMarketSymbol) => {
    setSelectedSymbol(sym);
  };

  const groupedSeries = useMemo(() => {
    const indices = visibleSeries.filter((s) => s.category === 'indices');
    const currencies = visibleSeries.filter((s) => s.category === 'currencies');
    const groups: Array<{ id: SevenDayMarketCategory; label: string; items: SevenDayMarketSeries[] }> = [];
    if (indices.length > 0) {
      groups.push({ id: 'indices', label: copy.indicesGroupLabel, items: indices });
    }
    if (currencies.length > 0) {
      groups.push({ id: 'currencies', label: copy.currenciesGroupLabel, items: currencies });
    }
    return groups;
  }, [visibleSeries, copy.indicesGroupLabel, copy.currenciesGroupLabel]);

  return (
    <section
      data-testid="markets-7day-charts"
      aria-label={copy.heading}
      className="mt-5 pt-4 border-t border-[#161412]"
    >
      {/* Header + Segmented Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
        <div className="min-w-0">
          <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B1E24]">
            {copy.heading}
          </h4>
          <p className="font-mono text-[10.5px] text-[#5C554B] mt-0.5">{copy.subtitle}</p>
        </div>

        <div
          role="group"
          aria-label={copy.heading}
          className="no-print inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE] p-0.5"
        >
          {(
            [
              { id: 'all', label: copy.allFilterLabel },
              { id: 'indices', label: copy.indicesFilterLabel },
              { id: 'currencies', label: copy.currenciesFilterLabel },
            ] as const
          ).map((tab) => {
            const isActive = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                data-testid={`m7-filter-${tab.id}`}
                onClick={() => handleFilterChange(tab.id)}
                className={`px-2.5 py-1 text-[11px] font-sans font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#161412] text-[#F8F5EE]'
                    : 'text-[#524B42] hover:text-[#161412] hover:bg-[#EFECE3]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Broadsheet Desk: 7-col Detail Chart + 5-col All-Instruments Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Focused Interactive 7-Day Detail Chart */}
        <div
          data-testid="m7-detail-card"
          className="lg:col-span-7 bg-[#F8F5EE] border border-[#CBC4B6] p-3.5 sm:p-4 flex flex-col justify-between min-w-0"
        >
          {/* Instrument Title + Active Day Readout */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 pb-2.5 border-b border-[#DDD7C9]">
              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-bold text-[#8B1E24]">
                    {activeSeries.symbol}
                  </span>
                  <span className="font-serif text-sm sm:text-base font-bold text-[#161412]">
                    {copy.symbolLabels[activeSeries.symbol]}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] text-[#5C554B] tabular-nums">
                  <span>
                    {copy.highLabel}:{' '}
                    <strong className="text-[#161412] font-semibold">
                      {formatTrendNumber(activeSeries.maxValue, activeSeries.decimals, activeLang)}
                      {suffix}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {copy.lowLabel}:{' '}
                    <strong className="text-[#161412] font-semibold">
                      {formatTrendNumber(activeSeries.minValue, activeSeries.decimals, activeLang)}
                      {suffix}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {copy.avgLabel}:{' '}
                    <strong className="text-[#161412] font-semibold">
                      {formatTrendNumber(activeSeries.avgValue, activeSeries.decimals, activeLang)}
                      {suffix}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <div
                  data-testid="m7-active-value"
                  className="font-mono text-xl sm:text-2xl font-bold text-[#161412] tabular-nums leading-none"
                >
                  {formatTrendNumber(activePoint.value, activeSeries.decimals, activeLang)}
                  {suffix}
                </div>
                <div className="mt-1 flex items-center justify-start sm:justify-end gap-2 font-mono text-[11px] tabular-nums">
                  <span className="text-[#6E665B]">{activePoint.shortDate}</span>
                  <span aria-hidden="true" className="text-[#CBC4B6]">
                    ·
                  </span>
                  <span
                    data-testid="m7-7day-delta"
                    className={`font-semibold whitespace-nowrap ${seriesTone}`}
                  >
                    <span aria-hidden="true" className="mr-0.5">
                      {seriesArrow}
                    </span>
                    {formatSignedTrendAbs(
                      activeSeries.absChange,
                      activeSeries.decimals,
                      activeLang,
                      activeSeries.unit
                    )}{' '}
                    ({formatTrendPct(activeSeries.pctChange, activeLang)})
                  </span>
                </div>
                <div
                  data-testid="m7-day-delta"
                  className="mt-0.5 font-mono text-[10px] text-[#6E665B] tabular-nums"
                >
                  {activePoint.prevDiff !== null && activePoint.prevPct !== null ? (
                    <>
                      {copy.dayChangeLabel}:{' '}
                      <span className={`font-semibold ${getDirectionTone(activePoint.dayDirection)}`}>
                        {getDirectionArrow(activePoint.dayDirection)}{' '}
                        {formatSignedTrendAbs(
                          activePoint.prevDiff,
                          activeSeries.decimals,
                          activeLang,
                          activeSeries.unit
                        )}{' '}
                        ({formatTrendPct(activePoint.prevPct, activeLang)})
                      </span>
                    </>
                  ) : (
                    <span>
                      {copy.dayStartLabel} · {activePoint.shortDate}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Engraved 7-Day SVG Line & Area Chart */}
            <div className="my-3">
              <svg
                viewBox={`0 0 ${chartGeom.width} ${chartGeom.height}`}
                className={`w-full h-auto block overflow-visible ${seriesTone}`}
                role="img"
                aria-label={`${copy.symbolLabels[activeSeries.symbol]} (${copy.subtitle}): ${formatTrendNumber(activeSeries.firstValue, activeSeries.decimals, activeLang)} – ${formatTrendNumber(activeSeries.latestValue, activeSeries.decimals, activeLang)}${suffix}`}
              >
                {chartGeom.gridLines.map((line, idx) => (
                  <g key={idx} className="text-[#6E665B]">
                    <line
                      x1={chartGeom.plotLeft}
                      y1={line.y}
                      x2={chartGeom.plotRight}
                      y2={line.y}
                      stroke="currentColor"
                      strokeOpacity="0.28"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                    <text
                      x={chartGeom.plotRight + 6}
                      y={line.y + 3.5}
                      fill="currentColor"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, ui-monospace, monospace"
                    >
                      {line.label}
                    </text>
                  </g>
                ))}

                <line
                  x1={chartGeom.plotLeft}
                  y1={chartGeom.baselineY}
                  x2={chartGeom.plotRight}
                  y2={chartGeom.baselineY}
                  className="text-[#6E665B]"
                  stroke="currentColor"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />

                {activeCoord && (
                  <line
                    x1={activeCoord.x}
                    y1={14}
                    x2={activeCoord.x}
                    y2={chartGeom.baselineY}
                    className="text-[#6E665B]"
                    stroke="currentColor"
                    strokeOpacity="0.5"
                    strokeDasharray="2 2"
                    strokeWidth="1"
                  />
                )}

                <polygon points={chartGeom.areaPoints} fill="currentColor" opacity="0.11" />
                <polyline
                  points={chartGeom.polylinePoints}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {chartGeom.points.map((pt) => {
                  const isAct = pt.index === safeDayIdx;
                  return (
                    <g
                      key={pt.shortDate}
                      className="cursor-pointer"
                      onMouseEnter={() => setSelectedDayIdx(pt.index)}
                      onClick={() => setSelectedDayIdx(pt.index)}
                    >
                      <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                      {isAct && <circle cx={pt.x} cy={pt.y} r="7" fill="currentColor" opacity="0.18" />}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isAct ? 4.4 : 2.8}
                        fill="currentColor"
                        fillOpacity={isAct ? 1 : 0.72}
                      />
                    </g>
                  );
                })}

                {chartGeom.points.map((pt) => {
                  const isAct = pt.index === safeDayIdx;
                  return (
                    <text
                      key={`x-${pt.shortDate}`}
                      x={pt.x}
                      y={chartGeom.height - 8}
                      textAnchor="middle"
                      className={isAct ? 'text-[#161412]' : 'text-[#6E665B]'}
                      fill="currentColor"
                      fontWeight={isAct ? 700 : 500}
                      fontSize="10"
                      fontFamily="IBM Plex Mono, ui-monospace, monospace"
                    >
                      {pt.shortDate}
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* 7-Day Interactive Date Strip (Touch & Keyboard Accessible, never truncates on mobile) */}
          <div className="flex overflow-x-auto sm:grid sm:grid-cols-7 gap-1 pt-2 border-t border-[#DDD7C9] pb-0.5 sm:pb-0">
            {activeSeries.points.map((pt, idx) => {
              const isAct = idx === safeDayIdx;
              return (
                <button
                  key={pt.isoDate}
                  type="button"
                  aria-pressed={isAct}
                  data-testid={`m7-day-btn-${idx}`}
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`min-w-[64px] sm:min-w-0 shrink-0 sm:shrink px-1.5 sm:px-1 py-1.5 text-center border transition-colors cursor-pointer ${
                    isAct
                      ? 'bg-[#161412] text-[#F8F5EE] border-[#161412]'
                      : 'bg-[#EFECE3] text-[#3A352E] border-transparent hover:border-[#CBC4B6]'
                  }`}
                >
                  <div className="font-mono text-[9.5px] leading-tight opacity-85 whitespace-nowrap">
                    {pt.shortDate}
                  </div>
                  <div className="font-mono text-[10px] font-semibold tabular-nums leading-tight mt-0.5 whitespace-nowrap">
                    {formatTrendNumber(pt.value, activeSeries.decimals, activeLang)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: All-Instruments 7-Day Sparkline Matrix */}
        <div
          data-testid="m7-matrix"
          className="lg:col-span-5 bg-[#F8F5EE] border border-[#CBC4B6] flex flex-col divide-y divide-[#DDD7C9] min-w-0"
        >
          {groupedSeries.map((group) => (
            <div key={group.id} className="divide-y divide-[#DDD7C9]">
              <div className="px-3 py-1.5 bg-[#EFECE3] font-sans text-[10px] font-bold uppercase tracking-[0.13em] text-[#5C554B] flex items-center justify-between">
                <span>{group.label}</span>
                <span className="font-mono font-normal">{copy.sevenDayChangeLabel}</span>
              </div>
              {group.items.map((series) => {
                const isSelected = series.symbol === activeSeries.symbol;
                const rowTone = getDirectionTone(series.direction);
                const rowArrow = getDirectionArrow(series.direction);
                const rowSuffix = series.unit ? ` ${series.unit}` : '';
                const slug = series.symbol.toLowerCase().replace(/[^a-z0-9]+/g, '-');

                return (
                  <button
                    key={series.symbol}
                    type="button"
                    aria-pressed={isSelected}
                    data-testid={`m7-row-${slug}`}
                    onClick={() => handleSelectInstrument(series.symbol)}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EFECE3] shadow-[inset_0_-2px_0_0_#8B1E24]'
                        : 'hover:bg-[#EFECE3]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className={`font-mono text-[11px] font-bold shrink-0 ${
                            isSelected ? 'text-[#8B1E24]' : 'text-[#161412]'
                          }`}
                        >
                          {series.symbol}
                        </span>
                        <span className="font-serif text-[11.5px] text-[#524B42] truncate">
                          {copy.symbolLabels[series.symbol]}
                        </span>
                      </div>
                    </div>

                    <MiniSparkline series={series} />

                    <div className="text-right shrink-0 w-[78px]">
                      <div className="font-mono text-[11.5px] font-bold text-[#161412] tabular-nums leading-tight">
                        {formatTrendNumber(series.latestValue, series.decimals, activeLang)}
                        {rowSuffix}
                      </div>
                      <div
                        className={`font-mono text-[10px] font-semibold tabular-nums leading-tight mt-0.5 whitespace-nowrap ${rowTone}`}
                      >
                        <span aria-hidden="true" className="mr-0.5">
                          {rowArrow}
                        </span>
                        {formatTrendPct(series.pctChange, activeLang)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
