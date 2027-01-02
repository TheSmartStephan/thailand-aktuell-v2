import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, RefreshCw, ShieldAlert, Sun, Wind } from 'lucide-react';
import type { LangCode } from '../data/types';
import {
  AIR_QUALITY_UI_LABELS,
  DEFAULT_AIR_QUALITY_READINGS,
  buildAirQualityAdvisory,
  buildOpenMeteoAirQualityUrl,
  classifyPm25Tier,
  classifyUvTier,
  computePm25MeterPct,
  computeUvMeterPct,
  parseOpenMeteoAirQualityResponse,
  summarizeAirQualityNational,
  type AirQualityRegionReading,
  type Pm25Tier,
  type UvTier,
} from '../utils/airQualityUv';

interface AirQualityUvStripProps {
  activeLang: LangCode;
  isOpen: boolean;
  onToggleOpen: () => void;
  onJumpToRubric?: (rubricId: string) => void;
}

function getPm25TierTone(tier: Pm25Tier): { text: string; bar: string } {
  switch (tier) {
    case 'good':
      return { text: 'text-[#185A37]', bar: 'bg-[#185A37]' };
    case 'moderate':
      return { text: 'text-[#A15E14]', bar: 'bg-[#A15E14]' };
    case 'sensitive':
      return { text: 'text-[#B84A1B]', bar: 'bg-[#B84A1B]' };
    case 'unhealthy':
      return { text: 'text-[#8B1E24]', bar: 'bg-[#8B1E24]' };
    case 'very-unhealthy':
      return { text: 'text-[#6A1B4D]', bar: 'bg-[#6A1B4D]' };
  }
}

function getUvTierTone(tier: UvTier): { text: string; bar: string } {
  switch (tier) {
    case 'low':
      return { text: 'text-[#185A37]', bar: 'bg-[#185A37]' };
    case 'moderate':
      return { text: 'text-[#A15E14]', bar: 'bg-[#A15E14]' };
    case 'high':
      return { text: 'text-[#B84A1B]', bar: 'bg-[#B84A1B]' };
    case 'very-high':
      return { text: 'text-[#8B1E24]', bar: 'bg-[#8B1E24]' };
    case 'extreme':
      return { text: 'text-[#6A1B4D]', bar: 'bg-[#6A1B4D]' };
  }
}

