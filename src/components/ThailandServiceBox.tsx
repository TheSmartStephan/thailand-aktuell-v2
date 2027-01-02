import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  FileCheck2,
  MapPin,
  Maximize2,
  MessageSquareText,
  PhoneCall,
  PlaneLanding,
  RotateCcw,
  Satellite,
  Search,
  Sun,
  Volume2,
  Wallet,
  X,
} from 'lucide-react';
import { THAILAND_SERVICE_BOX } from '../data/editorialExtras';
import { THAI_MARKET_DATA } from '../data/marketWeather';
import type { LangCode } from '../data/types';
import { COLLAPSIBLE_WIDGET_LABELS } from '../utils/collapsibleWidgets';
import type { FrontPageCityForecast } from '../utils/frontWeatherForecast';
import { TdacEntryGuidePanel } from './TdacEntryGuidePanel';
import { ThaiZodiacHoroscopePanel } from './ThaiZodiacHoroscopePanel';
import { WeatherSatellitePanel } from './WeatherSatellitePanel';
import { FrontPageCityForecastBand } from './WeatherWidgets';
import {
  EMBASSY_CITY_IDS,
  EMBASSY_COUNTRY_CODES,
  EMBASSY_DIRECTORY_LABELS,
  EMBASSY_MISSIONS,
  EMBASSY_MISSION_TYPES,
  filterEmbassyMissions,
  type EmbassyCityId,
  type EmbassyCountryCode,
  type EmbassyMissionType,
} from '../utils/embassyDirectory';
import {
  getDefaultCurrencyForLang,
  parseFxRatesFromMarketData,
  type FxCurrencyCode,
} from '../utils/readingExperience';
import {
  BUDGET_CALC_LABELS,
  BUDGET_REGIONS,
  BUDGET_STYLE_BASES,
  SERVICE_DESK_TAB_LABELS,
  calculateThailandBudget,
  formatForeignWhole,
  formatThbWhole,
  type BudgetRegionId,
  type BudgetStyleId,
} from '../utils/thailandBudgetCalculator';
import {
  PHRASE_CARD_LABELS,
  PHRASE_CATEGORIES,
  filterThaiPhrases,
  speakThaiPhrase,
  type PhraseCategoryId,
  type ThaiPhraseEntry,
} from '../utils/thaiPhraseCard';
import {
  DEFAULT_VISA_REFERENCE_DATE,
  VISA_CALC_LABELS,
  calculateThailandStayDeadlines,
  formatLocalizedIsoDate,
  type VisaCalcMode,
} from '../utils/visaCalculator';

export type ServiceDeskTab = 'visa' | 'tdac' | 'budget' | 'phrases' | 'embassies' | 'weather' | 'horoscope';

interface ThailandServiceBoxProps {
  activeLang: LangCode;
  forecasts?: FrontPageCityForecast[];
  forecastLabel?: string;
  onJumpToRubric?: (rubricId: string) => void;
  requestedTab?: { tab: ServiceDeskTab; nonce: number } | null;
  isOpen?: boolean;
  onToggleOpen?: () => void;
}

