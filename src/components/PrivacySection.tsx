import { ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { PRIVACY_COPY, type ConsentPreferences } from '../data/privacyConsent';
import type { LangCode } from '../data/types';

interface PrivacySectionProps {
  activeLang: LangCode;
  consent: ConsentPreferences | null;
  onOpenCookieSettings: () => void;
}

function resolveConsentStatusText(
  consent: ConsentPreferences | null,
  copy: (typeof PRIVACY_COPY)[LangCode]
): string {
  if (!consent) return copy.statusNotSet;
  if (consent.externalMedia && consent.analyticsAds) return copy.statusAllAccepted;
  if (!consent.externalMedia && !consent.analyticsAds) return copy.statusNecessaryOnly;
  return copy.statusCustom;
}

export function PrivacySection({
  activeLang,
  consent,
  onOpenCookieSettings,
}: PrivacySectionProps) {
  const copy = PRIVACY_COPY[activeLang];
  const statusText = resolveConsentStatusText(consent, copy);

  return (
    <section
      id="datenschutz"
      aria-labelledby="datenschutz-heading"
      className="mt-12 pt-7 pb-8 px-5 sm:px-8 border-t-[3px] border-[#161412] border-x border-b border-[#CBC4B6] bg-[#F3EFE6] scroll-mt-6 break-inside-avoid"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 mb-5 border-b border-[#161412]">
        <div>
          <h2
            id="datenschutz-heading"
            className="font-display text-2xl font-bold text-[#161412] leading-tight"
          >
            {copy.sectionHeading}
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#524B42] mt-1">
            {copy.sectionSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCookieSettings}
          data-testid="privacy-cookie-settings-btn"
          className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold text-[#161412] border border-[#161412] bg-[#F8F5EE] hover:bg-[#161412] hover:text-[#F8F5EE] transition-colors whitespace-nowrap shrink-0"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          {copy.cookieSettingsButton}
        </button>
      </div>

      {/* Current Consent Status Strip (clean typographic row, zero pills) */}
      <div className="no-print mb-6 px-4 py-2.5 bg-[#F8F5EE] border border-[#CBC4B6] flex flex-wrap items-center justify-between gap-2 text-xs font-sans">
        <div className="inline-flex items-center gap-2 text-[#161412]">
          <ShieldCheck className="w-4 h-4 text-[#8B1E24] shrink-0" aria-hidden="true" />
          <span className="uppercase tracking-[0.08em] text-[11px] font-semibold text-[#524B42]">
            {copy.statusLabel}:
          </span>
          <span className="font-semibold text-[#161412]" data-testid="consent-status-text">
            {statusText}
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenCookieSettings}
          className="text-[#8B1E24] hover:text-[#161412] font-semibold underline underline-offset-4 whitespace-nowrap"
        >
          {copy.cookieSettingsButton}
        </button>
      </div>

      {/* 6 Structured GDPR / TDDDG Clauses in Classic 3-Column Broadsheet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs font-serif text-[#3A352E] leading-relaxed">
        {copy.clauses.map((clause) => (
          <div key={clause.title} className="space-y-1.5">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8B1E24]">
              {clause.title}
            </h3>
            <p>{clause.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
