import type { MarketRow } from '../data/marketWeather';
import type { LangCode } from '../data/types';

export type ReadingTheme = 'paper' | 'sepia' | 'dark';
export type ReadingFontSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ReadingPreferences {
  theme: ReadingTheme;
  fontSize: ReadingFontSize;
}

export const READING_PREFS_STORAGE_KEY = 'thailand_aktuell_reading_prefs_v1';

export const READING_FONT_SIZES: readonly ReadingFontSize[] = ['sm', 'md', 'lg', 'xl'];
export const READING_THEMES: readonly ReadingTheme[] = ['paper', 'sepia', 'dark'];

export const DEFAULT_READING_PREFS: ReadingPreferences = {
  theme: 'paper',
  fontSize: 'md',
};

export interface ReadingPrefsLabels {
  toolbarAriaLabel: string;
  fontSizeGroupLabel: string;
  decreaseFontLabel: string;
  increaseFontLabel: string;
  resetFontLabel: string;
  themeGroupLabel: string;
  themeLabels: Record<ReadingTheme, string>;
}

export const READING_PREFS_LABELS: Record<LangCode, ReadingPrefsLabels> = {
  de: {
    toolbarAriaLabel: 'Leseansicht anpassen',
    fontSizeGroupLabel: 'Schriftgröße',
    decreaseFontLabel: 'Schrift kleiner',
    increaseFontLabel: 'Schrift größer',
    resetFontLabel: 'Standardschriftgröße',
    themeGroupLabel: 'Farbmodus',
    themeLabels: { paper: 'Papier', sepia: 'Sepia', dark: 'Dunkel' },
  },
  th: {
    toolbarAriaLabel: 'ปรับรูปแบบการอ่าน',
    fontSizeGroupLabel: 'ขนาดตัวอักษร',
    decreaseFontLabel: 'ลดขนาดตัวอักษร',
    increaseFontLabel: 'เพิ่มขนาดตัวอักษร',
    resetFontLabel: 'ขนาดมาตรฐาน',
    themeGroupLabel: 'โหมดสี',
    themeLabels: { paper: 'กระดาษ', sepia: 'ซีเปีย', dark: 'มืด' },
  },
  en: {
    toolbarAriaLabel: 'Reading display preferences',
    fontSizeGroupLabel: 'Text size',
    decreaseFontLabel: 'Decrease text size',
    increaseFontLabel: 'Increase text size',
    resetFontLabel: 'Default text size',
    themeGroupLabel: 'Color theme',
    themeLabels: { paper: 'Paper', sepia: 'Sepia', dark: 'Dark' },
  },
  ru: {
    toolbarAriaLabel: 'Настройки чтения',
    fontSizeGroupLabel: 'Размер шрифта',
    decreaseFontLabel: 'Уменьшить шрифт',
    increaseFontLabel: 'Увеличить шрифт',
    resetFontLabel: 'Стандартный шрифт',
    themeGroupLabel: 'Тема оформления',
    themeLabels: { paper: 'Бумага', sepia: 'Сепия', dark: 'Тёмная' },
  },
  zh: {
    toolbarAriaLabel: '阅读显示设置',
    fontSizeGroupLabel: '字体大小',
    decreaseFontLabel: '缩小字体',
    increaseFontLabel: '放大字体',
    resetFontLabel: '默认字号',
    themeGroupLabel: '背景主题',
    themeLabels: { paper: '纸张', sepia: '护眼', dark: '深色' },
  },
  fr: {
    toolbarAriaLabel: 'Préférences de lecture',
    fontSizeGroupLabel: 'Taille du texte',
    decreaseFontLabel: 'Réduire la taille du texte',
    increaseFontLabel: 'Agrandir la taille du texte',
    resetFontLabel: 'Taille par défaut',
    themeGroupLabel: 'Mode couleur',
    themeLabels: { paper: 'Papier', sepia: 'Sépia', dark: 'Sombre' },
  },
  es: {
    toolbarAriaLabel: 'Preferencias de lectura',
    fontSizeGroupLabel: 'Tamaño de texto',
    decreaseFontLabel: 'Reducir tamaño de texto',
    increaseFontLabel: 'Aumentar tamaño de texto',
    resetFontLabel: 'Tamaño estándar',
    themeGroupLabel: 'Modo de color',
    themeLabels: { paper: 'Papel', sepia: 'Sepia', dark: 'Oscuro' },
  },
  it: {
    toolbarAriaLabel: 'Preferenze di lettura',
    fontSizeGroupLabel: 'Dimensione testo',
    decreaseFontLabel: 'Riduci dimensione testo',
    increaseFontLabel: 'Aumenta dimensione testo',
    resetFontLabel: 'Dimensione predefinita',
    themeGroupLabel: 'Tema colore',
    themeLabels: { paper: 'Carta', sepia: 'Seppia', dark: 'Scuro' },
  },
};

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export function isValidReadingTheme(val: unknown): val is ReadingTheme {
  return val === 'paper' || val === 'sepia' || val === 'dark';
}

