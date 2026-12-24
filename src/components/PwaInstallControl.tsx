import { useEffect, useState } from 'react';
import { Download, Laptop, Monitor, Smartphone, WifiOff, X } from 'lucide-react';
import { PWA_UI_LABELS } from '../data/editorialExtras';
import {
  PWA_INSTALL_WIZARD_DATA,
  PWA_OPEN_WIZARD_EVENT,
  PWA_PLATFORMS,
  type PwaPlatform,
} from '../data/pwaInstallGuide';
import type { LangCode } from '../data/types';
import { useOnlineStatus, usePWAInstall } from '../utils/usePWAInstall';
import { PwaStepIllustration } from './PwaStepIllustration';

interface PwaInstallButtonProps {
  activeLang: LangCode;
}

function PlatformIcon({ platform }: { platform: PwaPlatform }) {
  if (platform === 'ios' || platform === 'android') {
    return <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  if (platform === 'mac') {
    return <Laptop className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  return <Monitor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

export function PwaInstallButton({ activeLang }: PwaInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, detectedPlatform, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<PwaPlatform>(detectedPlatform);
  const labels = PWA_UI_LABELS[activeLang];
  const wizard = PWA_INSTALL_WIZARD_DATA[activeLang];

  useEffect(() => {
    setSelectedPlatform(detectedPlatform);
  }, [detectedPlatform]);

  useEffect(() => {
    const handleOpenEvent = () => {
      setSelectedPlatform(detectedPlatform);
      setGuideOpen(true);
    };
    window.addEventListener(PWA_OPEN_WIZARD_EVENT, handleOpenEvent);
    return () => window.removeEventListener(PWA_OPEN_WIZARD_EVENT, handleOpenEvent);
  }, [detectedPlatform]);

  useEffect(() => {
    if (!guideOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGuideOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [guideOpen]);

  // Suppress topbar button when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const buttonLabel = isInstallable
    ? labels.installButton
    : isIOS
      ? labels.iosButton
      : labels.offlineAppButton;

  const activeGuide = wizard.platforms[selectedPlatform];

  async function handleDirectInstall() {
    const accepted = await install();
    if (accepted) {
      setGuideOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSelectedPlatform(detectedPlatform);
          setGuideOpen(true);
        }}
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
          onClick={(e) => {
            if (e.target === e.currentTarget) setGuideOpen(false);
          }}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/60 p-3 sm:p-5 overflow-y-auto"
        >
          <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F8F5EE] text-[#161412] border-2 border-[#161412] shadow-2xl p-5 sm:p-7">
            {/* Header with real emblem */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-[#161412] pb-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <img
                  src="/img/logo-emblem.png"
                  alt=""
                  width={52}
                  height={52}
                  referrerPolicy="no-referrer"
                  data-testid="pwa-wizard-emblem"
                  className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-[10px] shrink-0 shadow-sm ring-1 ring-[#161412]/15"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B1E24] font-semibold">
                    {wizard.kicker}
                  </p>
                  <h2 id="pwa-guide-title" className="font-display text-xl sm:text-2xl font-bold mt-0.5 leading-tight">
                    {wizard.modalTitle}
                  </h2>
                  <p className="font-serif text-xs sm:text-sm text-[#464038] mt-1 leading-relaxed">
                    {wizard.modalSubtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label={wizard.closeLabel}
                data-testid="pwa-wizard-close"
                className="p-2 -mr-1 -mt-1 text-[#524B42] hover:text-[#161412] hover:bg-[#EFECE3] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Optional 1-click native browser install bar when beforeinstallprompt fired */}
            {isInstallable && (
              <div
                data-testid="pwa-direct-install-banner"
                className="mt-4 p-3.5 border border-[#185A37] bg-[#E7F3EC] text-[#123E26] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-sans text-xs font-bold uppercase tracking-[0.08em]">
                    {wizard.directInstallTitle}
                  </p>
                  <p className="font-serif text-xs sm:text-sm mt-0.5">{wizard.directInstallDesc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDirectInstall()}
                  data-testid="pwa-direct-install-cta"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#185A37] text-[#F8F5EE] hover:bg-[#12452A] font-sans text-xs font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{wizard.directInstallCta}</span>
                </button>
              </div>
            )}

            {/* 4-Platform Segmented Selector */}
            <div
              role="tablist"
              aria-label={wizard.tabsAriaLabel}
              className="mt-5 grid grid-cols-2 sm:grid-cols-4 border border-[#161412] bg-[#EFECE3]"
            >
              {PWA_PLATFORMS.map((platform) => {
                const isActive = platform === selectedPlatform;
                const isDetected = platform === detectedPlatform;
                const pData = wizard.platforms[platform];
                return (
                  <button
                    key={platform}
                    type="button"
                    role="tab"
                    id={`pwa-tab-${platform}`}
                    aria-selected={isActive}
                    aria-controls={`pwa-panel-${platform}`}
                    data-testid={`pwa-tab-${platform}`}
                    onClick={() => setSelectedPlatform(platform)}
                    className={`min-h-[44px] px-3 py-2.5 flex items-center justify-center gap-1.5 font-sans text-xs font-semibold border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#CBC4B6] cursor-pointer ${
                      isActive
                        ? 'bg-[#161412] text-[#F8F5EE]'
                        : 'bg-[#EFECE3] text-[#26221E] hover:bg-white'
                    }`}
                  >
                    <PlatformIcon platform={platform} />
                    <span>{pData.tabLabel}</span>
                    {isDetected && (
                      <span
                        className={`font-mono text-[9px] uppercase tracking-[0.08em] hidden md:inline ${
                          isActive ? 'text-[#E8C76A]' : 'text-[#8B1E24]'
                        }`}
                      >
                        · {wizard.detectedSuffix}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Platform Panel */}
            <div
              role="tabpanel"
              id={`pwa-panel-${selectedPlatform}`}
              aria-labelledby={`pwa-tab-${selectedPlatform}`}
              data-testid={`pwa-panel-${selectedPlatform}`}
              className="mt-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#524B42] mb-3">
                {activeGuide.browserHint}
              </p>

              <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeGuide.steps.map((step, idx) => {
                  const stepIdx = idx as 0 | 1 | 2;
                  return (
                    <li
                      key={`${selectedPlatform}-${idx}`}
                      className="border border-[#CBC4B6] bg-white flex flex-col overflow-hidden"
                    >
                      <div className="p-2 bg-[#EFECE3]/70 border-b border-[#D6D0C4]">
                        <PwaStepIllustration
                          platform={selectedPlatform}
                          stepIndex={stepIdx}
                          callout={step.callout}
                        />
                      </div>
                      <div className="p-3.5 flex-1">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8B1E24]">
                          0{idx + 1} / 03
                        </p>
                        <h3 className="font-display text-base font-bold text-[#161412] mt-1 leading-snug">
                          {step.title}
                        </h3>
                        <p className="font-serif text-[13px] text-[#3A352E] mt-1.5 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Footer Note + Close Action */}
            <div className="mt-5 pt-3.5 border-t border-[#D6D0C4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="font-sans text-xs text-[#524B42] leading-relaxed">{wizard.offlineNote}</p>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="px-4 py-2 bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] font-sans text-xs font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {wizard.closeLabel}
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
