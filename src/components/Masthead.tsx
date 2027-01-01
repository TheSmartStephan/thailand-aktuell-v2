import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Download, Eye, FolderArchive, Images, MapPin, PenLine, Zap } from 'lucide-react';
import { ARCHIVE_LABELS } from '../data/archiveCatalog';
import { LIVE_PREVIEW_LABELS } from '../data/editorialExtras';
import { PRIVACY_COPY } from '../data/privacyConsent';
import { LANGUAGES, type EditionUI, type LangCode, type RubricSectionData } from '../data/types';
import { BREAKING_TICKER_LABELS } from '../utils/breakingNewsTicker';
import { THAILAND_MAP_UI_LABELS } from '../utils/thailandMap';
import { FlagIcon } from './FlagIcon';
import { PwaInstallButton } from './PwaInstallControl';

interface MastheadProps {
  activeLang: LangCode;
  ui: EditionUI;
  rubrics: RubricSectionData[];
  zipBusy?: boolean;
  uploadedPhotoCount?: number;
  totalPhotoSlots?: number;
  hasVideo?: boolean;
  isLiveReadOnly?: boolean;
  previewLiveMode?: boolean;
  onTogglePreviewLiveMode?: () => void;
  onOpenMediaHub?: () => void;
  tickerEnabled?: boolean;
  tickerActiveCount?: number;
  onOpenTickerEditor?: () => void;
  mapOpen?: boolean;
  onToggleMap?: () => void;
  onExportCurrentHtml: () => void;
  onExportWebZip: () => void;
}

