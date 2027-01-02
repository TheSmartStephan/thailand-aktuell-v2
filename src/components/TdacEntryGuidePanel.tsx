import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  PlaneLanding,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { LangCode } from '../data/types';
import {
  DEFAULT_TDAC_REFERENCE_DATE,
  TDAC_GUIDE_LABELS,
  TDAC_OFFICIAL_HOST,
  TDAC_OFFICIAL_URL,
  TDAC_TRAVELER_TYPES,
  calculateTdacWindow,
  checkTdacRequirement,
  type TdacTravelerType,
} from '../utils/tdacEntryGuide';
import {
  addUtcDays,
  formatLocalizedIsoDate,
} from '../utils/visaCalculator';

interface TdacEntryGuidePanelProps {
  activeLang: LangCode;
}

export function TdacEntryGuidePanel({ activeLang }: TdacEntryGuidePanelProps) {
  const copy = TDAC_GUIDE_LABELS[activeLang];
  const defaultArrivalDate = useMemo(
    () => addUtcDays(DEFAULT_TDAC_REFERENCE_DATE, 5) ?? DEFAULT_TDAC_REFERENCE_DATE,
    []
  );
  const [arrivalDate, setArrivalDate] = useState<string>(defaultArrivalDate);
  const [travelerType, setTravelerType] = useState<TdacTravelerType>('tourist_visa_exempt');

  const windowResult = useMemo(
    () => calculateTdacWindow(arrivalDate, DEFAULT_TDAC_REFERENCE_DATE),
    [arrivalDate]
  );

  const verdict = useMemo(
    () => checkTdacRequirement(travelerType),
    [travelerType]
  );

  const windowStatusTone =
    windowResult?.status === 'open_now' || windowResult?.status === 'arrival_today'
      ? 'text-[#185A37]'
      : windowResult?.status === 'too_early'
        ? 'text-[#A15E14]'
        : 'text-[#8B1E24]';

  const windowHintText = windowResult
    ? windowResult.status === 'too_early'
      ? copy.statusHints.tooEarly(windowResult.daysUntilWindowOpens)
      : windowResult.status === 'open_now'
        ? copy.statusHints.openNow(windowResult.daysUntilArrival)
        : windowResult.status === 'arrival_today'
          ? copy.statusHints.arrivalToday
          : copy.statusHints.past
    : '';

  return (
    <div data-testid="tdac-entry-guide-panel" className="pt-4 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
        <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#8B1E24]">
          <PlaneLanding className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.heading}</span>
        </h3>
        <p className="font-serif text-xs text-[#524B42]">{copy.subtitle}</p>
      </div>

      {/* Official Portal & Scam Warning Banner */}
      <div className="border border-[#161412] bg-[#F8F5EE] p-3.5 sm:p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[#DDD7C9]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#185A37]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.freeBadge}</span>
            </p>
            <p className="font-serif text-xs text-[#464038] mt-1">
              {copy.portalLabel}{' '}
              <span className="font-mono font-semibold text-[#161412]">{TDAC_OFFICIAL_HOST}</span>
            </p>
          </div>
          <a
            href={TDAC_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="tdac-official-portal-link"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 border border-[#161412] bg-[#161412] hover:bg-[#8B1E24] hover:border-[#8B1E24] text-[#F8F5EE] font-sans text-xs font-semibold whitespace-nowrap transition-colors shrink-0"
          >
            <span>{copy.portalButton}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 text-xs">
          <p className="flex items-start gap-2 font-serif text-[#8B1E24] leading-snug">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{copy.scamWarning}</span>
          </p>
          <p className="font-serif text-[#464038] leading-snug md:border-l md:border-[#DDD7C9] md:pl-3">
            {copy.replacesTm6Note}
          </p>
        </div>
      </div>

      {/* 4-Step Entry Procedure */}
      <div>
        <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#524B42] mb-2.5">
          {copy.stepsHeading}
        </h4>
        <ol
          data-testid="tdac-steps-list"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D0C4] border border-[#D6D0C4]"
        >
          {copy.steps.map((step) => (
            <li key={step.num} className="bg-[#F8F5EE] p-3.5 flex flex-col">
              <p className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#8B1E24]">
                {step.num} / 04
              </p>
              <h5 className="font-display text-sm font-bold text-[#161412] mt-1 leading-snug">
                {step.title}
              </h5>
              <p className="font-serif text-xs text-[#464038] mt-1.5 leading-relaxed">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Interactive 72h Window Calculator + Traveler Eligibility Checker */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 72-Hour Window Calculator */}
        <div
          data-testid="tdac-window-calculator"
          className="border border-[#CBC4B6] bg-[#F8F5EE] p-3.5 sm:p-4"
        >
          <h4 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.1em] text-[#161412] mb-3">
            <CalendarClock className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <span>{copy.calcHeading}</span>
          </h4>

          <label className="block mb-3">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
              {copy.arrivalDateLabel}
            </span>
            <input
              type="date"
              value={arrivalDate}
              onChange={(e) => setArrivalDate(e.target.value)}
              data-testid="tdac-arrival-date-input"
              className="w-full min-h-[40px] bg-[#EFECE3]/60 border border-[#CBC4B6] focus:border-[#161412] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#161412] tabular-nums focus:outline-none"
            />
          </label>

          {windowResult ? (
            <div aria-live="polite" data-testid="tdac-window-output" className="space-y-2.5">
              <div className="grid grid-cols-2 gap-px bg-[#D6D0C4] border border-[#D6D0C4]">
                <div className="bg-[#EFECE3]/50 px-3 py-2">
                  <p className="font-sans text-[10px] font-semibold text-[#524B42]">
                    {copy.windowOpensLabel}
                  </p>
                  <p
                    data-testid="tdac-window-start-date"
                    className="font-display text-sm sm:text-base font-bold text-[#161412] mt-0.5 tabular-nums"
                  >
                    {formatLocalizedIsoDate(windowResult.windowStartIsoDate, activeLang)}
                  </p>
                </div>
                <div className="bg-[#EFECE3]/50 px-3 py-2">
                  <p className="font-sans text-[10px] font-semibold text-[#524B42]">
                    {copy.arrivalLabel}
                  </p>
                  <p
                    data-testid="tdac-window-arrival-date"
                    className="font-display text-sm sm:text-base font-bold text-[#161412] mt-0.5 tabular-nums"
                  >
                    {formatLocalizedIsoDate(windowResult.arrivalIsoDate, activeLang)}
                  </p>
                </div>
              </div>
              <p
                data-testid="tdac-window-status"
                className={`font-mono text-[11px] font-semibold leading-snug ${windowStatusTone}`}
              >
                {copy.statusLabels[windowResult.status]} · {windowHintText}
              </p>
            </div>
          ) : (
            <p role="alert" className="font-sans text-xs font-semibold text-[#8B1E24] py-1">
              {copy.invalidDateError}
            </p>
          )}
        </div>

        {/* Traveler Eligibility Checker */}
        <div
          data-testid="tdac-eligibility-checker"
          className="border border-[#CBC4B6] bg-[#F8F5EE] p-3.5 sm:p-4 flex flex-col justify-between"
        >
          <div>
            <h4 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.1em] text-[#161412] mb-3">
              <UserCheck className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
              <span>{copy.checkerHeading}</span>
            </h4>

            <label className="block mb-3">
              <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
                {copy.travelerTypeLabel}
              </span>
              <select
                value={travelerType}
                onChange={(e) => setTravelerType(e.target.value as TdacTravelerType)}
                data-testid="tdac-traveler-type-select"
                className="w-full min-h-[40px] bg-[#EFECE3]/60 border border-[#CBC4B6] focus:border-[#161412] px-2.5 py-1.5 font-sans text-xs font-semibold text-[#161412] cursor-pointer focus:outline-none"
              >
                {TDAC_TRAVELER_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {copy.travelerOptions[type]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div
            aria-live="polite"
            data-testid="tdac-verdict-box"
            data-tdac-required={verdict.required ? 'true' : 'false'}
            className={`border px-3 py-2.5 ${
              verdict.required
                ? 'border-[#8B1E24]/40 bg-[#8B1E24]/5'
                : 'border-[#185A37]/40 bg-[#185A37]/5'
            }`}
          >
            <p
              data-testid="tdac-verdict-badge"
              className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] ${
                verdict.required ? 'text-[#8B1E24]' : 'text-[#185A37]'
              }`}
            >
              {verdict.required ? copy.requiredBadge : copy.exemptBadge}
            </p>
            <p
              data-testid="tdac-verdict-text"
              className="font-serif text-xs text-[#2B2722] mt-1 leading-relaxed"
            >
              {copy.travelerVerdicts[travelerType]}
            </p>
          </div>
        </div>
      </div>

      {/* Compact Pre-Flight & Airport Checklist */}
      <div className="border-t border-[#CBC4B6] pt-3.5">
        <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#524B42] mb-2">
          {copy.checklistHeading}
        </h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5">
          {copy.checklist.map((item) => (
            <li key={item} className="flex items-start gap-2 font-serif text-xs text-[#2B2722] leading-snug">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#185A37] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="font-mono text-[10px] text-[#6E665B] leading-relaxed">{copy.disclaimer}</p>
    </div>
  );
}
