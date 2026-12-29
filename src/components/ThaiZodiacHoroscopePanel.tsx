import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Compass, Sun } from 'lucide-react';
import type { LangCode } from '../data/types';
import {
  MAX_ZODIAC_YEAR,
  MIN_ZODIAC_YEAR,
  THAI_HOROSCOPE_UI_LABELS,
  THAI_ZODIAC_ORDER,
  getThaiZodiacSign,
  loadSavedZodiacSign,
  renderThaiZodiacSvg,
  resolveThaiZodiacByYear,
  saveZodiacSign,
  type ThaiZodiacId,
} from '../utils/thaiZodiacHoroscope';

interface ThaiZodiacHoroscopePanelProps {
  activeLang: LangCode;
}

function EditorialRatingMeter({ score }: { score: 3 | 4 | 5 }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#8B1E24] tabular-nums">
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className={`inline-block w-1.5 h-1.5 border ${
              step <= score
                ? 'bg-[#8B1E24] border-transparent'
                : 'bg-transparent border-[#ADA596]'
            }`}
          />
        ))}
      </span>
      <span>{score}/5</span>
    </span>
  );
}

export function ThaiZodiacHoroscopePanel({ activeLang }: ThaiZodiacHoroscopePanelProps) {
  const copy = THAI_HOROSCOPE_UI_LABELS[activeLang];
  const [selectedSignId, setSelectedSignId] = useState<ThaiZodiacId>(() => loadSavedZodiacSign());
  const [birthYearInput, setBirthYearInput] = useState('');
  const [birthYearFeedback, setBirthYearFeedback] = useState<{
    type: 'ok' | 'error';
    year?: number;
    signId?: ThaiZodiacId;
  } | null>(null);

  useEffect(() => {
    saveZodiacSign(selectedSignId);
  }, [selectedSignId]);

  const activeSign = getThaiZodiacSign(selectedSignId);
  const reading = activeSign.readings[activeLang];
  const compatibleSign = getThaiZodiacSign(activeSign.compatibleWith);
  const elementLabel = copy.elements[activeSign.element];

  const handleSelectSign = (signId: ThaiZodiacId) => {
    setSelectedSignId(signId);
    setBirthYearFeedback(null);
  };

  const handleBirthYearSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resolved = resolveThaiZodiacByYear(birthYearInput);
    if (!resolved) {
      setBirthYearFeedback({ type: 'error' });
      return;
    }
    const parsedYear = Number(birthYearInput.trim());
    setSelectedSignId(resolved);
    setBirthYearFeedback({ type: 'ok', year: parsedYear, signId: resolved });
  };

  return (
    <div data-testid="thai-zodiac-horoscope-panel" className="pt-4">
      {/* Header + Birth Year Finder */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-4">
        <div>
          <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#8B1E24]">
            <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.heading}</span>
          </h3>
          <p className="font-serif text-xs text-[#524B42] mt-1">
            {copy.subtitle}
            <span className="mx-1.5 text-[#787064]" aria-hidden="true">·</span>
            <span className="font-mono text-[11px] font-semibold text-[#161412] tabular-nums">
              {copy.issueDateBadge}
            </span>
          </p>
        </div>

        <form
          onSubmit={handleBirthYearSubmit}
          noValidate
          data-testid="zodiac-birthyear-form"
          className="flex flex-wrap items-end gap-2"
        >
          <label className="block">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#524B42] mb-1">
              {copy.birthYearLabel}
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={MIN_ZODIAC_YEAR}
              max={MAX_ZODIAC_YEAR}
              value={birthYearInput}
              onChange={(e) => {
                setBirthYearInput(e.target.value);
                if (birthYearFeedback?.type === 'error') setBirthYearFeedback(null);
              }}
              placeholder={copy.birthYearPlaceholder}
              data-testid="zodiac-birthyear-input"
              className="w-32 min-h-[38px] bg-[#F8F5EE] border border-[#CBC4B6] focus:border-[#161412] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#161412] tabular-nums focus:outline-none"
            />
          </label>
          <button
            type="submit"
            data-testid="zodiac-birthyear-submit"
            className="min-h-[38px] px-3 py-1.5 border border-[#161412] bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] hover:border-[#8B1E24] font-sans text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            {copy.birthYearAction}
          </button>
        </form>
      </div>

      {birthYearFeedback && (
        <div
          role={birthYearFeedback.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          data-testid="zodiac-birthyear-feedback"
          className={`mb-3.5 px-3 py-2 border font-sans text-xs ${
            birthYearFeedback.type === 'error'
              ? 'border-[#8B1E24] bg-[#F8F5EE] text-[#8B1E24] font-semibold'
              : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412]'
          }`}
        >
          {birthYearFeedback.type === 'error'
            ? copy.birthYearError
            : birthYearFeedback.year && birthYearFeedback.signId
              ? copy.birthYearResult(
                  birthYearFeedback.year,
                  `${getThaiZodiacSign(birthYearFeedback.signId).names[activeLang]} (${getThaiZodiacSign(birthYearFeedback.signId).thaiName})`
                )
              : null}
        </div>
      )}

      {/* 12-Sign Interactive Pi Naksat Selector Grid */}
      <div
        role="group"
        aria-label={copy.heading}
        data-testid="zodiac-sign-grid"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-px bg-[#D6D0C4] border border-[#D6D0C4] mb-4"
      >
        {THAI_ZODIAC_ORDER.map((signId) => {
          const sign = getThaiZodiacSign(signId);
          const isSelected = signId === selectedSignId;
          return (
            <button
              key={signId}
              type="button"
              aria-pressed={isSelected}
              data-testid={`zodiac-sign-${signId}`}
              onClick={() => handleSelectSign(signId)}
              className={`flex items-center gap-2.5 px-2.5 py-2 text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#161412] text-[#F8F5EE]'
                  : 'bg-[#F8F5EE] text-[#161412] hover:bg-[#EFECE3]'
              }`}
            >
              <span
                className={`shrink-0 flex items-center justify-center ${
                  isSelected ? 'text-[#D8B48A]' : 'text-[#8B1E24]'
                }`}
                dangerouslySetInnerHTML={{ __html: renderThaiZodiacSvg(signId, 24) }}
              />
              <span className="min-w-0 leading-tight">
                <span className="block font-sans text-xs font-bold truncate">
                  {sign.names[activeLang]}
                </span>
                <span
                  className={`block font-serif text-[11px] truncate mt-0.5 ${
                    isSelected ? 'text-[#D8B48A]' : 'text-[#6E665B]'
                  }`}
                >
                  {sign.thaiName}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Featured Daily Horoscope Almanac Card */}
      <article
        aria-live="polite"
        data-testid="zodiac-reading-card"
        data-zodiac-active={activeSign.id}
        className="bg-[#F8F5EE] border border-[#CBC4B6] p-4 sm:p-5"
      >
        {/* Sign Masthead */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#D6D0C4]">
          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 shrink-0 flex items-center justify-center border border-[#CBC4B6] bg-[#EFECE3] text-[#8B1E24]"
              dangerouslySetInnerHTML={{ __html: renderThaiZodiacSvg(activeSign.id, 34) }}
            />
            <div>
              <h4
                data-testid="zodiac-active-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#161412] leading-tight"
              >
                {activeSign.names[activeLang]}
                <span className="ml-2 font-serif text-base font-normal text-[#8B1E24]">
                  {activeSign.thaiName}
                </span>
              </h4>
              <p className="font-mono text-[11px] text-[#524B42] mt-1 leading-snug">
                <span>{activeSign.phonetic}</span>
                <span className="mx-1.5 text-[#787064]" aria-hidden="true">·</span>
                <span>
                  {copy.elementLabel}: <strong className="font-semibold text-[#161412]">{elementLabel}</strong>
                </span>
                <span className="mx-1.5 text-[#787064]" aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {copy.yearsLabel}: {activeSign.sampleYears.join(', ')}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Daily Editorial Forecast */}
        <div className="py-3.5">
          <h5
            data-testid="zodiac-reading-headline"
            className="font-display text-base sm:text-lg font-bold text-[#161412] leading-snug"
          >
            {reading.headline}
          </h5>
          <p
            data-testid="zodiac-reading-forecast"
            className="font-serif text-sm text-[#3A352E] leading-relaxed mt-2"
          >
            {reading.forecast}
          </p>
        </div>

        {/* 3 Life Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D6D0C4] border border-[#D6D0C4] mb-4">
          {(
            [
              { key: 'love', label: copy.pillars.love, score: activeSign.ratings.love, text: reading.love },
              { key: 'work', label: copy.pillars.work, score: activeSign.ratings.work, text: reading.work },
              {
                key: 'wellbeing',
                label: copy.pillars.wellbeing,
                score: activeSign.ratings.wellbeing,
                text: reading.wellbeing,
              },
            ] as const
          ).map((pillar) => (
            <div key={pillar.key} className="bg-[#F8F5EE] p-3">
              <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-[#E0D9CB]">
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#161412]">
                  {pillar.label}
                </span>
                <EditorialRatingMeter score={pillar.score} />
              </div>
              <p className="font-serif text-xs text-[#464038] leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </div>

        {/* Auspicious Almanac Strip */}
        <div className="border-t border-[#D6D0C4] pt-3">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#524B42] mb-2">
            {copy.auspiciousHeading}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D0C4] border border-[#D6D0C4]">
            {/* Lucky Color */}
            <div className="bg-[#EFECE3] px-3 py-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#524B42]">
                {copy.luckyColorLabel}
              </p>
              <p className="flex items-center gap-2 font-sans text-xs font-bold text-[#161412] mt-1">
                <span
                  aria-hidden="true"
                  className="inline-block w-3.5 h-3.5 shrink-0 border border-[#161412]/40"
                  style={{ backgroundColor: activeSign.luckyColorHex }}
                />
                <span>{reading.luckyColor}</span>
              </p>
            </div>

            {/* Lucky Numbers */}
            <div className="bg-[#EFECE3] px-3 py-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#524B42]">
                {copy.luckyNumbersLabel}
              </p>
              <p className="font-mono text-xs font-bold text-[#8B1E24] tabular-nums mt-1">
                {activeSign.luckyNumbers.join(' · ')}
              </p>
            </div>

            {/* Auspicious Direction */}
            <div className="bg-[#EFECE3] px-3 py-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#524B42]">
                {copy.directionLabel}
              </p>
              <p className="flex items-center gap-1.5 font-sans text-xs font-bold text-[#161412] mt-1">
                <Compass className="w-3.5 h-3.5 shrink-0 text-[#8B1E24]" aria-hidden="true" />
                <span>{reading.direction}</span>
              </p>
            </div>

            {/* Compatible Sign Jump */}
            <div className="bg-[#EFECE3] px-3 py-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#524B42]">
                {copy.compatibleLabel}
              </p>
              <button
                type="button"
                data-testid="zodiac-compatible-jump"
                onClick={() => handleSelectSign(compatibleSign.id)}
                className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-[#8B1E24] hover:underline mt-1 cursor-pointer text-left"
              >
                <span>
                  {compatibleSign.names[activeLang]} ({compatibleSign.thaiName})
                </span>
                <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </article>

      <p className="font-serif italic text-[11px] text-[#6E665B] mt-3 leading-snug">
        {copy.disclaimer}
      </p>
    </div>
  );
}
