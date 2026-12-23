import { useEffect, useState } from 'react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  PRIVACY_COPY,
  createConsentChoice,
  type ConsentPreferences,
} from '../data/privacyConsent';
import type { LangCode } from '../data/types';

interface CookieConsentBannerProps {
  activeLang: LangCode;
  consent: ConsentPreferences | null;
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onSaveConsent: (next: ConsentPreferences) => void;
}

export function CookieConsentBanner({
  activeLang,
  consent,
  modalOpen,
  onOpenModal,
  onCloseModal,
  onSaveConsent,
}: CookieConsentBannerProps) {
  const copy = PRIVACY_COPY[activeLang];
  const [externalMedia, setExternalMedia] = useState<boolean>(Boolean(consent?.externalMedia));
  const [analyticsAds, setAnalyticsAds] = useState<boolean>(Boolean(consent?.analyticsAds));

  useEffect(() => {
    if (modalOpen) {
      setExternalMedia(Boolean(consent?.externalMedia));
      setAnalyticsAds(Boolean(consent?.analyticsAds));
    }
  }, [modalOpen, consent]);

  useEffect(() => {
    if (!modalOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onCloseModal();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, onCloseModal]);

  const showBanner = consent === null && !modalOpen;

  function handleAcceptAll() {
    onSaveConsent(createConsentChoice('all'));
    onCloseModal();
  }

  function handleNecessaryOnly() {
    onSaveConsent(createConsentChoice('necessary'));
    onCloseModal();
  }

  function handleSaveCustom() {
    onSaveConsent(
      createConsentChoice('custom', {
        externalMedia,
        analyticsAds,
      })
    );
    onCloseModal();
  }

  return (
    <>
      {showBanner && (
        <aside
          role="region"
          aria-label={copy.bannerKicker}
          data-testid="cookie-consent-banner"
          className="no-print fixed bottom-0 inset-x-0 z-40 bg-[#F8F5EE] border-t-2 border-[#161412] shadow-[0_-8px_24px_rgba(22,20,18,0.14)]"
        >
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="flex items-center gap-2 text-[11px] font-sans font-semibold uppercase tracking-[0.12em] text-[#8B1E24]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.bannerKicker}</span>
                <span aria-hidden="true" className="text-[#ADA596]">·</span>
                <a
                  href="#datenschutz"
                  className="text-[#524B42] hover:text-[#161412] underline underline-offset-2"
                >
                  {copy.privacyLinkLabel}
                </a>
                <span aria-hidden="true" className="text-[#ADA596]">·</span>
                <a
                  href="#impressum"
                  className="text-[#524B42] hover:text-[#161412] underline underline-offset-2"
                >
                  {copy.impressumLinkLabel}
                </a>
              </div>
              <p className="font-display text-base sm:text-lg font-bold text-[#161412] leading-snug">
                {copy.bannerTitle}
              </p>
              <p className="font-serif text-xs sm:text-[13px] text-[#3A352E] leading-relaxed">
                {copy.bannerBody}
              </p>
            </div>

            {/* Equal-prominence GDPR/TDDDG action buttons */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleNecessaryOnly}
                data-testid="consent-necessary-btn"
                className="px-4 py-2.5 text-xs font-sans font-semibold text-[#161412] bg-[#EFECE3] border border-[#161412] hover:bg-white transition-colors whitespace-nowrap"
              >
                {copy.necessaryOnlyButton}
              </button>
              <button
                type="button"
                onClick={onOpenModal}
                data-testid="consent-settings-btn"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-sans font-semibold text-[#161412] bg-[#F8F5EE] border border-[#9A9184] hover:border-[#161412] hover:bg-white transition-colors whitespace-nowrap"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.settingsButton}
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                data-testid="consent-accept-all-btn"
                className="px-4 py-2.5 text-xs font-sans font-semibold text-[#F8F5EE] bg-[#161412] border border-[#161412] hover:bg-[#332E29] transition-colors whitespace-nowrap"
              >
                {copy.acceptAllButton}
              </button>
            </div>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          className="no-print fixed inset-0 z-50 bg-[#161412]/60 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="consent-modal-title"
            data-testid="cookie-consent-modal"
            className="w-full max-w-xl bg-[#F8F5EE] border-2 border-[#161412] shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#161412] bg-[#EFECE3]">
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8B1E24]">
                  {copy.bannerKicker}
                </p>
                <h2
                  id="consent-modal-title"
                  className="font-display text-xl font-bold text-[#161412] mt-0.5"
                >
                  {copy.modalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label={copy.closeButton}
                className="p-1.5 text-[#524B42] hover:text-[#161412] border border-transparent hover:border-[#9A9184]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="font-serif text-xs sm:text-sm text-[#3A352E] leading-relaxed">
                {copy.modalIntro}
              </p>

              {/* Category 1: Strictly necessary */}
              <div className="p-3.5 border border-[#CBC4B6] bg-[#EFECE3]/60">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-xs font-bold text-[#161412]">
                    {copy.catNecessaryTitle}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#524B42]">
                    {copy.alwaysActiveLabel}
                  </span>
                </div>
                <p className="font-serif text-xs text-[#524B42] leading-relaxed mt-1.5">
                  {copy.catNecessaryDesc}
                </p>
              </div>

              {/* Category 2: External media & videos */}
              <label
                htmlFor="consent-toggle-external-media"
                className="block p-3.5 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#161412] cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-xs font-bold text-[#161412]">
                    {copy.catExternalMediaTitle}
                  </span>
                  <input
                    id="consent-toggle-external-media"
                    type="checkbox"
                    checked={externalMedia}
                    onChange={(e) => setExternalMedia(e.target.checked)}
                    className="w-4 h-4 accent-[#8B1E24] cursor-pointer"
                  />
                </div>
                <p className="font-serif text-xs text-[#524B42] leading-relaxed mt-1.5">
                  {copy.catExternalMediaDesc}
                </p>
              </label>

              {/* Category 3: Analytics & advertising */}
              <label
                htmlFor="consent-toggle-analytics-ads"
                className="block p-3.5 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#161412] cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-xs font-bold text-[#161412]">
                    {copy.catAnalyticsAdsTitle}
                  </span>
                  <input
                    id="consent-toggle-analytics-ads"
                    type="checkbox"
                    checked={analyticsAds}
                    onChange={(e) => setAnalyticsAds(e.target.checked)}
                    className="w-4 h-4 accent-[#8B1E24] cursor-pointer"
                  />
                </div>
                <p className="font-serif text-xs text-[#524B42] leading-relaxed mt-1.5">
                  {copy.catAnalyticsAdsDesc}
                </p>
              </label>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#CBC4B6]">
                <div className="flex items-center gap-3 text-xs font-sans">
                  <a
                    href="#datenschutz"
                    onClick={onCloseModal}
                    className="text-[#524B42] hover:text-[#8B1E24] underline underline-offset-2"
                  >
                    {copy.privacyLinkLabel}
                  </a>
                  <a
                    href="#impressum"
                    onClick={onCloseModal}
                    className="text-[#524B42] hover:text-[#8B1E24] underline underline-offset-2"
                  >
                    {copy.impressumLinkLabel}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleNecessaryOnly}
                    data-testid="modal-necessary-btn"
                    className="px-3.5 py-2 text-xs font-sans font-semibold text-[#161412] bg-[#EFECE3] border border-[#161412] hover:bg-white transition-colors whitespace-nowrap"
                  >
                    {copy.necessaryOnlyButton}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveCustom}
                    data-testid="modal-save-selection-btn"
                    className="px-3.5 py-2 text-xs font-sans font-semibold text-[#F8F5EE] bg-[#8B1E24] border border-[#8B1E24] hover:bg-[#6E161B] transition-colors whitespace-nowrap"
                  >
                    {copy.saveSelectionButton}
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    data-testid="modal-accept-all-btn"
                    className="px-3.5 py-2 text-xs font-sans font-semibold text-[#F8F5EE] bg-[#161412] border border-[#161412] hover:bg-[#332E29] transition-colors whitespace-nowrap"
                  >
                    {copy.acceptAllButton}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
