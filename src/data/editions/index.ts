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

export const SUPPORTED_APP_LANGS: readonly LangCode[] = [
  'de',
  'th',
  'en',
  'ru',
  'zh',
  'fr',
  'es',
  'it',
] as const;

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
 * Normalisiert ein BCP-47-Sprachtag (z. B. "en-US", "zh-Hans-CN", "it_CH", "th-TH")
 * auf den primären Sprachcode — aber STRIKT nur, wenn er zu den 8 Sprachen der
 * Anwendung (`de`, `th`, `en`, `ru`, `zh`, `fr`, `es`, `it`) gehört.
 */
export function normalizeLanguageTagToSupportedLang(
  rawTag: string | null | undefined
): LangCode | null {
  if (typeof rawTag !== 'string') return null;
  const trimmed = rawTag.trim().toLowerCase();
  if (!trimmed) return null;
  const primary = trimmed.split(/[-_]/)[0];
  return isValidLangCode(primary) ? primary : null;
}

/**
 * Prüft die Browser-/Smartphone-Spracheinstellungen (`navigator.languages`, Fallback
 * `navigator.language`) in der vom Nutzer bevorzugten Reihenfolge und liefert die
 * erste passende Sprache aus den 8 unterstützten Anwendungssprachen — oder `null`,
 * falls keine der eingestellten Sprachen unterstützt wird.
 */
export function detectSupportedBrowserLang(
  navigatorLanguages?: readonly (string | null | undefined)[] | null,
  navigatorLanguage?: string | null
): LangCode | null {
  const candidates: Array<string | null | undefined> = [];
  if (navigatorLanguages && navigatorLanguages.length > 0) {
    for (let i = 0; i < navigatorLanguages.length; i += 1) {
      candidates.push(navigatorLanguages[i]);
    }
  }
  if (navigatorLanguage) {
    candidates.push(navigatorLanguage);
  }
  for (const tag of candidates) {
    const matched = normalizeLanguageTagToSupportedLang(tag);
    if (matched) {
      return matched;
    }
  }
  return null;
}

/**
 * Bestimmt die Zielsprache für Homepage-Einstiegsseiten (`ausgaben/index.html`,
 * `ausgaben/ausgabe-N/index.html`, `/`):
 * 1. Expliziter URL-Parameter `?lang=xx` (sofern gültige Anwendungssprache) hat immer Vorrang
 * 2. Erste passende Sprache aus den Browser-/Smartphone-Einstellungen (nur 8 App-Sprachen)
 * 3. Fallback: `'de'` (deutsche Hauptausgabe)
 */
export function resolveHomepageBrowserLang(options?: {
  search?: string;
  navigatorLanguages?: readonly (string | null | undefined)[] | null;
  navigatorLanguage?: string | null;
  fallback?: LangCode;
}): LangCode {
  const fallback: LangCode = options?.fallback && isValidLangCode(options.fallback) ? options.fallback : 'de';
  const search = options?.search ?? (typeof window !== 'undefined' ? window.location.search : '');
  if (search) {
    try {
      const params = new URLSearchParams(search);
      const explicit = normalizeLanguageTagToSupportedLang(params.get('lang'));
      if (explicit) {
        return explicit;
      }
    } catch {
      // ignore malformed query strings
    }
  }

  const navLanguages =
    options?.navigatorLanguages !== undefined
      ? options.navigatorLanguages
      : typeof navigator !== 'undefined' && Array.isArray(navigator.languages)
        ? navigator.languages
        : null;
  const navLanguage =
    options?.navigatorLanguage !== undefined
      ? options.navigatorLanguage
      : typeof navigator !== 'undefined'
        ? navigator.language
        : null;

  return detectSupportedBrowserLang(navLanguages, navLanguage) ?? fallback;
}

/**
 * Berechnet für die SPA-Startseite (`/` bzw. `/index.html`) das automatische
 * Sprach-Weiterleitungsziel (z. B. `/it.html`), wenn der Browser/das Smartphone
 * auf eine der 7 nicht-deutschen App-Sprachen eingestellt ist.
 *
 * Gibt `null` zurück (keine Weiterleitung), wenn:
 * - der Besucher bereits eine explizite Sprachseite (`/de.html`, `/en.html`, …) aufruft
 * - ein gültiger `?lang=xx`-Parameter gesetzt ist
 * - die erkannte Sprache `'de'` ist oder keine der 8 App-Sprachen passt (Fallback Deutsch)
 */
export function resolveSpaHomepageRedirectTarget(options: {
  pathname: string;
  search?: string;
  hash?: string;
  navigatorLanguages?: readonly (string | null | undefined)[] | null;
  navigatorLanguage?: string | null;
}): string | null {
  const pathname = (options.pathname || '/').trim();
  if (pathname !== '/' && pathname !== '/index.html') {
    return null;
  }

  const search = options.search ?? '';
  if (search) {
    try {
      const params = new URLSearchParams(search);
      const explicit = normalizeLanguageTagToSupportedLang(params.get('lang'));
      if (explicit) {
        return null;
      }
    } catch {
      // ignore malformed query strings
    }
  }

  const detected = detectSupportedBrowserLang(options.navigatorLanguages, options.navigatorLanguage);
  if (!detected || detected === 'de') {
    return null;
  }

  const hash = options.hash ?? '';
  return `/${detected}.html${search}${hash}`;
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