export function Masthead({
  activeLang,
  ui,
  rubrics,
  zipBusy = false,
  uploadedPhotoCount = 0,
  totalPhotoSlots = 40,
  hasVideo = false,
  isLiveReadOnly = false,
  previewLiveMode = false,
  onTogglePreviewLiveMode,
  onOpenMediaHub,
  tickerEnabled = true,
  tickerActiveCount = 0,
  onOpenTickerEditor,
  mapOpen = false,
  onToggleMap,
  onExportCurrentHtml,
  onExportWebZip,
}: MastheadProps) {
  const mapLabels = THAILAND_MAP_UI_LABELS[activeLang];
  const previewLabels = LIVE_PREVIEW_LABELS[activeLang];
  const tickerLabels = BREAKING_TICKER_LABELS[activeLang];
  const showEditorialTools = !isLiveReadOnly && !previewLiveMode;
  const currentLang = LANGUAGES.find((l) => l.code === activeLang) ?? LANGUAGES[0];
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    function handleOutside(e: MouseEvent) {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  return (
    <header id="top" className="mb-6">
      {/* Top Bar: Compact Language Flag Dropdown + Editorial Live Preview + Standalone HTML Export Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 py-2.5 border-b border-[#CBC4B6]">
        {/* Compact Flag Dropdown — shows only active flag + chevron arrow; all 8 languages inside */}
        <nav aria-label={ui.languageBarLabel} className="relative" ref={langDropdownRef} data-testid="language-dropdown">
          <button
            type="button"
            onClick={() => setLangMenuOpen((open) => !open)}
            aria-haspopup="true"
            aria-expanded={langMenuOpen}
            aria-controls="masthead-lang-menu"
            aria-label={`${ui.languageBarLabel}: ${currentLang.nativeLabel}`}
            title={`${ui.languageBarLabel}: ${currentLang.nativeLabel}`}
            data-testid="language-dropdown-trigger"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border bg-[#F8F5EE] hover:bg-[#EFECE3] text-[#161412] transition-colors cursor-pointer ${
              langMenuOpen ? 'border-[#8B1E24] bg-[#EFECE3]' : 'border-[#CBC4B6] hover:border-[#8B1E24]'
            }`}
          >
            <FlagIcon
              code={currentLang.code}
              className="w-5 h-3.5 shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.16)]"
            />
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#524B42] transition-transform duration-150 ${
                langMenuOpen ? 'rotate-180 text-[#8B1E24]' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {langMenuOpen && (
            <div
              id="masthead-lang-menu"
              data-testid="language-dropdown-menu"
              className="absolute left-0 top-full mt-1.5 z-50 min-w-[184px] border border-[#161412] bg-[#F8F5EE] shadow-[0_10px_24px_rgba(22,20,18,0.18)] py-1"
            >
              {LANGUAGES.map((lang) => {
                const isActive = lang.code === activeLang;
                return (
                  <a
                    key={lang.code}
                    href={lang.href}
                    hrefLang={lang.htmlLang}
                    aria-current={isActive ? 'page' : undefined}
                    title={`${lang.nativeLabel} (${lang.germanName}) — ${lang.href}`}
                    onClick={() => setLangMenuOpen(false)}
                    className={`flex items-center justify-between gap-2.5 px-3 py-2 text-xs font-sans transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#EFECE3] text-[#161412] font-semibold border-l-2 border-[#8B1E24]'
                        : 'text-[#524B42] hover:text-[#161412] hover:bg-[#EFECE3]/70 border-l-2 border-transparent'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FlagIcon
                        code={lang.code}
                        className="w-4 h-3 shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.14)]"
                      />
                      <span>{lang.nativeLabel}</span>
                    </span>
                    {isActive && <Check className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>
          )}
        </nav>

        {/* Editorial Utility Actions, Live Preview Toggle, PWA Install & Print PDF */}
        <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
          {!isLiveReadOnly && onTogglePreviewLiveMode && (
            <button
              type="button"
              onClick={onTogglePreviewLiveMode}
              aria-pressed={previewLiveMode}
              data-testid="live-preview-toggle"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                previewLiveMode
                  ? 'border-[#185A37] bg-[#185A37] text-[#F8F5EE] hover:bg-[#12452A]'
                  : 'border-[#161412] bg-[#F8F5EE] text-[#161412] hover:bg-[#EFECE3]'
              }`}
            >
              {previewLiveMode ? (
                <>
                  <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{previewLabels.toggleToEditorLabel}</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
                  <span>{previewLabels.toggleToLiveLabel}</span>
                </>
              )}
            </button>
          )}
          {showEditorialTools && onOpenMediaHub && (
            <button
              type="button"
              onClick={onOpenMediaHub}
              data-testid="masthead-media-hub-btn"
              title="Alle 40 Bild-Slots, Nano-Banana-3-Prompts und Video zentral verwalten"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold text-[#161412] border border-[#161412] bg-[#F8F5EE] hover:bg-[#EFECE3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Images className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
              <span className="tabular-nums">
                Medien ({uploadedPhotoCount}/{totalPhotoSlots})
              </span>
            </button>
          )}
          {showEditorialTools && onOpenTickerEditor && (
            <button
              type="button"
              onClick={onOpenTickerEditor}
              data-testid="masthead-ticker-editor-btn"
              title={tickerLabels.editButtonLabel}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tickerEnabled
                  ? 'border-[#161412] bg-[#F8F5EE] text-[#161412] hover:bg-[#EFECE3]'
                  : 'border-[#9A9184] bg-[#EFECE3] text-[#524B42] hover:border-[#161412] hover:text-[#161412]'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
              <span className="tabular-nums">
                {tickerLabels.mastheadButtonLabel} (
                {tickerEnabled ? tickerActiveCount : tickerLabels.hiddenBadgeLabel})
              </span>
            </button>
          )}
          {showEditorialTools && (
            <>
              <button
                type="button"
                onClick={onExportCurrentHtml}
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-medium text-[#161412] border border-[#9A9184] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                {ui.exportHtmlButton}
              </button>
              <button
                type="button"
                onClick={onExportWebZip}
                disabled={zipBusy}
                title="Alle 8 HTML-Seiten + shared-media.js + /img-Ordner mit allen eingefügten Fotos als ZIP herunterladen"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold text-[#161412] border border-[#161412] bg-[#EFECE3] hover:bg-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FolderArchive className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
                {zipBusy
                  ? 'ZIP wird erstellt…'
                  : `Web-Paket + /img (ZIP${uploadedPhotoCount > 0 ? ` · ${uploadedPhotoCount}` : ''})`}
              </button>
            </>
          )}
          <PwaInstallButton activeLang={activeLang} />
        </div>
      </div>

      {/* Live Preview Verification Strip (only shown while editor tests live output) */}
      {!isLiveReadOnly && previewLiveMode && onTogglePreviewLiveMode && (
        <div
          role="status"
          aria-live="polite"
          data-testid="live-preview-banner"
          className="no-print mt-3 px-4 py-2.5 border-2 border-[#185A37] bg-[#E7F3EC] text-[#123E26] flex flex-wrap lg:flex-nowrap items-center justify-between gap-3"
        >
          <div className="min-w-0 flex-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 bg-[#185A37] text-[#F8F5EE] shrink-0">
              {previewLabels.bannerBadge}
            </span>
            <span className="font-medium">{previewLabels.bannerText}</span>
            <span className="font-mono text-[11px] font-semibold whitespace-nowrap">
              {uploadedPhotoCount}/{totalPhotoSlots} {previewLabels.photosLabel} ·{' '}
              {hasVideo ? previewLabels.videoActiveLabel : previewLabels.videoEmptyLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onTogglePreviewLiveMode}
            data-testid="live-preview-exit"
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] font-sans text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <PenLine className="w-3 h-3" aria-hidden="true" />
            <span>{previewLabels.backToEditorButton}</span>
          </button>
        </div>
      )}

      {/* Classic Broadsheet Masthead */}
      <div className="pt-6 pb-4 text-center border-b-[3px] border-[#161412]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] font-mono uppercase tracking-[0.12em] text-[#524B42] mb-3 px-1">
          <span>{ui.issueLine}</span>
          <span className="font-semibold text-[#161412]">{ui.editorInChiefLine}</span>
          <span>{ui.dateLine}</span>
        </div>

        <div className="inline-flex items-center justify-center gap-2.5 sm:gap-4 md:gap-5 max-w-full">
          <img
            src="/img/logo-emblem.png"
            alt=""
            width={60}
            height={60}
            referrerPolicy="no-referrer"
            data-testid="masthead-logo-emblem"
            className="w-9 h-9 sm:w-13 sm:h-13 md:w-[58px] md:h-[58px] rounded-[9px] sm:rounded-[10px] shrink-0 shadow-[0_2px_6px_rgba(22,20,18,0.16)] ring-1 ring-[#161412]/15 select-none"
          />
          <h1 className="font-display font-black tracking-[0.03em] sm:tracking-[0.04em] text-[#161412] leading-none whitespace-nowrap text-[clamp(1.38rem,5.2vw,4.4rem)]">
            {ui.mastheadTitle}
          </h1>
        </div>

        <p className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#8B1E24] mt-2.5 uppercase">
          {ui.mastheadSubtitle}
        </p>
      </div>

      {/* Clean Rubric Index Bar (Typography with subtle separators, zero pills) */}
      <nav
        aria-label="Rubriken"
        className="border-b border-[#161412] py-2.5"
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.08em] text-[#26221E] px-1">
          {rubrics.map((rubric, index) => (
            <li key={rubric.id} className="inline-flex items-center gap-2.5">
              {index > 0 && (
                <span aria-hidden="true" className="text-[#ADA596] font-normal">
                  ·
                </span>
              )}
              <a
                href={`#${rubric.id}`}
                className="hover:text-[#8B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                {rubric.title}
              </a>
            </li>
          ))}
          {onToggleMap && (
            <li className="no-print inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="text-[#ADA596] font-normal">
                ·
              </span>
              <button
                type="button"
                onClick={onToggleMap}
                aria-expanded={mapOpen}
                aria-controls="thailand-map-drawer"
                data-testid="masthead-map-toggle"
                className={`inline-flex items-center gap-1 uppercase tracking-[0.08em] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mapOpen
                    ? 'text-[#8B1E24] underline underline-offset-4'
                    : 'text-[#8B1E24] hover:underline underline-offset-4'
                }`}
              >
                <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{mapLabels.toolbarButtonLabel}</span>
              </button>
            </li>
          )}
          <li className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="text-[#ADA596] font-normal">
              ·
            </span>
            <a
              href="#archiv"
              className="text-[#524B42] hover:text-[#8B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {ARCHIVE_LABELS[activeLang].navLabel}
            </a>
          </li>
          <li className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="text-[#ADA596] font-normal">
              ·
            </span>
            <a
              href="#datenschutz"
              className="text-[#524B42] hover:text-[#8B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {PRIVACY_COPY[activeLang].navLabel}
            </a>
          </li>
          <li className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="text-[#ADA596] font-normal">
              ·
            </span>
            <a
              href="#impressum"
              className="text-[#524B42] hover:text-[#8B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {PRIVACY_COPY[activeLang].impressumLinkLabel}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
