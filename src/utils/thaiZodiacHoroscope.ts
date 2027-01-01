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
export const DEFAULT_ZODIAC_SIGN: ThaiZodiacId = 'goat'; // 2027 = Year of the Goat (ปีมะแม)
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
 * Standard cycle anchor: 1924 = Rat (ปีชวด), 1988 = Naga (ปีมะโรง), 2027 = Goat (ปีมะแม).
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
  const inner = ZODIAC_SVG_PATHS[signId] ?? ZODIAC_SVG_PATHS.goat;
  return `<svg viewBox="0 0 28 28" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

export const THAI_HOROSCOPE_UI_LABELS: Record<LangCode, ThaiHoroscopeUiLabels> = {
  de: {
    heading: 'Thailändisches Tageshoroskop · Pi Naksat (ปีนักษัตร)',
    subtitle: 'Klassischer 12-Jahres-Tierkreis nach thailändischer Horasasat-Tradition — Ausgabe Nr. 20',
    issueDateBadge: '1. Januar 2027',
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
    subtitle: 'พยากรณ์ 12 นักษัตรประจำวันศุกร์ที่ 1 มกราคม 2027 — ฉบับที่ 20',
    issueDateBadge: '1 มกราคม 2027',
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
    subtitle: 'Traditional 12-year Thai Horasasat almanac — Issue No. 20',
    issueDateBadge: '1 January 2027',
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
    subtitle: 'Традиционный 12-летний тайский календарь на 1 января 2027 — Выпуск № 20',
    issueDateBadge: '1 января 2027',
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
    subtitle: '传统泰式历法运势指南 · 2027年1月1日 — 第20期',
    issueDateBadge: '2027年1月1日',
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
    subtitle: 'Almanach traditionnel des 12 signes thaïlandais — Édition n° 20',
    issueDateBadge: '1er janvier 2027',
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
    subtitle: 'Almanaque tradicional de los 12 signos tailandeses — Edición n.º 20',
    issueDateBadge: '1 de enero de 2027',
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
    subtitle: 'Almanacco tradizionale dei 12 segni thailandesi — Edizione n. 20',
    issueDateBadge: '1° gennaio 2027',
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
    luckyNumbers: ['01', '20', '74'],
    compatibleWith: 'naga',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Ratte', th: 'ปีชวด (หนู)', en: 'Rat', ru: 'Крыса', zh: '鼠', fr: 'Rat', es: 'Rata', it: 'Topo' },
    readings: {
      de: {
        headline: 'Wacher Neujahrsstart mit klarem Kompass',
        forecast: 'Am ersten Morgen des Jahres 2027 sprudeln Ihre Ideen schneller als ein frisch gebrühter Eiskaffee in Ari. Nutzen Sie den heutigen Feiertag für einen kostenlosen Museums- oder Tempelbesuch – dort fällt Ihnen ein genialer Einfall für das erste Quartal zu.',
        love: 'Ein entspannter Neujahrsspaziergang öffnet Raum für ehrliche Herzensgespräche.',
        work: 'Kluger Blick auf neue 2027-Tarife und Preise schützt Ihr Januar-Budget.',
        wellbeing: 'In Bangkok vormittags noch Maske einpacken – morgen bläst der Nordostwind die Luft frei.',
        luckyColor: 'Indigoblau',
        direction: 'Norden',
      },
      th: {
        headline: 'เปิดศักราชใหม่ด้วยสติแจ่มใสและเข็มทิศที่แม่นยำ',
        forecast: 'เช้าวันแรกของปี 2027 ความคิดสร้างสรรค์ของคุณแล่นฉิวเป็นพิเศษ ลองใช้โอกาสวันหยุดเที่ยวชมพิพิธภัณฑ์หรือไหว้พระที่เปิดเข้าฟรีวันนี้ แล้วไอเดียดีๆ สำหรับไตรมาสแรกจะผุดขึ้นมาเอง',
        love: 'การเดินเล่นรับลมปีใหม่แบบไม่ต้องรีบร้อนช่วยให้สองใจเปิดรับกันมากขึ้น',
        work: 'วางแผนงบเดือนมกราคมอย่างรอบคอบรับโครงสร้างราคาและภาษีใหม่ได้อย่างชาญฉลาด',
        wellbeing: 'หากอยู่ในกรุงเทพฯ พกหน้ากากกันฝุ่นช่วงเช้า พรุ่งนี้ลมหนาวจะช่วยพัดอากาศให้โปร่งขึ้น',
        luckyColor: 'น้ำเงินคราม',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Crisp New Year start with a clear compass',
        forecast: 'On the opening Friday of 2027, your ideas flow sharper than fresh iced coffee in Bangkok. Take advantage of today’s free national museum and park entry — quiet inspiration strikes when you step away from screens.',
        love: 'An unhurried New Year’s stroll invites warm, candid conversation.',
        work: 'Smart budgeting around 2027’s new fuel and tax rules keeps January stress-free.',
        wellbeing: 'Keep a mask handy in hazy Bangkok today before tomorrow’s cool breeze clears the air.',
        luckyColor: 'Indigo Blue',
        direction: 'North',
      },
      ru: {
        headline: 'Ясный старт 2027 года и верный компас',
        forecast: 'В первую пятницу нового года ваши мысли удивительно свежи. Воспользуйтесь бесплатным входом в музеи и парки Таиланда — именно там придёт блестящая идея на первый квартал.',
        love: 'Спокойная прогулка 1 января подарит искренний и тёплый разговор.',
        work: 'Внимательный взгляд на январский бюджет и новые цены убережёт от лишних трат.',
        wellbeing: 'В Бангкоке возьмите маску от дымки — уже завтра свежий ветер очистит небо.',
        luckyColor: 'Индиго',
        direction: 'Север',
      },
      zh: {
        headline: '元旦思路澄明，新年第一步稳健起航',
        forecast: '2027年第一个清晨，你的头脑格外清醒敏锐。不妨趁今天泰国国家博物馆与公园免费开放去走走，轻松漫步间便会收获第一季度的绝妙灵感。',
        love: '一场不赶时间的元旦散步，让彼此敞开心扉、感情升温。',
        work: '提前盘点新年油价与税制变化，让一月财务安排从容不迫。',
        wellbeing: '曼谷今日仍有轻度雾霾记得戴口罩，明日起冷空气将吹散尘埃。',
        luckyColor: '靛蓝色',
        direction: '正北方',
      },
      fr: {
        headline: 'Premier matin de 2027 clair et inspiré',
        forecast: 'En ce vendredi du Nouvel An, votre esprit pétille d’idées nettes. Profitez de l’entrée gratuite dans les musées et parcs nationaux : une idée brillante pour le premier trimestre y germera tout naturellement.',
        love: 'Une promenade tranquille du 1er janvier favorise de beaux échanges sincères.',
        work: 'Un coup d’œil lucide sur votre budget de janvier vous assure une belle sérénité.',
        wellbeing: 'Gardez un masque à Bangkok ce matin en attendant le vent frais de demain.',
        luckyColor: 'Bleu indigo',
        direction: 'Nord',
      },
      es: {
        headline: 'Arranque lúcido de 2027 con brújula firme',
        forecast: 'En este primer viernes del año tus ideas fluyen con gran nitidez. Aprovecha la entrada gratuita a museos y parques nacionales: pasear sin prisas te regalará una gran ocurrencia para enero.',
        love: 'Un paseo sereno de Año Nuevo abre espacio a charlas sinceras.',
        work: 'Revisar con calma tu presupuesto ante las nuevas tarifas de 2027 te dará ventaja.',
        wellbeing: 'En Bangkok lleva mascarilla hoy; mañana el frente frío limpiará el aire.',
        luckyColor: 'Azul índigo',
        direction: 'Norte',
      },
      it: {
        headline: 'Primo giorno del 2027 limpido e ispirato',
        forecast: 'Nel primo venerdì del nuovo anno la tua mente corre veloce e chiara. Sfrutta l’ingresso gratuito nei musei e nei parchi nazionali: un’ottima intuizione per il trimestre arriverà passeggiando.',
        love: 'Una camminata lenta di Capodanno regala confidenze sincere.',
        work: 'Uno sguardo attento al budget di gennaio ti mette al riparo da spese superflue.',
        wellbeing: 'A Bangkok tieni la mascherina oggi: domani la brezza fresca ripulirà l’aria.',
        luckyColor: 'Blu indaco',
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
    luckyNumbers: ['02', '16', '80'],
    compatibleWith: 'rooster',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Büffel', th: 'ปีฉลู (วัว)', en: 'Ox', ru: 'Бык', zh: '牛', fr: 'Buffle', es: 'Buey', it: 'Bue' },
    readings: {
      de: {
        headline: 'Solider Grundstein für ein ruhiges Erfolgsjahr',
        forecast: 'Während andere noch die letzte Silvester-Müdigkeit abschütteln, starten Sie mit wohltuender Bodenhaftung in den 1. Januar. Ein gemeinsames Frühstück mit Familie oder engen Freunden schenkt genau die Rückendeckung, aus der Ihre besten 2027-Pläne wachsen.',
        love: 'Warmherzige Beständigkeit wirkt heute anziehender als jedes große Versprechen.',
        work: 'Ein ruhiger Blick auf langfristige Ziele zahlt sich schon in den kommenden Wochen aus.',
        wellbeing: 'Kräftige Ausdauer — packen Sie für die Abkühlung ab morgen eine leichte Jacke bereit.',
        luckyColor: 'Warmes Ocker',
        direction: 'Südosten',
      },
      th: {
        headline: 'วางรากฐานมั่นคงรับปีแห่งความสำเร็จอย่างสงบงาม',
        forecast: 'ขณะที่หลายคนยังพักฟื้นจากคืนฉลอง คุณกลับเริ่มต้นวันที่ 1 มกราคมด้วยความสดชื่นและมั่นคง มื้อเช้าพร้อมครอบครัวหรือคนสนิทจะเติมพลังใจให้แผนใหญ่ในปี 2027 เดินหน้าได้อย่างราบรื่น',
        love: 'ความอบอุ่นและใส่ใจในเรื่องเล็กน้อยมีเสน่ห์ยิ่งกว่าคำสัญญาใหญ่โต',
        work: 'ทบทวนเป้าหมายระยะยาวแบบใจเย็นแล้วจะเห็นจังหวะเติบโตชัดเจนในไม่ช้า',
        wellbeing: 'สุขภาพแข็งแรง เตรียมเสื้อคลุมไว้รับลมเย็นที่จะลงมาตั้งแต่วันพรุ่งนี้',
        luckyColor: 'เหลืองดินอบอุ่น',
        direction: 'ตะวันออกเฉียงใต้',
      },
      en: {
        headline: 'Steady cornerstone for a rewarding 2027',
        forecast: 'While half the country sleeps in after midnight fireworks, you welcome January 1 with reassuring poise. A relaxed breakfast with family or trusted friends anchors the calm momentum that will carry your 2027 plans far.',
        love: 'Warm dependability speaks volumes today — small gestures glow brightest.',
        work: 'Sketching two realistic milestones for Q1 pays steady dividends all season.',
        wellbeing: 'Strong energy — keep a light sweater ready for tomorrow’s cool front.',
        luckyColor: 'Warm Ochre',
        direction: 'Southeast',
      },
      ru: {
        headline: 'Прочный фундамент для успешного 2027 года',
        forecast: 'Пока многие ещё отсыпаются после фейерверков, вы встречаете 1 января спокойно и собранно. Неспешный завтрак с близкими подарит опору, из которой вырастут лучшие планы года.',
        love: 'Тёплая забота и верность сегодня дороже любых громких обещаний.',
        work: 'Спокойный план на первый квартал быстро докажет свою эффективность.',
        wellbeing: 'Отличный тонус — приготовьте лёгкую кофту к завтрашнему похолоданию.',
        luckyColor: 'Тёплая охра',
        direction: 'Юго-восток',
      },
      zh: {
        headline: '脚踏实地，为丰收之年打下稳固基石',
        forecast: '当许多人还在跨年补觉时，你已带着沉稳愉悦的心情开启1月1日。与家人挚友共享一顿丰盛早茶，将为你的2027年注入持久而踏实的底气。',
        love: '细水长流的关怀与陪伴，比华丽誓言更能打动人心。',
        work: '静心梳理一季度重点目标，稳扎稳打自会迎来回报。',
        wellbeing: '精力充沛，别忘为明日降温提前备好薄外套。',
        luckyColor: '暖赭黄',
        direction: '东南方',
      },
      fr: {
        headline: 'Première pierre solide d’une belle année',
        forecast: 'Pendant que beaucoup récupèrent du réveillon, vous entamez le 1er janvier avec une sérénité exemplaire. Un petit-déjeuner partagé avec vos proches nourrit l’élan calme qui portera tout votre 2027.',
        love: 'Votre tendresse constante touche davantage que les grands discours.',
        work: 'Clarifier calmement vos priorités du trimestre vous place en position idéale.',
        wellbeing: 'Belle forme : préparez un gilet léger avant la fraîcheur annoncée demain.',
        luckyColor: 'Ocre chaud',
        direction: 'Sud-Est',
      },
      es: {
        headline: 'Base sólida para un 2027 lleno de logros',
        forecast: 'Mientras otros descansan tras la fiesta, estrenas el 1 de enero con calma admirable. Un desayuno compartido con tu gente recarga la serenidad que impulsará tus mejores metas del año.',
        love: 'Tu cercanía constante vale hoy mucho más que cualquier promesa grandilocuente.',
        work: 'Definir dos objetivos claros para el trimestre dará frutos muy pronto.',
        wellbeing: 'Buena vitalidad; ten a mano una prenda ligera ante el descenso térmico de mañana.',
        luckyColor: 'Ocre cálido',
        direction: 'Sureste',
      },
      it: {
        headline: 'Pietra salda per un 2027 ricco di risultati',
        forecast: 'Mentre molti recuperano dalla notte di festa, inauguri il 1° gennaio con calma rassicurante. Una colazione lenta con gli affetti più cari nutre la stabilità dei tuoi progetti migliori.',
        love: 'Affetto concreto e piccoli gesti valgono oggi più di mille promesse.',
        work: 'Tracciare con calma gli obiettivi del primo trimestre ti darà grande solidità.',
        wellbeing: 'Buona energia: prepara una giacca leggera per il calo termico di domani.',
        luckyColor: 'Ocra calda',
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
    luckyNumbers: ['05', '20', '77'],
    compatibleWith: 'horse',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Tiger', th: 'ปีขาล (เสือ)', en: 'Tiger', ru: 'Тигр', zh: '虎', fr: 'Tigre', es: 'Tigre', it: 'Tigre' },
    readings: {
      de: {
        headline: 'Frischer Tatendrang am ersten Tag von 2027',
        forecast: 'Auf der Couch liegen ist heute definitiv nicht Ihr Stil: Ob Strandspaziergang, Ausflug in einen kostenlosen Nationalpark oder Sonnenaufgang im Norden – Bewegung an der frischen Luft weckt Ihren ganzen 2027-Ehrgeiz.',
        love: 'Begeisternde Offenheit sorgt für strahlende Momente zu zweit.',
        work: 'Ihr Mut für ein neues Projekt im Januar findet rasch überraschende Unterstützer.',
        wellbeing: 'Auf Feiertagsstraßen entspannt fahren – die Rückreisewelle beginnt erst morgen richtig.',
        luckyColor: 'Smaragdgrün',
        direction: 'Nordosten',
      },
      th: {
        headline: 'พลังลุยเต็มเปี่ยมตั้งแต่วันแรกของศักราช 2027',
        forecast: 'การนอนนิ่งอยู่บ้านไม่ใช่สไตล์ของคุณในวันนี้ ไม่ว่าจะเดินรับลมทะเล เที่ยวอุทยานแห่งชาติฟรี หรือขึ้นดอยรับแสงแรก การได้ขยับตัวกลางแจ้งจะปลุกไฟฝันปี 2027 ให้ลุกโชน',
        love: 'ความเปิดเผยจริงใจสร้างช่วงเวลาสุดประทับใจร่วมกับคนพิเศษ',
        work: 'ความกล้าเริ่มต้นโปรเจกต์ใหม่ในเดือนมกราคมจะดึงดูดผู้สนับสนุนเกินคาด',
        wellbeing: 'เดินทางท่องเที่ยวขับขี่ใจเย็น เว้นระยะปลอดภัยตลอดช่วงวันหยุดยาว',
        luckyColor: 'เขียวมรกต',
        direction: 'ตะวันออกเฉียงเหนือ',
      },
      en: {
        headline: 'Fresh momentum on Day One of 2027',
        forecast: 'Lounging indoors all day is simply not your style: whether exploring a free national park, strolling a sunny beach, or catching mountain air up North, getting outside ignites your best 2027 ambitions.',
        love: 'Bright, generous enthusiasm sparks effortless joy with someone close.',
        work: 'Your boldness for a fresh January venture quickly wins unexpected backers.',
        wellbeing: 'Stay unhurried on holiday highways — safety beats speed every single time.',
        luckyColor: 'Emerald Green',
        direction: 'Northeast',
      },
      ru: {
        headline: 'Свежий порыв в первый день 2027 года',
        forecast: 'Сидеть на диване 1 января точно не для вас: прогулка у моря, бесплатный нацпарк или горный воздух Севера мгновенно разбудят ваши самые смелые планы на 2027 год.',
        love: 'Искренний задор подарит яркие эмоции и тёплую близость.',
        work: 'Смелый январский замысел скоро найдёт неожиданных союзников.',
        wellbeing: 'На праздничных дорогах сохраняйте спокойный темп и внимание.',
        luckyColor: 'Изумрудный',
        direction: 'Северо-восток',
      },
      zh: {
        headline: '元旦活力满满，迎着阳光开启新征程',
        forecast: '窝在沙发里绝非你的风格：趁着国家公园免费开放去踏青、漫步海滩或感受泰北清风，户外好风光会瞬间点燃你2027年的满满斗志。',
        love: '热情坦率的表达，为二人世界增添耀眼笑声。',
        work: '一月勇于尝试的新点子，很快就会收获意外助力。',
        wellbeing: '假期自驾出行保持从容车速，平安顺畅最重要。',
        luckyColor: '祖母绿',
        direction: '东北方',
      },
      fr: {
        headline: 'Bel élan dès le premier jour de 2027',
        forecast: 'Rester sur le canapé n’est vraiment pas votre style : balade en bord de mer, parc national gratuit ou air frais du Nord, le grand air réveille aussitôt vos ambitions pour 2027.',
        love: 'Votre enthousiasme rayonnant crée de superbes moments à deux.',
        work: 'Votre audace pour un nouveau projet de janvier séduit vite des soutiens.',
        wellbeing: 'Gardez une conduite souple et prudente sur les routes de vacances.',
        luckyColor: 'Vert émeraude',
        direction: 'Nord-Est',
      },
      es: {
        headline: 'Impulso renovado en el primer día de 2027',
        forecast: 'Quedarte inmóvil en casa no va contigo: ya sea paseando por la playa, visitando un parque nacional gratuito o respirando aire del norte, salir hoy despierta toda tu ambición.',
        love: 'Tu entusiasmo contagioso llena el día de complicidad y risas.',
        work: 'La valentía para lanzar una iniciativa en enero suma apoyos pronto.',
        wellbeing: 'Conduce con calma en las rutas festivas; la prudencia siempre gana.',
        luckyColor: 'Verde esmeralda',
        direction: 'Noreste',
      },
      it: {
        headline: 'Slancio vitale fin dal primo giorno del 2027',
        forecast: 'Restare sul divano oggi non fa per te: una passeggiata in spiaggia, un parco nazionale gratuito o l’aria limpida del Nord accendono subito le tue ambizioni per il 2027.',
        love: 'Entusiasmo schietto e luminoso regala momenti splendidi in coppia.',
        work: 'Il coraggio su un nuovo progetto di gennaio attira presto alleati inattesi.',
        wellbeing: 'Guida con calma sulle strade di festa: la prudenza vale più della fretta.',
        luckyColor: 'Verde smeraldo',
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
    luckyNumbers: ['04', '18', '68'],
    compatibleWith: 'goat',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Hase', th: 'ปีเถาะ (กระต่าย)', en: 'Rabbit', ru: 'Кролик', zh: '兔', fr: 'Lièvre', es: 'Conejo', it: 'Coniglio' },
    readings: {
      de: {
        headline: 'Dreiklang mit der Ziege 2027: Ihr Glücksjahr erwacht',
        forecast: 'Willkommen im Jahr der Ziege – einem Ihrer harmonischsten Verbündeten im thailändischen Tierkreis! Schon am 1. Januar spüren Sie eine federleichte Zuversicht, die Türen im Privaten wie im Kreativen mühelos öffnet.',
        love: 'Zärtliche Verbundenheit und sanfte Worte prägen einen zauberhaften Feiertag.',
        work: 'Die ersten Monate 2027 tragen Ihre künstlerische und diplomatische Handschrift.',
        wellbeing: 'Tief entspannt — ein ruhiger Tempelbesuch oder Kaffee am Wasser tut der Seele gut.',
        luckyColor: 'Celadon-Blau',
        direction: 'Westen',
      },
      th: {
        headline: 'รับพลังปีมะแม 2027 ปีสมพงศ์ที่เปิดทางแห่งความสุข',
        forecast: 'ยินดีต้อนรับสู่ปีมะแมซึ่งเป็นปีพันธมิตรอันยอดเยี่ยมของคุณ ตั้งแต่วันที่ 1 มกราคม คุณจะสัมผัสได้ถึงความเบาสบายและโอกาสดีๆ ที่เปิดรับทั้งเรื่องส่วนตัวและความคิดสร้างสรรค์',
        love: 'ความอ่อนโยนและคำพูดละมุนใจทำให้วันขึ้นปีใหม่อบอวลด้วยความสุข',
        work: 'ช่วงต้นปี 2027 เหมาะอย่างยิ่งกับการใช้ทักษะศิลปะและการเจรจาอย่างนุ่มนวล',
        wellbeing: 'จิตใจผ่องใส แวะทำบุญไหว้พระหรือจิบกาแฟริมน้ำช่วยเติมความสงบเต็มที่',
        luckyColor: 'ฟ้าศิลาดล',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'In harmony with 2027’s Goat: your bright year wakes',
        forecast: 'Welcome to the Year of the Goat — one of your finest natural allies in the Thai zodiac! Already on January 1, an effortless grace surrounds you, smoothing conversations and lighting up creative possibilities.',
        love: 'Gentle affection and unhurried togetherness make this holiday glow.',
        work: 'Early 2027 rewards your tact, taste, and collaborative instinct.',
        wellbeing: 'Wonderfully serene — a quiet temple visit or waterfront coffee restores everything.',
        luckyColor: 'Celadon Blue',
        direction: 'West',
      },
      ru: {
        headline: 'В созвучии с годом Козы 2027: время лёгких побед',
        forecast: 'Наступил год Козы — один из лучших союзников вашего знака! Уже 1 января вы ощутите редкую лёгкость, которая мягко открывает нужные двери и в любви, и в творчестве.',
        love: 'Нежность и спокойное тепло украсят первый день года.',
        work: 'Начало 2027 года щедро вознаградит ваш вкус и дипломатичность.',
        wellbeing: 'Внутренний покой — чашка кофе у воды или тихий храм подарят гармонию.',
        luckyColor: 'Селадоново-голубой',
        direction: 'Запад',
      },
      zh: {
        headline: '喜迎三合羊年，温柔好运自元旦启程',
        forecast: '2027羊年正式到来，作为你的天然三合贵人年，运势从1月1日便展现轻盈明朗的气象。人际舒畅、灵感丰沛，许多心愿正悄然向你靠近。',
        love: '温柔体贴、默契如水，享受一段格外治愈的元旦时光。',
        work: '新年伊始极利审美创意与温和沟通，合作事半功倍。',
        wellbeing: '心境宁静自在，去水边喝杯咖啡或进寺祈福最舒心。',
        luckyColor: '青瓷蓝',
        direction: '正西方',
      },
      fr: {
        headline: 'En accord parfait avec l’année de la Chèvre 2027',
        forecast: 'Bienvenue dans l’année de la Chèvre, l’un de vos plus fidèles alliés du zodiaque thaï ! Dès ce 1er janvier, une aisance lumineuse fluidifie vos échanges et inspire vos projets créatifs.',
        love: 'Douce complicité et mots délicats illuminent cette journée fériée.',
        work: 'Le début de 2027 récompense votre finesse, votre goût et votre sens du dialogue.',
        wellbeing: 'Sérénité profonde : un café au bord de l’eau ou une visite de temple vous ressource.',
        luckyColor: 'Bleu céladon',
        direction: 'Ouest',
      },
      es: {
        headline: 'En sintonía con la Cabra 2027: despierta tu buena estrella',
        forecast: 'Llega el Año de la Cabra, uno de tus grandes aliados del zodiaco tailandés. Desde este 1 de enero sientes una ligereza especial que allana charlas, afectos y planes creativos.',
        love: 'Ternura serena y gestos suaves convierten el festivo en un regalo.',
        work: 'El arranque de 2027 premia tu diplomacia y buen gusto.',
        wellbeing: 'Calma plena: un café frente al agua o una visita a un templo renuevan el ánimo.',
        luckyColor: 'Azul celadón',
        direction: 'Oeste',
      },
      it: {
        headline: 'In armonia con la Capra 2027: si apre un anno felice',
        forecast: 'Benvenuto nell’Anno della Capra, uno dei tuoi alleati naturali nello zodiaco thailandese! Già dal 1° gennaio avverti una grazia leggera che apre porte negli affetti e nella creatività.',
        love: 'Dolcezza sincera e parole gentili rendono splendido questo giorno di festa.',
        work: 'L’inizio del 2027 premia tatto, buon gusto e spirito di collaborazione.',
        wellbeing: 'Grande serenità: un caffè sull’acqua o una sosta al tempio rigenerano l’anima.',
        luckyColor: 'Blu celadon',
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
    luckyNumbers: ['08', '20', '91'],
    compatibleWith: 'rat',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Naga (Drache)', th: 'ปีมะโรง (พญานาค)', en: 'Naga (Dragon)', ru: 'Нага (Дракон)', zh: '龙（那伽）', fr: 'Naga (Dragon)', es: 'Naga (Dragón)', it: 'Naga (Drago)' },
    readings: {
      de: {
        headline: 'Goldene Morgenröte über großen 2027-Plänen',
        forecast: 'Noch ganz beflügelt vom Glanz des Wat Arun wachen Sie mit großen Visionen in den 1. Januar auf. Ihr Charisma wirkt heute wie ein Magnet für gute Nachrichten – schreiben Sie jene eine ehrgeizige Idee auf, die dieses Jahr prägen soll.',
        love: 'Herzliche Großzügigkeit lässt Funken und Lachen leicht aufblühen.',
        work: 'Großes Denken trifft auf gutes Timing: 2027 bietet Bühne für Ihre Führungskraft.',
        wellbeing: 'Starke Vitalität — gönnen Sie sich nach langer Silvesternacht frische Früchte und Sonne.',
        luckyColor: 'Morgenrot-Karmesin',
        direction: 'Osten',
      },
      th: {
        headline: 'อรุณรุ่งสีทองส่องทางสู่เป้าหมายใหญ่ปี 2027',
        forecast: 'ยังคงเต็มเปี่ยมด้วยแรงบันดาลใจจากแสงไฟฉลองข้ามปี คุณตื่นรับวันที่ 1 มกราคมด้วยวิสัยทัศน์กว้างไกล บุคลิกอันโดดเด่นดึงดูดข่าวดี ลองจดหนึ่งเป้าหมายใหญ่ที่อยากทำให้สำเร็จในปีนี้ไว้เลย',
        love: 'ความใจกว้างและอบอุ่นทำให้บรรยากาศความรักเปล่งประกายสดใส',
        work: 'คิดการใหญ่ถูกจังหวะ ปี 2027 พร้อมเปิดเวทีให้ภาวะผู้นำของคุณเฉิดฉาย',
        wellbeing: 'พลังกายสมบูรณ์ เติมผลไม้สดและรับแสงแดดอ่อนๆ หลังคืนฉลองจะยิ่งสดชื่น',
        luckyColor: 'แดงอรุณรุ่ง',
        direction: 'ทิศตะวันออก',
      },
      en: {
        headline: 'Golden dawn over bold 2027 horizons',
        forecast: 'Still glowing from Wat Arun’s midnight spectacle, you step into January 1 with expansive vision. Your charisma attracts upbeat news effortlessly — put pen to paper on the signature ambition you want 2027 to remember.',
        love: 'Warm generosity keeps laughter and romance sparkling all day.',
        work: 'Big thinking meets right timing: 2027 opens a bright stage for your leadership.',
        wellbeing: 'Vibrant vitality — fresh tropical fruit and sunlight recharge you fast.',
        luckyColor: 'Dawn Crimson',
        direction: 'East',
      },
      ru: {
        headline: 'Золотой рассвет над большими планами 2027 года',
        forecast: 'Вдохновлённые огнями новогодней ночи, вы входите в 1 января с масштабным видением. Ваша харизма притягивает добрые вести — запишите сегодня главную амбициозную цель года.',
        love: 'Щедрость души и тепло подарят яркий, радостный день.',
        work: 'Смелый размах совпадает с удачным моментом: 2027 год оценит ваше лидерство.',
        wellbeing: 'Отличный заряд сил — свежие фрукты и солнце быстро восстановят после праздника.',
        luckyColor: 'Рассветный кармин',
        direction: 'Восток',
      },
      zh: {
        headline: '旭日东升，宏大蓝图照亮2027开篇',
        forecast: '带着跨年夜璀璨光影的鼓舞，你以开阔格局迎来1月1日。今天的你好运与好消息频频敲门，不妨落笔写下最想在2027年实现的旗舰目标。',
        love: '大方热情的互动，让元旦充满笑声与心动。',
        work: '宏伟构想恰逢良机，新一年正是展现领导力的闪亮舞台。',
        wellbeing: '元气充沛，享用新鲜热带水果与冬日暖阳更能快速回血。',
        luckyColor: '晨曦绯红',
        direction: '正东方',
      },
      fr: {
        headline: 'Aube dorée sur vos grands élans de 2027',
        forecast: 'Encore porté par la magie du réveillon, vous abordez le 1er janvier avec une vision ample et lumineuse. Notez aujourd’hui ce grand projet qui donnera tout son relief à votre année 2027.',
        love: 'Votre générosité rayonnante fait fleurir sourires et tendresse.',
        work: 'Voir grand au bon moment : 2027 offre une belle scène à votre leadership.',
        wellbeing: 'Belle énergie : fruits frais et soleil doux vous rechargent aussitôt.',
        luckyColor: 'Cramoisi d’aurore',
        direction: 'Est',
      },
      es: {
        headline: 'Amanecer dorado para tus grandes metas de 2027',
        forecast: 'Aún inspirado por la magia de medianoche, estrenas el 1 de enero con mirada amplia. Tu carisma atrae buenas noticias; escribe hoy ese proyecto ilusionante que definirá tu 2027.',
        love: 'Tu generosidad cálida llena el día de risas y chispa.',
        work: 'Pensar en grande coincide con el momento justo para liderar.',
        wellbeing: 'Vitalidad plena: fruta fresca y sol suave recargan pilas enseguida.',
        luckyColor: 'Carmesí aurora',
        direction: 'Este',
      },
      it: {
        headline: 'Alba dorata sui tuoi grandi progetti del 2027',
        forecast: 'Ancora carico della magia di mezzanotte, entri nel 1° gennaio con visione ampia e luminosa. Metti nero su bianco l’obiettivo più ambizioso che vuoi far brillare nel 2027.',
        love: 'Generosità e calore accendono sorrisi e complicità per tutto il giorno.',
        work: 'Pensare in grande incontra il momento giusto: il 2027 premia la tua guida.',
        wellbeing: 'Bella energia: frutta fresca e sole gentile ti ricaricano in un attimo.',
        luckyColor: 'Cremisi d’aurora',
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
    luckyNumbers: ['06', '27', '54'],
    compatibleWith: 'ox',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Schlange', th: 'ปีมะเส็ง (งูเล็ก)', en: 'Snake', ru: 'Змея', zh: '蛇', fr: 'Serpent', es: 'Serpiente', it: 'Serpente' },
    readings: {
      de: {
        headline: 'Feine Beobachtungsgabe am ruhigen Neujahrstag',
        forecast: 'Wo andere laut feiern, genießen Sie am 1. Januar die stille Kunst des Durchblicks. Während die Märkte feiertagsbedingt ruhen, erkennen Sie bereits genau, welche Trends 2027 Bestand haben – und welche bloß heiße Luft sind.',
        love: 'Geheimnisvolle Anziehungskraft und tiefe Gespräche im kleinen Kreis.',
        work: 'Gold, Wechselkurse und neue Regeln: Ihr strategischer Blick verschafft Vorsprung.',
        wellbeing: 'Gönnen Sie Körper und Geist eine ruhige Stunde abseits des Trubels.',
        luckyColor: 'Amethystviolett',
        direction: 'Süden',
      },
      th: {
        headline: 'สายตาเฉียบคมท่ามกลางความสงบของวันขึ้นปีใหม่',
        forecast: 'ขณะที่หลายคนยังคงสนุกสนานกับงานเลี้ยง คุณกลับเพลิดเพลินกับความสงบและความชัดเจนในวันที่ 1 มกราคม แม้วันนี้ตลาดหุ้นปิดทำการ แต่สัญชาตญาณของคุณมองออกแล้วว่าเทรนด์ใดจะไปได้ไกลในปี 2027',
        love: 'เสน่ห์น่าค้นหาและบทสนทนาลึกซึ้งกับคนรู้ใจสร้างความประทับใจไม่รู้ลืม',
        work: 'การอ่านเกมเศรษฐกิจและกติกาใหม่ตั้งแต่ต้นปีทำให้คุณก้าวนำคนอื่นหนึ่งก้าว',
        wellbeing: 'ให้เวลาตัวเองพักผ่อนเงียบๆ สักชั่วโมงเพื่อฟื้นฟูสมดุลทั้งกายและใจ',
        luckyColor: 'ม่วงอเมทิสต์',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Quiet clarity and sharp foresight on New Year’s Day',
        forecast: 'While holiday bustle echoes elsewhere, you savor January 1 with calm discernment. Even with Thai markets paused for the holiday, your instinct already separates lasting 2027 opportunities from passing noise.',
        love: 'Magnetic poise and meaningful conversation shine in intimate company.',
        work: 'Reading gold, currency, and policy shifts early gives you a clear edge.',
        wellbeing: 'Carve out one unhurried quiet hour to reset mind and posture.',
        luckyColor: 'Amethyst Violet',
        direction: 'South',
      },
      ru: {
        headline: 'Тонкая проницательность в тихий день 1 января',
        forecast: 'Пока вокруг ещё звучат отголоски праздника, вы наслаждаетесь спокойной ясностью. Даже в выходной день ваша интуиция безошибочно отличает сильные тренды 2027 года от мимолётного шума.',
        love: 'Глубокое притяжение и душевная беседа в узком кругу.',
        work: 'Раннее понимание новых правил и курсов подарит заметное преимущество.',
        wellbeing: 'Подарите себе тихий час отдыха вдали от суеты.',
        luckyColor: 'Аметистовый',
        direction: 'Юг',
      },
      zh: {
        headline: '静观新岁，敏锐洞察先人一步',
        forecast: '在元旦假期的悠闲氛围里，你偏爱独享一份清醒与从容。即便今日金融市场休市，你的直觉也早已看透2027年哪些趋势值得深耕、哪些只是浮云。',
        love: '沉静迷人的魅力，最适合与知己或伴侣深度倾谈。',
        work: '提早读懂金价、汇率与新政动向，助你在开年抢占先机。',
        wellbeing: '留出一小时安静独处，让身心彻底舒展重启。',
        luckyColor: '紫水晶色',
        direction: '正南方',
      },
      fr: {
        headline: 'Lucidité sereine en ce paisible 1er janvier',
        forecast: 'Loin de l’agitation, vous savourez la clarté tranquille du Jour de l’An. Même marchés fermés, votre flair distingue déjà les vraies tendances porteuses de 2027 des simples effets de mode.',
        love: 'Magnétisme discret et confidences profondes en petit comité.',
        work: 'Votre lecture stratégique des nouveaux caps économiques vous donne de l’avance.',
        wellbeing: 'Offrez-vous une heure de vrai silence pour recharger corps et esprit.',
        luckyColor: 'Violet améthyste',
        direction: 'Sud',
      },
      es: {
        headline: 'Mirada aguda en la calma del 1 de enero',
        forecast: 'Lejos del bullicio, disfrutas hoy de una lucidez serena. Incluso con los mercados en festivo, tu intuición ya distingue qué tendencias de 2027 tienen futuro real.',
        love: 'Atractivo sutil y conversaciones profundas en ambiente íntimo.',
        work: 'Leer con antelación los cambios de precios y normas te da clara ventaja.',
        wellbeing: 'Resérvate una hora tranquila lejos del ruido para recobrar equilibrio.',
        luckyColor: 'Violeta amatista',
        direction: 'Sur',
      },
      it: {
        headline: 'Sguardo lucido nella quiete del Capodanno',
        forecast: 'Mentre altrove domina il brusio festivo, ti godi la chiarezza calma del 1° gennaio. Anche a mercati chiusi il tuo fiuto distingue subito i veri trend del 2027 dal semplice rumore.',
        love: 'Fascino discreto e dialoghi profondi in compagnia selezionata.',
        work: 'Leggere in anticipo le nuove regole economiche ti regala un vantaggio netto.',
        wellbeing: 'Concediti un’ora di quiete vera lontano dalla folla per ricaricarti.',
        luckyColor: 'Viola ametista',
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
    luckyNumbers: ['07', '20', '85'],
    compatibleWith: 'goat',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Pferd', th: 'ปีมะเมีย (ม้า)', en: 'Horse', ru: 'Лошадь', zh: '马', fr: 'Cheval', es: 'Caballo', it: 'Cavallo' },
    readings: {
      de: {
        headline: 'Goldene Stabübergabe: Vom Pferde-Schwung ins Ziegen-Glück',
        forecast: 'Ihr eigenes Jahr 2026 liegt frisch hinter Ihnen – und mit der Ziege übernimmt 2027 ausgerechnet Ihr engster Seelenverwandter im Tierkreis! Am 1. Januar spüren Sie pure Befreiung, Reiselust und warme Zustimmung von allen Seiten.',
        love: 'Herzenswärme und spielerische Leichtigkeit prägen diesen Neujahrsfreitag.',
        work: 'Der Schwung aus dem Vorjahr trägt Sie mühelos in die ersten Chancen des Januars.',
        wellbeing: 'Beste Laune und viel Schwung — ein Sprung ins Meer oder kühle Bergluft krönt den Tag.',
        luckyColor: 'Sonnenkoralle',
        direction: 'Süden',
      },
      th: {
        headline: 'ส่งไม้ต่ออย่างสง่างาม จากปีมะเมียสู่ปีมะแมคู่สมพงศ์',
        forecast: 'ปีมะเมีย 2026 เพิ่งผ่านพ้นไปอย่างงดงาม และปีมะแม 2027 ที่เข้ามาก็คือปีคู่มิตรที่เข้าขากับคุณที่สุด! วันที่ 1 มกราคมนี้เต็มไปด้วยความเบาสบาย พลังท่องเที่ยว และแรงสนับสนุนอบอุ่นรอบทิศ',
        love: 'บรรยากาศสดใสเป็นกันเอง เต็มไปด้วยเสียงหัวเราะและความเข้าใจ',
        work: 'แรงส่งจากปีที่ผ่านมาช่วยให้คุณเปิดฉากเดือนมกราคมได้อย่างราบรื่น',
        wellbeing: 'อารมณ์แจ่มใส พลังเหลือเฟือ ออกไปรับลมทะเลหรืออากาศเย็นบนดอยจะยิ่งสดชื่น',
        luckyColor: 'ส้มปะการังสดใส',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Golden handoff: Horse momentum meets Goat harmony',
        forecast: 'Your own Year of the Horse just wrapped in style — and 2027’s Goat happens to be your closest zodiac ally! January 1 arrives with buoyant freedom, sunny wanderlust, and warm goodwill from everyone you meet.',
        love: 'Playful warmth and effortless laughter light up this New Year Friday.',
        work: 'Last year’s momentum glides straight into early-January wins.',
        wellbeing: 'High spirits all day — a breezy beach walk or crisp highland view crowns it.',
        luckyColor: 'Sun Coral',
        direction: 'South',
      },
      ru: {
        headline: 'Золотая эстафета: удача Лошади переходит в год Козы',
        forecast: 'Ваш яркий 2026 год завершился красиво — а наступивший 2027-й, год Козы, является вашим ближайшим союзником! 1 января принесёт лёгкость, радость дорог и тёплую поддержку близких.',
        love: 'Искренняя теплота и лёгкий смех украсят первую пятницу года.',
        work: 'Прошлогодний импульс плавно открывает первые январские успехи.',
        wellbeing: 'Прекрасный настрой — морской бриз или горный воздух подарят вдохновение.',
        luckyColor: 'Солнечный коралл',
        direction: 'Юг',
      },
      zh: {
        headline: '六合交棒，骏马余威携手羊年好运齐飞',
        forecast: '属于你的2026马年刚圆满落幕，2027羊年恰是与你最投缘的六合之年！元旦当天你心情明朗、出行顺畅，处处都能收获善意与掌声。',
        love: '明媚热烈的陪伴与轻松欢笑，点亮新年第一个周五。',
        work: '去年的冲劲无缝延续，开年即可顺势拿下好彩头。',
        wellbeing: '元气满满，海风漫步或登高吸氧都能让你神清气爽。',
        luckyColor: '暖阳珊瑚红',
        direction: '正南方',
      },
      fr: {
        headline: 'Passage de relais doré vers la complice année de la Chèvre',
        forecast: 'Votre année 2026 s’achève en beauté — et 2027 ouvre l’année de la Chèvre, votre plus fidèle complice ! Ce 1er janvier respire la liberté, le soleil et la bienveillance.',
        love: 'Chaleur joyeuse et complicité légère illuminent ce vendredi férié.',
        work: 'Votre bel élan de 2026 se prolonge sans effort dès les premiers jours de janvier.',
        wellbeing: 'Superbe forme : bord de mer ou grand air des collines subliment la journée.',
        luckyColor: 'Corail soleil',
        direction: 'Sud',
      },
      es: {
        headline: 'Relevo de oro: tu impulso brilla en el Año de la Cabra',
        forecast: 'Acabas de cerrar tu gran año 2026 y llega 2027, el Año de la Cabra, tu gran aliada del zodiaco. Este 1 de enero trae libertad, ganas de viajar y afecto sincero.',
        love: 'Alegría cálida y risas compartidas llenan este primer viernes del año.',
        work: 'La inercia positiva de 2026 abre camino a logros tempranos en enero.',
        wellbeing: 'Excelente ánimo: playa soleada o aire fresco de montaña redondean el día.',
        luckyColor: 'Coral solar',
        direction: 'Sur',
      },
      it: {
        headline: 'Passaggio d’oro: il tuo slancio sposa l’Anno della Capra',
        forecast: 'Hai appena chiuso alla grande il tuo 2026 e il 2027 porta la Capra, tua alleata più fedele! Il 1° gennaio profuma di libertà, viaggi e calorosa sintonia.',
        love: 'Calore gioioso e leggerezza accendono questo primo venerdì dell’anno.',
        work: 'Lo slancio dell’anno passato ti guida dritto verso i primi successi di gennaio.',
        wellbeing: 'Ottimo umore: una passeggiata al mare o l’aria fresca del Nord completano la festa.',
        luckyColor: 'Corallo solare',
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
    luckyNumbers: ['01', '20', '88'],
    compatibleWith: 'pig',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Ziege', th: 'ปีมะแม (แพะ)', en: 'Goat', ru: 'Коза', zh: '羊', fr: 'Chèvre', es: 'Cabra', it: 'Capra' },
    readings: {
      de: {
        headline: 'Willkommen im Jahr der Ziege 2027 – heute gehört Ihnen die Bühne!',
        forecast: 'Endlich ist es da: Am 1. Januar 2027 übernimmt Ihr eigenes Zeichen Pi Mamae offiziell das Zepter! Freundliche Begegnungen, glückliche Fügungen und kreative Klarheit begrüßen Sie gleich am ersten Tag – machen Sie sich einen mutigen Wunsch zur Gewohnheit.',
        love: 'Warme Zuneigung und echte Wertschätzung umgeben Sie heute wie ein Schutzmantel.',
        work: '2027 belohnt Ihre Feinfühligkeit, Ihr Stilgefühl und ruhige Ausdauer doppelt.',
        wellbeing: 'Strahlende Balance — ein Neujahrsbesuch im Tempel oder im Park bringt extra Rückenwind.',
        luckyColor: 'Neujahrsgold',
        direction: 'Osten',
      },
      th: {
        headline: 'ยินดีต้อนรับสู่ปีมะแม 2027 — ปีแห่งความรุ่งโรจน์ของคุณเริ่มต้นแล้ว!',
        forecast: 'มาถึงแล้วอย่างเป็นทางการ! วันที่ 1 มกราคม 2027 คือการเปิดศักราชปีมะแมของคุณอย่างเต็มภาคภูมิ มิตรไมตรี โชคดีเล็กๆ และความคิดสร้างสรรค์ที่แจ่มชัดกำลังต้อนรับคุณตั้งแต่วันแรกของปี',
        love: 'ความรักอบอุ่นและคำชื่นชมจริงใจโอบล้อมคุณตลอดวันขึ้นปีใหม่',
        work: 'ปี 2027 พร้อมตอบแทนความละเอียดอ่อน รสนิยม และความมุ่งมั่นของคุณอย่างงดงาม',
        wellbeing: 'สมดุลกายใจดีเยี่ยม การทำบุญตักบาตรหรือเดินรับลมในสวนช่วยเสริมพลังมงคล',
        luckyColor: 'ทองรับอรุณ',
        direction: 'ทิศตะวันออก',
      },
      en: {
        headline: 'Welcome to 2027, Year of the Goat — today is your curtain call!',
        forecast: 'It has officially arrived: on January 1, 2027, your sign Pi Mamae steps proudly onto center stage! Warm encounters, lucky timing, and calm creative clarity greet you from morning onward — claim your boldest wish for the year.',
        love: 'Tender appreciation and genuine closeness surround you all day.',
        work: '2027 doubly rewards your taste, empathy, and quiet persistence.',
        wellbeing: 'Luminous balance — a temple blessing or sunlit park walk boosts your glow.',
        luckyColor: 'New Year Gold',
        direction: 'East',
      },
      ru: {
        headline: 'Добро пожаловать в ваш год Козы 2027 — сцена ваша!',
        forecast: 'Этот момент настал: 1 января 2027 года ваш знак Пи Мамэ официально вступает в права! Тёплые встречи, удачные совпадения и вдохновляющая ясность сопровождают вас с самого утра.',
        love: 'Искреннее тепло и забота окутывают вас весь праздничный день.',
        work: '2027 год щедро вознаградит ваш тонкий вкус, такт и спокойную настойчивость.',
        wellbeing: 'Сияющее равновесие — прогулка в парке или визит в храм усилят удачу.',
        luckyColor: 'Новогоднее золото',
        direction: 'Восток',
      },
      zh: {
        headline: '喜迎2027本命羊年启幕，今日聚光灯为你而亮！',
        forecast: '属于你的2027羊年今日正式开启！从元旦清晨起，温和吉气、巧合好运与澄明创意便纷纷向你聚拢，勇敢写下今年最期待的心愿吧。',
        love: '真挚爱意与温柔赞美环绕左右，幸福感满满。',
        work: '2027年格外垂青你的好品味、同理心与稳健韧性。',
        wellbeing: '身心通透平衡，去寺庙祈福或公园漫步更能纳福开运。',
        luckyColor: '新春鎏金',
        direction: '正东方',
      },
      fr: {
        headline: 'Bienvenue dans votre année de la Chèvre 2027 !',
        forecast: 'Votre grand millésime s’ouvre officiellement ce 1er janvier 2027 ! Belles rencontres, heureux hasards et inspiration limpide vous accueillent dès le matin : osez voir beau pour cette année.',
        love: 'Tendresse sincère et belle reconnaissance vous entourent aujourd’hui.',
        work: '2027 récompense pleinement votre sens esthétique, votre tact et votre constance.',
        wellbeing: 'Harmonie radieuse : une halte au temple ou dans un parc décuple votre sérénité.',
        luckyColor: 'Or du Nouvel An',
        direction: 'Est',
      },
      es: {
        headline: '¡Bienvenido a tu Año de la Cabra 2027: el escenario es tuyo!',
        forecast: 'Por fin llegó el día: este 1 de enero de 2027 inaugura oficialmente tu signo Pi Mamae. Encuentros cálidos, golpes de suerte y claridad creativa te reciben desde la mañana.',
        love: 'Afecto genuino y cercanía luminosa te arropan durante todo el día.',
        work: '2027 premiará con creces tu buen gusto, empatía y perseverancia.',
        wellbeing: 'Equilibrio radiante: visitar un templo o pasear al sol recarga tu buena estrella.',
        luckyColor: 'Oro de Año Nuevo',
        direction: 'Este',
      },
      it: {
        headline: 'Benvenuto nel tuo Anno della Capra 2027: oggi la scena è tua!',
        forecast: 'È finalmente arrivato: il 1° gennaio 2027 consacra ufficialmente il tuo segno Pi Mamae! Incontri fortunati, coincidenze felici e lucidità creativa ti salutano fin dal mattino.',
        love: 'Affetto autentico e calore sincero ti avvolgono per tutta la giornata.',
        work: 'Il 2027 premia al doppio il tuo buon gusto, l’empatia e la costanza.',
        wellbeing: 'Equilibrio luminoso: una visita al tempio o una camminata al sole porta fortuna.',
        luckyColor: 'Oro di Capodanno',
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
    luckyNumbers: ['09', '21', '48'],
    compatibleWith: 'rat',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: { de: 'Affe', th: 'ปีวอก (ลิง)', en: 'Monkey', ru: 'Обезьяна', zh: '猴', fr: 'Singe', es: 'Mono', it: 'Scimmia' },
    readings: {
      de: {
        headline: 'Neugieriger Geist entdeckt die schönsten Neujahrs-Ecken',
        forecast: 'Während andere noch überlegen, wo es heute Mittagessen gibt, haben Sie bereits den besten versteckten Café-Geheimtipp und die entspannteste Route rund um die Feiertags-Staus gefunden. Ihr Wortwitz sorgt an jedem Tisch für gute Laune.',
        love: 'Charmante Neckereien und gemeinsame Abenteuerlust verbinden wunderbar.',
        work: 'Eine clevere Idee beim Kaffeetrinken legt den Grundstein für ein starkes Q1.',
        wellbeing: 'Genug schlafen und bei Sonnenschein zwischendurch im Schatten durchatmen.',
        luckyColor: 'Kobaltblau',
        direction: 'Nordwesten',
      },
      th: {
        headline: 'ช่างสังเกตและเปี่ยมไหวพริบ ค้นพบมุมเด็ดรับวันขึ้นปีใหม่',
        forecast: 'ขณะที่คนอื่นยังลังเลว่าจะไปไหนดี คุณกลับเจอคาเฟ่ลับสุดชิลและเส้นทางเลี่ยงรถติดได้ก่อนใคร อารมณ์ขันที่เป็นธรรมชาติของคุณสร้างรอยยิ้มให้ทุกวงสนทนาในวันที่ 1 มกราคม',
        love: 'การหยอกล้ออย่างน่ารักและชวนกันออกสำรวจที่ใหม่ๆ เติมความหวานได้ดีเยี่ยม',
        work: 'ไอเดียฉับไวระหว่างจิบกาแฟอาจกลายเป็นจุดเริ่มต้นงานเด่นต้นปี',
        wellbeing: 'พักผ่อนให้เพียงพอและหลบแดดร้อนช่วงบ่ายบ้างเพื่อคงความสดใส',
        luckyColor: 'น้ำเงินโคบอลต์',
        direction: 'ตะวันตกเฉียงเหนือ',
      },
      en: {
        headline: 'Curious mind discovers the finest New Year’s Day gems',
        forecast: 'Before anyone else decides on lunch, you have already tracked down the best tucked-away café and the smartest shortcut past holiday traffic. Your quick wit keeps every table laughing into the afternoon.',
        love: 'Playful banter and shared curiosity make today effortlessly charming.',
        work: 'One bright spark over iced coffee lays the groundwork for a nimble Q1.',
        wellbeing: 'Catch up on rest after midnight festivities and hydrate in the warm afternoon sun.',
        luckyColor: 'Cobalt Blue',
        direction: 'Northwest',
      },
      ru: {
        headline: 'Любознательный ум найдёт лучшие уголки 1 января',
        forecast: 'Пока остальные только выбирают место для обеда, вы уже открыли уютное кафе и самый удобный маршрут без пробок. Ваше остроумие создаст лёгкую атмосферу за любым столом.',
        love: 'Весёлые шутки и тяга к маленьким открытиям сблизят ещё сильнее.',
        work: 'Удачная мысль за чашкой кофе задаст тон успешному январю.',
        wellbeing: 'Выспитесь после праздника и не забывайте о воде в тёплый полдень.',
        luckyColor: 'Кобальтово-синий',
        direction: 'Северо-запад',
      },
      zh: {
        headline: '机灵探店，解锁元旦最惬意的小众惊喜',
        forecast: '别人还在纠结午饭去哪儿，你早已锁定一家宝藏咖啡馆和避开拥堵的绝佳路线。你的幽默风趣，让元旦每一场聚会都笑声不断。',
        love: '妙语连珠与共同探险的兴致，令彼此感情格外鲜活。',
        work: '喝咖啡时灵光一闪的好点子，将为一季度打开灵活新局面。',
        wellbeing: '跨年后记得补足睡眠，午后艳阳高照时注意防晒补水。',
        luckyColor: '钴蓝色',
        direction: '西北方',
      },
      fr: {
        headline: 'Esprit curieux à l’affût des plus belles pépites du 1er janvier',
        forecast: 'Avant même que les autres ne choisissent où déjeuner, vous avez déjà trouvé le café discret et l’itinéraire fluide loin des bouchons. Votre humour met tout le monde de belle humeur.',
        love: 'Complicité espiègle et envie de découverte enchantent la journée.',
        work: 'Une idée astucieuse autour d’un café glace prépare un premier trimestre agile.',
        wellbeing: 'Récupérez bien de la nuit et profitez de l’ombre aux heures chaudes.',
        luckyColor: 'Bleu cobalt',
        direction: 'Nord-Ouest',
      },
      es: {
        headline: 'Mente curiosa descubre los mejores rincones del 1 de enero',
        forecast: 'Antes de que el grupo decida dónde comer, tú ya encontraste la cafetería con encanto y la ruta sin atascos. Tu ingenio mantiene la sonrisa viva toda la tarde.',
        love: 'Guiños cómplices y ganas de explorar juntos llenan el día de chispa.',
        work: 'Una chispa brillante tomando café sienta bases ágiles para el trimestre.',
        wellbeing: 'Recupera sueño tras la fiesta e hidrátate bien bajo el sol de mediodía.',
        luckyColor: 'Azul cobalto',
        direction: 'Noroeste',
      },
      it: {
        headline: 'Mente curiosa scova le perle migliori del Capodanno',
        forecast: 'Prima ancora che gli altri scelgano dove pranzare, hai già trovato il caffè perfetto e la strada più scorrevole. La tua ironia brillante mette subito di buonumore la compagnia.',
        love: 'Leggerezza, battute e voglia di esplorare insieme accendono la giornata.',
        work: 'Un lampo geniale davanti a un caffè prepara un trimestre agile e brillante.',
        wellbeing: 'Recupera il sonno della notte di festa e bevi molta acqua al sole.',
        luckyColor: 'Blu cobalto',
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
    luckyNumbers: ['10', '27', '63'],
    compatibleWith: 'ox',
    ratings: { love: 4, work: 5, wellbeing: 5 },
    names: { de: 'Hahn', th: 'ปีระกา (ไก่)', en: 'Rooster', ru: 'Петух', zh: '鸡', fr: 'Coq', es: 'Gallo', it: 'Gallo' },
    readings: {
      de: {
        headline: 'Klare Linie und entspannter Stolz am Neujahrstag',
        forecast: 'Ein frisches Kalenderblatt liegt vor Ihnen – und kaum jemand liebt sauber geordnete Anfänge so sehr wie Sie! Erlauben Sie sich heute dennoch ein ausgiebiges Mittagsschläfchen zwischen Ihren klugen 2027-Notizen.',
        love: 'Aufrichtige Komplimente und feines Stilgefühl verzaubern Ihr Gegenüber.',
        work: 'Ihre strukturierte Planung für den Januar erspart Ihnen ab Montag jede Hektik.',
        wellbeing: 'Ausgesprochen klarer Kopf — sanfte Dehnübungen sorgen für lockeren Start.',
        luckyColor: 'Champagnergold',
        direction: 'Westen',
      },
      th: {
        headline: 'เปิดปฏิทินใหม่ด้วยความเรียบร้อยและภูมิใจอย่างผ่อนคลาย',
        forecast: 'หน้าปฏิทินใบแรกของปี 2027 ช่างถูกใจคนรักความเป็นระเบียบอย่างคุณ จดแผนสำคัญไว้พอหอมปากหอมคอ แล้วอนุญาตให้ตัวเองงีบพักกลางวันหรือนั่งจิบชาอย่างสบายใจบ้างนะ',
        love: 'คำชมจริงใจและบุคลิกมีรสนิยมสร้างเสน่ห์น่าประทับใจตลอดวัน',
        work: 'การวางตารางงานเดือนมกราคมล่วงหน้าช่วยให้เปิดทำงานวันจันทร์อย่างเหนือชั้น',
        wellbeing: 'สมองปลอดโปร่ง ยืดเหยียดร่างกายเบาๆ ช่วยให้สดชื่นกระฉับกระเฉง',
        luckyColor: 'ทองแชมเปญ',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'Crisp new calendar and relaxed pride on January 1',
        forecast: 'A brand-new 2027 calendar lies open — and nobody loves a spotless fresh start quite like you! Still, give yourself permission for a slow lunch or afternoon nap between jotting down your sharpest January goals.',
        love: 'Sincere compliments and effortless polish charm everyone around you.',
        work: 'Ten quiet minutes of organizing today saves hours of Monday rush.',
        wellbeing: 'Clear-headed and refreshed — gentle stretching keeps your shoulders loose.',
        luckyColor: 'Champagne Gold',
        direction: 'West',
      },
      ru: {
        headline: 'Чистый лист календаря и спокойная уверенность',
        forecast: 'Перед вами свежий календарь 2027 года — и никто не ценит безупречное начало так, как вы! Но между умными заметками обязательно позвольте себе неспешный обед и отдых.',
        love: 'Искренние комплименты и чувство стиля сегодня особенно обаятельны.',
        work: 'Десять минут спокойного планирования избавят от суеты в начале рабочей недели.',
        wellbeing: 'Ясная голова и лёгкость — мягкая разминка снимет остатки усталости.',
        luckyColor: 'Золото шампань',
        direction: 'Запад',
      },
      zh: {
        headline: '新年日历翻开第一页，秩序与从容兼得',
        forecast: '崭新的2027年历铺展开来，最懂规划的你自然神清气爽。写下几个清晰的一月目标后，也别忘给自己安排一顿慢悠悠的早午餐或午后小憩。',
        love: '得体真诚的赞美与好品味，让你在元旦格外出彩。',
        work: '今天花十分钟理顺日程，下周开工就能从容领先。',
        wellbeing: '头脑清透舒畅，适度拉伸让肩颈轻盈无压力。',
        luckyColor: '香槟金',
        direction: '正西方',
      },
      fr: {
        headline: 'Page blanche immaculée et sérénité élégante',
        forecast: 'Un calendrier tout neuf s’ouvre devant vous — et personne n’aime autant un départ soigné ! Entre deux bonnes résolutions bien rangées, accordez-vous pourtant un long déjeuner sans montre.',
        love: 'Vos compliments sincères et votre allure font merveille aujourd’hui.',
        work: 'Dix minutes d’organisation tranquille vous garantissent une rentrée fluide.',
        wellbeing: 'Esprit clair et reposé : quelques étirements doux prolongent ce confort.',
        luckyColor: 'Or champagne',
        direction: 'Ouest',
      },
      es: {
        headline: 'Calendario nuevo y elegancia serena el 1 de enero',
        forecast: 'Se estrena una agenda limpia de 2027 y nadie disfruta tanto un comienzo ordenado como tú. Aun así, regálate hoy una sobremesa larga y sin reloj entre tus buenos propósitos.',
        love: 'Elogios sinceros y buen gusto conquistan hoy sin esfuerzo.',
        work: 'Diez minutos de orden sereno evitarán prisas cuando vuelva la rutina.',
        wellbeing: 'Mente despejada y cuerpo ágil; unos estiramientos suaves redondean el día.',
        luckyColor: 'Oro champán',
        direction: 'Oeste',
      },
      it: {
        headline: 'Calendario nuovo e orgoglio sereno a Capodanno',
        forecast: 'Si apre la pagina immacolata del 2027 e nessuno ama gli inizi ordinati quanto te! Tra un buon proposito e l’altro, concediti però un pranzo lento e senza orologio.',
        love: 'Complimenti autentici e stile naturale incantano chi ti sta vicino.',
        work: 'Dieci minuti di ordine oggi ti assicurano un rientro sereno e brillante.',
        wellbeing: 'Mente limpida e leggera: un po’ di stretching scioglie ogni tensione.',
        luckyColor: 'Oro champagne',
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
    luckyNumbers: ['03', '14', '75'],
    compatibleWith: 'horse',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: { de: 'Hund', th: 'ปีจอ (สุนัข)', en: 'Dog', ru: 'Собака', zh: '狗', fr: 'Chien', es: 'Perro', it: 'Cane' },
    readings: {
      de: {
        headline: 'Herzenswärme und gute Nachrichten zum Jahresanfang',
        forecast: 'Der 1. Januar fühlt sich für Sie genau richtig an: weniger Lärm, mehr echte Nähe. Ein Anruf oder Besuch von Menschen, die Ihnen wirklich am Herzen liegen, macht diesen Freitag zum perfekten Auftakt für 2027.',
        love: 'Vertrauen und leise Zärtlichkeit schenken ein tiefes Gefühl von Zuhause.',
        work: 'Ehrlichkeit und Verlässlichkeit zahlen sich im neuen Jahr rasch doppelt aus.',
        wellbeing: 'Seelenruhe stärkt das Immunsystem — perfekt vor dem kühleren Wochenende.',
        luckyColor: 'Terrakottarot',
        direction: 'Süden',
      },
      th: {
        headline: 'อบอุ่นหัวใจและรับข่าวดีรับวันเริ่มต้นปีใหม่',
        forecast: 'วันที่ 1 มกราคมนี้ช่างลงตัวกับหัวใจคุณ ไม่ต้องวุ่นวายแต่เต็มไปด้วยความใกล้ชิดจริงใจ สายโทรศัพท์หรือการพบปะกับคนที่คุณรักจะทำให้วันศุกร์แรกของปี 2027 น่าจดจำยิ่งนัก',
        love: 'ความไว้วางใจและความห่วงใยที่เรียบง่ายให้ความรู้สึกอบอุ่นเหมือนได้กลับบ้าน',
        work: 'ความซื่อสัตย์และความสม่ำเสมอจะนำพาความเชื่อมั่นและโอกาสดีเข้ามาอย่างรวดเร็ว',
        wellbeing: 'ใจสงบสบายช่วยเสริมภูมิคุ้มกัน พร้อมรับลมเย็นช่วงสุดสัปดาห์ได้อย่างสดชื่น',
        luckyColor: 'แดงดินเผา',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Heartfelt warmth and welcome news on Day One',
        forecast: 'January 1 hits your exact sweet spot: less clamor, more genuine closeness. A warm call or unhurried visit with people you deeply care about sets the truest possible tone for your 2027.',
        love: 'Loyalty and quiet tenderness wrap the day in real comfort.',
        work: 'Your integrity and follow-through quickly earn fresh trust in the new year.',
        wellbeing: 'Peace of mind keeps you resilient ahead of the cooler weekend breeze.',
        luckyColor: 'Terracotta Red',
        direction: 'South',
      },
      ru: {
        headline: 'Душевное тепло и добрые вести в первый день года',
        forecast: '1 января идеально совпадает с вашим настроением: меньше шума, больше настоящей близости. Звонок или встреча с дорогими людьми задаст самый верный тон всему 2027 году.',
        love: 'Доверие и тихая нежность подарят чувство настоящего уюта.',
        work: 'Честность и надёжность быстро принесут заслуженное уважение в новом году.',
        wellbeing: 'Спокойствие в душе укрепляет силы перед прохладными выходными.',
        luckyColor: 'Терракотовый',
        direction: 'Юг',
      },
      zh: {
        headline: '温情暖心，元旦喜迎挚友问候与好消息',
        forecast: '1月1日正合你意：褪去喧闹，回归最真挚的陪伴。一通牵挂已久的电话或与家人的悠闲相聚，将为你的2027年定下最温暖的基调。',
        love: '忠诚相守与细微关怀，带来如家般安心的甜蜜。',
        work: '你的可靠与诚信将在新一年迅速赢得更多信任与回报。',
        wellbeing: '心情安稳即是良方，养足精神迎接周末降温。',
        luckyColor: '陶土红',
        direction: '正南方',
      },
      fr: {
        headline: 'Chaleur du cœur et bonnes nouvelles dès le 1er janvier',
        forecast: 'Ce 1er janvier vous ressemble : moins de vacarme, plus de vraie proximité. Un appel tendre ou un moment calme avec vos proches donne le plus beau tempo à votre année 2027.',
        love: 'Confiance et douceur discrète offrent un vrai sentiment d’abri.',
        work: 'Votre droiture et votre fiabilité inspirent vite de précieux appuis en 2027.',
        wellbeing: 'La paix intérieure renforce votre énergie avant le week-end plus frais.',
        luckyColor: 'Rouge terre cuite',
        direction: 'Sud',
      },
      es: {
        headline: 'Calor sincero y buenas noticias al estrenar el año',
        forecast: 'El 1 de enero encaja perfecto contigo: menos ruido y más cercanía auténtica. Una llamada cariñosa o una comida tranquila con los tuyos marca el mejor tono para 2027.',
        love: 'Lealtad y ternura serena llenan el día de bienestar.',
        work: 'Tu honestidad y constancia sumarán pronto nueva confianza en el año entrante.',
        wellbeing: 'La tranquilidad emocional te fortalece ante el fin de semana más fresco.',
        luckyColor: 'Rojo terracota',
        direction: 'Sur',
      },
      it: {
        headline: 'Calore sincero e belle notizie per aprire il 2027',
        forecast: 'Il 1° gennaio rispecchia il tuo animo: meno frastuono, più vicinanza autentica. Una telefonata affettuosa o un pranzo sereno con chi ami dà il tono migliore a tutto l’anno.',
        love: 'Fiducia e tenerezza discreta regalano un profondo senso di casa.',
        work: 'Lealtà e affidabilità ti faranno guadagnare presto nuovi consensi nel 2027.',
        wellbeing: 'La serenità interiore ricarica le difese prima del weekend più fresco.',
        luckyColor: 'Rosso terracotta',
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
    luckyNumbers: ['06', '20', '96'],
    compatibleWith: 'goat',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Schwein', th: 'ปีกุน (หมู)', en: 'Pig', ru: 'Свинья', zh: '猪', fr: 'Cochon', es: 'Cerdo', it: 'Maiale' },
    readings: {
      de: {
        headline: 'Traumstart ins freundliche Jahr der Ziege 2027',
        forecast: 'Als engster Glücksverbündeter der Ziege beginnt für Sie am 1. Januar ein rundum freundliches Jahr! Gutes Essen, entspannte Gastfreundschaft und eine überraschend erfreuliche Nachricht lassen Ihren Neujahrstag in warmem Gold schimmern.',
        love: 'Herzliche Großzügigkeit und genussvolle Stunden zu zweit oder mit Familie.',
        work: 'Rückenwind für Kooperationen: 2027 öffnet Ihnen leichte, gewinnbringende Türen.',
        wellbeing: 'Wohlgefühl pur — genießen Sie Sonne, gutes Essen und entspannte Muße.',
        luckyColor: 'Lagunenpetrol',
        direction: 'Norden',
      },
      th: {
        headline: 'เปิดฉากปีมะแม 2027 แสนรื่นรมย์ คู่บุญหนุนดวงเต็มที่',
        forecast: 'ในฐานะปีนักษัตรที่สมพงศ์ยิ่งกับปีมะแม 2027 วันที่ 1 มกราคมจึงเป็นการเริ่มต้นปีที่สดใสเป็นพิเศษ อาหารอร่อย มิตรภาพอบอุ่น และข่าวดีน่าประทับใจพร้อมแต่งแต้มวันหยุดนี้ให้เปี่ยมสุข',
        love: 'ความใจกว้างและช่วงเวลาแห่งความสุขกับคนรักหรือครอบครัวช่างลงตัว',
        work: 'ดวงความร่วมมือโดดเด่น ปี 2027 เปิดโอกาสดีๆ ให้ก้าวหน้าได้อย่างราบรื่น',
        wellbeing: 'สบายกายสบายใจเต็มร้อย รับแดดอ่อนๆ และอิ่มอร่อยกับเมนูโปรดอย่างมีความสุข',
        luckyColor: 'เขียวน้ำทะเลลากูน',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Dream start to the friendly Year of the Goat 2027',
        forecast: 'As one of the Goat’s luckiest natural allies, January 1 ushers in a remarkably welcoming year for you! Good food, easy hospitality, and an unexpectedly cheerful message bathe your holiday in warm golden luck.',
        love: 'Generous warmth and unhurried joy with partner, family, or close friends.',
        work: 'Strong tailwinds for collaboration — 2027 opens rewarding doors with ease.',
        wellbeing: 'Pure contentment — savor bright skies, good flavors, and genuine rest.',
        luckyColor: 'Lagoon Teal',
        direction: 'North',
      },
      ru: {
        headline: 'Сказочный старт дружелюбного года Козы 2027',
        forecast: 'Как один из главных союзников Козы, вы входите 1 января в удивительно благосклонный год! Вкусный стол, тёплое гостеприимство и приятная новость озарят ваш праздничный день.',
        love: 'Щедрость сердца и уютные часы с любимыми и семьёй.',
        work: 'Отличный попутный ветер для партнёрств и выгодных идей в 2027 году.',
        wellbeing: 'Полная гармония — наслаждайтесь солнцем, вкусом и заслуженным отдыхом.',
        luckyColor: 'Лагунный бирюзовый',
        direction: 'Север',
      },
      zh: {
        headline: '三合羊年吉星高照，元旦福气与美食兼得',
        forecast: '作为2027羊年的天然三合贵人，你从1月1日便迎来格外顺遂祥和的新年气场！佳肴相伴、欢聚惬意，还有一则令人欣喜的好消息悄然到来。',
        love: '宽厚温暖、笑语满堂，与伴侣家人共度甜蜜假日。',
        work: '合作运节节攀升，2027年为你轻松推开共赢之门。',
        wellbeing: '身心惬意舒泰，尽享明媚阳光、美味与悠闲时光。',
        luckyColor: '泻湖青蓝',
        direction: '正北方',
      },
      fr: {
        headline: 'Départ rêvé dans votre amie l’année de la Chèvre 2027',
        forecast: 'Allié privilégié de la Chèvre, vous ouvrez ce 1er janvier sous les plus doux auspices ! Belle table, hospitalité souriante et nouvelle réjouissante illuminent votre Jour de l’An.',
        love: 'Générosité tendre et instants savoureux avec ceux que vous aimez.',
        work: 'Vent porteur pour vos collaborations : 2027 ouvre des portes prometteuses.',
        wellbeing: 'Plénitude totale : savourez soleil, bons plats et vrai repos.',
        luckyColor: 'Bleu lagon',
        direction: 'Nord',
      },
      es: {
        headline: 'Comienzo soñado en el amable Año de la Cabra 2027',
        forecast: 'Como gran aliado natural de la Cabra, estrenas este 1 de enero un año sumamente favorable. Buena mesa, hospitalidad serena y una grata noticia iluminan tu día festivo.',
        love: 'Generosidad cálida y horas deliciosas en pareja o en familia.',
        work: 'Viento a favor para alianzas: 2027 abrirá puertas muy provechosas.',
        wellbeing: 'Bienestar pleno: disfruta del sol, los buenos sabores y el descanso real.',
        luckyColor: 'Verde laguna',
        direction: 'Norte',
      },
      it: {
        headline: 'Avvio da sogno nel favorevole Anno della Capra 2027',
        forecast: 'Alleato naturale della Capra, inauguri il 1° gennaio un anno davvero benevolo! Buona tavola, ospitalità calorosa e una notizia felice tingono d’oro il tuo Capodanno.',
        love: 'Generosità affettuosa e ore piacevoli con chi ti sta più a cuore.',
        work: 'Ottimo vento per collaborazioni e progetti condivisi nel 2027.',
        wellbeing: 'Pieno benessere: goditi il sole, il buon cibo e il meritato riposo.',
        luckyColor: 'Ottanio laguna',
        direction: 'Nord',
      },
    },
  },
] as const;

export function getThaiZodiacSign(signId: ThaiZodiacId): ThaiZodiacSign {
  return THAI_ZODIAC_SIGNS.find((s) => s.id === signId) ?? THAI_ZODIAC_SIGNS[7];
}
