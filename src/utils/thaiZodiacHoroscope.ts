import type { LangCode } from '../data/types';

export type ThaiZodiacId =
  | 'rat'
  | 'ox'
  | 'tiger'
  | 'rabbit'
  | 'naga'
  | 'snake'
  | 'horse'
  | 'goat'
  | 'monkey'
  | 'rooster'
  | 'dog'
  | 'pig';

export type ThaiElementId = 'water' | 'earth' | 'wood' | 'fire' | 'metal';

export interface ThaiZodiacReading {
  headline: string;
  forecast: string;
  love: string;
  work: string;
  wellbeing: string;
  luckyColor: string;
  direction: string;
}

export interface ThaiZodiacSign {
  id: ThaiZodiacId;
  order: number;
  thaiName: string;
  phonetic: string;
  element: ThaiElementId;
  sampleYears: readonly number[];
  luckyColorHex: string;
  luckyNumbers: readonly [string, string, string];
  compatibleWith: ThaiZodiacId;
  ratings: {
    love: 3 | 4 | 5;
    work: 3 | 4 | 5;
    wellbeing: 3 | 4 | 5;
  };
  names: Record<LangCode, string>;
  readings: Record<LangCode, ThaiZodiacReading>;
}

export interface ThaiHoroscopeUiLabels {
  heading: string;
  subtitle: string;
  issueDateBadge: string;
  birthYearLabel: string;
  birthYearPlaceholder: string;
  birthYearAction: string;
  birthYearResult: (year: number, signName: string) => string;
  birthYearError: string;
  elementLabel: string;
  yearsLabel: string;
  elements: Record<ThaiElementId, string>;
  pillars: {
    love: string;
    work: string;
    wellbeing: string;
  };
  auspiciousHeading: string;
  luckyColorLabel: string;
  luckyNumbersLabel: string;
  directionLabel: string;
  compatibleLabel: string;
  disclaimer: string;
}

export const THAI_ZODIAC_STORAGE_KEY = 'thailand_aktuell_zodiac_sign_v1';
export const DEFAULT_ZODIAC_SIGN: ThaiZodiacId = 'horse'; // 2026 = Year of the Horse (ปีมะเมีย)
export const MIN_ZODIAC_YEAR = 1924;
export const MAX_ZODIAC_YEAR = 2036;

export const THAI_ZODIAC_ORDER: readonly ThaiZodiacId[] = [
  'rat',
  'ox',
  'tiger',
  'rabbit',
  'naga',
  'snake',
  'horse',
  'goat',
  'monkey',
  'rooster',
  'dog',
  'pig',
] as const;

export function isValidThaiZodiacId(value: unknown): value is ThaiZodiacId {
  return typeof value === 'string' && (THAI_ZODIAC_ORDER as readonly string[]).includes(value);
}

/**
 * Resolves a Gregorian birth year (1924–2036) to its traditional Thai 12-year animal cycle (Pi Naksat).
 * Standard cycle anchor: 1924 = Rat (ปีชวด), 1988 = Naga (ปีมะโรง), 2026 = Horse (ปีมะเมีย).
 */
export function resolveThaiZodiacByYear(yearInput: number | string): ThaiZodiacId | null {
  const parsed =
    typeof yearInput === 'number'
      ? yearInput
      : typeof yearInput === 'string' && /^\s*\d{4}\s*$/.test(yearInput)
        ? Number(yearInput.trim())
        : NaN;
  if (!Number.isInteger(parsed) || parsed < MIN_ZODIAC_YEAR || parsed > MAX_ZODIAC_YEAR) {
    return null;
  }
  const idx = (((parsed - 4) % 12) + 12) % 12;
  return THAI_ZODIAC_ORDER[idx] ?? null;
}

export function loadSavedZodiacSign(
  storage?: Pick<Storage, 'getItem'> | null
): ThaiZodiacId {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (!target) return DEFAULT_ZODIAC_SIGN;
  try {
    const raw = target.getItem(THAI_ZODIAC_STORAGE_KEY);
    return isValidThaiZodiacId(raw) ? raw : DEFAULT_ZODIAC_SIGN;
  } catch {
    return DEFAULT_ZODIAC_SIGN;
  }
}

