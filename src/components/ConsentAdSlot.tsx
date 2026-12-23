import { useEffect, useRef } from 'react';
import { ShieldCheck } from 'lucide-react';
import { ADSENSE_CONFIG, ADSENSE_UI_COPY, type AdSlotPlacement } from '../data/editorialExtras';
import { hasAnalyticsAdsConsent, type ConsentPreferences } from '../data/privacyConsent';
import type { LangCode } from '../data/types';
import { shouldLoadAdSense } from '../utils/editorialExtrasLogic';

interface ConsentAdSlotProps {
  activeLang: LangCode;
  placement: AdSlotPlacement;
  consent: ConsentPreferences | null;
  isLiveReadOnly?: boolean;
  onOpenCookieSettings: () => void;
}

export function ConsentAdSlot({
  activeLang,
  placement,
  consent,
  isLiveReadOnly = false,
  onOpenCookieSettings,
}: ConsentAdSlotProps) {
  const copy = ADSENSE_UI_COPY[activeLang];
  const adConsentGranted = hasAnalyticsAdsConsent(consent);
  const canLoadAdSense = shouldLoadAdSense(consent, placement, ADSENSE_CONFIG);
  const pushedRef = useRef(false);

  // Dynamically load Google AdSense ONLY after explicit `analyticsAds` consent
  // AND when a real publisherId (`ca-pub-...`) + numeric slot ID are configured.
  useEffect(() => {
    if (!canLoadAdSense || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const scriptId = 'thailand-aktuell-adsense-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
        ADSENSE_CONFIG.publisherId
      )}`;
      document.head.appendChild(script);
    }

    if (!pushedRef.current) {
      pushedRef.current = true;
      try {
        const win = window as unknown as { adsbygoogle?: unknown[] };
        win.adsbygoogle = win.adsbygoogle || [];
        win.adsbygoogle.push({});
      } catch {
        // Ignore adblock / sandbox push errors
      }
    }
  }, [canLoadAdSense]);

  // In live reader view when no AdSense publisher ID is configured yet and user already consented,
  // keep the page ultra-clean without empty boxes; in editorial mode show the slot indicator.
  if (adConsentGranted && !canLoadAdSense && isLiveReadOnly) {
    return null;
  }

  return (
    <aside
      aria-label={copy.adBadge}
      data-testid={`consent-ad-slot-${placement}`}
      data-ad-consent={adConsentGranted ? 'granted' : 'blocked'}
      className="no-print my-6 border-y border-[#CBC4B6] bg-[#EFECE3]/60 px-4 py-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E665B] font-semibold">
          {copy.adBadge}
          {!isLiveReadOnly ? ` · ${copy.editorSlotLabel} (${placement})` : ''}
        </span>
        <button
          type="button"
          onClick={onOpenCookieSettings}
          className="font-sans text-[11px] font-medium text-[#524B42] hover:text-[#8B1E24] underline cursor-pointer"
        >
          {copy.openConsentButton}
        </button>
      </div>

      {canLoadAdSense ? (
        <div className="min-h-[90px] flex items-center justify-center">
          <ins
            className="adsbygoogle block w-full"
            data-ad-client={ADSENSE_CONFIG.publisherId}
            data-ad-slot={ADSENSE_CONFIG.slots[placement]}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans text-[#524B42]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#185A37] shrink-0" aria-hidden="true" />
            <span>{adConsentGranted ? copy.awaitingPublisherIdText : copy.consentBlockedText}</span>
          </span>
        </div>
      )}
    </aside>
  );
}
