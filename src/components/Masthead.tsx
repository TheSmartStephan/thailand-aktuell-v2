import { Download, FolderArchive, MapPin, Printer } from 'lucide-react';
import { ARCHIVE_LABELS } from '../data/archiveCatalog';
import { PRIVACY_COPY } from '../data/privacyConsent';
import { LANGUAGES, type EditionUI, type LangCode, type RubricSectionData } from '../data/types';
import { THAILAND_MAP_UI_LABELS } from '../utils/thailandMap';
import { FlagIcon } from './FlagIcon';

interface MastheadProps {
  activeLang: LangCode;
  ui: EditionUI;
  rubrics: RubricSectionData[];
  zipBusy?: boolean;
  uploadedPhotoCount?: number;
  isLiveReadOnly?: boolean;
  mapOpen?: boolean;
  onToggleMap?: () => void;
  onPrintPdf: () => void;
  onExportCurrentHtml: () => void;
  onExportWebZip: () => void;
}

export function Masthead({
  activeLang,
  ui,
  rubrics,
  zipBusy = false,
  uploadedPhotoCount = 0,
  isLiveReadOnly = false,
  mapOpen = false,
  onToggleMap,
  onPrintPdf,
  onExportCurrentHtml,
  onExportWebZip,
}: MastheadProps) {
  const mapLabels = THAILAND_MAP_UI_LABELS[activeLang];
  return (
    <header id="top" className="mb-6">
      {/* Top Bar: Language Flag Selector + Print / Standalone HTML Export Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 py-2.5 border-b border-[#CBC4B6]">
        {/* Flag Selector — active language subtly highlighted; easy to customize in src/data/editions/index.ts & HTML data-edition-lang */}
        <nav aria-label={ui.languageBarLabel} className="flex flex-wrap items-center gap-1.5">
          <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#6E665B] mr-1.5 hidden sm:inline">
            {ui.languageBarLabel}:
          </span>
          {LANGUAGES.map((lang) => {
            const isActive = lang.code === activeLang;
            return (
              <a
                key={lang.code}
                href={lang.href}
                hrefLang={lang.htmlLang}
                aria-current={isActive ? 'page' : undefined}
                title={`${lang.nativeLabel} (${lang.germanName}) — ${lang.href}`}
                className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-sans transition-colors whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'border-[#8B1E24] bg-[#EFECE3] text-[#161412] font-semibold shadow-[inset_0_-2px_0_0_#8B1E24]'
                    : 'border-transparent text-[#524B42] hover:text-[#161412] hover:bg-[#EFECE3]/70'
                }`}
              >
                <FlagIcon code={lang.code} className="w-4 h-3 shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.12)]" />
                <span>{lang.nativeLabel}</span>
              </a>
            );
          })}
        </nav>

        {/* Editorial Utility Actions: Print PDF & Standalone HTML Downloads */}
        <div className="flex items-center gap-2 shrink-0">
          {!isLiveReadOnly && (
            <>
              <button
                type="button"
                onClick={onExportCurrentHtml}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-medium text-[#161412] border border-[#9A9184] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                {ui.exportHtmlButton}
              </button>
              <button
                type="button"
                onClick={onExportWebZip}
                disabled={zipBusy}
                title="Alle 7 HTML-Seiten + shared-media.js + /img-Ordner mit allen eingefügten Fotos als ZIP herunterladen"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold text-[#161412] border border-[#161412] bg-[#EFECE3] hover:bg-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                <FolderArchive className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
                {zipBusy
                  ? 'ZIP wird erstellt…'
                  : `Web-Paket + /img (ZIP${uploadedPhotoCount > 0 ? ` · ${uploadedPhotoCount}` : ''})`}
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onPrintPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-sans font-semibold text-[#F8F5EE] bg-[#8B1E24] hover:bg-[#6E161B] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            {ui.printPdfButton}
          </button>
        </div>
      </div>

      {/* Classic Broadsheet Masthead */}
      <div className="pt-6 pb-4 text-center border-b-[3px] border-[#161412]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] font-mono uppercase tracking-[0.12em] text-[#524B42] mb-3 px-1">
          <span>{ui.issueLine}</span>
          <span className="font-semibold text-[#161412]">{ui.editorInChiefLine}</span>
          <span>{ui.dateLine}</span>
        </div>

        <h1 className="font-display font-black tracking-[0.04em] text-[#161412] leading-none text-[clamp(2.35rem,5.5vw,4.5rem)]">
          {ui.mastheadTitle}
        </h1>

        <p className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#8B1E24] mt-2.5 uppercase">
          {ui.mastheadSubtitle}
        </p>
      </div>

      {/* Clean Single-Row Rubric Index Bar (Typography with subtle separators, zero pills) */}
      <nav
        aria-label="Rubriken"
        className="border-b border-[#161412] py-2.5 overflow-x-auto"
      >
        <ul className="flex items-center justify-start lg:justify-center gap-x-2.5 gap-y-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.08em] text-[#26221E] min-w-max px-1">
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
