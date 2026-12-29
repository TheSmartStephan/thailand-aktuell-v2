import type { LangCode } from '../data/types';

interface FlagIconProps {
  code: LangCode;
  className?: string;
}

/**
 * Crisp inline SVG flags so all 7 language choices render reliably on every OS
 * (including Windows where flag emoji characters render as raw two-letter codes).
 */
export function FlagIcon({ code, className = 'w-5 h-3.5' }: FlagIconProps) {
  switch (code) {
    case 'de':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="6.67" y="0" fill="#111111" />
          <rect width="30" height="6.67" y="6.67" fill="#DD0000" />
          <rect width="30" height="6.66" y="13.34" fill="#FFCE00" />
        </svg>
      );
    case 'th':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#A51931" />
          <rect width="30" height="13.33" y="3.33" fill="#F4F5F8" />
          <rect width="30" height="6.67" y="6.67" fill="#2D2A4A" />
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#012169" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="2" />
          <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.5" />
        </svg>
      );
    case 'ru':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="6.67" y="0" fill="#FFFFFF" />
          <rect width="30" height="6.67" y="6.67" fill="#0039A6" />
          <rect width="30" height="6.66" y="13.34" fill="#D52B1E" />
        </svg>
      );
    case 'zh':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#DE2910" />
          <polygon
            points="5.5,2.5 6.4,5.2 9.2,5.2 6.9,6.9 7.8,9.6 5.5,7.9 3.2,9.6 4.1,6.9 1.8,5.2 4.6,5.2"
            fill="#FFDE00"
          />
          <circle cx="11.2" cy="3.2" r="0.8" fill="#FFDE00" />
          <circle cx="12.8" cy="5.0" r="0.8" fill="#FFDE00" />
          <circle cx="12.8" cy="7.5" r="0.8" fill="#FFDE00" />
          <circle cx="11.2" cy="9.2" r="0.8" fill="#FFDE00" />
        </svg>
      );
    case 'fr':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="10" height="20" x="0" fill="#002395" />
          <rect width="10" height="20" x="10" fill="#FFFFFF" />
          <rect width="10" height="20" x="20" fill="#ED2939" />
        </svg>
      );
    case 'es':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="5" y="0" fill="#AA151B" />
          <rect width="30" height="10" y="5" fill="#F1BF00" />
          <rect width="30" height="5" y="15" fill="#AA151B" />
          <rect width="3" height="4" x="6.5" y="8" fill="#AA151B" opacity="0.85" />
        </svg>
      );
    case 'it':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="10" height="20" x="0" fill="#009246" />
          <rect width="10" height="20" x="10" fill="#FFFFFF" />
          <rect width="10" height="20" x="20" fill="#CE2B37" />
        </svg>
      );
  }
}