export function isValidReadingFontSize(val: unknown): val is ReadingFontSize {
  return val === 'sm' || val === 'md' || val === 'lg' || val === 'xl';
}

export function parseReadingPrefs(raw: string | null | undefined): ReadingPreferences {
  if (!raw) return { ...DEFAULT_READING_PREFS };
  try {
    const parsed = JSON.parse(raw) as Partial<ReadingPreferences>;
    return {
      theme: isValidReadingTheme(parsed?.theme) ? parsed.theme : DEFAULT_READING_PREFS.theme,
      fontSize: isValidReadingFontSize(parsed?.fontSize) ? parsed.fontSize : DEFAULT_READING_PREFS.fontSize,
    };
  } catch {
    return { ...DEFAULT_READING_PREFS };
  }
}

export function loadReadingPrefs(storage?: StorageLike | null): ReadingPreferences {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (!store) return { ...DEFAULT_READING_PREFS };
  try {
    return parseReadingPrefs(store.getItem(READING_PREFS_STORAGE_KEY));
  } catch {
    return { ...DEFAULT_READING_PREFS };
  }
}

export function saveReadingPrefs(prefs: ReadingPreferences, storage?: StorageLike | null): ReadingPreferences {
  const clean: ReadingPreferences = {
    theme: isValidReadingTheme(prefs.theme) ? prefs.theme : DEFAULT_READING_PREFS.theme,
    fontSize: isValidReadingFontSize(prefs.fontSize) ? prefs.fontSize : DEFAULT_READING_PREFS.fontSize,
  };
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (store) {
    try {
      store.setItem(READING_PREFS_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore storage quota/privacy mode errors
    }
  }
  return clean;
}

export function stepFontSize(current: ReadingFontSize, delta: -1 | 1): ReadingFontSize {
  const idx = READING_FONT_SIZES.indexOf(current);
  const safeIdx = idx === -1 ? 1 : idx;
  const nextIdx = Math.max(0, Math.min(READING_FONT_SIZES.length - 1, safeIdx + delta));
  return READING_FONT_SIZES[nextIdx];
}

export function applyReadingPrefsToDocument(prefs: ReadingPreferences, root?: HTMLElement | null): void {
  const el = root ?? (typeof document !== 'undefined' ? document.documentElement : null);
  if (!el) return;
  el.setAttribute('data-reading-theme', prefs.theme);
  el.setAttribute('data-reading-size', prefs.fontSize);
}

// ============================================================================
// COMPACT BAHT CURRENCY CONVERTER (derived directly from THAI_MARKET_DATA.fx)
// ============================================================================

export type FxCurrencyCode = 'EUR' | 'USD' | 'CHF' | 'GBP' | 'CNY' | 'RUB';
export type ConversionDirection = 'to-thb' | 'from-thb';

export interface FxCurrencyRate {
  code: FxCurrencyCode;
  thbPerUnit: number;
  symbol: string;
}

const CURRENCY_SYMBOLS: Record<FxCurrencyCode, string> = {
  EUR: '€',
  USD: '$',
  CHF: 'CHF',
  GBP: '£',
  CNY: '¥',
  RUB: '₽',
};

const VALID_FX_CODES = new Set<string>(['EUR', 'USD', 'CHF', 'GBP', 'CNY', 'RUB']);

export interface ConverterUiLabels {
  heading: string;
  amountLabel: string;
  currencyLabel: string;
  swapAriaLabel: string;
  invalidAmountText: string;
  rateNote: (code: string, rateFormatted: string) => string;
}

export const CONVERTER_UI_LABELS: Record<LangCode, ConverterUiLabels> = {
  de: {
    heading: 'Baht-Währungsrechner',
    amountLabel: 'Betrag',
    currencyLabel: 'Währung',
    swapAriaLabel: 'Umrechnungsrichtung tauschen',
    invalidAmountText: 'Bitte gültigen Betrag eingeben',
    rateNote: (code, rate) => `Richtkurs: 1 ${code} = ${rate} ฿`,
  },
  th: {
    heading: 'เครื่องคำนวณเงินบาท',
    amountLabel: 'จำนวนเงิน',
    currencyLabel: 'สกุลเงิน',
    swapAriaLabel: 'สลับทิศทางการแปลงสกุลเงิน',
    invalidAmountText: 'กรุณากรอกจำนวนเงินที่ถูกต้อง',
    rateNote: (code, rate) => `อัตราอ้างอิง: 1 ${code} = ${rate} ฿`,
  },
  en: {
    heading: 'Baht Currency Converter',
    amountLabel: 'Amount',
    currencyLabel: 'Currency',
    swapAriaLabel: 'Swap conversion direction',
    invalidAmountText: 'Enter a valid amount',
    rateNote: (code, rate) => `Reference rate: 1 ${code} = ${rate} ฿`,
  },
  ru: {
    heading: 'Калькулятор бата (THB)',
    amountLabel: 'Сумма',
    currencyLabel: 'Валюта',
    swapAriaLabel: 'Поменять направление конвертации',
    invalidAmountText: 'Введите корректную сумму',
    rateNote: (code, rate) => `Ориентир: 1 ${code} = ${rate} ฿`,
  },
  zh: {
    heading: '泰铢汇率换算器',
    amountLabel: '金额',
    currencyLabel: '币种',
    swapAriaLabel: '切换换算方向',
    invalidAmountText: '请输入有效金额',
    rateNote: (code, rate) => `参考汇率：1 ${code} = ${rate} ฿`,
  },
  fr: {
    heading: 'Convertisseur de Baht',
    amountLabel: 'Montant',
    currencyLabel: 'Devise',
    swapAriaLabel: 'Inverser le sens de conversion',
    invalidAmountText: 'Veuillez saisir un montant valide',
    rateNote: (code, rate) => `Cours indicatif : 1 ${code} = ${rate} ฿`,
  },
  es: {
    heading: 'Conversor de Baht (THB)',
    amountLabel: 'Importe',
    currencyLabel: 'Divisa',
    swapAriaLabel: 'Invertir dirección de conversión',
    invalidAmountText: 'Introduce un importe válido',
    rateNote: (code, rate) => `Tipo orientativo: 1 ${code} = ${rate} ฿`,
  },
  it: {
    heading: 'Convertitore di Baht (THB)',
    amountLabel: 'Importo',
    currencyLabel: 'Valuta',
    swapAriaLabel: 'Inverti direzione di conversione',
    invalidAmountText: 'Inserisci un importo valido',
    rateNote: (code, rate) => `Cambio indicativo: 1 ${code} = ${rate} ฿`,
  },
};

export const NUMBER_LOCALES: Record<LangCode, string> = {
  de: 'de-DE',
  th: 'th-TH',
  en: 'en-US',
  ru: 'ru-RU',
  zh: 'zh-CN',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
};

export function getDefaultCurrencyForLang(lang: LangCode): FxCurrencyCode {
  switch (lang) {
    case 'en':
    case 'th':
      return 'USD';
    case 'ru':
      return 'RUB';
    case 'zh':
      return 'CNY';
    default:
      return 'EUR';
  }
}

/**
 * Extracts numeric THB exchange rates directly from THAI_MARKET_DATA.fx rows
 * so the converter is always 100% synchronized with the daily FX table.
 */
export function parseFxRatesFromMarketData(fxRows: readonly MarketRow[]): FxCurrencyRate[] {
  const rates: FxCurrencyRate[] = [];
  for (const row of fxRows) {
    const code = row.symbol.split('/')[0]?.trim().toUpperCase();
    if (!code || !VALID_FX_CODES.has(code)) continue;
    const numericStr = row.value
      .replace(/[^\d.,]/g, '')
      .replace(/\.(?=\d{3}(?:[,.]|$))/g, '')
      .replace(',', '.');
    const parsed = Number.parseFloat(numericStr);
    if (!Number.isFinite(parsed) || parsed <= 0) continue;
    const fxCode = code as FxCurrencyCode;
    rates.push({
      code: fxCode,
      thbPerUnit: parsed,
      symbol: CURRENCY_SYMBOLS[fxCode],
    });
  }
  return rates;
}

/**
 * Parses user-typed currency amounts supporting both European comma decimals (125,50)
 * and standard dot decimals (125.50). Rejects negative or non-numeric strings.
 */
export function parseUserAmount(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '');
  if (!cleaned) return null;
  // Normalize thousands/decimal separators safely
  let normalized = cleaned;
  const hasComma = normalized.includes(',');
  const hasDot = normalized.includes('.');
  if (hasComma && hasDot) {
    // Whichever appears last is the decimal separator
    if (normalized.lastIndexOf(',') > normalized.lastIndexOf('.')) {
      normalized = normalized.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = normalized.replace(/,/g, '');
    }
  } else if (hasComma) {
    normalized = normalized.replace(',', '.');
  }
  if (!/^\d+(?:\.\d+)?$/.test(normalized)) return null;
  const num = Number.parseFloat(normalized);
  if (!Number.isFinite(num) || num < 0 || num > 1_000_000_000) return null;
  return num;
}

