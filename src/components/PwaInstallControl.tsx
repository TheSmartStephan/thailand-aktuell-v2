import { useState } from 'react';
import { Smartphone, WifiOff, X } from 'lucide-react';
import { PWA_UI_LABELS } from '../data/editorialExtras';
import type { LangCode } from '../data/types';
import { useOnlineStatus, usePWAInstall } from '../utils/usePWAInstall';

interface PwaInstallButtonProps {
  activeLang: LangCode;
}

export function PwaInstallButton({ activeLang }: PwaInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const labels = PWA_UI_LABELS[activeLang];

  // Suppress button when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  async function handleClick() {
    if (isInstallable) {
      await install();
      return;
    }
    setGuideOpen(true);
  }

  const buttonLabel = isInstallable
    ? labels.installButton
    : isIOS
      ? labels.iosButton
      : labels.offlineAppButton;

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        data-testid="pwa-install-button"
        title={labels.offlineReadyNote}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-sans font-medium text-[#161412] border border-[#9A9184] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Smartphone className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
        <span>{buttonLabel}</span>
      </button>

      {guideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          data-testid="pwa-install-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
        >
          <div className="w-full max-w-md bg-[#F8F5EE] text-[#161412] border-2 border-[#161412] shadow-2xl p-6">
            <div className="flex items-start justify-between gap-3 border-b border-[#CBC4B6] pb-3 mb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B1E24] font-semibold">
                  PWA · Offline
                </p>
                <h2 id="pwa-guide-title" className="font-display text-lg font-bold mt-0.5">
                  {labels.iosModalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label={labels.closeLabel}
                className="p-1 text-[#524B42] hover:text-[#161412] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <div className="font-serif text-sm leading-relaxed space-y-2 text-[#26221E]">
                <p>{labels.iosStep1}</p>
                <p>{labels.iosStep2}</p>
              </div>
            ) : (
              <p className="font-serif text-sm leading-relaxed text-[#26221E]">
                {labels.desktopHint}
              </p>
            )}

            <p className="mt-4 pt-3 border-t border-[#D6D0C4] font-sans text-xs text-[#524B42]">
              {labels.offlineReadyNote}
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="px-4 py-2 bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] font-sans text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
              >
                {labels.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface OfflineStatusBannerProps {
  activeLang: LangCode;
}

export function OfflineStatusBanner({ activeLang }: OfflineStatusBannerProps) {
  const isOnline = useOnlineStatus();
  const labels = PWA_UI_LABELS[activeLang];

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="offline-status-banner"
      className="no-print fixed bottom-4 left-4 z-50 flex items-center gap-2 border border-[#161412] bg-[#8B1E24] text-[#F8F5EE] px-3.5 py-2 font-sans text-xs font-semibold shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{labels.offlineBanner}</span>
    </div>
  );
}
