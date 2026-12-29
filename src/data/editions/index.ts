import type { LangCode, NewspaperEdition } from '../types';
import { EDITION_DE } from './de';
import { EDITION_TH } from './th';
import { EDITION_EN } from './en';
import { EDITION_RU } from './ru';
import { EDITION_ZH } from './zh';
import { EDITION_FR } from './fr';
import { EDITION_ES } from './es';
import { EDITION_IT } from './it';

/**
 * MANUELLE SPRACHAUSWAHL (im Quelltext leicht anpassbar):
 * Auf `null` belassen, damit jede HTML-Seite automatisch ihre Sprache über
 * `data-edition-lang` (z. B. de.html, th.html, en.html, it.html ...) erkennt.
 * Alternativ kann hier direkt 'de' | 'th' | 'en' | 'ru' | 'zh' | 'fr' | 'es' | 'it'
 * eingetragen werden, um eine Sprache manuell festzulegen.
 */
export const MANUAL_ACTIVE_LANG_OVERRIDE: LangCode | null = null;

export const EDITIONS: Record<LangCode, NewspaperEdition> = {
  de: EDITION_DE,
  th: EDITION_TH,
  en: EDITION_EN,
  ru: EDITION_RU,
  zh: EDITION_ZH,
  fr: EDITION_FR,
  es: EDITION_ES,
  it: EDITION_IT,
};

export function isValidLangCode(value: string | null | undefined): value is LangCode {
  return (
    value === 'de' ||
    value === 'th' ||
    value === 'en' ||
    value === 'ru' ||
    value === 'zh' ||
    value === 'fr' ||
    value === 'es' ||
    value === 'it'
  );
}

/**
 * Ermittelt die aktive Sprachausgabe in dieser Reihenfolge:
 * 1. Manueller Override im Quelltext (`MANUAL_ACTIVE_LANG_OVERRIDE`)
 * 2. URL-Query `?lang=xx` (für Vorschau/Tests)
 * 3. Pfadname der einzelnen HTML-Seite (`/en.html`, `/th.html`, `/de.html`, `/it.html`, ...)
 * 4. `data-edition-lang` Attribut auf `<html>` oder `#root`
 * 5. Fallback: `'de'` (deutsche Hauptausgabe)
 */
export function resolveActiveLang(options?: {
  pathname?: string;
  search?: string;
  docLangAttr?: string | null;
  override?: LangCode | null;
}): LangCode {
  const override = options?.override !== undefined ? options.override : MANUAL_ACTIVE_LANG_OVERRIDE;
  if (override && isValidLangCode(override)) {
    return override;
  }

  const search = options?.search ?? (typeof window !== 'undefined' ? window.location.search : '');
  if (search) {
    const params = new URLSearchParams(search);
    const qLang = params.get('lang')?.toLowerCase();
    if (isValidLangCode(qLang)) {
      return qLang;
    }
  }

  const pathname = (options?.pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '')).toLowerCase();
  const pathMatch = pathname.match(/\/(de|th|en|ru|zh|fr|es|it)(?:\.html)?\/?$/);
  if (pathMatch && isValidLangCode(pathMatch[1])) {
    return pathMatch[1];
  }

  const attr =
    options?.docLangAttr ??
    (typeof document !== 'undefined'
      ? document.documentElement.getAttribute('data-edition-lang') ||
        document.getElementById('root')?.getAttribute('data-edition-lang')
      : null);
  if (isValidLangCode(attr?.toLowerCase())) {
    return attr!.toLowerCase() as LangCode;
  }

  return 'de';
}
