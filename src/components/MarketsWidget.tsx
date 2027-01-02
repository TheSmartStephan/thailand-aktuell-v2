import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, ChevronDown, ChevronUp, LineChart } from 'lucide-react';
import { getLocalizedMarketLabel, THAI_MARKET_DATA, type MarketRow } from '../data/marketWeather';
import type { EditionUI, LangCode } from '../data/types';
import { COLLAPSIBLE_WIDGET_LABELS } from '../utils/collapsibleWidgets';
import {
  CONVERTER_UI_LABELS,
  convertBahtAmount,
  getDefaultCurrencyForLang,
  parseFxRatesFromMarketData,
  parseUserAmount,
  type ConversionDirection,
  type FxCurrencyCode,
} from '../utils/readingExperience';
import {
  MARKET_TREND_LABELS,
  buildMarketTrendSeries,
  buildSparklineGeometry,
  formatTrendNumber,
  formatTrendPct,
} from '../utils/marketHistory';
import { MarketSevenDayCharts } from './MarketSevenDayCharts';

interface MarketsWidgetProps {
  ui: EditionUI;
  activeLang: LangCode;
  chartsOpen?: boolean;
  onToggleCharts?: () => void;
}

function DirectionBadge({ row }: { row: MarketRow }) {
  const arrow = row.direction === 'up' ? '▲' : row.direction === 'down' ? '▼' : '–';
  const tone =
    row.direction === 'up'
      ? 'text-[#185A37]'
      : row.direction === 'down'
      ? 'text-[#8B1E24]'
      : 'text-[#5C554B]';

  return (
    <span className={`font-mono text-[11px] tabular-nums whitespace-nowrap ${tone}`}>
      <span aria-hidden="true" className="mr-0.5">
        {arrow}
      </span>
      {row.change}
    </span>
  );
}

