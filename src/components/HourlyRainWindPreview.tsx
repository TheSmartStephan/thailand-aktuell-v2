import { useMemo, useState } from 'react';
import { CloudRain, Clock, Compass, Wind } from 'lucide-react';
import type { LangCode } from '../data/types';
import {
  DEFAULT_HOURLY_FORECASTS,
  HOURLY_METRIC_VIEWS,
  HOURLY_PREVIEW_CITIES,
  HOURLY_PREVIEW_LABELS,
  buildHourlyChartGeometry,
  classifyRainRadarTier,
  classifyWindTier,
  formatWindCompass,
  summarizeHourlySeries,
  type HourlyForecastSlot,
  type HourlyMetricView,
  type HourlyPreviewCityId,
} from '../utils/hourlyWeatherPreview';

export function HourlyRainWindPreview({
  lang,
  selectedCity,
  onSelectCity,
  liveSeries,
  isLive,
}: {
  lang: LangCode;
  selectedCity: HourlyPreviewCityId;
  onSelectCity: (city: HourlyPreviewCityId) => void;
  liveSeries: Partial<Record<HourlyPreviewCityId, HourlyForecastSlot[]>>;
  isLive: boolean;
}) {
  const labels = HOURLY_PREVIEW_LABELS[lang];
  const [metricView, setMetricView] = useState<HourlyMetricView>('combined');
  const [selectedHourIdx, setSelectedHourIdx] = useState<number>(0);

  const slots: readonly HourlyForecastSlot[] = useMemo(() => {
    const live = liveSeries[selectedCity];
    if (live && live.length > 0) return live;
    return DEFAULT_HOURLY_FORECASTS[selectedCity];
  }, [liveSeries, selectedCity]);

  const safeIdx = Math.min(slots.length - 1, Math.max(0, selectedHourIdx));
  const activeSlot = slots[safeIdx] ?? slots[0];
  const summary = useMemo(() => summarizeHourlySeries(slots), [slots]);
  const chart = useMemo(() => buildHourlyChartGeometry(slots), [slots]);

  const showRain = metricView === 'combined' || metricView === 'rain';
  const showWind = metricView === 'combined' || metricView === 'wind';

  const activeRainTier = classifyRainRadarTier(activeSlot.rainPct, activeSlot.rainMm);
  const activeWindTier = classifyWindTier(activeSlot.windKmh, activeSlot.gustKmh);
  const activeCompass = formatWindCompass(activeSlot.windDirDeg, lang);

  return (
    <div
      data-testid="hourly-rain-wind-preview"
      data-hourly-city={selectedCity}
      data-hourly-view={metricView}
      className="mt-3.5 border border-[#CBC4B6] bg-[#F8F5EE]"
    >
      {/* Broadsheet Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[#CBC4B6] bg-[#EFECE3]">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.11em] text-[#8B1E24]">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {labels.kicker}
          </span>
          <span aria-hidden="true" className="text-[#9A9184]">
            ·
          </span>
          <span className="font-serif text-xs font-semibold text-[#161412]">
            {labels.title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            data-testid="hourly-window-badge"
            className="font-mono text-[10px] text-[#5C554B]"
          >
            {isLive ? labels.windowLiveBadge : labels.windowEditorialBadge}
          </span>

          {/* City Switcher: Bangkok vs. Pattaya */}
          <div className="inline-flex border border-[#161412]" role="tablist" aria-label={labels.title}>
            {HOURLY_PREVIEW_CITIES.map((cityId) => {
              const isSelected = cityId === selectedCity;
              return (
                <button
                  key={cityId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`hourly-city-${cityId}`}
                  onClick={() => onSelectCity(cityId)}
                  className={`px-2.5 py-1 font-sans text-[11px] font-bold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#161412] text-[#F8F5EE]'
                      : 'bg-[#F8F5EE] text-[#161412] hover:bg-[#EFECE3]'
                  }`}
                >
                  {labels.cityNames[cityId]}
                </button>
              );
            })}
          </div>

          {/* Metric View Toggle: Combined / Rain Radar / Wind & Gusts */}
          <div className="inline-flex border border-[#CBC4B6]" role="group" aria-label={labels.kicker}>
            {HOURLY_METRIC_VIEWS.map((view) => {
              const isActive = view === metricView;
              const text =
                view === 'combined'
                  ? labels.viewCombined
                  : view === 'rain'
                    ? labels.viewRain
                    : labels.viewWind;
              return (
                <button
                  key={view}
                  type="button"
                  aria-pressed={isActive}
                  data-testid={`hourly-view-${view}`}
                  onClick={() => setMetricView(view)}
                  className={`px-2 py-1 font-sans text-[10.5px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#8B1E24] text-[#F8F5EE]'
                      : 'bg-[#F8F5EE] text-[#464038] hover:bg-[#EFECE3]'
                  }`}
                >
                  {text}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-3 space-y-2.5">
        {/* 4-KPI Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#D6D0C4] border border-[#D6D0C4]">
          <div className="bg-[#F2EFE7] px-2.5 py-1.5">
            <div className="font-sans text-[9.5px] uppercase tracking-[0.07em] text-[#6E665B]">
              {labels.kpiMaxRain}
            </div>
            <div
              data-testid="hourly-kpi-rain"
              className="font-mono text-xs font-bold text-[#1F4B6E] tabular-nums mt-0.5"
            >
              {summary.maxRainPct}%{' '}
              <span className="font-normal text-[10.5px] text-[#5C554B]">
                ({summary.peakRainHour})
              </span>
            </div>
          </div>
          <div className="bg-[#F2EFE7] px-2.5 py-1.5">
            <div className="font-sans text-[9.5px] uppercase tracking-[0.07em] text-[#6E665B]">
              {labels.kpiRainSum}
            </div>
            <div className="font-mono text-xs font-bold text-[#161412] tabular-nums mt-0.5">
              {summary.totalRainMm.toFixed(1)} mm
            </div>
          </div>
          <div className="bg-[#F2EFE7] px-2.5 py-1.5">
            <div className="font-sans text-[9.5px] uppercase tracking-[0.07em] text-[#6E665B]">
              {labels.kpiPeakWind}
            </div>
            <div
              data-testid="hourly-kpi-wind"
              className="font-mono text-xs font-bold text-[#8B1E24] tabular-nums mt-0.5"
            >
              {summary.maxWindKmh}/{summary.maxGustKmh} km/h{' '}
              <span className="font-normal text-[10.5px] text-[#5C554B]">
                ({summary.peakWindHour})
              </span>
            </div>
          </div>
          <div className="bg-[#F2EFE7] px-2.5 py-1.5">
            <div className="font-sans text-[9.5px] uppercase tracking-[0.07em] text-[#6E665B]">
              {labels.kpiTempRange}
            </div>
            <div className="font-mono text-xs font-bold text-[#161412] tabular-nums mt-0.5">
              {summary.minTempC}° – {summary.maxTempC}°C
            </div>
          </div>
        </div>

        {/* SVG Hourly Rain Radar & Wind Speed Chart */}
        <div className="border border-[#D6D0C4] bg-[#FCFBF8] px-2 pt-2 pb-1.5">
          <svg
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            role="img"
            aria-label={labels.chartAriaLabel(labels.cityNames[selectedCity])}
            data-testid="hourly-chart-svg"
            className="w-full h-[146px] select-none block"
          >
            {/* Horizontal grid lines */}
            {[0, 0.5, 1].map((ratio, idx) => {
              const y = Math.round((16 + (1 - ratio) * 100) * 10) / 10;
              const windTick = Math.round(chart.maxWindScale * ratio);
              return (
                <g key={`grid-${idx}`}>
                  <line
                    x1="36"
                    y1={y}
                    x2="920"
                    y2={y}
                    stroke="#DDD7C9"
                    strokeWidth="0.9"
                    strokeDasharray={ratio === 0 ? undefined : '3 3'}
                  />
                  {showWind && (
                    <text
                      x="30"
                      y={y + 3.5}
                      textAnchor="end"
                      fill="#7A7165"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {windTick}
                    </text>
                  )}
                  {showRain && (
                    <text
                      x="926"
                      y={y + 3.5}
                      textAnchor="start"
                      fill="#295B82"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {Math.round(ratio * 100)}%
                    </text>
                  )}
                </g>
              );
            })}

            {/* Active hour vertical guide */}
            {chart.points[safeIdx] && (
              <line
                x1={chart.points[safeIdx].x}
                y1="12"
                x2={chart.points[safeIdx].x}
                y2="116"
                stroke="#161412"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                opacity="0.45"
              />
            )}

            {/* Rain Radar Bars */}
            {showRain &&
              chart.points.map((pt, idx) => {
                const slot = slots[idx];
                const isSel = idx === safeIdx;
                return (
                  <rect
                    key={`rain-${slot.timeIso}`}
                    x={pt.x - 18}
                    y={pt.rainBarY}
                    width="36"
                    height={pt.rainBarH}
                    fill={slot.rainPct > 0 || slot.rainMm > 0 ? '#2E6FA3' : '#B7C7D4'}
                    fillOpacity={isSel ? 0.85 : slot.rainPct > 0 ? 0.55 : 0.42}
                    stroke={isSel ? '#161412' : 'none'}
                    strokeWidth={isSel ? '1.1' : '0'}
                    className="cursor-pointer"
                    onClick={() => setSelectedHourIdx(idx)}
                  />
                );
              })}

            {/* Wind Gust Dashed Line + Sustained Wind Solid Line */}
            {showWind && (
              <>
                <path
                  d={chart.gustPath}
                  fill="none"
                  stroke="#B86B14"
                  strokeWidth="1.9"
                  strokeDasharray="5 3.5"
                  strokeLinejoin="round"
                />
                <path
                  d={chart.windPath}
                  fill="none"
                  stroke="#8B1E24"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {chart.points.map((pt, idx) => {
                  const isSel = idx === safeIdx;
                  return (
                    <g
                      key={`wind-pt-${idx}`}
                      className="cursor-pointer"
                      onClick={() => setSelectedHourIdx(idx)}
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.gustY}
                        r={isSel ? 4.4 : 2.8}
                        fill="#B86B14"
                        stroke="#FCFBF8"
                        strokeWidth="1.1"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.windY}
                        r={isSel ? 5.2 : 3.4}
                        fill="#8B1E24"
                        stroke="#FCFBF8"
                        strokeWidth="1.3"
                      />
                    </g>
                  );
                })}
              </>
            )}

            {/* X-axis hour labels */}
            {chart.points.map((pt, idx) => {
              const isSel = idx === safeIdx;
              return (
                <text
                  key={`xlbl-${idx}`}
                  x={pt.x}
                  y="132"
                  textAnchor="middle"
                  fill={isSel ? '#161412' : '#6E665B'}
                  fontSize="10"
                  fontWeight={isSel ? '700' : '400'}
                  fontFamily="monospace"
                  className="cursor-pointer"
                  onClick={() => setSelectedHourIdx(idx)}
                >
                  {slots[idx].hourLabel}
                </text>
              );
            })}
          </svg>

          {/* Compact Legend */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1.5 mt-1 border-t border-[#EAE4D7] font-sans text-[10px] text-[#5C554B]">
            {showRain && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2 bg-[#2E6FA3] inline-block" aria-hidden="true" />
                {labels.legendRainBar}
              </span>
            )}
            {showWind && (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#8B1E24] inline-block" aria-hidden="true" />
                  {labels.legendWindLine}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-3 border-t-2 border-dashed border-[#B86B14] inline-block"
                    aria-hidden="true"
                  />
                  {labels.legendGustLine}
                </span>
              </>
            )}
          </div>
        </div>

        {/* 12 Interactive Hourly Selector Columns */}
        <div
          className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1"
          role="group"
          aria-label={labels.title}
        >
          {slots.map((slot, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <button
                key={slot.timeIso}
                type="button"
                aria-pressed={isSelected}
                data-testid={`hourly-slot-${idx}`}
                onClick={() => setSelectedHourIdx(idx)}
                className={`flex flex-col items-center px-1 py-1.5 border text-center transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#161412] text-[#F8F5EE] border-[#161412]'
                    : 'bg-[#F2EFE7] text-[#161412] border-[#D6D0C4] hover:border-[#161412]'
                }`}
              >
                <span className="font-mono text-[10px] font-bold tabular-nums">
                  {slot.hourLabel}
                </span>
                <span
                  className={`font-mono text-[10.5px] font-semibold tabular-nums mt-0.5 ${
                    isSelected ? 'text-[#F4D58D]' : 'text-[#161412]'
                  }`}
                >
                  {slot.tempC}°
                </span>
                <span
                  className={`font-mono text-[9.5px] tabular-nums mt-0.5 ${
                    isSelected ? 'text-[#A8D5F7]' : 'text-[#295B82]'
                  }`}
                >
                  ☂ {slot.rainPct}%
                </span>
                <span
                  className={`font-mono text-[9.5px] tabular-nums ${
                    isSelected ? 'text-[#F5B7B1]' : 'text-[#8B1E24]'
                  }`}
                >
                  {slot.windKmh} km/h
                </span>
                <span
                  aria-hidden="true"
                  title={`${slot.windDirDeg}°`}
                  className={`text-[10px] leading-none mt-0.5 inline-block ${
                    isSelected ? 'text-[#DCD6CA]' : 'text-[#5C554B]'
                  }`}
                  style={{ transform: `rotate(${(slot.windDirDeg + 180) % 360}deg)` }}
                >
                  ↑
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Hour Detailed Readout Bar */}
        <div
          data-testid="hourly-selected-detail"
          className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 border border-[#D6D0C4] bg-[#EFECE3] font-serif text-xs text-[#161412]"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-mono font-bold text-[#8B1E24] tabular-nums">
              {labels.cityNames[selectedCity]} · {activeSlot.hourLabel}
            </span>
            <span className="font-mono font-semibold tabular-nums">{activeSlot.tempC}°C</span>
            <span className="inline-flex items-center gap-1">
              <CloudRain className="w-3.5 h-3.5 text-[#295B82]" aria-hidden="true" />
              <strong className="font-sans text-[10.5px] uppercase tracking-[0.04em] text-[#5C554B]">
                {labels.labelRainRadar}:
              </strong>
              <span className="font-mono text-[11px] font-semibold tabular-nums">
                {activeSlot.rainPct}% · {activeSlot.rainMm.toFixed(1)} mm/h
              </span>
              <span className="text-[11px] text-[#524B42]">({labels.rainTiers[activeRainTier]})</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <Wind className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
              <strong className="font-sans text-[10.5px] uppercase tracking-[0.04em] text-[#5C554B]">
                {labels.labelWindGust}:
              </strong>
              <span className="font-mono text-[11px] font-semibold tabular-nums">
                {activeSlot.windKmh}/{activeSlot.gustKmh} km/h
              </span>
              <span className="text-[11px] text-[#524B42]">({labels.windTiers[activeWindTier]})</span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#464038]">
              <Compass className="w-3 h-3 text-[#5C554B]" aria-hidden="true" />
              {activeCompass} ({activeSlot.windDirDeg}°)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
