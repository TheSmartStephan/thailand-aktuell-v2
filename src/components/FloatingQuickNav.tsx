import { useEffect, useState } from 'react';
import { ArrowUp, Compass, LifeBuoy } from 'lucide-react';
import type { LangCode, RubricSectionData } from '../data/types';
import { READER_UI_LABELS } from '../utils/readerTools';

interface FloatingQuickNavProps {
  activeLang: LangCode;
  rubrics: RubricSectionData[];
  archiveHeading: string;
  impressumHeading: string;
  cookieBannerVisible: boolean;
}

export function FloatingQuickNav({
  activeLang,
  rubrics,
  archiveHeading,
  impressumHeading,
  cookieBannerVisible,
}: FloatingQuickNavProps) {
  const labels = READER_UI_LABELS[activeLang];
  const [visible, setVisible] = useState(false);
  const [currentSectionId, setCurrentSectionId] = useState<string>(rubrics[0]?.id ?? 'ueberregional');

  useEffect(() => {
    const sectionIds = [...rubrics.map((r) => r.id), 'servicebox', 'archiv', 'impressum'];

    function updateOnScroll() {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setVisible(y > 320);

      let active = sectionIds[0] ?? 'ueberregional';
      const offset = 150;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          active = id;
        }
      }
      setCurrentSectionId(active);
    }

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateOnScroll);
  }, [rubrics]);

  function handleJump(targetId: string) {
    setCurrentSectionId(targetId);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (!visible) return null;

  const isServiceActive = currentSectionId === 'servicebox';

  return (
    <nav
      aria-label={labels.quickNavAriaLabel}
      data-testid="floating-quick-nav"
      className={`no-print fixed left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1rem)] bg-[#161412]/95 text-[#F8F5EE] border border-[#3E3932] shadow-lg backdrop-blur-sm px-2 sm:px-3 py-1.5 flex items-center gap-1.5 sm:gap-2 ${
        cookieBannerVisible ? 'top-2.5' : 'bottom-3'
      }`}
    >
      <Compass className="w-3.5 h-3.5 text-[#D8B48A] shrink-0 hidden sm:block" aria-hidden="true" />
      <label className="sr-only" htmlFor="floating-rubric-select">
        {labels.jumpToSectionLabel}
      </label>
      <select
        id="floating-rubric-select"
        data-testid="floating-rubric-select"
        value={currentSectionId}
        onChange={(e) => handleJump(e.target.value)}
        className="min-w-0 flex-1 bg-[#23201D] text-[#F8F5EE] border border-[#474139] text-xs font-sans font-semibold px-2 py-1 max-w-[155px] sm:max-w-[240px] truncate focus:outline-none focus:border-[#D8B48A] cursor-pointer"
      >
        {rubrics.map((r) => (
          <option key={r.id} value={r.id}>
            {r.title}
          </option>
        ))}
        <option value="servicebox">{labels.serviceOptionLabel}</option>
        <option value="archiv">{archiveHeading}</option>
        <option value="impressum">{impressumHeading}</option>
      </select>

      <span className="h-4 w-px bg-[#474139] shrink-0" aria-hidden="true" />

      <a
        href="#servicebox"
        onClick={(e) => {
          e.preventDefault();
          handleJump('servicebox');
        }}
        data-testid="floating-service-link"
        aria-label={labels.serviceLinkAriaLabel}
        className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 text-xs font-sans font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
          isServiceActive
            ? 'text-[#D8B48A]'
            : 'text-[#F8F5EE] hover:text-[#D8B48A]'
        }`}
      >
        <LifeBuoy className="w-3.5 h-3.5 shrink-0 text-[#D8B48A]" aria-hidden="true" />
        <span>{labels.serviceLinkShort}</span>
      </a>

      <span className="h-4 w-px bg-[#474139] shrink-0" aria-hidden="true" />

      <button
        type="button"
        onClick={handleBackToTop}
        data-testid="floating-back-to-top"
        aria-label={labels.backToTopShort}
        className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 text-xs font-sans font-semibold text-[#F8F5EE] hover:text-[#D8B48A] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
      >
        <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{labels.backToTopShort}</span>
      </button>
    </nav>
  );
}