function VisaDeadlineCalculator({ activeLang }: { activeLang: LangCode }) {
  const copy = VISA_CALC_LABELS[activeLang];
  const [mode, setMode] = useState<VisaCalcMode>('visa_exempt_30');
  const [startDate, setStartDate] = useState<string>(DEFAULT_VISA_REFERENCE_DATE);

  const result = useMemo(
    () => calculateThailandStayDeadlines(startDate, mode, DEFAULT_VISA_REFERENCE_DATE),
    [startDate, mode]
  );

  const urgencyTone =
    result?.urgency === 'overdue' || result?.urgency === 'urgent'
      ? 'text-[#8B1E24]'
      : result?.urgency === 'soon'
        ? 'text-[#A15E14]'
        : 'text-[#185A37]';

  const countdownText = result
    ? result.daysUntilPrimary > 0
      ? copy.daysLeftLabel(result.daysUntilPrimary)
      : result.daysUntilPrimary === 0
        ? copy.dueTodayLabel
        : copy.overdueLabel(Math.abs(result.daysUntilPrimary))
    : '';

  return (
    <div data-testid="visa-deadline-calculator" className="pt-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-3.5">
        <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#8B1E24]">
          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.heading}</span>
        </h3>
        <p className="font-serif text-xs text-[#524B42]">{copy.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3.5">
        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.modeLabel}
          </span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as VisaCalcMode)}
            data-testid="visa-calc-mode"
            className="w-full min-h-[40px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2.5 py-1.5 font-sans text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
          >
            <option value="visa_exempt_30">{copy.modes.visa_exempt_30}</option>
            <option value="tm47_90day">{copy.modes.tm47_90day}</option>
            <option value="tourist_tr_60">{copy.modes.tourist_tr_60}</option>
          </select>
        </label>

        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {mode === 'tm47_90day' ? copy.dateLabelReport : copy.dateLabelEntry}
          </span>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            data-testid="visa-calc-date"
            className="w-full min-h-[40px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#161412] tabular-nums focus:outline-none"
          />
        </label>
      </div>

      {result ? (
        <div
          aria-live="polite"
          data-testid="visa-calc-output"
          className={`grid grid-cols-1 ${
            result.extendedMaxIsoDate ? 'md:grid-cols-3' : 'md:grid-cols-2'
          } gap-px bg-[#D6D0C4] border border-[#D6D0C4]`}
        >
          <div className="bg-[#F8F5EE] px-3.5 py-2.5">
            <p className="font-sans text-[10.5px] font-semibold text-[#524B42]">
              {copy.primaryDueLabels[mode]}
            </p>
            <p
              data-testid="visa-calc-primary-date"
              className="font-display text-base font-bold text-[#161412] mt-0.5 tabular-nums"
            >
              {formatLocalizedIsoDate(result.primaryDueIsoDate, activeLang)}
            </p>
            <p className={`font-mono text-[11px] font-semibold mt-0.5 tabular-nums ${urgencyTone}`}>
              {copy.statusLabels[result.urgency]} · {countdownText}
            </p>
          </div>

          <div className="bg-[#F8F5EE] px-3.5 py-2.5">
            <p className="font-sans text-[10.5px] font-semibold text-[#524B42]">
              {copy.windowLabels[mode]}
            </p>
            <p
              data-testid="visa-calc-window"
              className="font-mono text-xs font-semibold text-[#161412] mt-1 tabular-nums leading-snug"
            >
              {formatLocalizedIsoDate(result.windowStartIsoDate, activeLang)} —{' '}
              {formatLocalizedIsoDate(result.windowEndIsoDate, activeLang)}
            </p>
          </div>

          {result.extendedMaxIsoDate && mode !== 'tm47_90day' && (
            <div className="bg-[#F8F5EE] px-3.5 py-2.5">
              <p className="font-sans text-[10.5px] font-semibold text-[#524B42]">
                {copy.extensionLabels[mode]}
              </p>
              <p
                data-testid="visa-calc-extension-date"
                className="font-display text-base font-bold text-[#161412] mt-0.5 tabular-nums"
              >
                {formatLocalizedIsoDate(result.extendedMaxIsoDate, activeLang)}
              </p>
            </div>
          )}
        </div>
      ) : (
        <p role="alert" className="font-sans text-xs font-semibold text-[#8B1E24] py-2">
          {copy.invalidDateError}
        </p>
      )}

      <p className="mt-2 font-mono text-[10px] text-[#6E665B] leading-relaxed">{copy.disclaimer}</p>
    </div>
  );
}