export function AirQualityUvStrip({
  activeLang,
  isOpen,
  onToggleOpen,
  onJumpToRubric,
}: AirQualityUvStripProps) {
  const labels = AIR_QUALITY_UI_LABELS[activeLang];
  const [readings, setReadings] = useState<readonly AirQualityRegionReading[]>(
    DEFAULT_AIR_QUALITY_READINGS
  );
  const [isLive, setIsLive] = useState(false);
  const [liveTimeLabel, setLiveTimeLabel] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const summary = useMemo(() => summarizeAirQualityNational(readings), [readings]);
  const advisory = useMemo(() => buildAirQualityAdvisory(summary, activeLang), [summary, activeLang]);

  const hotspotTier = classifyPm25Tier(summary.hotspotRegion.pm25);
  const hotspotTone = getPm25TierTone(hotspotTier);
  const cleanestTone = getPm25TierTone(classifyPm25Tier(summary.cleanestRegion.pm25));
  const peakUvTier = classifyUvTier(summary.peakUvRegion.uvIndex);
  const peakUvTone = getUvTierTone(peakUvTier);

  async function handleRefreshLive() {
    if (loading) return;
    setLoading(true);
    setErrorText(null);
    try {
      const res = await fetch(buildOpenMeteoAirQualityUrl(DEFAULT_AIR_QUALITY_READINGS), {
        cache: 'no-store',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: unknown = await res.json();
      const parsed = parseOpenMeteoAirQualityResponse(json, DEFAULT_AIR_QUALITY_READINGS);
      if (!parsed) throw new Error('Malformed Open-Meteo payload');
      setReadings(parsed);
      setIsLive(true);
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setLiveTimeLabel(`${hh}:${mm}`);
    } catch {
      setErrorText(labels.refreshErrorLabel);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="air-quality-uv"
      aria-label={labels.heading}
      data-testid="air-quality-uv-strip"
      data-widget-open={isOpen ? 'true' : 'false'}
      className="border-b border-[#161412] bg-[#F4F1E9] mb-6 break-inside-avoid"
    >
      {/* Compact 1-line broadsheet summary header (always visible) */}
      <div className="px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 shrink-0">
            <Wind className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#161412]">
              {labels.kicker}
            </h2>
          </div>

          <span aria-hidden="true" className="text-[#9A9184] hidden sm:inline">
            ·
          </span>

          {/* Always-scannable national KPI ticker summary */}
          <div
            data-testid="air-quality-summary-bar"
            className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums"
          >
            <span className="inline-flex items-center gap-1">
              <span className="text-[#5C554B]">{labels.hotspotLabel}:</span>
              <strong className={hotspotTone.text}>
                {labels.regionNames[summary.hotspotRegion.id]} {summary.hotspotRegion.pm25}{' '}
                {labels.pm25Unit}
              </strong>
              <span className="text-[10px] text-[#6E665B]">
                ({labels.pm25Tiers[hotspotTier]})
              </span>
            </span>

            <span aria-hidden="true" className="hidden sm:inline text-[#CBC4B6]">
              |
            </span>

            <span className="inline-flex items-center gap-1">
              <span className="text-[#5C554B]">{labels.cleanestLabel}:</span>
              <strong className={cleanestTone.text}>
                {labels.regionNames[summary.cleanestRegion.id]} {summary.cleanestRegion.pm25}
              </strong>
            </span>

            <span aria-hidden="true" className="hidden sm:inline text-[#CBC4B6]">
              |
            </span>

            <span className="inline-flex items-center gap-1">
              <Sun className="w-3 h-3 text-[#A15E14] shrink-0" aria-hidden="true" />
              <span className="text-[#5C554B]">{labels.peakUvLabel}:</span>
              <strong className={peakUvTone.text}>
                {summary.peakUvRegion.uvIndex} ({labels.uvTiers[peakUvTier]})
              </strong>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleOpen}
          aria-expanded={isOpen}
          aria-controls="air-quality-uv-body"
          data-testid="air-quality-uv-toggle"
          className="no-print inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#161412] text-[#161412] font-sans text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          <span>{isOpen ? labels.collapseLabel : labels.expandAllLabel}</span>
          {isOpen ? (
            <ChevronUp className="w-3.5 h-3.5 text-[#524B42]" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Expanded 8-region PM2.5 / AQI & UV Matrix */}
      {isOpen && (
        <div
          id="air-quality-uv-body"
          data-testid="air-quality-uv-body"
          className="px-3.5 sm:px-4 pb-3.5 pt-3 border-t border-[#CBC4B6] bg-[#F8F5EE]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#DDD7C9]">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <p className="font-serif text-xs text-[#464038]">{labels.subtitle}</p>
              <span
                data-testid="air-quality-source-badge"
                className="font-mono text-[10px] uppercase tracking-[0.06em] px-1.5 py-0.5 border border-[#CBC4B6] bg-[#EFECE3] text-[#524B42]"
              >
                {isLive && liveTimeLabel
                  ? `${labels.sourceLiveBadge} · ${liveTimeLabel}`
                  : labels.sourceEditorialBadge}
              </span>
              {summary.elevatedCount > 0 && (
                <span className="font-mono text-[10px] font-semibold text-[#8B1E24]">
                  {labels.elevatedSummaryLabel(summary.elevatedCount, summary.totalRegions)}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleRefreshLive}
              disabled={loading}
              data-testid="air-quality-refresh-btn"
              className="no-print inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#8B1E24]/60 bg-[#F4F1E9] hover:bg-[#8B1E24] text-[#8B1E24] hover:text-[#F8F5EE] disabled:opacity-50 font-sans text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3 h-3 shrink-0 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{loading ? labels.refreshingLabel : labels.refreshButtonLabel}</span>
            </button>
          </div>

          {errorText && (
            <p
              role="status"
              data-testid="air-quality-error"
              className="mb-2.5 px-2.5 py-1.5 border border-[#CBC4B6] bg-[#EFECE3] font-mono text-[11px] text-[#8B1E24]"
            >
              {errorText}
            </p>
          )}

          {/* 8-Region Editorial Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D0C4] border border-[#D6D0C4]">
            {readings.map((region) => {
              const pmTier = classifyPm25Tier(region.pm25);
              const pmTone = getPm25TierTone(pmTier);
              const uvTier = classifyUvTier(region.uvIndex);
              const uvTone = getUvTierTone(uvTier);
              const pmPct = computePm25MeterPct(region.pm25);
              const uvPct = computeUvMeterPct(region.uvIndex);

              return (
                <div
                  key={region.id}
                  data-testid={`air-quality-region-${region.id}`}
                  className="bg-[#F8F5EE] px-3 py-2.5 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    {region.rubricId && onJumpToRubric ? (
                      <button
                        type="button"
                        onClick={() => onJumpToRubric(region.rubricId!)}
                        title={labels.jumpToRubricLabel}
                        className="font-serif font-bold text-[13px] text-[#161412] hover:text-[#8B1E24] hover:underline underline-offset-2 text-left cursor-pointer"
                      >
                        {labels.regionNames[region.id]}
                      </button>
                    ) : (
                      <span className="font-serif font-bold text-[13px] text-[#161412]">
                        {labels.regionNames[region.id]}
                      </span>
                    )}
                    <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.04em] ${pmTone.text}`}>
                      {labels.pm25Tiers[pmTier]}
                    </span>
                  </div>

                  {/* PM2.5 + US AQI Metric */}
                  <div>
                    <div className="flex items-baseline justify-between gap-1 font-mono text-[11px] tabular-nums">
                      <span className="text-[#524B42]">
                        {labels.pm25Label}{' '}
                        <strong className={`text-xs ${pmTone.text}`}>
                          {region.pm25} {labels.pm25Unit}
                        </strong>
                      </span>
                      <span className="text-[10.5px] text-[#6E665B]">
                        {labels.aqiLabel} {region.usAqi}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full bg-[#E5DFD2] overflow-hidden" aria-hidden="true">
                      <div
                        className={`h-full ${pmTone.bar}`}
                        style={{ width: `${pmPct}%` }}
                      />
                    </div>
                  </div>

                  {/* UV Index Metric */}
                  <div>
                    <div className="flex items-baseline justify-between gap-1 font-mono text-[11px] tabular-nums">
                      <span className="text-[#524B42]">
                        {labels.uvLabel}{' '}
                        <strong className={`text-xs ${uvTone.text}`}>{region.uvIndex}</strong>
                      </span>
                      <span className={`text-[10px] font-semibold ${uvTone.text}`}>
                        {labels.uvTiers[uvTier]}
                      </span>
                    </div>
                    <div className="mt-1 h-1 w-full bg-[#E5DFD2] overflow-hidden" aria-hidden="true">
                      <div
                        className={`h-full ${uvTone.bar}`}
                        style={{ width: `${uvPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Daily Health & Sun Guidance Footer */}
          <div className="mt-3 pt-2.5 border-t border-[#DDD7C9] flex items-start gap-2 text-xs font-serif text-[#464038]">
            <ShieldAlert className="w-3.5 h-3.5 text-[#8B1E24] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-snug">
              <strong className="font-sans text-[11px] uppercase tracking-[0.08em] text-[#161412] mr-1.5">
                {labels.advisoryPrefix}:
              </strong>
              {advisory}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