export function formatCurrencyValue(value: number, lang: LangCode): string {
  try {
    return new Intl.NumberFormat(NUMBER_LOCALES[lang], {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return value.toFixed(2);
  }
}

export interface BahtConversionResult {
  inputAmount: number;
  outputAmount: number;
  fromCode: string;
  toCode: string;
  formattedOutput: string;
  rateFormatted: string;
}

export function convertBahtAmount(
  amount: number | null,
  currencyCode: FxCurrencyCode,
  direction: ConversionDirection,
  rates: readonly FxCurrencyRate[],
  lang: LangCode
): BahtConversionResult | null {
  if (amount === null || !Number.isFinite(amount) || amount < 0) return null;
  const rate = rates.find((r) => r.code === currencyCode);
  if (!rate || rate.thbPerUnit <= 0) return null;

  const outputAmount =
    direction === 'to-thb' ? amount * rate.thbPerUnit : amount / rate.thbPerUnit;

  const fromCode = direction === 'to-thb' ? rate.code : 'THB';
  const toCode = direction === 'to-thb' ? 'THB' : rate.code;
  const formattedNum = formatCurrencyValue(outputAmount, lang);
  const formattedOutput =
    direction === 'to-thb' ? `${formattedNum} ฿` : `${formattedNum} ${rate.code}`;

  return {
    inputAmount: amount,
    outputAmount,
    fromCode,
    toCode,
    formattedOutput,
    rateFormatted: formatCurrencyValue(rate.thbPerUnit, lang),
  };
}