function ThailandBudgetCalculator({ activeLang }: { activeLang: LangCode }) {
  const copy = BUDGET_CALC_LABELS[activeLang];
  const fxRates = useMemo(() => parseFxRatesFromMarketData(THAI_MARKET_DATA.fx), []);
  const [region, setRegion] = useState<BudgetRegionId>('bangkok');
  const [style, setStyle] = useState<BudgetStyleId>('midrange');
  const [days, setDays] = useState<number>(14);
  const [persons, setPersons] = useState<number>(2);
  const [currency, setCurrency] = useState<FxCurrencyCode>(() => getDefaultCurrencyForLang(activeLang));

  const result = useMemo(
    () =>
      calculateThailandBudget({
        region,
        style,
        days,
        persons,
        currency,
        fxRates,
      }),
    [region, style, days, persons, currency, fxRates]
  );

  function handleStyleChange(nextStyle: BudgetStyleId) {
    setStyle(nextStyle);
    if (nextStyle === 'expat_monthly') {
      setDays(30);
    } else if (style === 'expat_monthly' && days === 30) {
      setDays(BUDGET_STYLE_BASES[nextStyle].defaultDays);
    }
  }

  return (
    <div data-testid="budget-calculator-panel" className="pt-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-3.5">
        <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#8B1E24]">
          <Wallet className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.heading}</span>
        </h3>
        <p className="font-serif text-xs text-[#524B42]">{copy.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-3.5">
        <label className="block col-span-2 sm:col-span-1">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.regionLabel}
          </span>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as BudgetRegionId)}
            data-testid="budget-calc-region"
            className="w-full min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2 py-1.5 font-sans text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
          >
            {BUDGET_REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.labels[activeLang]}
              </option>
            ))}
          </select>
        </label>

        <label className="block col-span-2 sm:col-span-1">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.styleLabel}
          </span>
          <select
            value={style}
            onChange={(e) => handleStyleChange(e.target.value as BudgetStyleId)}
            data-testid="budget-calc-style"
            className="w-full min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2 py-1.5 font-sans text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
          >
            {(['budget', 'midrange', 'boutique', 'expat_monthly'] as const).map((st) => (
              <option key={st} value={st}>
                {copy.styles[st]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.daysLabel}
          </span>
          <input
            type="number"
            min={1}
            max={90}
            value={days}
            onChange={(e) => setDays(Math.max(1, Math.min(90, Number(e.target.value) || 1)))}
            data-testid="budget-calc-days"
            className="w-full min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2 py-1.5 font-mono text-xs font-semibold text-[#161412] tabular-nums focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.personsLabel}
          </span>
          <input
            type="number"
            min={1}
            max={6}
            value={persons}
            onChange={(e) => setPersons(Math.max(1, Math.min(6, Number(e.target.value) || 1)))}
            data-testid="budget-calc-persons"
            className="w-full min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2 py-1.5 font-mono text-xs font-semibold text-[#161412] tabular-nums focus:outline-none"
          />
        </label>

        <label className="block col-span-2 sm:col-span-1">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.currencyLabel}
          </span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as FxCurrencyCode)}
            data-testid="budget-calc-currency"
            className="w-full min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2 py-1.5 font-mono text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
          >
            {fxRates.map((fx) => (
              <option key={fx.code} value={fx.code}>
                {fx.code} ({fx.thbPerUnit.toFixed(2)} ฿)
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Totals Strip */}
      <div
        aria-live="polite"
        data-testid="budget-calc-output"
        className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#D6D0C4] border border-[#D6D0C4] mb-3"
      >
        <div className="bg-[#F8F5EE] px-3.5 py-2.5">
          <p className="font-sans text-[10.5px] font-semibold text-[#524B42]">{copy.dailyTotalLabel}</p>
          <p data-testid="budget-calc-daily" className="font-display text-lg font-bold text-[#161412] mt-0.5 tabular-nums">
            {formatThbWhole(result.dailyTotalThb, activeLang)}{' '}
            <span className="font-mono text-xs font-semibold text-[#8B1E24]">
              ≈ {formatForeignWhole(result.dailyTotalForeign, result.currency, activeLang)}
            </span>
          </p>
        </div>

        <div className="bg-[#F8F5EE] px-3.5 py-2.5">
          <p className="font-sans text-[10.5px] font-semibold text-[#524B42]">
            {copy.grandTotalLabel(result.days, result.persons)}
          </p>
          <p data-testid="budget-calc-total" className="font-display text-lg font-bold text-[#161412] mt-0.5 tabular-nums">
            {formatThbWhole(result.totalThb, activeLang)}{' '}
            <span className="font-mono text-xs font-semibold text-[#185A37]">
              ≈ {formatForeignWhole(result.totalForeign, result.currency, activeLang)}
            </span>
          </p>
        </div>
      </div>

      {/* 4-Category Breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#D6D0C4] border border-[#D6D0C4]">
        {[
          { label: copy.categories.accommodation, daily: result.dailyAccommodationThb, total: result.accommodationTotalThb },
          { label: copy.categories.food, daily: result.dailyFoodThb, total: result.foodTotalThb },
          { label: copy.categories.transport, daily: result.dailyTransportThb, total: result.transportTotalThb },
          { label: copy.categories.leisure, daily: result.dailyLeisureThb, total: result.leisureTotalThb },
        ].map((cat) => (
          <div key={cat.label} className="bg-[#F8F5EE] px-3 py-2">
            <p className="font-sans text-[10.5px] font-semibold text-[#524B42]">{cat.label}</p>
            <p className="font-mono text-xs font-bold text-[#161412] mt-0.5 tabular-nums">
              {formatThbWhole(cat.daily, activeLang)} / d
            </p>
            <p className="font-mono text-[10.5px] text-[#6E665B] tabular-nums">
              Σ {formatThbWhole(cat.total, activeLang)}
            </p>
          </div>
        ))}
      </div>

      {/* Local Price Benchmarks */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[#524B42]">
        <span className="font-sans font-semibold text-[#161412]">{copy.benchmarksTitle}</span>
        {copy.benchmarks.map((item) => (
          <span key={item} className="text-[#524B42]">
            · {item}
          </span>
        ))}
      </div>

      <p className="mt-1.5 font-mono text-[10px] text-[#6E665B] leading-relaxed">{copy.disclaimer}</p>
    </div>
  );
}

function ThaiPhraseCard({ activeLang }: { activeLang: LangCode }) {
  const copy = PHRASE_CARD_LABELS[activeLang];
  const [category, setCategory] = useState<PhraseCategoryId | 'all'>('all');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [enlarged, setEnlarged] = useState<ThaiPhraseEntry | null>(null);
  const [speechUnavailable, setSpeechUnavailable] = useState<boolean>(false);

  const phrases = useMemo(() => filterThaiPhrases(category), [category]);

  function handleSpeak(entry: ThaiPhraseEntry) {
    setSpeakingId(entry.id);
    const ok = speakThaiPhrase(entry.thai, () => {
      setSpeakingId((prev) => (prev === entry.id ? null : prev));
    });
    if (!ok) {
      setSpeakingId(null);
      setSpeechUnavailable(true);
    }
  }

  return (
    <div data-testid="thai-phrase-card-panel" className="pt-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-3">
        <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#8B1E24]">
          <MessageSquareText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.heading}</span>
        </h3>
        <p className="font-serif text-xs text-[#524B42]">{copy.subtitle}</p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3">
        <button
          type="button"
          onClick={() => setCategory('all')}
          aria-pressed={category === 'all'}
          data-testid="phrase-cat-all"
          className={`px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
            category === 'all'
              ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
              : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24]'
          }`}
        >
          {copy.allLabel}
        </button>
        {PHRASE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            data-testid={`phrase-cat-${cat}`}
            className={`px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
              category === cat
                ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24]'
            }`}
          >
            {copy.categories[cat]}
          </button>
        ))}
      </div>

      {speechUnavailable && (
        <p role="status" className="mb-3 px-3 py-1.5 border border-[#CBC4B6] bg-[#F8F5EE] font-sans text-xs text-[#8B1E24]">
          {copy.unsupportedSpeechHint}
        </p>
      )}

      {/* High-Contrast Enlarged Show-Screen Card */}
      {enlarged && (
        <div
          data-testid="phrase-enlarged-card"
          className="mb-3.5 p-4 sm:p-5 border-2 border-[#161412] bg-[#FFFFFF] text-[#161412]"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8B1E24]">
              {copy.showScreenHint}
            </p>
            <button
              type="button"
              onClick={() => setEnlarged(null)}
              aria-label={copy.closeBigLabel}
              className="p-1 border border-[#CBC4B6] text-[#161412] hover:border-[#161412] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <p lang="th" className="font-thai text-2xl sm:text-3xl font-bold text-[#161412] leading-snug">
            {enlarged.thai}
          </p>
          <p className="mt-2 font-mono text-xs text-[#524B42]">{enlarged.phonetic}</p>
          <p className="mt-1 font-serif text-sm text-[#161412]">{enlarged.meaning[activeLang]}</p>
        </div>
      )}

      {/* Compact 2-Column Phrase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {phrases.map((entry) => {
          const isSpeaking = speakingId === entry.id;
          return (
            <div
              key={entry.id}
              data-testid={`thai-phrase-${entry.id}`}
              className="bg-[#F8F5EE] border border-[#D6D0C4] px-3.5 py-2.5 flex flex-col justify-between gap-2"
            >
              <div>
                <p className="font-sans text-xs font-semibold text-[#161412] leading-snug">
                  {entry.meaning[activeLang]}
                </p>
                <p lang="th" className="font-thai text-base sm:text-[17px] font-bold text-[#8B1E24] mt-1 leading-snug">
                  {entry.thai}
                </p>
                <p className="font-mono text-[10.5px] text-[#524B42] mt-0.5 leading-snug">
                  {entry.phonetic}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#E6E0D3]">
                <button
                  type="button"
                  onClick={() => handleSpeak(entry)}
                  data-testid={`phrase-speak-${entry.id}`}
                  className={`inline-flex items-center gap-1 px-2 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                    isSpeaking
                      ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                      : 'border-[#CBC4B6] bg-[#EFECE3] text-[#161412] hover:border-[#8B1E24]'
                  }`}
                >
                  <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{isSpeaking ? copy.speakingLabel : copy.speakLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEnlarged(entry)}
                  data-testid={`phrase-big-${entry.id}`}
                  className="inline-flex items-center gap-1 px-2 py-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:text-[#161412] text-[11px] font-sans font-semibold transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{copy.showBigLabel}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EmbassyDirectoryPanel({ activeLang }: { activeLang: LangCode }) {
  const copy = EMBASSY_DIRECTORY_LABELS[activeLang];
  const [country, setCountry] = useState<EmbassyCountryCode | 'all'>('all');
  const [city, setCity] = useState<EmbassyCityId | 'all'>('all');
  const [missionType, setMissionType] = useState<EmbassyMissionType | 'all'>('all');
  const [query, setQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      filterEmbassyMissions(
        { country, city, type: missionType, query },
        activeLang,
        EMBASSY_MISSIONS
      ),
    [country, city, missionType, query, activeLang]
  );

  const hasActiveFilter =
    country !== 'all' || city !== 'all' || missionType !== 'all' || query.trim().length > 0;

  function handleReset() {
    setCountry('all');
    setCity('all');
    setMissionType('all');
    setQuery('');
  }

  function handleCopyAddress(missionId: string, address: string) {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(address).catch(() => {});
    }
    setCopiedId(missionId);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === missionId ? null : prev));
    }, 1800);
  }

  return (
    <div data-testid="embassy-directory-panel" className="pt-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-3.5">
        <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#8B1E24]">
          <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.heading}</span>
        </h3>
        <p className="font-serif text-xs text-[#524B42]">{copy.subtitle}</p>
      </div>

      {/* Interactive 4-Control Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-3">
        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.countryFilterLabel}
          </span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value as EmbassyCountryCode | 'all')}
            data-testid="embassy-filter-country"
            className="w-full min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2.5 py-1.5 font-sans text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
          >
            <option value="all">{copy.allCountriesLabel}</option>
            {EMBASSY_COUNTRY_CODES.map((code) => (
              <option key={code} value={code}>
                {copy.countries[code]} ({code})
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.cityFilterLabel}
          </span>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value as EmbassyCityId | 'all')}
            data-testid="embassy-filter-city"
            className="w-full min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2.5 py-1.5 font-sans text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
          >
            <option value="all">{copy.allCitiesLabel}</option>
            {EMBASSY_CITY_IDS.map((cityId) => (
              <option key={cityId} value={cityId}>
                {copy.cities[cityId]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.typeFilterLabel}
          </span>
          <select
            value={missionType}
            onChange={(e) => setMissionType(e.target.value as EmbassyMissionType | 'all')}
            data-testid="embassy-filter-type"
            className="w-full min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2.5 py-1.5 font-sans text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
          >
            <option value="all">{copy.allTypesLabel}</option>
            {EMBASSY_MISSION_TYPES.map((typeId) => (
              <option key={typeId} value={typeId}>
                {copy.types[typeId]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
            {copy.searchLabel}
          </span>
          <div className="relative flex items-center bg-[#F8F5EE] border border-[#CBC4B6] focus-within:border-[#161412]">
            <Search
              className="w-3.5 h-3.5 text-[#6E665B] ml-2.5 shrink-0 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              data-testid="embassy-filter-search"
              className="w-full min-h-[36px] bg-transparent px-2 py-1.5 font-sans text-xs text-[#161412] placeholder:text-[#787064] focus:outline-none"
            />
          </div>
        </label>
      </div>

      {/* Live Result Counter + Reset Action */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#D6D0C4]">
        <p
          aria-live="polite"
          data-testid="embassy-result-count"
          className="font-mono text-[11px] font-semibold text-[#524B42]"
        >
          {copy.resultCountLabel(filtered.length, EMBASSY_MISSIONS.length)}
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={handleReset}
            data-testid="embassy-filter-reset"
            className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#161412] bg-[#F8F5EE] text-[11px] font-sans font-semibold text-[#161412] hover:bg-[#161412] hover:text-[#F8F5EE] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{copy.resetLabel}</span>
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div
          data-testid="embassy-empty-state"
          className="border border-[#CBC4B6] bg-[#F8F5EE] px-4 py-6 text-center"
        >
          <p className="font-display text-base font-bold text-[#161412]">{copy.emptyHeading}</p>
          <p className="font-serif text-xs text-[#524B42] mt-1">{copy.emptyBody}</p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#161412] bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] hover:border-[#8B1E24] font-sans text-xs font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{copy.resetLabel}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {filtered.map((mission) => {
            const isCopied = copiedId === mission.id;
            return (
              <article
                key={mission.id}
                data-testid={`embassy-card-${mission.id}`}
                className="bg-[#F8F5EE] border border-[#D6D0C4] px-3.5 py-3 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#8B1E24]">
                      <span className="px-1 py-0.5 border border-[#8B1E24]/40 bg-[#EFECE3] text-[#161412]">
                        {mission.country}
                      </span>
                      <span>
                        {copy.countries[mission.country]} · {copy.cities[mission.city]}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#524B42] border border-[#CBC4B6] px-1.5 py-0.5 bg-[#EFECE3]/60">
                      {copy.types[mission.type]}
                    </span>
                  </div>

                  <h4 className="font-display text-sm sm:text-[15px] font-bold text-[#161412] leading-snug">
                    {mission.names[activeLang]}
                  </h4>

                  <p className="mt-1.5 flex items-start gap-1.5 font-serif text-xs text-[#2B2722] leading-snug">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#8B1E24] mt-0.5" aria-hidden="true" />
                    <span>{mission.address}</span>
                  </p>

                  <p className="mt-1 font-mono text-[10.5px] text-[#524B42] leading-snug">
                    {mission.hours[activeLang]}
                  </p>
                  <p className="mt-1 font-serif text-[11.5px] text-[#464038] leading-snug">
                    {mission.services[activeLang]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E6E0D3]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={`tel:${mission.phoneHref}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#161412] hover:text-[#8B1E24] hover:underline"
                    >
                      <PhoneCall className="w-3 h-3 shrink-0 text-[#8B1E24]" aria-hidden="true" />
                      <span>{mission.phone}</span>
                    </a>
                    {mission.emergencyPhone && mission.emergencyPhoneHref && (
                      <a
                        href={`tel:${mission.emergencyPhoneHref}`}
                        className="font-mono text-[11px] font-semibold text-[#8B1E24] hover:underline"
                      >
                        {copy.emergencyLabel}: {mission.emergencyPhone}
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyAddress(mission.id, mission.address)}
                    data-testid={`embassy-copy-${mission.id}`}
                    className={`inline-flex items-center gap-1 px-2 py-1 border text-[10.5px] font-sans font-semibold transition-colors cursor-pointer ${
                      isCopied
                        ? 'border-[#185A37] bg-[#185A37] text-[#F8F5EE]'
                        : 'border-[#CBC4B6] bg-[#EFECE3] text-[#161412] hover:border-[#161412]'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
                    )}
                    <span>{isCopied ? copy.copiedAddressLabel : copy.copyAddressLabel}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="mt-2.5 font-mono text-[10px] text-[#6E665B] leading-relaxed">{copy.disclaimer}</p>
    </div>
  );
}

export function ThailandServiceBox({
  activeLang,
  forecasts = [],
  forecastLabel = '',
  onJumpToRubric,
  requestedTab = null,
  isOpen = false,
  onToggleOpen,
}: ThailandServiceBoxProps) {
  const data = THAILAND_SERVICE_BOX[activeLang];
  const tabLabels = SERVICE_DESK_TAB_LABELS[activeLang];
  const collapseCopy = COLLAPSIBLE_WIDGET_LABELS[activeLang];
  const [activeTab, setActiveTab] = useState<ServiceDeskTab>('visa');
  const [localOpen, setLocalOpen] = useState<boolean>(isOpen);

  const effectiveOpen = onToggleOpen ? isOpen : localOpen;
  const handleToggle = onToggleOpen ?? (() => setLocalOpen((prev) => !prev));

  useEffect(() => {
    if (requestedTab?.tab) {
      setActiveTab(requestedTab.tab);
      if (!onToggleOpen) {
        setLocalOpen(true);
      }
    }
  }, [requestedTab, onToggleOpen]);

  return (
    <section
      id="servicebox"
      aria-labelledby="servicebox-heading"
      data-testid="thailand-service-box"
      data-widget-open={effectiveOpen ? 'true' : 'false'}
      className="my-8 border-t-[3px] border-b border-[#161412] bg-[#EFECE3]/70 p-4 sm:p-5"
    >
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          effectiveOpen ? 'pb-4 border-b border-[#CBC4B6]' : ''
        }`}
      >
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B1E24] font-semibold">
            {data.kicker}
          </p>
          <h2 id="servicebox-heading" className="font-display text-xl sm:text-2xl font-bold text-[#161412] mt-0.5">
            {data.heading}
          </h2>
          <p className="font-serif text-xs sm:text-sm text-[#524B42] mt-0.5">
            {effectiveOpen ? data.subtitle : collapseCopy.serviceSummaryLabel}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={effectiveOpen}
          aria-controls="servicebox-body"
          data-testid="servicebox-toggle"
          className="no-print inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 border border-[#161412] bg-[#F8F5EE] hover:bg-[#161412] text-[#161412] hover:text-[#F8F5EE] font-sans text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          <span>{effectiveOpen ? collapseCopy.collapseLabel : collapseCopy.expandLabel}</span>
          {effectiveOpen ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {effectiveOpen && (
        <div id="servicebox-body" data-testid="servicebox-body">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 md:divide-x md:divide-[#CBC4B6]">
        {/* Column 1: Holidays */}
        <div className="md:pr-5">
          <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#161412] mb-3">
            <Calendar className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <span>{data.holidaysTitle}</span>
          </h3>
          <ul className="space-y-2.5">
            {data.holidays.map((item) => (
              <li key={item.label} className="border-b border-[#DDD7C9] pb-2 last:border-b-0 last:pb-0">
                <p className="font-sans text-xs font-semibold text-[#161412]">{item.label}</p>
                <p className="font-serif text-xs text-[#464038] mt-0.5 leading-snug">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Visa & Entry */}
        <div className="md:px-5">
          <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#161412] mb-3">
            <FileCheck2 className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <span>{data.visaTitle}</span>
          </h3>
          <ul className="space-y-2.5">
            {data.visa.map((item) => (
              <li key={item.label} className="border-b border-[#DDD7C9] pb-2 last:border-b-0 last:pb-0">
                <p className="font-sans text-xs font-semibold text-[#161412]">{item.label}</p>
                <p className="font-serif text-xs text-[#464038] mt-0.5 leading-snug">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Emergency & Embassies */}
        <div className="md:pl-5">
          <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#161412] mb-3">
            <PhoneCall className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <span>{data.emergencyTitle}</span>
          </h3>
          <ul className="space-y-2.5">
            {data.emergency.map((item) => (
              <li key={item.label} className="border-b border-[#DDD7C9] pb-2 last:border-b-0 last:pb-0">
                <p className="font-sans text-xs font-semibold text-[#161412]">{item.label}</p>
                {item.tel ? (
                  <a
                    href={`tel:${item.tel}`}
                    className="inline-block font-mono text-xs font-semibold text-[#8B1E24] hover:underline mt-0.5"
                  >
                    {item.detail}
                  </a>
                ) : (
                  <p className="font-mono text-xs text-[#464038] mt-0.5">{item.detail}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Compact 7-Tab Interactive Newspaper Service Desk */}
      <div className="no-print mt-6 pt-5 border-t border-[#CBC4B6]">
        <div
          role="tablist"
          aria-label={data.heading}
          data-testid="service-desk-tabs"
          className="flex flex-wrap items-center gap-1.5 border-b border-[#CBC4B6] pb-3"
        >
          {(
            [
              { id: 'visa', label: tabLabels.visaTab, icon: Clock },
              { id: 'tdac', label: tabLabels.tdacTab, icon: PlaneLanding },
              { id: 'budget', label: tabLabels.budgetTab, icon: Wallet },
              { id: 'phrases', label: tabLabels.phrasesTab, icon: MessageSquareText },
              { id: 'embassies', label: tabLabels.embassiesTab, icon: Building2 },
              { id: 'weather', label: tabLabels.weatherTab, icon: Satellite },
              { id: 'horoscope', label: tabLabels.horoscopeTab, icon: Sun },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                data-testid={`service-tab-${id}`}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 border text-xs font-sans font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selected
                    ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                    : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${selected ? 'text-[#D8B48A]' : 'text-[#8B1E24]'}`} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'visa' && <VisaDeadlineCalculator activeLang={activeLang} />}
        {activeTab === 'tdac' && <TdacEntryGuidePanel activeLang={activeLang} />}
        {activeTab === 'budget' && <ThailandBudgetCalculator activeLang={activeLang} />}
        {activeTab === 'phrases' && <ThaiPhraseCard activeLang={activeLang} />}
        {activeTab === 'embassies' && <EmbassyDirectoryPanel activeLang={activeLang} />}
        {activeTab === 'weather' && (
          <div data-testid="weather-studio-panel" className="pt-4">
            <FrontPageCityForecastBand forecasts={forecasts} forecastLabel={forecastLabel} />
            <WeatherSatellitePanel lang={activeLang} onJumpToRubric={onJumpToRubric} />
          </div>
        )}
            {activeTab === 'horoscope' && <ThaiZodiacHoroscopePanel activeLang={activeLang} />}
          </div>
        </div>
      )}
    </section>
  );
}