export function saveZodiacSign(
  signId: ThaiZodiacId,
  storage?: Pick<Storage, 'setItem'> | null
): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (!target) return;
  try {
    target.setItem(THAI_ZODIAC_STORAGE_KEY, signId);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

/**
 * Crisp engraved broadsheet-ink SVG glyphs for all 12 Thai zodiac animals (zero external assets).
 */
const ZODIAC_SVG_PATHS: Record<ThaiZodiacId, string> = {
  rat: '<circle cx="10.5" cy="9" r="3" /><circle cx="17.5" cy="9" r="3" /><path d="M9 14c0-3 2.5-5 5-5s5 2 5 5c0 3.2-2.2 5.5-5 6-2.8-.5-5-2.8-5-6Z" /><path d="M7 15.5h2.5M18.5 15.5H21M12.2 14h.2M15.6 14h.2M13.5 17h1" /><path d="M18.5 18.5c2.2 0 3.5 1.2 3.5 2.5" />',
  ox: '<path d="M5 7c.5 3 2.8 4.2 5 4.2h8c2.2 0 4.5-1.2 5-4.2" /><path d="M8.5 11.2 9.5 19c.3 1.5 2 2.5 4.5 2.5s4.2-1 4.5-2.5l1-7.8" /><path d="M11.5 14.5h.2M16.3 14.5h.2M12 18.2h4" />',
  tiger: '<path d="M8 9.5 6.5 6.5 10 8M20 9.5l1.5-3L18 8" /><circle cx="14" cy="14" r="6.5" /><path d="M14 7.5v2.6M11.5 8.5l.8 2M16.5 8.5l-.8 2M11.5 13.5h.2M16.3 13.5h.2M12.5 16.8c.8.8 2.2.8 3 0" />',
  rabbit: '<path d="M10.5 11V5.2c0-1.2 1.8-1.2 2 0l.7 5.5M17.5 11V5.2c0-1.2-1.8-1.2-2 0l-.7 5.5" /><ellipse cx="14" cy="16" rx="5.5" ry="4.8" /><path d="M11.8 15.2h.2M16 15.2h.2M13.5 17.5h1" />',
  naga: '<path d="M7 19c2-2.2 4.5-2.2 6.5 0s4.5 2.2 6.5 0" /><path d="M9.5 14.5c0-3.5 2.2-6 4.5-7.5 2.3 1.5 4.5 4 4.5 7.5 0 2.2-1.8 3.5-4.5 3.5s-4.5-1.3-4.5-3.5Z" /><path d="M14 7V4.5M11.5 8.5 10 6.5M16.5 8.5 18 6.5M12.2 13.2h.2M15.6 13.2h.2" />',
  snake: '<path d="M8 18.5c0-2.5 2.2-3.5 6-3.5s6-1 6-3.5S17.5 8 14 8c-2.8 0-4.8 1.2-4.8 3" /><circle cx="9.2" cy="11.2" r="1.6" /><path d="M7.5 11.2 5.2 10.2M7.5 11.2 5.2 12.4M11 20.5c2 .8 4.5.8 6.5-.5" />',
  horse: '<path d="M9 20.5 10.5 12l2.5-5.5 3 2 3.5 3.5-1.5 2.5-3-1-.5 7" /><path d="M13 6.5V4.5M11 9.5 8.5 8.5M10 12.5 7.8 12" /><path d="M15.2 10.3h.2" />',
  goat: '<path d="M11 9.2c-1.8-2.6-4.2-2.6-5-1M17 9.2c1.8-2.6 4.2-2.6 5-1" /><path d="M9.5 10.5h9l-1.5 7.5-3 2.8-3-2.8-1.5-7.5Z" /><path d="M12 13.5h.2M15.8 13.5h.2M14 20.8v1.7" />',
  monkey: '<circle cx="7.5" cy="13.5" r="2.2" /><circle cx="20.5" cy="13.5" r="2.2" /><circle cx="14" cy="13.5" r="5.8" /><path d="M11.5 12.2h.2M16.3 12.2h.2M11.5 15.8c1.4 1.3 3.6 1.3 5 0" />',
  rooster: '<path d="M11.5 7.5c0-1.6 1.2-2.5 2.5-1.8.8-1.2 2.5-.8 2.5.8" /><path d="M10 13.5c0-3 1.8-5.5 4.5-5.5 2.5 0 4 2 4 4.5 0 4-2.5 7-6 7.5-2.5-.3-4.5-2-4.5-4.5 0-1 .7-2 2-2Z" /><path d="M18.5 11.5 21 12.5l-2.5 1.2M15.2 11h.2" />',
  dog: '<path d="M8.5 11.5 6.5 16l2.5.5M19.5 11.5l2 4.5-2.5.5" /><rect x="9" y="8.5" width="10" height="11" rx="4.2" /><path d="M12 12.8h.2M15.8 12.8h.2M13.2 15.8h1.6M14 15.8v1.8" />',
  pig: '<path d="M8.5 9.5 7 6.8l3.2 1.2M19.5 9.5l1.5-2.7-3.2 1.2" /><circle cx="14" cy="14" r="6.2" /><ellipse cx="14" cy="15.5" rx="2.8" ry="1.9" /><path d="M13 15.5h.2M14.8 15.5h.2M11.5 12h.2M16.3 12h.2" />',
};

export function renderThaiZodiacSvg(signId: ThaiZodiacId, size = 26): string {
  const inner = ZODIAC_SVG_PATHS[signId] ?? ZODIAC_SVG_PATHS.horse;
  return `<svg viewBox="0 0 28 28" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

export const THAI_HOROSCOPE_UI_LABELS: Record<LangCode, ThaiHoroscopeUiLabels> = {
  de: {
    heading: 'Thailändisches Tageshoroskop · Pi Naksat (ปีนักษัตร)',
    subtitle: 'Klassischer 12-Jahres-Tierkreis nach thailändischer Horasasat-Tradition — Ausgabe Nr. 19',
    issueDateBadge: '31. Dezember 2026',
    birthYearLabel: 'Geburtsjahr finden',
    birthYearPlaceholder: 'z. B. 1988',
    birthYearAction: 'Zeichen finden',
    birthYearResult: (y, s) => `Jahrgang ${y}: ${s}`,
    birthYearError: 'Bitte ein gültiges Geburtsjahr zwischen 1924 und 2036 eingeben.',
    elementLabel: 'Element',
    yearsLabel: 'Jahrgänge',
    elements: {
      water: 'Wasser (Nam)',
      earth: 'Erde (Din)',
      wood: 'Holz (Mai)',
      fire: 'Feuer (Fai)',
      metal: 'Metall (Thong)',
    },
    pillars: {
      love: 'Liebe & Harmonie',
      work: 'Beruf & Baht',
      wellbeing: 'Reise & Wohlbefinden',
    },
    auspiciousHeading: 'Glückszeichen des Tages',
    luckyColorLabel: 'Glücksfarbe (Si Mongkhon)',
    luckyNumbersLabel: 'Glückszahlen (Lek Ded)',
    directionLabel: 'Günstige Richtung',
    compatibleLabel: 'Harmoniert heute mit',
    disclaimer:
      'Traditionelle thailändische Tierkreis-Unterhaltung nach Pi Naksat — ohne Gewähr für Lotterielose, Börsenkurse oder Herzensentscheidungen.',
  },
  th: {
    heading: 'ดวงรายวันตามปีนักษัตรไทย (โหราศาสตร์ไทย)',
    subtitle: 'พยากรณ์ 12 นักษัตรประจำวันพฤหัสบดีที่ 31 ธันวาคม 2026 — ฉบับที่ 19',
    issueDateBadge: '31 ธันวาคม 2026',
    birthYearLabel: 'ค้นหาปีนักษัตรจากปีเกิด (ค.ศ.)',
    birthYearPlaceholder: 'เช่น 1988',
    birthYearAction: 'ค้นหา',
    birthYearResult: (y, s) => `ปีเกิด ค.ศ. ${y}: ${s}`,
    birthYearError: 'กรุณากรอกปี ค.ศ. ระหว่าง 1924 ถึง 2036',
    elementLabel: 'ธาตุประจำปี',
    yearsLabel: 'ปี ค.ศ.',
    elements: {
      water: 'ธาตุน้ำ',
      earth: 'ธาตุดิน',
      wood: 'ธาตุไม้',
      fire: 'ธาตุไฟ',
      metal: 'ธาตุทอง',
    },
    pillars: {
      love: 'ความรักและความสัมพันธ์',
      work: 'การงานและการเงิน',
      wellbeing: 'การเดินทางและสุขภาพ',
    },
    auspiciousHeading: 'มงคลประจำวัน',
    luckyColorLabel: 'สีมงคล',
    luckyNumbersLabel: 'เลขนำโชค',
    directionLabel: 'ทิศมงคล',
    compatibleLabel: 'ปีนักษัตรสมพงศ์วันนี้',
    disclaimer:
      'คำพยากรณ์ตามตำราปีนักษัตรไทยเพื่อความบันเทิงและกำลังใจประจำวัน โปรดใช้วิจารณญาณในการตัดสินใจ',
  },
  en: {
    heading: 'Thai Zodiac Daily Horoscope · Pi Naksat (ปีนักษัตร)',
    subtitle: 'Traditional 12-year Thai Horasasat almanac — Issue No. 19',
    issueDateBadge: '31 December 2026',
    birthYearLabel: 'Find by birth year',
    birthYearPlaceholder: 'e.g. 1988',
    birthYearAction: 'Find sign',
    birthYearResult: (y, s) => `Born ${y}: ${s}`,
    birthYearError: 'Please enter a valid birth year between 1924 and 2036.',
    elementLabel: 'Element',
    yearsLabel: 'Birth years',
    elements: {
      water: 'Water (Nam)',
      earth: 'Earth (Din)',
      wood: 'Wood (Mai)',
      fire: 'Fire (Fai)',
      metal: 'Metal (Thong)',
    },
    pillars: {
      love: 'Love & Harmony',
      work: 'Work & Baht',
      wellbeing: 'Travel & Wellbeing',
    },
    auspiciousHeading: 'Daily Auspicious Almanac',
    luckyColorLabel: 'Lucky color (Si Mongkhon)',
    luckyNumbersLabel: 'Lucky numbers (Lek Ded)',
    directionLabel: 'Auspicious direction',
    compatibleLabel: 'Best match today',
    disclaimer:
      'Editorial daily forecast inspired by traditional Thai Pi Naksat astrology — for lighthearted reading rather than financial or lottery advice.',
  },
  ru: {
    heading: 'Тайский гороскоп дня · Пи Наксат (ปีนักษัตร)',
    subtitle: 'Традиционный 12-летний тайский календарь на 31 декабря 2026 — Выпуск № 19',
    issueDateBadge: '31 декабря 2026',
    birthYearLabel: 'Найти по году рождения',
    birthYearPlaceholder: 'напр. 1988',
    birthYearAction: 'Найти знак',
    birthYearResult: (y, s) => `Год ${y}: ${s}`,
    birthYearError: 'Введите корректный год рождения от 1924 до 2036.',
    elementLabel: 'Стихия',
    yearsLabel: 'Годы рождения',
    elements: {
      water: 'Вода (Нам)',
      earth: 'Земля (Дин)',
      wood: 'Дерево (Май)',
      fire: 'Огонь (Фай)',
      metal: 'Металл (Тхонг)',
    },
    pillars: {
      love: 'Любовь и гармония',
      work: 'Дела и финансы',
      wellbeing: 'Дорога и самочувствие',
    },
    auspiciousHeading: 'Благоприятные знаки дня',
    luckyColorLabel: 'Счастливый цвет',
    luckyNumbersLabel: 'Счастливые числа',
    directionLabel: 'Удачное направление',
    compatibleLabel: 'Лучшая совместимость',
    disclaimer:
      'Редакционный гороскоп по мотивам тайской астрологии Пи Наксат — для вдохновения и лёгкого чтения.',
  },
  zh: {
    heading: '泰国十二生肖每日运势 · Pi Naksat (ปีนักษัตร)',
    subtitle: '传统泰式历法运势指南 · 2026年12月31日 — 第19期',
    issueDateBadge: '2026年12月31日',
    birthYearLabel: '按出生年份查询',
    birthYearPlaceholder: '例如 1988',
    birthYearAction: '查询生肖',
    birthYearResult: (y, s) => `${y}年出生：${s}`,
    birthYearError: '请输入 1924 至 2036 之间的有效出生年份。',
    elementLabel: '五行属性',
    yearsLabel: '对应年份',
    elements: {
      water: '水行',
      earth: '土行',
      wood: '木行',
      fire: '火行',
      metal: '金行',
    },
    pillars: {
      love: '情感与人际',
      work: '事业与财运',
      wellbeing: '出行与身心',
    },
    auspiciousHeading: '今日开运指南',
    luckyColorLabel: '幸运色（泰式吉色）',
    luckyNumbersLabel: '幸运数字',
    directionLabel: '吉利方位',
    compatibleLabel: '今日贵人生肖',
    disclaimer:
      '本栏目依据泰国传统生肖历法编写，仅供日常文化参考与轻松阅读。',
  },
  fr: {
    heading: 'Horoscope thaïlandais du jour · Pi Naksat (ปีนักษัตร)',
    subtitle: 'Almanach traditionnel des 12 signes thaïlandais — Édition n° 19',
    issueDateBadge: '31 décembre 2026',
    birthYearLabel: 'Trouver par année de naissance',
    birthYearPlaceholder: 'ex. 1988',
    birthYearAction: 'Trouver',
    birthYearResult: (y, s) => `Né(e) en ${y} : ${s}`,
    birthYearError: 'Veuillez saisir une année comprise entre 1924 et 2036.',
    elementLabel: 'Élément',
    yearsLabel: 'Années',
    elements: {
      water: 'Eau (Nam)',
      earth: 'Terre (Din)',
      wood: 'Bois (Mai)',
      fire: 'Feu (Fai)',
      metal: 'Métal (Thong)',
    },
    pillars: {
      love: 'Amour & harmonie',
      work: 'Travail & finances',
      wellbeing: 'Voyage & bien-être',
    },
    auspiciousHeading: 'Signes favorables du jour',
    luckyColorLabel: 'Couleur porte-bonheur',
    luckyNumbersLabel: 'Chiffres chanceux',
    directionLabel: 'Direction favorable',
    compatibleLabel: 'Belle entente avec',
    disclaimer:
      'Rubrique culturelle inspirée de l’astrologie thaïlandaise Pi Naksat — à lire avec le sourire et sans garantie financière.',
  },
  es: {
    heading: 'Horóscopo tailandés del día · Pi Naksat (ปีนักษัตร)',
    subtitle: 'Almanaque tradicional de los 12 signos tailandeses — Edición n.º 19',
    issueDateBadge: '31 de diciembre de 2026',
    birthYearLabel: 'Buscar por año de nacimiento',
    birthYearPlaceholder: 'ej. 1988',
    birthYearAction: 'Buscar signo',
    birthYearResult: (y, s) => `Año ${y}: ${s}`,
    birthYearError: 'Introduce un año de nacimiento válido entre 1924 y 2036.',
    elementLabel: 'Elemento',
    yearsLabel: 'Años',
    elements: {
      water: 'Agua (Nam)',
      earth: 'Tierra (Din)',
      wood: 'Madera (Mai)',
      fire: 'Fuego (Fai)',
      metal: 'Metal (Thong)',
    },
    pillars: {
      love: 'Amor y armonía',
      work: 'Trabajo y finanzas',
      wellbeing: 'Viaje y bienestar',
    },
    auspiciousHeading: 'Claves auspiciosas de hoy',
    luckyColorLabel: 'Color de la suerte',
    luckyNumbersLabel: 'Números de la suerte',
    directionLabel: 'Dirección favorable',
    compatibleLabel: 'Mejor afinidad hoy',
    disclaimer:
      'Pronóstico editorial inspirado en la tradición tailandesa Pi Naksat — pensado para el entretenimiento diario.',
  },
  it: {
    heading: 'Oroscopo thailandese del giorno · Pi Naksat (ปีนักษัตร)',
    subtitle: 'Almanacco tradizionale dei 12 segni thailandesi — Edizione n. 19',
    issueDateBadge: '31 dicembre 2026',
    birthYearLabel: 'Trova per anno di nascita',
    birthYearPlaceholder: 'es. 1988',
    birthYearAction: 'Trova segno',
    birthYearResult: (y, s) => `Anno ${y}: ${s}`,
    birthYearError: 'Inserisci un anno di nascita valido compreso tra il 1924 e il 2036.',
    elementLabel: 'Elemento',
    yearsLabel: 'Anni',
    elements: {
      water: 'Acqua (Nam)',
      earth: 'Terra (Din)',
      wood: 'Legno (Mai)',
      fire: 'Fuoco (Fai)',
      metal: 'Metallo (Thong)',
    },
    pillars: {
      love: 'Amore e armonia',
      work: 'Lavoro e finanze',
      wellbeing: 'Viaggi e benessere',
    },
    auspiciousHeading: 'Segni propizi di oggi',
    luckyColorLabel: 'Colore portafortuna',
    luckyNumbersLabel: 'Numeri fortunati',
    directionLabel: 'Direzione propizia',
    compatibleLabel: 'Intesa migliore oggi',
    disclaimer:
      'Rubrica editoriale ispirata alla tradizione astrologica thailandese Pi Naksat — pensata per una lettura leggera e culturale.',
  },
};

export const THAI_ZODIAC_SIGNS: readonly ThaiZodiacSign[] = [
  {
    id: 'rat',
    order: 1,
    thaiName: 'ปีชวด',
    phonetic: 'Chuat',
    element: 'water',
    sampleYears: [1960, 1972, 1984, 1996, 2008, 2020],
    luckyColorHex: '#1D5E7A',
    luckyNumbers: ['09', '19', '62'],
    compatibleWith: 'naga',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Ratte', th: 'ปีชวด (หนู)', en: 'Rat', ru: 'Крыса', zh: '鼠', fr: 'Rat', es: 'Rata', it: 'Topo' },
    readings: {
      de: {
        headline: 'Funkelnder Jahreswechsel mit feinem Gespür',
        forecast: 'An diesem Silvestertag glänzen Sie als perfekter Gastgeber und kühler Stratege zugleich. Während rundum die Countdowns starten, treffen Sie genau die richtigen Menschen für einen vielversprechenden Start in 2027.',
        love: 'Ein ehrlicher Wunsch um Mitternacht bringt zwei Herzen spürbar näher.',
        work: 'Gutes Händchen für kluge Sparpläne — ganz wie Korats berühmtes Sparschwein.',
        wellbeing: 'In Bangkok Maske nicht vergessen und zwischen den Feiern genug Wasser trinken.',
        luckyColor: 'Saphirblau',
        direction: 'Norden',
      },
      th: {
        headline: 'ส่งท้ายปีอย่างเฉิดฉายด้วยสัญชาตญาณอันเฉียบคม',
        forecast: 'วันสิ้นปีนี้คุณโดดเด่นทั้งในบทบาทเจ้าบ้านที่อบอุ่นและนักวางแผนที่ชาญฉลาด ท่ามกลางบรรยากาศเคาท์ดาวน์ คุณจะได้พบปะผู้คนที่ช่วยเปิดโอกาสดีๆ สู่ปี 2027',
        love: 'คำอธิษฐานจากใจตอนเที่ยงคืนช่วยเชื่อมสองหัวใจให้ใกล้ชิดกว่าเดิม',
        work: 'ดวงการออมและการวางแผนการเงินเปิดกว้างสำหรับต้นปีหน้า',
        wellbeing: 'อย่าลืมพกหน้ากากกันฝุ่นในเมืองใหญ่และดื่มน้ำให้เพียงพอตลอดคืน',
        luckyColor: 'น้ำเงินไพลิน',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Sparkling New Year’s Eve with sharp intuition',
        forecast: 'This Silvester Thursday casts you as both gracious host and quiet strategist. Amid the midnight countdowns, you cross paths with exactly the right people to kick off 2027 on a high note.',
        love: 'One candid wish at midnight draws two hearts noticeably closer.',
        work: 'Sharp instincts for smart savings — worthy of Korat’s viral piggy bank.',
        wellbeing: 'Pack a PM2.5 mask in Bangkok and pace yourself with plenty of water tonight.',
        luckyColor: 'Sapphire Blue',
        direction: 'North',
      },
      ru: {
        headline: 'Яркая новогодняя ночь с точным чутьём',
        forecast: 'В этот праздничный четверг вы блестяще сочетаете радушие и ясный расчёт. Среди огней обратного отсчёта вас ждёт встреча, открывающая удачный старт 2027 года.',
        love: 'Искреннее желание в полночь заметно сблизит два сердца.',
        work: 'Отличный настрой для умных накоплений и финансовых целей на январь.',
        wellbeing: 'В Бангкоке возьмите маску от смога и пейте больше воды между тостами.',
        luckyColor: 'Сапфирово-синий',
        direction: 'Север',
      },
      zh: {
        headline: '跨年灵光闪耀，贵人缘悄然升温',
        forecast: '这个除夕周四，你既是从容周到的东道主，又是眼光精准的规划者。在倒数欢呼声中，你将邂逅助推2027年顺风开局的关键伙伴。',
        love: '零点钟声敲响时的一句真心祝福，让彼此距离悄然拉近。',
        work: '理财直觉敏锐，适合立下新年稳健储蓄计划。',
        wellbeing: '在曼谷跨年记得佩戴防霾口罩，欢聚之余多补充水分。',
        luckyColor: '宝石蓝',
        direction: '正北方',
      },
      fr: {
        headline: 'Réveillon étincelant et flair imparable',
        forecast: 'En ce jeudi de Saint-Sylvestre, vous brillez autant par votre sens de l’accueil que par votre lucidité. Au cœur du compte à rebours, les bonnes rencontres préparent un superbe début 2027.',
        love: 'Un vœu sincère à minuit rapproche deux cœurs en douceur.',
        work: 'Excellent instinct pour vos projets d’épargne de la nouvelle année.',
        wellbeing: 'Pensez au masque anti-PM2.5 à Bangkok et hydratez-vous bien toute la soirée.',
        luckyColor: 'Bleu saphir',
        direction: 'Nord',
      },
      es: {
        headline: 'Nochevieja chispeante con gran intuición',
        forecast: 'Este jueves de fin de año destacas como anfitrión impecable y estratega sereno. Entre fuegos artificiales cruzarás camino con personas clave para abrir 2027 con buen pie.',
        love: 'Un deseo sincero a medianoche acerca hoy dos corazones.',
        work: 'Buen pulso para organizar tus metas de ahorro del nuevo año.',
        wellbeing: 'En Bangkok lleva mascarilla PM2.5 y mantente bien hidratado durante la fiesta.',
        luckyColor: 'Azul zafiro',
        direction: 'Norte',
      },
      it: {
        headline: 'San Silvestro scintillante e intuito fine',
        forecast: 'Questo giovedì di fine anno ti vede padrone di casa impeccabile e mente lucida. Tra i conti alla rovescia incontrerai le persone giuste per inaugurare al meglio il 2027.',
        love: 'Un desiderio sincero a mezzanotte avvicina subito due cuori.',
        work: 'Ottimo fiuto per impostare risparmi e obiettivi finanziari del nuovo anno.',
        wellbeing: 'A Bangkok non dimenticare la mascherina PM2.5 e bevi acqua tra un brindisi e l’altro.',
        luckyColor: 'Blu zaffiro',
        direction: 'Nord',
      },
    },
  },
  {
    id: 'ox',
    order: 2,
    thaiName: 'ปีฉลู',
    phonetic: 'Chalu',
    element: 'earth',
    sampleYears: [1961, 1973, 1985, 1997, 2009, 2021],
    luckyColorHex: '#7B5427',
    luckyNumbers: ['12', '27', '84'],
    compatibleWith: 'rooster',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Büffel', th: 'ปีฉลู (วัว)', en: 'Ox', ru: 'Бык', zh: '牛', fr: 'Buffle', es: 'Buey', it: 'Bue' },
    readings: {
      de: {
        headline: 'Felsenfeste Ruhe mitten im Countdown-Trubel',
        forecast: 'Ob Fährstau in Trat oder volle BTS-Bahnsteige in Siam: Ihre Gelassenheit wirkt heute ansteckend. Wer mit Ihnen ins Jahr 2027 feiert, fühlt sich sofort geborgen — und Ihr beständiger Kurs trägt bald reiche Früchte.',
        love: 'Verlässlichkeit und ein warmes Lächeln sprechen lauter als jedes Feuerwerk.',
        work: 'Rückblick auf 2026 mit Stolz: Ihre solide Basis trägt Sie sicher durch den Januar.',
        wellbeing: 'Starke Kondition bis nach Mitternacht — gönnen Sie sich ein Festmahl.',
        luckyColor: 'Bernsteinbraun',
        direction: 'Südosten',
      },
      th: {
        headline: 'ความมั่นคงสงบนิ่งท่ามกลางสีสันคืนเคาท์ดาวน์',
        forecast: 'ไม่ว่าจะคิวเฟอร์รี่หรือสถานีรถไฟฟ้าที่คึกคัก ความใจเย็นของคุณช่วยสร้างบรรยากาศสบายใจให้คนรอบข้าง ใครที่ได้ฉลองข้ามปีร่วมกับคุณจะรู้สึกอบอุ่นเป็นพิเศษ',
        love: 'ความสม่ำเสมอและรอยยิ้มจริงใจมีพลังยิ่งกว่าดอกไม้ไฟใดๆ',
        work: 'มองย้อนปี 2026 ได้อย่างภาคภูมิ รากฐานที่สร้างไว้จะออกดอกผลในมกราคม',
        wellbeing: 'พลังกายสมบูรณ์พร้อมฉลองข้ามคืน อิ่มอร่อยกับมื้อพิเศษได้เต็มที่',
        luckyColor: 'น้ำตาลอำพัน',
        direction: 'ตะวันออกเฉียงใต้',
      },
      en: {
        headline: 'Steadfast calm amid the midnight countdown',
        forecast: 'Whether facing Trat ferry queues or packed Siam BTS platforms, your poise calms everyone around you. Those ringing in 2027 by your side feel genuinely anchored — and your steady course pays off handsomely.',
        love: 'Quiet dependability and a warm smile outshine any midnight fireworks.',
        work: 'Look back on 2026 with pride: your solid groundwork carries January smoothly.',
        wellbeing: 'Great stamina well past midnight — savor a celebratory dinner tonight.',
        luckyColor: 'Amber Brown',
        direction: 'Southeast',
      },
      ru: {
        headline: 'Спокойная опора посреди праздничной суеты',
        forecast: 'Даже в новогодних пробках и у полных станций BTS ваше спокойствие заряжает всех вокруг. Рядом с вами встречать 2027 год уютно и надёжно, а терпение скоро щедро окупится.',
        love: 'Верность и тёплая улыбка сегодня ярче любого салюта.',
        work: 'Прочная база 2026 года гарантирует уверенный старт января.',
        wellbeing: 'Отличная выносливость до самой ночи — порадуйте себя праздничным ужином.',
        luckyColor: 'Янтарно-коричневый',
        direction: 'Юго-восток',
      },
      zh: {
        headline: '稳若磐石，跨年喧嚣中自有从容气度',
        forecast: '无论是码头车龙还是轻轨人潮，你的淡定从容总能安抚同行者。与你共迎2027年令人倍感安心，过去一年的踏实耕耘即将迎来丰硕回报。',
        love: '踏实陪伴与温暖笑意，比零点烟花更动人心弦。',
        work: '回望2026满怀底气，稳固根基将助你顺利开启一月新篇。',
        wellbeing: '精力充沛足以尽兴守岁，不妨畅享一顿丰盛团圆宴。',
        luckyColor: '琥珀棕',
        direction: '东南方',
      },
      fr: {
        headline: 'Sérénité inébranlable au cœur du réveillon',
        forecast: 'Dans l’effervescence des quais ou des stations BTS, votre calme rassure tout votre entourage. Fêter 2027 à vos côtés procure une vraie douceur — et votre constance portera bientôt ses fruits.',
        love: 'Votre présence fiable et chaleureuse brille plus que tous les feux d’artifice.',
        work: 'Regardez 2026 avec fierté : vos bases solides portent déjà janvier.',
        wellbeing: 'Belle endurance jusqu’après minuit : savourez pleinement votre repas festif.',
        luckyColor: 'Brun ambré',
        direction: 'Sud-Est',
      },
      es: {
        headline: 'Calma firme en medio del bullicio festivo',
        forecast: 'Entre ferris llenos o andenes concurridos del BTS, tu temple contagia tranquilidad. Quienes brindan contigo por 2027 se sienten arropados, y tu constancia pronto dará frutos.',
        love: 'Tu cercanía leal y sonrisa cálida brillan más que cualquier castillo de fuegos.',
        work: 'Despide 2026 con orgullo: tu base sólida asegura un gran arranque de enero.',
        wellbeing: 'Buena resistencia hasta la madrugada; disfruta de una cena especial.',
        luckyColor: 'Marrón ámbar',
        direction: 'Sureste',
      },
      it: {
        headline: 'Calma incrollabile nel cuore del Countdown',
        forecast: 'Tra code ai traghetti o banchine BTS gremite, la tua serenità tranquillizza chiunque ti stia accanto. Brindare al 2027 con te infonde fiducia e la tua costanza sta per dare frutti.',
        love: 'Affidabilità e un sorriso sincero valgono più di mille fuochi d’artificio.',
        work: 'Guarda al 2026 con orgoglio: le basi solide ti accompagnano bene a gennaio.',
        wellbeing: 'Ottima tenuta ben oltre la mezzanotte: goditi una cena di festa.',
        luckyColor: 'Marrone ambra',
        direction: 'Sud-Est',
      },
    },
  },
  {
    id: 'tiger',
    order: 3,
    thaiName: 'ปีขาล',
    phonetic: 'Khan',
    element: 'wood',
    sampleYears: [1962, 1974, 1986, 1998, 2010, 2022],
    luckyColorHex: '#246640',
    luckyNumbers: ['03', '27', '79'],
    compatibleWith: 'horse',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Tiger', th: 'ปีขาล (เสือ)', en: 'Tiger', ru: 'Тигр', zh: '虎', fr: 'Tigre', es: 'Tigre', it: 'Tigre' },
    readings: {
      de: {
        headline: 'Mit großem Sprung und Mut ins Jahr 2027',
        forecast: 'Silvester entfacht Ihren Entdeckergeist: Sie wollen nicht zusehen, sondern mittendrin feiern — ob am Fluss in Bangkok, am Strand in Pattaya oder im kühlen Norden. Ein kühner Vorsatz für 2027 nimmt heute konkrete Form an.',
        love: 'Leidenschaftliche Stimmung — ein spontaner Toast funkt gewaltig.',
        work: 'Frische Energie für neue Projekte; notieren Sie Ihre beste Idee noch vor Neujahr.',
        wellbeing: 'Auf Straßen und Rollern Tempo drosseln — Gelassenheit bringt Sie sicher ans Ziel.',
        luckyColor: 'Dschungelgrün',
        direction: 'Nordosten',
      },
      th: {
        headline: 'ทะยานสู่ปี 2027 ด้วยพลังใจและความกล้า',
        forecast: 'คืนส่งท้ายปีจุดประกายนักผจญภัยในตัวคุณ ไม่ว่าจะริมเจ้าพระยา หาดพัทยา หรือลมหนาวภาคเหนือ คุณพร้อมสนุกเต็มที่ และปณิธานสำคัญสำหรับปี 2027 เริ่มเห็นภาพชัดเจนแล้ว',
        love: 'บรรยากาศเร่าร้อนสดใส คำอวยพรแบบไม่ทันตั้งตัวสร้างโมเมนต์ประทับใจ',
        work: 'ไฟทำงานเต็มเปี่ยม จดไอเดียเด็ดไว้ตั้งแต่คืนนี้เพื่อลุยต่อต้นปี',
        wellbeing: 'ขับขี่เดินทางไม่ประมาท ลดความเร็วลงเล็กน้อยเพื่อความปลอดภัยตลอดเทศกาล',
        luckyColor: 'เขียวมรกตเข้ม',
        direction: 'ตะวันออกเฉียงเหนือ',
      },
      en: {
        headline: 'Leaping boldly into 2027 with high spirits',
        forecast: 'New Year’s Eve ignites your adventurous streak: you want front-row seats to the festivities, whether riverside in Bangkok, on Pattaya Beach, or in Chiang Mai’s cool air. One bold 2027 resolution crystallizes tonight.',
        love: 'Passionate, electric energy — a spontaneous toast sparks magic.',
        work: 'Fresh drive for big launches; jot down tonight’s sharpest idea before midnight.',
        wellbeing: 'Ease off the throttle on holiday roads — steady pacing gets you there safely.',
        luckyColor: 'Jungle Green',
        direction: 'Northeast',
      },
      ru: {
        headline: 'Смелый прыжок навстречу 2027 году',
        forecast: 'Канун Нового года разжигает в вас азарт первооткрывателя — хочется быть в гуще огней у реки, моря или в прохладном Чиангмае. Смелая цель на 2027 год сегодня обретёт чёткие контуры.',
        love: 'Яркая искра и страсть: спонтанный тост попадёт точно в цель.',
        work: 'Прилив идей для новых проектов — запишите главную мысль до боя курантов.',
        wellbeing: 'На дорогах не спешите: умеренный ритм — лучший спутник в праздники.',
        luckyColor: 'Изумрудно-зелёный',
        direction: 'Северо-восток',
      },
      zh: {
        headline: '豪情跨年，携勇气跃入2027新程',
        forecast: '跨年夜彻底点燃你的冒险热情，无论在湄南河畔、芭堤雅海滨还是清迈凉夜，你都乐于置身欢庆中心。一个大胆的2027年目标今晚逐渐清晰成形。',
        love: '情感火花四溅，一次即兴举杯便能点亮浪漫瞬间。',
        work: '新项目灵感涌现，趁零点前先记下最亮眼的构想。',
        wellbeing: '节假日出行切忌赶路，放缓车速平安抵达才是上策。',
        luckyColor: '雨林深绿',
        direction: '东北方',
      },
      fr: {
        headline: 'Un bond audacieux vers 2027',
        forecast: 'La Saint-Sylvestre réveille votre goût d’aventure : vous voulez vivre la fête au premier rang, du Chao Phraya aux plages de Pattaya. Une grande résolution pour 2027 prend forme dès ce soir.',
        love: 'Élan passionné : un toast spontané fait naître des étincelles.',
        work: 'Belle impulsion créative : notez votre meilleure idée avant les douze coups.',
        wellbeing: 'Levez le pied sur la route des fêtes pour profiter en toute sécurité.',
        luckyColor: 'Vert jungle',
        direction: 'Nord-Est',
      },
      es: {
        headline: 'Salto valiente hacia el año 2027',
        forecast: 'Nochevieja despierta tu espíritu aventurero: quieres vivir el ambiente en primera fila, ya sea junto al río, en la playa o en el norte fresco. Un propósito ambicioso toma forma hoy.',
        love: 'Chispa apasionada: un brindis improvisado enciende la velada.',
        work: 'Energía fresca para nuevos retos; apunta hoy tu mejor ocurrencia.',
        wellbeing: 'Modera la velocidad en carretera y disfruta del trayecto con calma.',
        luckyColor: 'Verde selva',
        direction: 'Noreste',
      },
      it: {
        headline: 'Un balzo coraggioso verso il 2027',
        forecast: 'San Silvestro accende il tuo spirito d’avventura: vuoi essere in prima fila tra Chao Phraya, spiagge o montagne del Nord. Un proposito audace per il 2027 prende forma già stasera.',
        love: 'Atmosfera appassionata: un brindisi spontaneo accende la scintilla.',
        work: 'Slancio vivo per nuovi progetti: annota l’idea migliore prima di mezzanotte.',
        wellbeing: 'Prudenza alla guida nelle strade di festa: la calma ti porta lontano.',
        luckyColor: 'Verde giungla',
        direction: 'Nord-Est',
      },
    },
  },
  {
    id: 'rabbit',
    order: 4,
    thaiName: 'ปีเถาะ',
    phonetic: 'Thoh',
    element: 'wood',
    sampleYears: [1963, 1975, 1987, 1999, 2011, 2023],
    luckyColorHex: '#356B8A',
    luckyNumbers: ['04', '20', '58'],
    compatibleWith: 'goat',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: { de: 'Hase', th: 'ปีเถาะ (กระต่าย)', en: 'Rabbit', ru: 'Кролик', zh: '兔', fr: 'Lièvre', es: 'Conejo', it: 'Coniglio' },
    readings: {
      de: {
        headline: 'Sanfter Glanz, gute Gespräche, leichter Übergang',
        forecast: 'Statt lautem Gedränge finden Sie heute genau den charmanten Winkel mit bester Aussicht aufs Feuerwerk. Ihr diplomatisches Talent verwandelt jede Runde in einen harmonischen Abend, an den man sich noch lange erinnert.',
        love: 'Zärtliche Blicke und tiefe Dankbarkeit machen Ihren Jahreswechsel magisch.',
        work: 'Mit dem nahenden Jahr der Ziege (2027) kündigt sich kreativer Rückenwind an.',
        wellbeing: 'Wunderbar ausgeglichen — ein ruhiger Neujahrsmorgen rundet alles ab.',
        luckyColor: 'Mondscheinblau',
        direction: 'Westen',
      },
      th: {
        headline: 'คืนข้ามปีที่ละมุนละไม เต็มไปด้วยบทสนทนาที่อบอุ่น',
        forecast: 'แทนที่จะเบียดเสียดในฝูงชน คุณกลับหามุมสวยสงบชมพลุได้อย่างลงตัว เสน่ห์อันอ่อนโยนของคุณทำให้ค่ำคืนนี้กลายเป็นความทรงจำแสนประทับใจของทุกคน',
        love: 'สายตาอ่อนโยนและคำขอบคุณจากใจเติมความหวานรับปีใหม่',
        work: 'ปีมะแม 2027 ที่กำลังจะมาถึงส่งสัญญาณดีต่อความคิดสร้างสรรค์และมิตรภาพ',
        wellbeing: 'จิตใจสงบสมดุล เช้าวันปีใหม่ที่ผ่อนคลายช่วยชาร์จพลังเต็มร้อย',
        luckyColor: 'ฟ้าแสงจันทร์',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'Soft glow, warm talks, and a graceful crossing',
        forecast: 'Rather than jostling in heavy crowds, you effortlessly discover the coziest vantage point for tonight’s fireworks. Your gentle charm turns any gathering into a treasured memory.',
        love: 'Tender glances and heartfelt gratitude make midnight truly magical.',
        work: 'With the friendly Year of the Goat (2027) arriving, creative tailwinds are already building.',
        wellbeing: 'Wonderfully balanced — pair tonight with a unhurried New Year’s morning.',
        luckyColor: 'Moonlight Blue',
        direction: 'West',
      },
      ru: {
        headline: 'Мягкое сияние, тёплые беседы и лёгкий переход',
        forecast: 'Вместо шумной толпы вы легко найдёте уютное место с лучшим видом на фейерверк. Ваш мягкий такт превратит встречу 2027 года в тёплый семейный праздник.',
        love: 'Нежность и искренняя благодарность сделают полночь волшебной.',
        work: 'Приближающийся год Козы (2027) несёт вам творческий подъём.',
        wellbeing: 'Гармония и лёгкость — неспешное утро 1 января идеально дополнит ночь.',
        luckyColor: 'Лунно-голубой',
        direction: 'Запад',
      },
      zh: {
        headline: '温柔跨年，雅致角落尽览璀璨烟火',
        forecast: '你不必挤入喧嚣人海，总能巧妙找到一处视野绝佳的雅致角落欣赏烟花。你的体贴与好品味，让今晚的相聚成为众人难忘的温馨记忆。',
        love: '温柔眼神与真挚感恩，令午夜跨年格外浪漫动人。',
        work: '喜迎相合的2027羊年，创意与合作运势已悄然升温。',
        wellbeing: '身心宁和舒展，搭配一个悠闲的元旦清晨再美不过。',
        luckyColor: '月光蓝',
        direction: '正西方',
      },
      fr: {
        headline: 'Douceur, beaux échanges et passage lumineux',
        forecast: 'Loin de la cohue, vous dénichez le coin parfait pour admirer les feux d’artifice. Votre délicatesse transforme la soirée en un moment suspendu que chacun gardera en mémoire.',
        love: 'Regards tendres et gratitude sincère rendent minuit inoubliable.',
        work: 'L’arrivée de l’année de la Chèvre (2027) annonce déjà un bel élan créatif.',
        wellbeing: 'Bel apaisement : prolongez ce bien-être avec un 1er janvier tout en douceur.',
        luckyColor: 'Bleu clair de lune',
        direction: 'Ouest',
      },
      es: {
        headline: 'Brillo suave, buena charla y tránsito sereno',
        forecast: 'Lejos de aglomeraciones, encuentras hoy el rincón perfecto con la mejor vista a los fuegos artificiales. Tu trato amable vuelve la velada inolvidable.',
        love: 'Miradas tiernas y gratitud sincera llenan la medianoche de magia.',
        work: 'La llegada del año de la Cabra (2027) trae viento creativo a tu favor.',
        wellbeing: 'Equilibrio pleno: regálate una mañana de Año Nuevo sin despertador.',
        luckyColor: 'Azul luna',
        direction: 'Oeste',
      },
      it: {
        headline: 'Luce gentile, belle parole e passaggio armonioso',
        forecast: 'Lontano dalla calca trovi senza sforzo l’angolo perfetto per goderti i fuochi. Il tuo garbo trasforma la serata in un ricordo prezioso per tutta la compagnia.',
        love: 'Sguardi teneri e sincera gratitudine rendono magica la mezzanotte.',
        work: 'Con l’arrivo dell’anno della Capra (2027) soffia già un vento creativo propizio.',
        wellbeing: 'Ottimo equilibrio interiore: completa la festa con un 1° gennaio lento.',
        luckyColor: 'Blu chiaro di luna',
        direction: 'Ovest',
      },
    },
  },
  {
    id: 'naga',
    order: 5,
    thaiName: 'ปีมะโรง',
    phonetic: 'Marong (Phaya Nak)',
    element: 'earth',
    sampleYears: [1964, 1976, 1988, 2000, 2012, 2024],
    luckyColorHex: '#8C2332',
    luckyNumbers: ['08', '31', '95'],
    compatibleWith: 'rat',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Naga (Drache)', th: 'ปีมะโรง (พญานาค)', en: 'Naga (Dragon)', ru: 'Нага (Дракон)', zh: '龙（那伽）', fr: 'Naga (Dragon)', es: 'Naga (Dragón)', it: 'Naga (Drago)' },
    readings: {
      de: {
        headline: 'Große Bühne am Fluss der Möglichkeiten',
        forecast: 'Wie die 1.000 Drohnen über dem Wat Arun ziehen Sie an diesem Silvesterabend alle Blicke auf sich. Ihr Optimismus steckt an, und ein inspirierendes Gespräch über 2027 öffnet eine Tür, mit der Sie kaum gerechnet hätten.',
        love: 'Große Gesten und ehrliche Bewunderung lassen heute Funken sprühen.',
        work: 'Ihre Vision für das neue Jahr gewinnt bereits heute einflussreiche Fürsprecher.',
        wellbeing: 'Strahlende Präsenz — gönnen Sie sich vor dem Ausgehen 20 Minuten Ruhe.',
        luckyColor: 'Königskarmesin',
        direction: 'Osten',
      },
      th: {
        headline: 'สง่างามดั่งแสงไฟริมเจ้าพระยา เปิดประตูสู่โอกาสใหญ่',
        forecast: 'ค่ำคืนส่งท้ายปีนี้คุณเปล่งประกายโดดเด่นราวโดรนแปรอักษรเหนือวัดอรุณ พลังบวกของคุณดึงดูดบทสนทนาที่สร้างแรงบันดาลใจและเปิดประตูโอกาสใหม่รับปี 2027',
        love: 'ความจริงใจและคำชื่นชมจากใจสร้างเสน่ห์ดึงดูดอย่างยิ่ง',
        work: 'วิสัยทัศน์ของคุณสำหรับปีหน้าเริ่มมีผู้สนับสนุนที่สำคัญตั้งแต่วันนี้',
        wellbeing: 'ออร่าสดใส พักสายตาสัก 20 นาทีก่อนออกงานจะยิ่งเพิ่มความมั่นใจ',
        luckyColor: 'แดงชาดหลวง',
        direction: 'ทิศตะวันออก',
      },
      en: {
        headline: 'Center stage along the river of opportunity',
        forecast: 'Like Wat Arun’s 1,000 midnight drones, your presence lights up every room this New Year’s Eve. Your optimism is contagious, and one inspiring conversation opens an unexpected door for 2027.',
        love: 'Generous gestures and sincere admiration spark unforgettable warmth.',
        work: 'Your 2027 blueprint already wins enthusiastic champions tonight.',
        wellbeing: 'Radiant vitality — take a calm 20-minute recharge before heading out.',
        luckyColor: 'Royal Crimson',
        direction: 'East',
      },
      ru: {
        headline: 'Главная сцена у реки новых возможностей',
        forecast: 'Как тысяча дронов над Ват Арун, вы сегодня притягиваете восхищённые взгляды. Ваш оптимизм заразителен, а вдохновляющая беседа откроет неожиданную дверь в 2027 год.',
        love: 'Щедрые жесты и искреннее восхищение зажгут вечер.',
        work: 'Ваши идеи на 2027 год уже сегодня найдут сильных союзников.',
        wellbeing: 'Яркая энергия — дайте себе 20 минут тишины перед выходом на праздник.',
        luckyColor: 'Королевский кармин',
        direction: 'Восток',
      },
      zh: {
        headline: '气势如虹，跨年夜成全场耀眼焦点',
        forecast: '宛如郑王庙夜空千架无人机般光彩夺目，你在这个跨年夜自带主角光环。你的乐观感染众人，一场畅谈更可能为2027年推开意想不到的机遇之门。',
        love: '大方真挚的赞美与互动，让今晚爱意格外炽热。',
        work: '你的新年蓝图已提前赢得重量级伙伴的青睐与支持。',
        wellbeing: '神采奕奕，出门跨年前小憩二十分钟更添从容风采。',
        luckyColor: '皇家绯红',
        direction: '正东方',
      },
      fr: {
        headline: 'Sous les projecteurs au bord du fleuve',
        forecast: 'Tel le ballet de drones au-dessus du Wat Arun, votre présence illumine ce réveillon. Votre optimisme entraîne tout le monde et une belle rencontre ouvre une porte inattendue pour 2027.',
        love: 'Élans généreux et admiration sincère font briller la soirée.',
        work: 'Votre cap pour 2027 séduit déjà des alliés précieux dès ce soir.',
        wellbeing: 'Énergie rayonnante : accordez-vous vingt minutes de calme avant de sortir.',
        luckyColor: 'Cramoisi royal',
        direction: 'Est',
      },
      es: {
        headline: 'Protagonismo luminoso frente al nuevo año',
        forecast: 'Como los mil drones sobre Wat Arun, tu magnetismo ilumina esta Nochevieja. Tu entusiasmo contagia a todos y una charla inspiradora abre una puerta inesperada para 2027.',
        love: 'Gestos generosos y admiración sincera encienden la noche.',
        work: 'Tu visión para 2027 ya suma hoy apoyos muy valiosos.',
        wellbeing: 'Vitalidad radiante: tómate veinte minutos de calma antes de salir.',
        luckyColor: 'Carmesí real',
        direction: 'Este',
      },
      it: {
        headline: 'Ribalta luminosa sulle rive del 2027',
        forecast: 'Come i mille droni su Wat Arun, la tua presenza illumina questo San Silvestro. Il tuo entusiasmo coinvolge tutti e un dialogo brillante apre una porta inattesa per il 2027.',
        love: 'Gesti generosi e stima sincera accendono una serata memorabile.',
        work: 'La tua visione per il nuovo anno conquista già stasera alleati preziosi.',
        wellbeing: 'Carica splendida: concediti venti minuti di quiete prima di uscire.',
        luckyColor: 'Cremisi reale',
        direction: 'Est',
      },
    },
  },
  {
    id: 'snake',
    order: 6,
    thaiName: 'ปีมะเส็ง',
    phonetic: 'Maseng',
    element: 'fire',
    sampleYears: [1965, 1977, 1989, 2001, 2013, 2025],
    luckyColorHex: '#523F73',
    luckyNumbers: ['07', '23', '61'],
    compatibleWith: 'ox',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Schlange', th: 'ปีมะเส็ง (งูเล็ก)', en: 'Snake', ru: 'Змея', zh: '蛇', fr: 'Serpent', es: 'Serpiente', it: 'Serpente' },
    readings: {
      de: {
        headline: 'Stilvoller Jahresausklang mit feinem Instinkt',
        forecast: 'Während anderswo Hektik herrscht, gleiten Sie mit kühler Eleganz durch den letzten Tag des Jahres. Ein ruhiges Gespräch abseits der lauten Bühne liefert Ihnen den wertvollsten Impuls für 2027.',
        love: 'Tiefgründige Anziehungskraft — Qualität zählt heute mehr als große Gesellschaft.',
        work: 'Gold- und Devisenbewegungen richtig lesen: Ihr Gespür für Timing bleibt ungeschlagen.',
        wellbeing: 'Schützen Sie sich vor dichtem Rauch und kühler Nachtluft auf dem Heimweg.',
        luckyColor: 'Nachtpflaume',
        direction: 'Süden',
      },
      th: {
        headline: 'ปิดท้ายปีอย่างมีระดับด้วยสัญชาตญาณเหนือชั้น',
        forecast: 'ท่ามกลางความเร่งรีบของวันสิ้นปี คุณกลับก้าวผ่านทุกอย่างได้อย่างสง่างาม บทสนทนาเงียบๆ นอกเวทีใหญ่จะมอบข้อคิดล้ำค่าที่สุดสำหรับปี 2027',
        love: 'เสน่ห์ลึกซึ้งน่าค้นหา ค่ำคืนนี้คุณค่าอยู่ที่ความใกล้ชิดมากกว่าความเอิกเกริก',
        work: 'จังหวะการอ่านเกมการเงินและทองคำแม่นยำไม่เป็นรองใคร',
        wellbeing: 'ดูแลระบบทางเดินหายใจและพกเสื้อคลุมบางๆ ไว้รับลมเย็นหลังเที่ยงคืน',
        luckyColor: 'ม่วงพลัมเข้ม',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Refined year-end poise with razor-sharp instinct',
        forecast: 'While holiday rush swirls around you, you glide through December 31 with cool elegance. A quiet conversation away from the loudest stage hands you your sharpest insight for 2027.',
        love: 'Magnetic depth — intimate quality beats noisy crowds tonight.',
        work: 'Reading gold and currency swings cleanly: your sense of timing stays unmatched.',
        wellbeing: 'Guard against urban haze and pack a light layer for the trip home.',
        luckyColor: 'Midnight Plum',
        direction: 'South',
      },
      ru: {
        headline: 'Изысканный финал года и безупречный вкус',
        forecast: 'Посреди предновогодней спешки вы сохраняете редкую элегантность. Спокойная беседа в стороне от громкой сцены подарит самую ценную идею на 2027 год.',
        love: 'Глубокое притяжение: сегодня важнее искренность тет-а-тет, чем шумная толпа.',
        work: 'Отличное чутьё к курсам и ценам — ваш расчёт снова безошибочен.',
        wellbeing: 'Берегите дыхание от смога и захватите лёгкую накидку на обратный путь.',
        luckyColor: 'Ночная слива',
        direction: 'Юг',
      },
      zh: {
        headline: '优雅收官，静水深流藏新机',
        forecast: '在岁末匆忙人潮中，你以从容优雅的步调稳稳前行。远离喧闹舞台的一场深谈，将为你点亮2027年最具价值的灵感。',
        love: '深邃迷人的气场，今晚重质不重量，挚友伴侣相伴最舒心。',
        work: '洞察金价与汇率起伏的直觉依然精准，布局来年从容不迫。',
        wellbeing: '远离烟尘雾霾，深夜返程留意添衣保暖。',
        luckyColor: '午夜李紫',
        direction: '正南方',
      },
      fr: {
        headline: 'Fin d’année raffinée et intuition d’orfèvre',
        forecast: 'Quand tout s’accélère autour de vous, vous traversez le 31 décembre avec une élégance sereine. Une discussion calme à l’écart du tumulte vous offre la meilleure clé pour 2027.',
        love: 'Charme magnétique : ce soir, la profondeur prime sur le bruit.',
        work: 'Votre sens du timing financier reste redoutablement juste.',
        wellbeing: 'Protégez-vous de la brume urbaine et gardez un vêtement léger pour le retour.',
        luckyColor: 'Prune de minuit',
        direction: 'Sud',
      },
      es: {
        headline: 'Cierre de año elegante con instinto afilado',
        forecast: 'Mientras el bullicio crece, recorres el 31 de diciembre con calma distinguida. Una charla tranquila lejos del ruido te regala el mejor consejo para 2027.',
        love: 'Atracción profunda: hoy vale más la complicidad íntima que las multitudes.',
        work: 'Tu lectura de tendencias y tiempos económicos sigue siendo impecable.',
        wellbeing: 'Cuida las vías respiratorias del smog y lleva algo ligero para la madrugada.',
        luckyColor: 'Ciruela medianoche',
        direction: 'Sur',
      },
      it: {
        headline: 'Chiusura d’anno raffinata e istinto infallibile',
        forecast: 'Mentre attorno corre la frenesia, attraversi il 31 dicembre con calma elegante. Un dialogo riservato lontano dal frastuono ti consegna lo spunto migliore per il 2027.',
        love: 'Fascino intenso: stasera la qualità dell’intesa batte la folla.',
        work: 'Senso del tempismo impeccabile su spese, oro e scelte finanziarie.',
        wellbeing: 'Riparati dallo smog cittadino e porta uno strato leggero per il rientro.',
        luckyColor: 'Prugna mezzanotte',
        direction: 'Sud',
      },
    },
  },
  {
    id: 'horse',
    order: 7,
    thaiName: 'ปีมะเมีย',
    phonetic: 'Mamia',
    element: 'fire',
    sampleYears: [1966, 1978, 1990, 2002, 2014, 2026],
    luckyColorHex: '#C2591A',
    luckyNumbers: ['07', '27', '81'],
    compatibleWith: 'dog',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Pferd', th: 'ปีมะเมีย (ม้า)', en: 'Horse', ru: 'Лошадь', zh: '马', fr: 'Cheval', es: 'Caballo', it: 'Cavallo' },
    readings: {
      de: {
        headline: 'Ihr Pferde-Jahr 2026 endet mit großem Applaus',
        forecast: 'Heute um Mitternacht geben Sie den Staffelstab Ihres eigenen Jahres 2026 ab – und zwar auf höchstem Niveau! Ihre Ausstrahlung zieht Menschen magnetisch an; beim Countdown am Fluss oder Strand erleben Sie einen unvergesslichen Moment.',
        love: 'Leidenschaftlich, herzlich und voller Lachen – Ihr Silvester-Donnerstag glänzt.',
        work: 'Stolzer Rückblick: Ein letzter Gratulationsgruß bestätigt Ihren starken Kurs für 2027.',
        wellbeing: 'Hohe Energie bis weit nach Mitternacht; frisches Wasser zwischendurch hält Sie fit.',
        luckyColor: 'Feuerkoralle',
        direction: 'Süden',
      },
      th: {
        headline: 'ส่งท้ายปีมะเมีย 2026 อย่างสง่างามและน่าจดจำ',
        forecast: 'คืนนี้เที่ยงคืนปีนักษัตรของคุณกำลังจะส่งต่อไม้ผลัดสู่ปี 2027 อย่างสวยงาม เสน่ห์และพลังบวกของคุณดึงดูดมิตรภาพดีๆ ไม่ว่าจะฉลองริมแม่น้ำหรือริมทะเลจะมีช่วงเวลาประทับใจไม่รู้ลืม',
        love: 'อบอุ่น สดใส และเต็มไปด้วยเสียงหัวเราะตลอดค่ำคืนวันพฤหัสบดีส่งท้ายปี',
        work: 'ข้อความชื่นชมส่งท้ายปีช่วยยืนยันทิศทางที่แข็งแกร่งของคุณในปี 2027',
        wellbeing: 'พลังกายใจเหลือเฟือถึงหลังเที่ยงคืน ดื่มน้ำสะอาดสลับบ้างจะยิ่งสดชื่น',
        luckyColor: 'ส้มปะการัง',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Your Year of the Horse takes a triumphant midnight bow',
        forecast: 'At midnight you hand off your signature 2026 baton at peak stride! Your warmth draws great company effortlessly, turning a riverside or beachside countdown into a memory you will treasure.',
        love: 'Passionate, joyful, and full of laughter — your New Year’s Eve Thursday shines.',
        work: 'A proud final toast: a year-end message confirms your strong momentum into 2027.',
        wellbeing: 'Vibrant stamina well past midnight; pace yourself with plenty of water.',
        luckyColor: 'Coral Flame',
        direction: 'South',
      },
      ru: {
        headline: 'Ваш год Лошади завершается под аплодисменты',
        forecast: 'В полночь вы передаёте эстафету своего знакового 2026 года на самом пике! Ваше обаяние притягивает прекрасную компанию, а встреча 2027-го подарит незабываемые эмоции.',
        love: 'Ярко, тепло и с искренним смехом — новогодний четверг сияет.',
        work: 'Тёплое поздравление подтвердит правильность вашего курса на 2027 год.',
        wellbeing: 'Отличный запас сил до самой ночи; пейте достаточно воды.',
        luckyColor: 'Коралловый огонь',
        direction: 'Юг',
      },
      zh: {
        headline: '本命马年完美谢幕，零点迎来高光时刻',
        forecast: '午夜钟声敲响时，属于你的2026马年将圆满交棒！你的热情与魅力自然聚拢欢声笑语，无论江畔还是海滨跨年都将留下珍贵回忆。',
        love: '热烈真挚、笑语盈盈，跨年周四情感运势闪耀。',
        work: '岁末一条肯定讯息，为你2027年的稳健步伐注入信心。',
        wellbeing: '精力充沛延续至午夜之后，记得适时补充水分。',
        luckyColor: '珊瑚橘红',
        direction: '正南方',
      },
      fr: {
        headline: 'Votre année du Cheval tire sa révérence en beauté',
        forecast: 'À minuit, vous passez le relais de votre année 2026 au sommet ! Votre rayonnement attire une belle compagnie et promet un réveillon inoubliable au bord de l’eau.',
        love: 'Chaleur, élan et éclats de rire illuminent votre jeudi de la Saint-Sylvestre.',
        work: 'Un message de félicitations confirme votre belle trajectoire pour 2027.',
        wellbeing: 'Belle endurance jusque tard dans la nuit ; pensez à bien vous hydrater.',
        luckyColor: 'Corail ardent',
        direction: 'Sud',
      },
      es: {
        headline: 'Tu Año del Caballo se despide por todo lo alto',
        forecast: 'A medianoche entregas el testigo de tu gran 2026 en plenitud. Tu magnetismo reúne a la mejor compañía y convierte la cuenta atrás en un recuerdo inolvidable.',
        love: 'Pasión, complicidad y risas brillan en este jueves de Nochevieja.',
        work: 'Un mensaje de reconocimiento confirma tu excelente impulso hacia 2027.',
        wellbeing: 'Energía vibrante hasta pasada la medianoche; hidrátate bien entre brindis.',
        luckyColor: 'Coral intenso',
        direction: 'Sur',
      },
      it: {
        headline: 'Il tuo Anno del Cavallo saluta tra gli applausi',
        forecast: 'A mezzanotte passi il testimone del tuo 2026 al massimo dello splendore! Il tuo carisma attira ottima compagnia e regala un conto alla rovescia indimenticabile.',
        love: 'Calore, entusiasmo e risate accendono questo giovedì di San Silvestro.',
        work: 'Un messaggio di stima conferma il tuo slancio vincente verso il 2027.',
        wellbeing: 'Energia alta fino a notte fonda; alterna sempre un po’ d’acqua.',
        luckyColor: 'Corallo vivo',
        direction: 'Sud',
      },
    },
  },
  {
    id: 'goat',
    order: 8,
    thaiName: 'ปีมะแม',
    phonetic: 'Mamae',
    element: 'earth',
    sampleYears: [1967, 1979, 1991, 2003, 2015, 2027],
    luckyColorHex: '#9C7A3C',
    luckyNumbers: ['01', '27', '88'],
    compatibleWith: 'pig',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Ziege', th: 'ปีมะแม (แพะ)', en: 'Goat', ru: 'Коза', zh: '羊', fr: 'Chèvre', es: 'Cabra', it: 'Capra' },
    readings: {
      de: {
        headline: 'Countdown zu Ihrem eigenen Glücksjahr 2027!',
        forecast: 'Heute Nacht beginnt die Ära der Ziege: Mit dem letzten Glockenschlag des 31. Dezember übernimmt Ihr Zeichen 2027 die Bühne. Spüren Sie den Rückenwind, formulieren Sie einen mutigen Wunsch und stoßen Sie optimistisch an!',
        love: 'Herzerwärmende Nähe – das neue Jahr begrüßt Sie mit offenen Armen.',
        work: 'Großartige Vorzeichen: Ein kreativer Funke von heute trägt Sie weit ins Jahr 2027.',
        wellbeing: 'Strahlende Ausgeglichenheit; ein kurzer Tempelbesuch am Nachmittag bringt Segen.',
        luckyColor: 'Festgold',
        direction: 'Osten',
      },
      th: {
        headline: 'นับถอยหลังสู่ปีมะแม 2027 ปีแห่งความรุ่งเรืองของคุณ!',
        forecast: 'คืนนี้หลังเที่ยงคืนคือการเปิดม่านเข้าสู่ปีนักษัตรของคุณอย่างเต็มตัว สัมผัสได้ถึงพลังสนับสนุนอันอบอุ่น ตั้งจิตอธิษฐานเป้าหมายใหญ่ด้วยใจเบิกบานแล้วร่วมฉลองปีใหม่ได้อย่างมั่นใจ',
        love: 'ความรักอบอุ่นหวานชื่น ต้อนรับปีใหม่ด้วยรอยยิ้มและอ้อมกอดที่จริงใจ',
        work: 'สัญญาณดีเยี่ยม แรงบันดาลใจสร้างสรรค์ในวันนี้จะต่อยอดได้ไกลในปี 2027',
        wellbeing: 'จิตใจผ่องใสสมดุล แวะไหว้พระขอพรช่วงบ่ายช่วยเสริมสิริมงคล',
        luckyColor: 'ทองอร่าม',
        direction: 'ทิศตะวันออก',
      },
      en: {
        headline: 'Countdown to your very own Year of the Goat 2027!',
        forecast: 'Tonight your sign steps onto center stage as 2027 begins! Feel the generous tailwind building around you, set one bold intention before midnight, and toast the fresh year with radiant confidence.',
        love: 'Heartwarming closeness — 2027 greets you with wide-open arms.',
        work: 'Auspicious signs ahead: a creative spark today carries far into the new year.',
        wellbeing: 'Serene, glowing balance; an afternoon temple blessing adds extra calm.',
        luckyColor: 'Festive Gold',
        direction: 'East',
      },
      ru: {
        headline: 'Обратный отсчёт до вашего счастливого 2027 года!',
        forecast: 'Сегодня в полночь наступает год вашего знака! Почувствуйте попутный ветер перемен, загадайте смелое желание под бой часов и встречайте 2027-й с уверенной улыбкой.',
        love: 'Искреннее тепло и нежность — новый год встречает вас с распростёртыми объятиями.',
        work: 'Отличные предзнаменования: творческая идея этого дня расцветёт в 2027 году.',
        wellbeing: 'Гармония и внутренний свет; дневной визит в храм принесёт умиротворение.',
        luckyColor: 'Праздничное золото',
        direction: 'Восток',
      },
      zh: {
        headline: '倒计时开启！喜迎属于你的2027本命羊年',
        forecast: '今晚零点过后，你的专属生肖年便正式启幕！顺风顺水的吉祥气场正在汇聚，不妨在倒数前许下一个勇敢的心愿，自信举杯迎接璀璨2027。',
        love: '温情脉脉、默契十足，新年正张开双臂拥抱你。',
        work: '吉兆频现，今日迸发的创意火花将在2027年大放异彩。',
        wellbeing: '身心明朗平和，午后前往寺庙祈福更添祥和。',
        luckyColor: '鎏金光辉',
        direction: '正东方',
      },
      fr: {
        headline: 'Compte à rebours vers votre grande année 2027 !',
        forecast: 'À minuit, votre signe entre en scène pour 2027 ! Sentez cet élan porteur, formulez un vœu audacieux avant les douze coups et célébrez l’arrivée de votre année avec confiance.',
        love: 'Douce proximité : la nouvelle année vous accueille à bras ouverts.',
        work: 'Excellents auspices : une étincelle créative d’aujourd’hui portera ses fruits en 2027.',
        wellbeing: 'Équilibre radieux ; une halte dans un temple l’après-midi apaise l’esprit.',
        luckyColor: 'Or festif',
        direction: 'Est',
      },
      es: {
        headline: '¡Cuenta atrás hacia tu gran Año de la Cabra 2027!',
        forecast: 'Esta medianoche tu signo toma el protagonismo de 2027. Siente el viento a favor, formula un deseo valiente antes de las campanadas y brinda con plena confianza.',
        love: 'Cercanía luminosa: el nuevo año te recibe con los brazos abiertos.',
        work: 'Presagios excelentes: una chispa creativa de hoy te impulsará en 2027.',
        wellbeing: 'Calma radiante; una breve visita a un templo por la tarde suma serenidad.',
        luckyColor: 'Oro festivo',
        direction: 'Este',
      },
      it: {
        headline: 'Conto alla rovescia per il tuo grande 2027!',
        forecast: 'A mezzanotte il tuo segno prende la scena del 2027! Avverti già il vento a favore: esprimi un desiderio coraggioso prima dei fuochi e brinda con fiducia radiosa.',
        love: 'Dolce intimità: il nuovo anno ti accoglie a braccia aperte.',
        work: 'Ottimi auspici: un’idea creativa nata oggi darà frutti splendidi nel 2027.',
        wellbeing: 'Equilibrio luminoso; una sosta in un tempio nel pomeriggio porta pace.',
        luckyColor: 'Oro festivo',
        direction: 'Est',
      },
    },
  },
  {
    id: 'monkey',
    order: 9,
    thaiName: 'ปีวอก',
    phonetic: 'Wok',
    element: 'metal',
    sampleYears: [1968, 1980, 1992, 2004, 2016, 2028],
    luckyColorHex: '#28527A',
    luckyNumbers: ['09', '24', '45'],
    compatibleWith: 'rat',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: { de: 'Affe', th: 'ปีวอก (ลิง)', en: 'Monkey', ru: 'Обезьяна', zh: '猴', fr: 'Singe', es: 'Mono', it: 'Scimmia' },
    readings: {
      de: {
        headline: 'Der beste Logenplatz gehört dem Erfindergeist',
        forecast: 'Während andere im Silvester-Verkehr feststecken, kennen Sie den geheimen Seitenweg zur besten Aussicht auf das Feuerwerk – und wissen längst, dass die BTS bis 02:45 Uhr fährt. Ihr Humor macht Sie zum Mittelpunkt jeder Runde.',
        love: 'Geistreiche Flirts und witzige Anekdoten sorgen für beste Silvesterlaune.',
        work: 'Ein cleverer Einfall kurz vor Feierabend spart im Januar eine Menge Aufwand.',
        wellbeing: 'Schützen Sie bei urbanem Feinstaub die Atemwege und gönnen Sie sich Pausen.',
        luckyColor: 'Mitternachtsblau',
        direction: 'Nordwesten',
      },
      th: {
        headline: 'ไหวพริบดีพาสู่จุดชมพลุที่ดีที่สุดของค่ำคืน',
        forecast: 'ขณะที่หลายคนรถติดในคืนข้ามปี คุณกลับรู้เส้นทางลัดและวางแผนเดินทางด้วยรถไฟฟ้าที่เปิดถึงตีสองกว่าได้อย่างชาญฉลาด อารมณ์ขันของคุณทำให้เป็นดาวเด่นของทุกวงฉลอง',
        love: 'บทสนทนาสนุกและมุกน่ารักเติมสีสันให้ความสัมพันธ์คืนส่งท้ายปี',
        work: 'ไอเดียฉลาดเล็กๆ ก่อนปิดปีช่วยลดภาระงานในเดือนมกราคมได้มาก',
        wellbeing: 'หากอยู่ในเมืองที่มีฝุ่น PM2.5 ควรสวมหน้ากากและพักดื่มน้ำเป็นระยะ',
        luckyColor: 'น้ำเงินเที่ยงคืน',
        direction: 'ตะวันตกเฉียงเหนือ',
      },
      en: {
        headline: 'Quick wit secures the finest fireworks vantage point',
        forecast: 'While others get tangled in holiday traffic, you spot the clever side street and time the extended late-night transit like a pro. Your effortless humor makes you the spark of every New Year’s Eve gathering.',
        love: 'Lively banter and playful charm keep hearts smiling all evening.',
        work: 'One sharp shortcut thought up today will save hours once January begins.',
        wellbeing: 'Wear a mask if urban haze lingers and take short breathers between crowds.',
        luckyColor: 'Midnight Blue',
        direction: 'Northwest',
      },
      ru: {
        headline: 'Находчивость обеспечит лучший вид на салют',
        forecast: 'Пока другие стоят в новогодних пробках, вы легко находите обходной путь и успеваете на ночной транспорт. Ваше остроумие сделает вас душой любой праздничной компании.',
        love: 'Весёлый флирт и лёгкие шутки подарят отличное настроение.',
        work: 'Удачная идея перед праздником сэкономит массу времени в январе.',
        wellbeing: 'В мегаполисе берегите дыхание от смога и делайте перерывы.',
        luckyColor: 'Полуночный синий',
        direction: 'Северо-запад',
      },
      zh: {
        headline: '灵机一动，锁定跨年烟火绝佳机位',
        forecast: '当别人堵在节日车流中时，你早已摸清小路与延长的深夜轨道时刻表。你的幽默感与妙语连珠，让你成为今晚聚会当之无愧的开心果。',
        love: '风趣俏皮的互动，让跨年夜气氛格外甜蜜欢快。',
        work: '收官前闪现的一个巧办法，将在一月为你省下大把精力。',
        wellbeing: '若身处雾霾城区记得戴好口罩，热闹之余适当小憩。',
        luckyColor: '午夜深蓝',
        direction: '西北方',
      },
      fr: {
        headline: 'Votre flair vous offre la meilleure vue sur les feux',
        forecast: 'Pendant que d’autres patientent dans les embouteillages, vous dénichez le raccourci parfait et maîtrisez les horaires nocturnes des transports. Votre humour fait de vous l’âme du réveillon.',
        love: 'Complicité vive et réparties pleines d’esprit enchantent la soirée.',
        work: 'Une astuce trouvée avant de couper vous simplifiera déjà le mois de janvier.',
        wellbeing: 'Protégez vos voies respiratoires en cas de brume urbaine et soufflez un peu.',
        luckyColor: 'Bleu minuit',
        direction: 'Nord-Ouest',
      },
      es: {
        headline: 'Tu ingenio encuentra el mejor mirador para los fuegos',
        forecast: 'Mientras otros se atascan en el tráfico festivo, encuentras el atajo ideal y dominas los horarios nocturnos del tren. Tu buen humor te convierte en el alma de la Nochevieja.',
        love: 'Ingenio y guiños divertidos mantienen la chispa encendida toda la noche.',
        work: 'Una solución astuta antes de cerrar te ahorrará horas en enero.',
        wellbeing: 'Si hay calima urbana, lleva mascarilla y haz pausas breves.',
        luckyColor: 'Azul medianoche',
        direction: 'Noroeste',
      },
      it: {
        headline: 'Prontezza d’ingegno per la vista migliore sui fuochi',
        forecast: 'Mentre altri restano imbottigliati nel traffico di San Silvestro, trovi la scorciatoia giusta e sfrutti al meglio i trasporti notturni. Il tuo spirito brillante conquista ogni tavolo.',
        love: 'Battute vivaci e leggerezza regalano una serata piena di sorrisi.',
        work: 'Un’idea furba prima di staccare ti farà risparmiare tempo già a gennaio.',
        wellbeing: 'In città proteggiti dallo smog e concediti qualche breve pausa.',
        luckyColor: 'Blu mezzanotte',
        direction: 'Nord-Ovest',
      },
    },
  },
  {
    id: 'rooster',
    order: 10,
    thaiName: 'ปีระกา',
    phonetic: 'Raka',
    element: 'metal',
    sampleYears: [1969, 1981, 1993, 2005, 2017, 2029],
    luckyColorHex: '#B07D1E',
    luckyNumbers: ['10', '31', '60'],
    compatibleWith: 'ox',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: { de: 'Hahn', th: 'ปีระกา (ไก่)', en: 'Rooster', ru: 'Петух', zh: '鸡', fr: 'Coq', es: 'Gallo', it: 'Gallo' },
    readings: {
      de: {
        headline: 'Alles im Griff – jetzt darf die Perfektion pausieren',
        forecast: 'Bis zum frühen Nachmittag haken Sie souverän den letzten Punkt Ihrer Jahresliste ab. Danach gilt: Perfektionismus in die Schublade, Glas erheben und einfach genießen, wie stimmig alles zusammenpasst!',
        love: 'Ein stilvolles Kompliment am Abend trifft direkt ins Herz.',
        work: 'Sauberer Jahresabschluss: Ihr Überblick verschafft Ihnen entspannten Vorsprung für 2027.',
        wellbeing: 'Lockern Sie Schultern und Nacken vor der Party – Leichtigkeit steht Ihnen bestens.',
        luckyColor: 'Bernsteingold',
        direction: 'Westen',
      },
      th: {
        headline: 'จัดการทุกอย่างเรียบร้อย ได้เวลาวางความเป๊ะแล้วฉลองเต็มที่',
        forecast: 'ช่วงบ่ายต้นๆ คุณเคลียร์ภารกิจสุดท้ายของปีได้ครบถ้วนสมบูรณ์ หลังจากนั้นควรวางตารางเวลาลง ชูแก้วฉลอง และเพลิดเพลินกับบรรยากาศค่ำคืนข้ามปีอย่างผ่อนคลาย',
        love: 'คำชมอย่างมีรสนิยมในยามค่ำช่วยเติมความประทับใจให้คนข้างกาย',
        work: 'ปิดงานสิ้นปีได้เนียบ ทำให้คุณเริ่มต้นปี 2027 อย่างสบายใจกว่าใคร',
        wellbeing: 'ยืดเหยียดบ่าไหล่เบาๆ ก่อนออกงาน จะช่วยเพิ่มความคล่องตัวตลอดคืน',
        luckyColor: 'ทองอำพัน',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'Everything checked off — now let perfection take the night off',
        forecast: 'By early afternoon you tick off the very last box of 2026 with signature precision. After that, tuck the checklist away, raise a glass, and savor how smoothly the evening unfolds.',
        love: 'A thoughtful, stylish compliment tonight lands straight in the heart.',
        work: 'Spotless year-end closure gives you a calm head start into 2027.',
        wellbeing: 'Unwind your shoulders before heading out — relaxed ease suits you best.',
        luckyColor: 'Amber Gold',
        direction: 'West',
      },
      ru: {
        headline: 'Все дела завершены — пора отпустить перфекционизм',
        forecast: 'Уже к середине дня вы безупречно закроете последний пункт списка 2026 года. После этого смело отложите расписание, поднимите бокал и просто наслаждайтесь праздником!',
        love: 'Тонкий искренний комплимент вечером попадёт точно в сердце.',
        work: 'Идеальный порядок в итогах года обеспечит спокойный старт в 2027-м.',
        wellbeing: 'Расслабьте плечи перед выходом — лёгкость вам сегодня особенно к лицу.',
        luckyColor: 'Янтарное золото',
        direction: 'Запад',
      },
      zh: {
        headline: '万事妥帖收官，今晚请放下完美主义尽情欢聚',
        forecast: '午后伊始，你便利落划掉2026年清单上的最后一项。接下来不妨收起时间表，举杯畅饮，安心享受一切恰到好处的跨年夜！',
        love: '晚间一句得体走心的赞美，最能直击对方心扉。',
        work: '年度盘点一丝不苟，让你在2027年开局稳占先机。',
        wellbeing: '出门前舒展肩颈，带着松弛感迎接新年更加迷人。',
        luckyColor: '琥珀金',
        direction: '正西方',
      },
      fr: {
        headline: 'Tout est carré — offrez une pause à la perfection',
        forecast: 'Dès le début d’après-midi, vous bouclez impeccablement le dernier point de 2026. Ensuite, rangez la liste, levez votre verre et savourez la magie du réveillon sans regarder la montre.',
        love: 'Un compliment élégant ce soir touche droit au cœur.',
        work: 'Clôture irréprochable : vous abordez 2027 avec une belle longueur d’avance.',
        wellbeing: 'Détendez épaules et nuque avant de sortir : la légèreté vous va à ravir.',
        luckyColor: 'Or ambré',
        direction: 'Ouest',
      },
      es: {
        headline: 'Todo en orden: esta noche descansa el perfeccionismo',
        forecast: 'A primera hora de la tarde tachas el último pendiente de 2026 con precisión admirable. Después, guarda la lista, brinda y disfruta con soltura de una velada redonda.',
        love: 'Un cumplido sincero y elegante llega directo al corazón esta noche.',
        work: 'Cierre impecable que te regala una ventaja serena para 2027.',
        wellbeing: 'Relaja hombros y cuello antes de salir; la ligereza te favorece.',
        luckyColor: 'Oro ámbar',
        direction: 'Oeste',
      },
      it: {
        headline: 'Tutto pronto: stasera la perfezione va in vacanza',
        forecast: 'Nel primo pomeriggio spunti l’ultima voce del 2026 con la tua solita precisione. Poi metti via la lista, alza il calice e goditi senza fretta una serata perfetta.',
        love: 'Un complimento sincero ed elegante stasera colpisce dritto al cuore.',
        work: 'Chiusura d’anno impeccabile: entri nel 2027 con un sereno vantaggio.',
        wellbeing: 'Sciogli spalle e collo prima di uscire: la leggerezza ti dona moltissimo.',
        luckyColor: 'Oro ambrato',
        direction: 'Ovest',
      },
    },
  },
  {
    id: 'dog',
    order: 11,
    thaiName: 'ปีจอ',
    phonetic: 'Cho',
    element: 'earth',
    sampleYears: [1970, 1982, 1994, 2006, 2018, 2030],
    luckyColorHex: '#8B3A2B',
    luckyNumbers: ['02', '11', '72'],
    compatibleWith: 'horse',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: { de: 'Hund', th: 'ปีจอ (สุนัข)', en: 'Dog', ru: 'Собака', zh: '狗', fr: 'Chien', es: 'Perro', it: 'Cane' },
    readings: {
      de: {
        headline: 'Echte Freunde machen diese Nacht unbezahlbar',
        forecast: 'Kein noch so großes Feuerwerk schlägt die Wärme verlässlicher Menschen an Ihrer Seite. Heute Abend spüren Sie tiefe Dankbarkeit für Ihren engsten Kreis – und eine herzliche Nachricht aus der Ferne rührt Sie besonders.',
        love: 'Treue, Geborgenheit und ein inniger Mitternachtsmoment wärmen das Herz.',
        work: 'Vertrauensvolle Partnerschaften aus 2026 tragen Sie sicher ins neue Jahr.',
        wellbeing: 'Ruhe im Herzen stärkt Sie – bleiben Sie in Ihrem angenehmen Tempo.',
        luckyColor: 'Karmesinrot',
        direction: 'Süden',
      },
      th: {
        headline: 'มิตรแท้และคนรู้ใจทำให้คืนข้ามปีมีคุณค่าที่สุด',
        forecast: 'ไม่มีพลุลูกใดงดงามเท่าความอบอุ่นจากคนที่รักและไว้ใจข้างกาย ค่ำคืนนี้คุณจะรู้สึกซาบซึ้งกับคนใกล้ตัวเป็นพิเศษ และข้อความอวยพรจากแดนไกลจะทำให้ยิ้มได้กว้าง',
        love: 'ความผูกพันมั่นคงและช่วงเวลาเที่ยงคืนแสนอบอุ่นช่วยเติมเต็มหัวใจ',
        work: 'ความไว้วางใจที่สั่งสมตลอดปี 2026 จะเป็นฐานมั่นคงในปีใหม่',
        wellbeing: 'ความสบายใจคือพลังที่ดีที่สุด เดินตามจังหวะที่พอดีของตัวเอง',
        luckyColor: 'แดงเข้มอบอุ่น',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'True friends make tonight priceless',
        forecast: 'No skyline firework rivals the warmth of loyal people standing beside you. Tonight brings deep gratitude for your inner circle, plus a heartfelt note from afar that genuinely moves you.',
        love: 'Devotion, comfort, and a tender midnight toast fill the evening.',
        work: 'Trusted alliances built during 2026 carry you steadily into the new year.',
        wellbeing: 'Quiet inner peace keeps you grounded — stick to your own comfortable rhythm.',
        luckyColor: 'Crimson Red',
        direction: 'South',
      },
      ru: {
        headline: 'Верные друзья сделают эту ночь бесценной',
        forecast: 'Ни один салют не сравнится с теплом близких и надёжных людей рядом. Этот вечер подарит благодарность за ваш круг общения и трогательное поздравление издалека.',
        love: 'Преданность, уют и нежный тост в полночь согреют сердце.',
        work: 'Крепкие партнёрства 2026 года уверенно переходят в новый год.',
        wellbeing: 'Душевный покой даёт силы — придерживайтесь комфортного ритма.',
        luckyColor: 'Карминно-красный',
        direction: 'Юг',
      },
      zh: {
        headline: '挚友相伴，让今夜比烟火更温暖珍贵',
        forecast: '再绚烂的烟花，也比不上身边挚友与家人的真挚相守。今晚你会为拥有彼此而心怀感恩，一封远方传来的深情祝福更让你倍感暖心。',
        love: '忠贞相伴与午夜深情举杯，温暖整个冬夜。',
        work: '2026年建立的稳固信任，将护送你从容迈向新年。',
        wellbeing: '内心安宁即是良药，按自己舒适的节奏跨年最好。',
        luckyColor: '绯红暖色',
        direction: '正南方',
      },
      fr: {
        headline: 'Des amis fidèles rendent cette nuit inestimable',
        forecast: 'Aucun feu d’artifice n’égale la chaleur des proches sur qui l’on peut compter. Ce soir nourrit une profonde gratitude, et un message venu de loin vous touche particulièrement.',
        love: 'Tendresse, fidélité et un beau toast à minuit réchauffent les cœurs.',
        work: 'Les alliances solides nouées en 2026 vous portent sereinement vers 2027.',
        wellbeing: 'La paix intérieure vous ressource : gardez votre rythme naturel.',
        luckyColor: 'Rouge carmin',
        direction: 'Sud',
      },
      es: {
        headline: 'Los amigos de verdad hacen inolvidable esta noche',
        forecast: 'Ningún fuego artificial supera el calor de quienes caminan contigo con lealtad. Esta noche despierta gratitud sincera y un mensaje lejano llega para emocionarte.',
        love: 'Complicidad fiel y un brindis entrañable a medianoche llenan el alma.',
        work: 'Las alianzas honestas de 2026 te sostienen con firmeza en el nuevo año.',
        wellbeing: 'La calma interior te fortalece; sigue tu propio ritmo sin apuros.',
        luckyColor: 'Rojo carmesí',
        direction: 'Sur',
      },
      it: {
        headline: 'Gli amici veri rendono questa notte impagabile',
        forecast: 'Nessun fuoco d’artificio vale quanto il calore delle persone fidate accanto a te. Stasera senti profonda gratitudine per i tuoi affetti, e un saluto da lontano ti commuove.',
        love: 'Fedeltà, calore e un dolce brindisi a mezzanotte riempiono il cuore.',
        work: 'Le collaborazioni sincere del 2026 ti accompagnano solide nel 2027.',
        wellbeing: 'La pace interiore è la tua forza: segui il tuo ritmo sereno.',
        luckyColor: 'Rosso carminio',
        direction: 'Sud',
      },
    },
  },
  {
    id: 'pig',
    order: 12,
    thaiName: 'ปีกุน',
    phonetic: 'Kun',
    element: 'water',
    sampleYears: [1971, 1983, 1995, 2007, 2019, 2031],
    luckyColorHex: '#2F6F7E',
    luckyNumbers: ['06', '19', '99'],
    compatibleWith: 'goat',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: { de: 'Schwein', th: 'ปีกุน (หมู)', en: 'Pig', ru: 'Свинья', zh: '猪', fr: 'Cochon', es: 'Cerdo', it: 'Maiale' },
    readings: {
      de: {
        headline: 'Fülle, Genuss & das beste Omen für 2027',
        forecast: 'Als bester Freund der kommenden Ziege 2027 gehen Sie heute Nacht mit strahlendem Glücksgefühl über die Schwelle! Ein köstliches Festmahl, großzügige Gesten und ein kleiner Glücksfund versüßen Ihren Silvesterabend.',
        love: 'Wohlige Zärtlichkeit und offene Herzen prägen Ihren Jahreswechsel.',
        work: 'Ihre Großzügigkeit hat 2026 goldene Brücken gebaut – 2027 trägt sie reiche Früchte.',
        wellbeing: 'Genießen Sie bewusst jeden Gang und starten Sie tiefenentspannt in den Neujahrsmorgen.',
        luckyColor: 'Meerespetrol',
        direction: 'Norden',
      },
      th: {
        headline: 'ความอุดมสมบูรณ์ มื้ออร่อย และลางดีรับปีมะแม 2027',
        forecast: 'ในฐานะปีนักษัตรที่สมพงศ์ยิ่งกับปีมะแม 2027 คุณจึงก้าวข้ามปีคืนนี้ด้วยพลังความสุขเต็มเปี่ยม มื้อฉลองแสนอร่อย น้ำใจที่อบอุ่น และโชคลาภเล็กๆ ช่วยปิดท้ายปี 2026 อย่างงดงาม',
        love: 'ความรักละมุนละไมและหัวใจที่เปิดกว้างสร้างค่ำคืนที่น่าประทับใจ',
        work: 'มิตรไมตรีที่คุณสร้างไว้ตลอดปี 2026 พร้อมผลิดอกออกผลในปี 2027',
        wellbeing: 'ลิ้มรสความสุขอย่างพอดี แล้วเริ่มต้นเช้าวันปีใหม่อย่างสดชื่นผ่อนคลาย',
        luckyColor: 'เขียวน้ำทะเลลึก',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Abundance, good food, and golden harmony for 2027',
        forecast: 'As a natural ally of the incoming Year of the Goat 2027, you cross midnight wrapped in warm good fortune! A generous feast, cheerful toasts, and a delightful little stroke of luck sweeten your evening.',
        love: 'Tender affection and open hearts make this countdown glow.',
        work: 'Your generosity built golden bridges throughout 2026 — watch them flourish in 2027.',
        wellbeing: 'Savor every course mindfully and wake up gently on New Year’s morning.',
        luckyColor: 'Deep Sea Teal',
        direction: 'North',
      },
      ru: {
        headline: 'Изобилие, вкусный стол и счастливый знак на 2027 год',
        forecast: 'Как верный союзник наступающего года Козы 2027, вы переступаете порог полуночи под счастливой звездой! Щедрый ужин, добрые тосты и приятный сюрприз украсят этот вечер.',
        love: 'Нежность и открытые сердца создадут волшебную новогоднюю атмосферу.',
        work: 'Ваша доброжелательность в 2026 году принесёт богатые плоды в 2027-м.',
        wellbeing: 'Наслаждайтесь праздником в меру и встретьте первое утро года отдохнувшими.',
        luckyColor: 'Глубокий морской',
        direction: 'Север',
      },
      zh: {
        headline: '福气盈门，佳肴满桌，与2027羊年天生合拍',
        forecast: '作为即将到来的2027羊年三合贵人，你在今晚零点将迎来满满福气！丰盛团圆宴、大方馈赠与意想不到的小惊喜，为你的跨年夜锦上添花。',
        love: '温润体贴、心意相通，甜蜜携手跨入新年。',
        work: '2026年广结善缘，2027年必将收获累累硕果。',
        wellbeing: '细品佳肴、张弛有度，以舒展好状态迎接元旦清晨。',
        luckyColor: '深海青蓝',
        direction: '正北方',
      },
      fr: {
        headline: 'Abondance, belle table et merveilleux présage pour 2027',
        forecast: 'Allié naturel de la Chèvre qui ouvre 2027, vous franchissez minuit sous une étoile très favorable ! Un repas gourmand, des élans généreux et un joli clin d’œil du sort illuminent votre réveillon.',
        love: 'Tendresse douce et cœurs ouverts subliment le passage à la nouvelle année.',
        work: 'Votre générosité de 2026 a bâti des ponts précieux qui porteront leurs fruits en 2027.',
        wellbeing: 'Savourez chaque plat en conscience et accueillez le 1er janvier reposé.',
        luckyColor: 'Bleu pétrole marin',
        direction: 'Nord',
      },
      es: {
        headline: 'Abundancia, buena mesa y gran armonía para 2027',
        forecast: 'Como aliado natural del entrante Año de la Cabra 2027, cruzas la medianoche rodeado de buena estrella. Una cena espléndida, brindis afectuosos y un pequeño golpe de suerte endulzan tu noche.',
        love: 'Ternura genuina y corazones abiertos iluminan el cambio de año.',
        work: 'Tu generosidad de 2026 tendió puentes valiosos que florecerán en 2027.',
        wellbeing: 'Saborea cada plato con calma y amanece renovado el primer día del año.',
        luckyColor: 'Azul petróleo marino',
        direction: 'Norte',
      },
      it: {
        headline: 'Abbondanza, buona tavola e auspici d’oro per il 2027',
        forecast: 'Alleato naturale del nuovo Anno della Capra 2027, varchi la mezzanotte sotto una stella splendida! Una cena deliziosa, gesti generosi e un piccolo colpo di fortuna impreziosiscono la serata.',
        love: 'Dolcezza sincera e cuori aperti rendono magico il passaggio al nuovo anno.',
        work: 'La tua generosità del 2026 ha costruito ponti preziosi che fioriranno nel 2027.',
        wellbeing: 'Gusta ogni portata con calma e risvegliati sereno la mattina di Capodanno.',
        luckyColor: 'Blu petrolio marino',
        direction: 'Nord',
      },
    },
  },
] as const;

export function getThaiZodiacSign(signId: ThaiZodiacId): ThaiZodiacSign {
  return THAI_ZODIAC_SIGNS.find((s) => s.id === signId) ?? THAI_ZODIAC_SIGNS[6];
}