function MarketTableSection({
  title,
  rows,
  activeLang,
  className = '',
}: {
  title: string;
  rows: MarketRow[];
  activeLang: LangCode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B1E24] pb-1.5 border-b border-[#CBC4B6]">
        {title}
      </h4>
      <dl className="divide-y divide-[#DDD7C9]">
        {rows.map((row) => (
          <div key={row.symbol} className="py-1.5 flex items-baseline justify-between gap-2 text-xs">
            <dt className="text-[#26221E] leading-snug min-w-0">
              <span className="font-mono font-semibold text-[11px] text-[#524B42] mr-1.5">{row.symbol}</span>
              <span className="font-serif">{getLocalizedMarketLabel(row, activeLang)}</span>
            </dt>
            <dd className="text-right shrink-0 flex flex-col items-end">
              <span className="font-mono font-semibold text-[#161412] tabular-nums">{row.value}</span>
              <DirectionBadge row={row} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function BahtCurrencyConverter({ activeLang }: { activeLang: LangCode }) {
  const rates = useMemo(() => parseFxRatesFromMarketData(THAI_MARKET_DATA.fx), []);
  const labels = CONVERTER_UI_LABELS[activeLang];
  const [amountInput, setAmountInput] = useState<string>('100');
  const [currency, setCurrency] = useState<FxCurrencyCode>(() => getDefaultCurrencyForLang(activeLang));
  const [direction, setDirection] = useState<ConversionDirection>('to-thb');

  useEffect(() => {
    setCurrency(getDefaultCurrencyForLang(activeLang));
  }, [activeLang]);

  const parsedAmount = parseUserAmount(amountInput);
  const result = convertBahtAmount(parsedAmount, currency, direction, rates, activeLang);

  return (
    <div
      data-testid="baht-converter"
      className="no-print mt-4 pt-3 border-t border-[#CBC4B6]"
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[#8B1E24]">
          {labels.heading}
        </span>
        <span className="font-mono text-[10px] text-[#6E665B]">
          {direction === 'to-thb' ? `${currency} → THB` : `THB → ${currency}`}
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <input
          type="text"
          inputMode="decimal"
          value={amountInput}
          onChange={(e) => setAmountInput(e.target.value)}
          aria-label={labels.amountLabel}
          data-testid="fx-amount-input"
          className="w-24 flex-1 min-w-0 bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2 py-1 font-mono text-xs font-semibold text-[#161412] tabular-nums focus:outline-none"
        />

        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value as FxCurrencyCode)}
          aria-label={labels.currencyLabel}
          data-testid="fx-currency-select"
          className="bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-1.5 py-1 font-mono text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
        >
          {rates.map((r) => (
            <option key={r.code} value={r.code}>
              {r.code}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setDirection((d) => (d === 'to-thb' ? 'from-thb' : 'to-thb'))}
          aria-label={labels.swapAriaLabel}
          title={labels.swapAriaLabel}
          data-testid="fx-swap-btn"
          className="inline-flex items-center justify-center p-1.5 border border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24] transition-colors cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2 px-2.5 py-1.5 bg-[#F8F5EE] border border-[#DDD7C9] flex items-baseline justify-between gap-2">
        <span
          aria-live="polite"
          data-testid="fx-result-output"
          className="font-mono text-sm font-bold text-[#161412] tabular-nums"
        >
          {result ? `= ${result.formattedOutput}` : labels.invalidAmountText}
        </span>
      </div>
      {result && (
        <p className="mt-1 font-mono text-[10px] text-[#6E665B] tabular-nums">
          {labels.rateNote(currency, result.rateFormatted)}
        </p>
      )}
    </div>
  );
}

function ArchiveMarketTrends({ activeLang }: { activeLang: LangCode }) {
  const seriesList = useMemo(() => buildMarketTrendSeries(THAI_MARKET_DATA), []);
  const copy = MARKET_TREND_LABELS[activeLang];

  return (
    <div
      data-testid="markets-archive-trends"
      className="mt-5 pt-4 border-t border-[#CBC4B6]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-3">
        <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8B1E24]">
          {copy.heading}
        </span>
        <span className="font-mono text-[10.5px] text-[#5C554B]">{copy.subtitle}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D6D0C4] border border-[#D6D0C4]">
        {seriesList.map((series) => {
          const geom = buildSparklineGeometry(
            series.points.map((p) => p.value),
            220,
            42
          );
          const strokeClass =
            series.direction === 'up'
              ? 'text-[#185A37]'
              : series.direction === 'down'
              ? 'text-[#8B1E24]'
              : 'text-[#5C554B]';
          const firstPt = series.points[0];
          const lastPt = series.points[series.points.length - 1];
          const suffix = series.unit ? ` ${series.unit}` : '';
          const arrow = series.direction === 'up' ? '▲' : series.direction === 'down' ? '▼' : '–';

          return (
            <div
              key={series.id}
              data-testid={`market-trend-${series.id.toLowerCase().replace('/', '-')}`}
              className="bg-[#F8F5EE] px-3 py-2.5 flex flex-col justify-between"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-semibold text-[#6E665B] mr-1.5">
                    {series.id}
                  </span>
                  <span className="font-serif text-xs font-semibold text-[#161412]">
                    {copy.metricLabels[series.id]}
                  </span>
                </div>
                <span className={`font-mono text-[11px] font-semibold tabular-nums whitespace-nowrap ${strokeClass}`}>
                  <span aria-hidden="true" className="mr-0.5">
                    {arrow}
                  </span>
                  {formatTrendPct(series.pctChange, activeLang)}
                </span>
              </div>

              <div className="my-2">
                <svg
                  viewBox="0 0 220 42"
                  className={`w-full h-[42px] block ${strokeClass}`}
                  role="img"
                  aria-label={`${copy.metricLabels[series.id]}: ${formatTrendNumber(series.firstValue, series.decimals, activeLang)} – ${formatTrendNumber(series.latestValue, series.decimals, activeLang)}${suffix}`}
                  preserveAspectRatio="none"
                >
                  <polygon points={geom.areaPoints} fill="currentColor" opacity="0.1" />
                  <polyline
                    points={geom.polylinePoints}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={geom.firstX} cy={geom.firstY} r="2.1" fill="currentColor" opacity="0.55" />
                  <circle cx={geom.lastX} cy={geom.lastY} r="3" fill="currentColor" />
                </svg>
              </div>

              <div className="flex items-baseline justify-between gap-2 font-mono text-[10px] text-[#6E665B] tabular-nums">
                <span>
                  {copy.issuePrefix} {firstPt?.issueNumber} ({firstPt?.shortDate}):{' '}
                  {formatTrendNumber(series.firstValue, series.decimals, activeLang)}
                </span>
                <span className="font-semibold text-[#161412]">
                  {copy.issuePrefix} {lastPt?.issueNumber}:{' '}
                  {formatTrendNumber(series.latestValue, series.decimals, activeLang)}
                  {suffix}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-[9.5px] text-[#787064] tabular-nums">
                {copy.rangeLabel}: {formatTrendNumber(series.minValue, series.decimals, activeLang)} –{' '}
                {formatTrendNumber(series.maxValue, series.decimals, activeLang)}
                {suffix}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MarketsWidget({
  ui,
  activeLang,
  chartsOpen = false,
  onToggleCharts,
}: MarketsWidgetProps) {
  const [localChartsOpen, setLocalChartsOpen] = useState(chartsOpen);
  const isChartsOpen = onToggleCharts ? chartsOpen : localChartsOpen;
  const handleToggleCharts = onToggleCharts ?? (() => setLocalChartsOpen((prev) => !prev));
  const collapseCopy = COLLAPSIBLE_WIDGET_LABELS[activeLang];
  const setIndexRow = THAI_MARKET_DATA.stocks[0];
  const eurRow = THAI_MARKET_DATA.fx[0];
  const usdRow = THAI_MARKET_DATA.fx[1];

  return (
    <aside
      aria-label={ui.marketsHeading}
      data-testid="markets-banner"
      className="my-7 bg-[#EFECE3] border-y-2 border-x border-y-[#161412] border-x-[#CBC4B6] p-4 sm:p-5 break-inside-avoid"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#161412] pb-2.5 mb-4">
        <h3 className="font-display text-xl font-bold text-[#161412] leading-tight">
          {ui.marketsHeading}
        </h3>
        <p className="font-mono text-[11px] text-[#5C554B]">{ui.marketsSubheading}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 lg:divide-x lg:divide-[#CBC4B6]">
        <div className="lg:pr-6 space-y-4">
          <MarketTableSection title={ui.stockSectionLabel} rows={THAI_MARKET_DATA.stocks} activeLang={activeLang} />
          <MarketTableSection
            title={ui.commoditiesSectionLabel}
            rows={THAI_MARKET_DATA.commodities}
            activeLang={activeLang}
            className="pt-2 border-t border-[#D6D0C4]"
          />
        </div>

        <div className="lg:px-6 flex flex-col justify-between">
          <MarketTableSection title={ui.fxSectionLabel} rows={THAI_MARKET_DATA.fx} activeLang={activeLang} />
          <BahtCurrencyConverter activeLang={activeLang} />
        </div>

        <div className="lg:pl-6 flex flex-col justify-between">
          <MarketTableSection title={ui.fuelSectionLabel} rows={THAI_MARKET_DATA.fuel} activeLang={activeLang} />
          <p className="mt-4 pt-2.5 border-t border-[#D6D0C4] font-mono text-[10px] text-[#6E665B] leading-relaxed">
            {ui.marketsSubheading}
          </p>
        </div>
      </div>

      {/* Collapsible 7-Day Historical & Archival Charts Drawer */}
      <div
        data-testid="markets-charts-collapsible"
        data-widget-open={isChartsOpen ? 'true' : 'false'}
        className="mt-5 pt-3.5 border-t border-[#CBC4B6]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.11em] text-[#8B1E24]">
              <LineChart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{collapseCopy.marketsChartsSummaryLabel}</span>
            </span>
            {!isChartsOpen && setIndexRow && eurRow && usdRow && (
              <span className="font-mono text-[11px] text-[#524B42] tabular-nums">
                · {setIndexRow.symbol} {setIndexRow.value} · {eurRow.symbol} {eurRow.value} ·{' '}
                {usdRow.symbol} {usdRow.value}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleCharts}
            aria-expanded={isChartsOpen}
            aria-controls="markets-charts-body"
            data-testid="markets-charts-toggle"
            className="no-print inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#161412] text-[#161412] font-sans text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
          >
            <span>{isChartsOpen ? collapseCopy.collapseLabel : collapseCopy.expandLabel}</span>
            {isChartsOpen ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#524B42]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
            )}
          </button>
        </div>

        {isChartsOpen && (
          <div id="markets-charts-body" data-testid="markets-charts-body">
            <MarketSevenDayCharts activeLang={activeLang} />
            <ArchiveMarketTrends activeLang={activeLang} />
          </div>
        )}
      </div>
    </aside>
  );
}
