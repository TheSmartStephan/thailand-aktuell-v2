import { useMemo, useState } from 'react';
import { Calendar, Clock, FileCheck2, PhoneCall } from 'lucide-react';
import { THAILAND_SERVICE_BOX } from '../data/editorialExtras';
import type { LangCode } from '../data/types';
import {
  DEFAULT_VISA_REFERENCE_DATE,
  VISA_CALC_LABELS,
  calculateThailandStayDeadlines,
  formatLocalizedIsoDate,
  type VisaCalcMode,
} from '../utils/visaCalculator';

interface ThailandServiceBoxProps {
  activeLang: LangCode;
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
    <div
      data-testid="visa-deadline-calculator"
      className="no-print mt-6 pt-5 border-t border-[#CBC4B6]"
    >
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

export function ThailandServiceBox({ activeLang }: ThailandServiceBoxProps) {
  const data = THAILAND_SERVICE_BOX[activeLang];

  return (
    <section
      id="servicebox"
      aria-labelledby="servicebox-heading"
      data-testid="thailand-service-box"
      className="my-10 border-t-[3px] border-b border-[#161412] bg-[#EFECE3]/70 p-4 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#CBC4B6]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B1E24] font-semibold">
            {data.kicker}
          </p>
          <h2 id="servicebox-heading" className="font-display text-xl sm:text-2xl font-bold text-[#161412] mt-0.5">
            {data.heading}
          </h2>
        </div>
        <p className="font-serif text-xs sm:text-sm text-[#524B42] max-w-md sm:text-right">
          {data.subtitle}
        </p>
      </div>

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

      <VisaDeadlineCalculator activeLang={activeLang} />
    </section>
  );
}
