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
    subtitle: 'Klassischer 12-Jahres-Tierkreis nach thailändischer Horasasat-Tradition — Ausgabe Nr. 21',
    issueDateBadge: '2. Januar 2027',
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
    subtitle: 'พยากรณ์ 12 นักษัตรประจำวันเสาร์ที่ 2 มกราคม 2027 — ฉบับที่ 21',
    issueDateBadge: '2 มกราคม 2027',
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
    subtitle: 'Traditional 12-year Thai Horasasat almanac — Issue No. 21',
    issueDateBadge: '2 January 2027',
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
    subtitle: 'Традиционный 12-летний тайский календарь на 2 января 2027 — Выпуск № 21',
    issueDateBadge: '2 января 2027',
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
    subtitle: '传统泰式历法运势指南 · 2027年1月2日 — 第21期',
    issueDateBadge: '2027年1月2日',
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
    subtitle: 'Almanach traditionnel des 12 signes thaïlandais — Édition n° 21',
    issueDateBadge: '2 janvier 2027',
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
    subtitle: 'Almanaque tradicional de los 12 signos tailandeses — Edición n.º 21',
    issueDateBadge: '2 de enero de 2027',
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
    subtitle: 'Almanacco tradizionale dei 12 segni thailandesi — Edizione n. 21',
    issueDateBadge: '2 gennaio 2027',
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
    luckyNumbers: ['02', '21', '74'],
    compatibleWith: 'monkey',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Ratte', th: 'ปีชวด (หนู)', en: 'Rat', ru: 'Крыса', zh: '鼠', fr: 'Rat', es: 'Rata', it: 'Topo' },
    readings: {
      de: {
        headline: 'Windgeklärter Kopf und kluge Abkürzungen am Samstag',
        forecast: 'Während auf der M6 und Mittraphap die Rückreisewelle stockt, glänzen Sie am 2. Januar mit messerscharfem Timing. Die frische Nordostbrise bläst nicht nur Bangkoks Feinstaub weg, sondern auch jede Unentschlossenheit in Ihren Januar-Plänen.',
        love: 'Ein gemeinsamer Kaffee unter klarem Himmel sorgt für leichte, ehrliche Nähe.',
        work: 'Nutzen Sie das ruhige Wochenende, um Behördengänge und Fristen ab Montag clever vorzubereiten.',
        wellbeing: 'Endlich durchatmen! Ein Spaziergang im Park bei sauberer Luft weckt neue Kräfte.',
        luckyColor: 'Saphirblau',
        direction: 'Norden',
      },
      th: {
        headline: 'อากาศโปร่งใจใส มองหาทางลัดได้อย่างเฉียบคมในวันเสาร์',
        forecast: 'แม้ถนนมิตรภาพและมอเตอร์เวย์ M6 จะแน่นด้วยคลื่นรถเดินทางกลับ แต่คุณกลับจับจังหวะเวลาได้ยอดเยี่ยมในวันที่ 2 มกราคม ลมหนาวที่พัดฝุ่น PM2.5 จางลงยังช่วยเคลียร์ความคิดให้แผนเดือนมกราคมคมชัดขึ้น',
        love: 'ชวนกันจิบกาแฟใต้ท้องฟ้าใสวันนี้ช่วยเติมความเข้าใจและความสบายใจ',
        work: 'ใช้เวลาว่างสุดสัปดาห์จัดระเบียบงานและธุระสำคัญล่วงหน้าก่อนเปิดทำงานวันจันทร์',
        wellbeing: 'อากาศสะอาดขึ้นมาก ออกไปเดินสูดลมเย็นในสวนช่วยเติมพลังได้ดีเยี่ยม',
        luckyColor: 'น้ำเงินไพลิน',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Wind-cleared skies and clever Saturday timing',
        forecast: 'While return traffic packs the M6 and Mittraphap, your instincts hit green lights all Saturday. The brisk northeast breeze scrubbing Bangkok’s PM2.5 haze also sweeps away hesitation from your early-January plans.',
        love: 'Coffee under clear blue skies invites warm, effortless conversation.',
        work: 'Prep next week’s errands and documents quietly today to glide past Monday bottlenecks.',
        wellbeing: 'Breathe deep — a crisp park walk in clean air resets your whole week.',
        luckyColor: 'Sapphire Blue',
        direction: 'North',
      },
      ru: {
        headline: 'Свежий ветер, ясная голова и удачные маршруты',
        forecast: 'Пока трассы заполнены потоком возвращающихся, 2 января вы безупречно выбираете время и обходные пути. Свежий северо-восточный ветер очистил не только небо, но и ваши мысли на январь.',
        love: 'Чашка кофе под чистым небом подарит лёгкость и искренний разговор.',
        work: 'Спокойная подготовка к понедельнику избавит от спешки в первые рабочие дни.',
        wellbeing: 'Воздух стал заметно чище — прогулка в парке быстро вернёт бодрость.',
        luckyColor: 'Сапфировый',
        direction: 'Север',
      },
      zh: {
        headline: '清风扫霾，周六节奏精准巧妙',
        forecast: '尽管返程车流挤满高速，你在1月2日却总能掐准最顺畅的时机。吹散曼谷尘霾的东北清风，也帮你把一月计划梳理得条理分明。',
        love: '在蓝天清风下共饮一杯咖啡，让彼此交流轻松暖心。',
        work: '周末提前打理好周一要办的事务，开年办公将格外从容。',
        wellbeing: '空气清新宜人，去公园快走半小时最能焕发活力。',
        luckyColor: '宝石蓝',
        direction: '正北方',
      },
      fr: {
        headline: 'Ciel purifié et sens du tempo ce samedi 2 janvier',
        forecast: 'Alors que les retours chargent les grands axes, votre flair choisit toujours le bon créneau. Le vent vif qui balaie les PM2.5 à Bangkok éclaire aussi vos priorités de janvier.',
        love: 'Un café en plein air sous un ciel limpide favorise une douce complicité.',
        work: 'Anticiper calmement vos démarches de lundi vous offre une longueur d’avance.',
        wellbeing: 'Enfin un air pur : une belle marche au parc recharge vos batteries.',
        luckyColor: 'Bleu saphir',
        direction: 'Nord',
      },
      es: {
        headline: 'Cielo limpio y reflejos ágiles este sábado 2 de enero',
        forecast: 'Mientras la operación retorno llena las autopistas, tu sentido del momento acierta a la primera. La brisa fresca que limpia el cielo de Bangkok también despeja tus decisiones de enero.',
        love: 'Un café al aire libre bajo cielo claro aviva charlas cercanas y sinceras.',
        work: 'Dejar listos hoy tus trámites del lunes te ahorrará prisas toda la semana.',
        wellbeing: 'Respira hondo: caminar por el parque con aire limpio renueva energías.',
        luckyColor: 'Azul zafiro',
        direction: 'Norte',
      },
      it: {
        headline: 'Cielo terso e tempismo perfetto questo sabato',
        forecast: 'Mentre i rientri affollano le autostrade, il tuo intuito sceglie sempre l’orario migliore. Il vento fresco che spazza il PM2.5 a Bangkok rende limpidi anche i tuoi piani di gennaio.',
        love: 'Un caffè all’aperto sotto il sole pulito favorisce dialoghi sinceri.',
        work: 'Preparare con calma gli impegni di lunedì ti regala una settimana scorrevole.',
        wellbeing: 'Aria finalmente limpida: una passeggiata nel verde ricarica subito.',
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
    luckyNumbers: ['04', '21', '62'],
    compatibleWith: 'snake',
    ratings: { love: 4, work: 5, wellbeing: 5 },
    names: { de: 'Büffel', th: 'ปีฉลู (วัว)', en: 'Ox', ru: 'Бык', zh: '牛', fr: 'Buffle', es: 'Buey', it: 'Bue' },
    readings: {
      de: {
        headline: 'Geduld zahlt sich im Rückreise-Trubel doppelt aus',
        forecast: 'Ob an der Koh-Chang-Fähre oder im Familienrat: Wo andere nervös hupen, bleiben Sie am Samstag die Ruhe in Person. Genau Ihre gelassene Art sorgt dafür, dass am Ende alle entspannt und pünktlich ankommen.',
        love: 'Ein verlässlicher Rat und eine warme Umarmung zählen heute mehr als große Gesten.',
        work: 'Beim PTT-Neujahrsrabatt volltanken und Haushaltszahlen ordnen – Ihr Spürsinn spart bares Geld.',
        wellbeing: 'Im kühlen Nordosten und Norden heute unbedingt Pullover oder leichte Jacke bereithalten.',
        luckyColor: 'Karamellbraun',
        direction: 'Südosten',
      },
      th: {
        headline: 'ความใจเย็นคือพลังวิเศษในวันเดินทางกลับ',
        forecast: 'ไม่ว่าจะต่อคิวเรือเฟอร์รีหรือเผชิญรถติดช่วงกลับเข้ากรุง ความนิ่งสงบของคุณในวันเสาร์ที่ 2 มกราคมช่วยคลี่คลายบรรยากาศตึงเครียดให้ทุกคนรอบข้างรู้สึกอุ่นใจและถึงจุดหมายอย่างปลอดภัย',
        love: 'ความห่วงใยที่มั่นคงและคำพูดปลอบโยนเล็กๆ ทำให้คนรักยิ่งวางใจ',
        work: 'วางแผนค่าใช้จ่ายและใช้สิทธิ์ลดราคาน้ำมันช่วงปีใหม่ได้อย่างคุ้มค่า',
        wellbeing: 'หากอยู่ภาคเหนือหรืออีสานอย่าลืมเสื้อกันหนาวรับอุณหภูมิที่ลดลง 2–4 °C',
        luckyColor: 'น้ำตาลคาราเมล',
        direction: 'ตะวันออกเฉียงใต้',
      },
      en: {
        headline: 'Calm patience pays double on return-travel Saturday',
        forecast: 'Whether waiting for a Koh Chang ferry or steering homeward traffic, your unflappable steadiness sets the tone on January 2. While others honk, your quiet planning gets everyone home relaxed and smiling.',
        love: 'Steady reassurance and small thoughtful deeds warm the whole evening.',
        work: 'Practical touches — from topping up on holiday fuel discounts to sorting receipts — pay off.',
        wellbeing: 'Layer up in the North and Isaan as the cold surge trims 2–4 °C off dawn lows.',
        luckyColor: 'Caramel Brown',
        direction: 'Southeast',
      },
      ru: {
        headline: 'Спокойствие и выдержка — ваш главный козырь в субботу',
        forecast: 'Будь то очередь на паром или плотный поток по дороге домой, 2 января именно ваше хладнокровие сохраняет гармонию для всех спутников. Без спешки вы успеете больше остальных.',
        love: 'Надёжное плечо и тёплое участие сегодня ценятся особенно высоко.',
        work: 'Практичный расчёт и порядок в мелочах сэкономят и время, и бюджет.',
        wellbeing: 'На севере и в Исане одевайтесь теплее — утренний холод ощутим.',
        luckyColor: 'Карамельный',
        direction: 'Юго-восток',
      },
      zh: {
        headline: '从容定力，在返程人潮中稳操胜券',
        forecast: '无论是在象岛码头排队还是高速返程，1月2日你沉着稳重的气场都是身旁人的定心丸。不急不躁，反而一路顺畅平安。',
        love: '务实贴心的照顾与温柔陪伴，让感情更有安全感。',
        work: '顺手整理账单并把握新年油价优惠，精打细算收获颇丰。',
        wellbeing: '泰北与东北部明显降温，早晚务必添衣保暖。',
        luckyColor: '焦糖棕',
        direction: '东南方',
      },
      fr: {
        headline: 'Votre calme olympien fait merveille ce samedi de retours',
        forecast: 'Dans les files de ferries ou sur la route du retour, votre sérénité du 2 janvier apaise tout l’entourage. Sans précipitation, vous arrivez toujours à bon port.',
        love: 'Votre constance rassurante réchauffe délicatement la soirée.',
        work: 'Un sens pratique affûté sur les petites économies du week-end porte ses fruits.',
        wellbeing: 'Prévoyez une veste chaude si vous profitez de la fraîcheur au Nord ou en Isaan.',
        luckyColor: 'Brun caramel',
        direction: 'Sud-Est',
      },
      es: {
        headline: 'La paciencia serena brilla en el sábado de regreso',
        forecast: 'Ya sea esperando el ferri en Koh Chang o en carretera, tu templanza este 2 de enero contagia calma a todo el grupo. Sin prisas llegas antes y mejor.',
        love: 'Gestos constantes y una escucha atenta fortalecen el vínculo.',
        work: 'Ordenar pequeños gastos y aprovechar descuentos del fin de semana rinde frutos.',
        wellbeing: 'Abrígate bien en el Norte e Isaan ante la bajada térmica del amanecer.',
        luckyColor: 'Marrón caramelo',
        direction: 'Sureste',
      },
      it: {
        headline: 'Calma olimpica premiata nel sabato dei rientri',
        forecast: 'Che si tratti di traghetti affollati o strade trafficate, il 2 gennaio la tua serenità tranquillizza chi viaggia con te. Senza fretta raggiungi ogni meta col sorriso.',
        love: 'Presenza concreta e parole rassicuranti scaldano la serata.',
        work: 'Piccoli accorgimenti pratici sul budget di inizio mese fanno risparmiare.',
        wellbeing: 'Al Nord e in Isaan tieni pronta una felpa per il fresco mattutino.',
        luckyColor: 'Marrone caramello',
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
    luckyNumbers: ['06', '21', '79'],
    compatibleWith: 'dog',
    ratings: { love: 5, work: 4, wellbeing: 4 },
    names: { de: 'Tiger', th: 'ปีขาล (เสือ)', en: 'Tiger', ru: 'Тигр', zh: '虎', fr: 'Tigre', es: 'Tigre', it: 'Tigre' },
    readings: {
      de: {
        headline: 'Kraftvolle Brise weckt Abenteuerlust – aber Augen auf am Meer',
        forecast: 'Das knackige Winterwetter im Norden und die frischen Böen an den Küsten passen perfekt zu Ihrem Temperament. Trotzdem rät der Tierkreis heute zur Klugheit: Rote Strandflaggen in Pattaya oder hohe Wellen am Golf sind keine Mutprobe!',
        love: 'Spontane Unternehmungen an Land sorgen für Funken und herzhaftes Lachen.',
        work: 'Ein kluger Einfall am Samstagnachmittag lässt sich ab Montag sofort umsetzen.',
        wellbeing: 'Schwungvoll und fit — am Strand Flaggen beachten und auf langen Fahrten Pausen einlegen.',
        luckyColor: 'Kiefernwaldgrün',
        direction: 'Nordosten',
      },
      th: {
        headline: 'ลมหนาวปลุกพลังลุย แต่เที่ยวทะเลวันนี้ต้องฟังธงแดง',
        forecast: 'อากาศเย็นสบายทางเหนือและลมแรงริมฝั่งเข้ากับพลังคึกคักของคุณในวันที่ 2 มกราคม แต่ดวงวันนี้เตือนให้กล้าอย่างมีสติ หากเห็นธงแดงเตือนคลื่นลมที่พัทยาหรืออ่าวไทยควรเปลี่ยนมาเที่ยวบนฝั่งแทน',
        love: 'ชวนคนพิเศษออกไปเดินตลาดหรือคาเฟ่เก๋ๆ จะเต็มไปด้วยเสียงหัวเราะ',
        work: 'ไอเดียเฉียบขาดที่ผุดขึ้นช่วงบ่ายวันเสาร์พร้อมนำไปต่อยอดได้ทันทีวันจันทร์',
        wellbeing: 'ร่างกายแข็งแรงสดชื่น อย่าลืมแวะพักยืดเส้นยืดสายหากต้องขับรถทางไกล',
        luckyColor: 'เขียวสนเข้ม',
        direction: 'ตะวันออกเฉียงเหนือ',
      },
      en: {
        headline: 'Brisk winter air fuels adventure — respect coastal flags',
        forecast: 'Cool mountain breezes up North and crisp winds ashore suit your bold streak on January 2. Still, today’s stars pair courage with smarts: skip rough seas under Pattaya red flags or Samui’s monsoon swell and explore inland gems instead.',
        love: 'A spontaneous craft-market stroll or lakeside dinner sparks easy joy.',
        work: 'One sharp Saturday afternoon brainstorm is ready to roll on Monday morning.',
        wellbeing: 'High vitality — take regular stretch breaks if tackling long return drives.',
        luckyColor: 'Pine Green',
        direction: 'Northeast',
      },
      ru: {
        headline: 'Бодрый ветер зовёт к приключениям, но на море будьте мудрее',
        forecast: 'Зимняя прохлада Севера и порывистый ветер заряжают вас энергией 2 января. Однако смелость сегодня дружит с благоразумием: при красных флагах на пляже лучше выбрать прогулку на суше.',
        love: 'Спонтанный вечерний поход на ярмарку или ужин подарит яркие эмоции.',
        work: 'Субботнее озарение легко воплотится в дело уже в начале новой недели.',
        wellbeing: 'Отличный тонус — в долгой дороге обязательно делайте остановки на отдых.',
        luckyColor: 'Хвойно-зелёный',
        direction: 'Северо-восток',
      },
      zh: {
        headline: '清寒北风激发活力，海滨游玩留意红旗',
        forecast: '泰北凉爽的冬风正合你意，1月2日精力充沛。但今日星象提醒勇敢也要讲分寸：芭堤雅海滩红旗或苏梅风浪期间，改逛陆上集市与咖啡馆更尽兴。',
        love: '来一场说走就走的文创市集约会，笑声不断。',
        work: '周六午后闪现的干练构想，周一就能直接落地推进。',
        wellbeing: '体能充沛，长途返程驾驶记得按时进服务区小憩。',
        luckyColor: '松林绿',
        direction: '东北方',
      },
      fr: {
        headline: 'Air vif et goût d’aventure — prudence face aux vagues',
        forecast: 'La fraîcheur du Nord et les brises toniques collent à votre énergie ce 2 janvier. Restez toutefois malin : face aux drapeaux rouges en mer, privilégiez une balade terrestre ou un marché artisanal.',
        love: 'Une sortie imprévue ravive complicité et éclats de rire.',
        work: 'Une intuition brillante cet après-midi trouvera un débouché concret dès lundi.',
        wellbeing: 'Belle forme — marquez des pauses régulières sur les longs trajets.',
        luckyColor: 'Vert pin',
        direction: 'Nord-Est',
      },
      es: {
        headline: 'Brisa fresca y ganas de acción, con prudencia en la costa',
        forecast: 'El aire invernal del norte encaja perfecto con tu energía este 2 de enero. Eso sí, combina arrojo con sensatez: si ondea bandera roja en la playa, disfruta planes en tierra firme.',
        love: 'Una salida espontánea a un mercado local enciende sonrisas y chispa.',
        work: 'Una idea audaz de esta tarde estará lista para arrancar el lunes.',
        wellbeing: 'Mucha vitalidad; haz descansos frecuentes si conduces de regreso.',
        luckyColor: 'Verde pino',
        direction: 'Noreste',
      },
      it: {
        headline: 'Aria frizzante e voglia di avventura, occhio al mare mosso',
        forecast: 'Il fresco del Nord e le brezze tese esaltano il tuo slancio il 2 gennaio. Abbina però coraggio e buon senso: con bandiere rosse in spiaggia meglio un giro tra mercatini e caffè.',
        love: 'Un programma improvvisato sulla terraferma regala complicità e risate.',
        work: 'Un’intuizione brillante del pomeriggio sarà subito spendibile lunedì.',
        wellbeing: 'Ottima carica: nei viaggi lunghi concediti soste regolari.',
        luckyColor: 'Verde pino',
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
    luckyNumbers: ['08', '21', '64'],
    compatibleWith: 'pig',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Hase', th: 'ปีเถาะ (กระต่าย)', en: 'Rabbit', ru: 'Кролик', zh: '兔', fr: 'Lièvre', es: 'Conejo', it: 'Coniglio' },
    readings: {
      de: {
        headline: 'Kunst, Blumen und sanfter Rückenwind im Ziegen-Jahr',
        forecast: 'Ihr feines Gespür für Schönheit blüht an diesem kühlen Samstag richtig auf – ob auf einem Kunsthandwerksmarkt wie in Chiang Mai oder bei einer ruhigen Tasse Tee daheim. Im befreundeten Jahr der Ziege fließen Gespräche und Ideen wie von selbst.',
        love: 'Aufmerksame Zuhörkunst schenkt Ihrem Lieblingsmenschen heute das schönste Geschenk.',
        work: 'Ein geschmackvoller Vorschlag findet sofort Anklang bei Partnern oder Kollegen.',
        wellbeing: 'Wohlige Balance — warmes Ingwergetränk und frische Luft tun jetzt besonders gut.',
        luckyColor: 'Porzellanblau',
        direction: 'Westen',
      },
      th: {
        headline: 'ศิลปะ ดอกไม้ และแรงหนุนละมุนใจในวันเสาร์แสนสบาย',
        forecast: 'ความรักในความงามของคุณเบ่งบานเต็มที่ในวันเสาร์อากาศเย็นสบาย ไม่ว่าจะเดินชมงานคราฟต์ดอกไม้หรือจิบชาร้อนอยู่บ้าน พลังสมพงศ์ของปีมะแมช่วยให้ทุกบทสนทนาและไอเดียราบรื่นเป็นธรรมชาติ',
        love: 'การรับฟังอย่างใส่ใจคือของขวัญที่ทำให้คนข้างกายยิ้มกว้างที่สุดวันนี้',
        work: 'ข้อเสนอที่ประณีตและมีรสนิยมของคุณจะได้รับเสียงตอบรับอย่างอบอุ่น',
        wellbeing: 'สมดุลกายใจดีเยี่ยม น้ำขิงอุ่นๆ และลมเย็นยามบ่ายช่วยให้ผ่อนคลายมาก',
        luckyColor: 'ฟ้าลายคราม',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'Craft, blooms, and gentle Year-of-the-Goat grace',
        forecast: 'Your eye for beauty shines this crisp Saturday — whether browsing artisan fairs up North or enjoying quiet tea at home. Backed by your Goat-year harmony, conversations and creative plans unfold effortlessly.',
        love: 'Attentive listening gives someone close the warmest gift of the weekend.',
        work: 'A tasteful, diplomatic touch wins quick nods from partners and peers.',
        wellbeing: 'Deeply balanced — warm ginger tea and crisp air keep spirits glowing.',
        luckyColor: 'Porcelain Blue',
        direction: 'West',
      },
      ru: {
        headline: 'Красота, уют и мягкая поддержка года Козы',
        forecast: 'Ваше чувство прекрасного расцветает в эту свежую субботу — будь то ярмарка ремёсел или спокойный чай дома. Созвучие с годом Козы делает любые беседы удивительно гармоничными.',
        love: 'Внимательное участие подарит близкому человеку настоящее тепло.',
        work: 'Тонкий вкус и дипломатичность помогут легко договориться о важном.',
        wellbeing: 'Полное равновесие — тёплый имбирный чай идеально дополнит прохладный вечер.',
        luckyColor: 'Фарфорово-голубой',
        direction: 'Запад',
      },
      zh: {
        headline: '花艺手作与柔和贵气，周六优雅舒心',
        forecast: '在这个微凉清透的周六，你的审美灵感格外动人——无论是逛清迈文创花展，还是在家泡一壶热茶，三合羊年的温和好运让一切交流与创意顺水推舟。',
        love: '用心倾听与细腻关怀，是送给身边人最好的周末礼物。',
        work: '富有美感又得体的建议，轻松赢得伙伴与同事的赞赏。',
        wellbeing: '身心柔和平静，来杯温热姜茶配清风最惬意。',
        luckyColor: '青花瓷蓝',
        direction: '正西方',
      },
      fr: {
        headline: 'Artisanat, fleurs et douce grâce de ce samedi frais',
        forecast: 'Votre sens du beau s’épanouit en ce 2 janvier vivifiant, au détour d’un marché créatif ou autour d’un thé paisible. Porté par l’année de la Chèvre, tout dialogue coule de source.',
        love: 'Votre écoute délicate offre le plus tendre des présents aujourd’hui.',
        work: 'Une proposition fine et diplomate rallie vite tous les suffrages.',
        wellbeing: 'Bel équilibre : une infusion au gingembre prolonge cette douceur.',
        luckyColor: 'Bleu porcelaine',
        direction: 'Ouest',
      },
      es: {
        headline: 'Arte, flores y suave impulso en este sábado fresco',
        forecast: 'Tu sensibilidad estética brilla el 2 de enero, ya sea paseando por ferias de artesanía o disfrutando un té tranquilo. En sintonía con la Cabra, las conversaciones fluyen con naturalidad.',
        love: 'Escuchar con calma y cariño será el mejor detalle del fin de semana.',
        work: 'Una propuesta elegante y medida convence enseguida a tus socios.',
        wellbeing: 'Gran armonía; una infusión tibia de jengibre sienta de maravilla.',
        luckyColor: 'Azul porcelana',
        direction: 'Oeste',
      },
      it: {
        headline: 'Arte, fiori e dolce armonia in questo sabato frizzante',
        forecast: 'Il tuo gusto per il bello fiorisce in questo 2 gennaio limpido, tra mercatini artigianali o un tè rilassante. Protetto dall’Anno della Capra, ogni dialogo scorre con leggerezza.',
        love: 'Un ascolto attento e affettuoso regala grande serenità a chi ami.',
        work: 'Una proposta raffinata e misurata conquista subito consensi.',
        wellbeing: 'Ottimo equilibrio: una tisana calda allo zenzero completa il relax.',
        luckyColor: 'Blu porcellana',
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
    luckyNumbers: ['09', '21', '92'],
    compatibleWith: 'rooster',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Naga (Drache)', th: 'ปีมะโรง (พญานาค)', en: 'Naga (Dragon)', ru: 'Нага (Дракон)', zh: '龙（那伽）', fr: 'Naga (Dragon)', es: 'Naga (Dragón)', it: 'Naga (Drago)' },
    readings: {
      de: {
        headline: 'Weitblick in bewegter Weltlage – kühler Kopf zahlt sich aus',
        forecast: 'Während internationale Schlagzeilen rund um Flugrouten und Ölpreise für Nervosität sorgen, behalten Sie am 2. Januar die königliche Übersicht. Wer heute ruhig rechnet statt hektisch reagiert, sichert sich die besten Karten für den Januar.',
        love: 'Großzügige Herzlichkeit und ein gemeinsames Abendessen lassen Alltagssorgen verfliegen.',
        work: 'Prüfen Sie Reise- oder Geschäftsverbindungen mit Puffer – Ihr Weitblick bewährt sich.',
        wellbeing: 'Starke Nerven, doch viel trinken bei trockener Luft und hohem UV-Index.',
        luckyColor: 'Rubinrot',
        direction: 'Osten',
      },
      th: {
        headline: 'วิสัยทัศน์กว้างไกลในวันข่าวโลกผันผวน ความนิ่งคือแต้มต่อ',
        forecast: 'แม้ข่าวต่างประเทศเรื่องเที่ยวบินและราคาน้ำมันจะทำให้หลายคนกังวล แต่วันที่ 2 มกราคมคุณยังคงมองเกมขาดและใจนิ่งเป็นพิเศษ การประเมินอย่างรอบคอบจะสร้างข้อได้เปรียบสำคัญตลอดเดือนมกราคม',
        love: 'ความอบอุ่นใจกว้างและมื้อค่ำดีๆ ช่วยคลายความเหนื่อยล้าได้อย่างวิเศษ',
        work: 'ตรวจเช็กตารางเดินทางหรือแผนงานล่วงหน้าไว้เผื่อเวลา ความรอบคอบจะช่วยได้มาก',
        wellbeing: 'พลังใจแข็งแกร่ง ดื่มน้ำให้เพียงพอในวันที่อากาศแห้งและแดดแรง',
        luckyColor: 'แดงทับทิม',
        direction: 'ทิศตะวันออก',
      },
      en: {
        headline: 'Steady foresight amid shifting global skies',
        forecast: 'While headlines about flight reroutes and energy prices unsettle others, you keep calm command on January 2. Thinking two moves ahead rather than reacting in haste hands you January’s strongest opening position.',
        love: 'Warm generosity and a relaxed Saturday dinner melt away background stress.',
        work: 'Build smart time buffers into travel and Monday schedules — foresight shines.',
        wellbeing: 'Strong resilience — stay hydrated under dry skies and high afternoon UV.',
        luckyColor: 'Ruby Red',
        direction: 'East',
      },
      ru: {
        headline: 'Ясный взгляд и выдержка на фоне мировых новостей',
        forecast: 'Пока новости о рейсах и ценах на нефть тревожат многих, 2 января вы сохраняете редкое самообладание. Спокойный расчёт на два шага вперёд даст вам сильное преимущество в январе.',
        love: 'Щедрость души и тёплый субботний ужин снимут любое напряжение.',
        work: 'Закладывайте запас времени на поездки и дела — предусмотрительность окупится.',
        wellbeing: 'Крепкий запас сил; пейте больше воды в сухую и солнечную погоду.',
        luckyColor: 'Рубиновый',
        direction: 'Восток',
      },
      zh: {
        headline: '风浪中稳守远见，冷静布局抢占先机',
        forecast: '即便国际航班变动与油价波动引人关注，你在1月2日依然沉稳大气、格局清晰。多想一步再行动，将为你在一月赢得主动权。',
        love: '大方体贴与一顿温馨的周六晚餐，瞬间抚平奔波疲惫。',
        work: '提前为行程与下周工作预留弹性时间，周密准备大有裨益。',
        wellbeing: '精力旺盛，但天气干爽且紫外线强，记得多补水防晒。',
        luckyColor: '红宝石色',
        direction: '正东方',
      },
      fr: {
        headline: 'Sang-froid et hauteur de vue ce samedi 2 janvier',
        forecast: 'Alors que l’actualité aérienne et énergétique agite les esprits, vous gardez un calme royal ce 2 janvier. Anticiper tranquillement vous donne un avantage net pour toute la rentrée.',
        love: 'Générosité chaleureuse et bon dîner dissipent toute tension.',
        work: 'Prévoyez de la marge dans vos déplacements : votre prévoyance fait mouche.',
        wellbeing: 'Belle endurance — hydratez-vous bien sous cet air sec et lumineux.',
        luckyColor: 'Rouge rubis',
        direction: 'Est',
      },
      es: {
        headline: 'Visión serena y pulso firme ante las noticias del mundo',
        forecast: 'Mientras vuelos y mercados energéticos generan ruido, tú mantienes una perspectiva impecable este 2 de enero. Planear con cabeza fría te da la mejor carta de enero.',
        love: 'Una cena relajada y gestos generosos borran cualquier tensión.',
        work: 'Añadir margen a tus traslados y agenda del lunes demostrará tu acierto.',
        wellbeing: 'Energía firme; hidrátate bien con el aire seco y el sol intenso.',
        luckyColor: 'Rojo rubí',
        direction: 'Este',
      },
      it: {
        headline: 'Sguardo lucido e sangue freddo tra le notizie globali',
        forecast: 'Mentre voli e mercati energetici agitano la cronaca, il 2 gennaio conservi calma regale. Ragionare con due mosse di anticipo ti assicura un gennaio solido.',
        love: 'Calore generoso e una bella cena del sabato sciolgono ogni pensiero.',
        work: 'Lascia un margine di sicurezza a spostamenti e scadenze: la lungimiranza paga.',
        wellbeing: 'Ottima tenuta: bevi molta acqua con l’aria asciutta e l’indice UV alto.',
        luckyColor: 'Rosso rubino',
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
    luckyNumbers: ['02', '27', '59'],
    compatibleWith: 'ox',
    ratings: { love: 4, work: 5, wellbeing: 5 },
    names: { de: 'Schlange', th: 'ปีมะเส็ง (งูเล็ก)', en: 'Snake', ru: 'Змея', zh: '蛇', fr: 'Serpent', es: 'Serpiente', it: 'Serpente' },
    readings: {
      de: {
        headline: 'Feines Gespür für Gold, Kurse und echte Qualität',
        forecast: 'Ob Thailands Goldpreis bei 57.400 Baht leicht nachgibt oder sich im Alltag neue Chancen auftun: Am 2. Januar lesen Sie Zwischentöne besser als alle anderen. Eine ruhige Stunde Nachdenken spart Ihnen im Januar gleich mehrere Umwege.',
        love: 'Weniger Worte, mehr echtes Verstehen – ein vertrauter Abend tut gut.',
        work: 'Beobachten Sie Trends still und genau; ab nächster Woche handeln Sie punktgenau.',
        wellbeing: 'Gönnen Sie sich Wärme und Ruhe, besonders bei kühlem Abendwind.',
        luckyColor: 'Pflaumenviolett',
        direction: 'Süden',
      },
      th: {
        headline: 'เฉียบคมด้านจังหวะการเงิน ทองคำ และคุณภาพชีวิต',
        forecast: 'แม้วันนี้ราคาทองคำจะย่อตัวเล็กน้อยที่ 57,400 บาท แต่สายตาวิเคราะห์ของคุณในวันที่ 2 มกราคมมองเห็นโอกาสซ่อนอยู่ชัดเจน การใช้เวลาทบทวนเงียบๆ เพียงชั่วโมงเดียวช่วยลดทางอ้อมไปได้มาก',
        love: 'ไม่ต้องพูดเยอะก็เข้าใจกัน บรรยากาศอบอุ่นเป็นกันเองช่วยเติมใจ',
        work: 'จับตาแนวโน้มตลาดและข้อมูลรอบตัวไว้เงียบๆ แล้วลงมืออย่างแม่นยำสัปดาห์หน้า',
        wellbeing: 'ดูแลความอบอุ่นของร่างกายและพักสายตาจากหน้าจอบ้างจะสดชื่นขึ้น',
        luckyColor: 'ม่วงลูกพลัม',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Sharp instincts for gold, currencies, and true value',
        forecast: 'Even as Thai gold dips slightly to 57,400 baht, your quiet eye spots real value faster than the crowd on January 2. One unhurried hour of reflection today saves multiple detours next week.',
        love: 'Quiet understanding beats loud gestures — an intimate evening restores closeness.',
        work: 'Study the numbers calmly today so Monday’s move lands right on target.',
        wellbeing: 'Stay cozy against crisp evening breezes and give your eyes a screen break.',
        luckyColor: 'Plum Violet',
        direction: 'South',
      },
      ru: {
        headline: 'Тонкое чутьё к золоту, курсам и скрытым выгодам',
        forecast: 'Даже когда золото слегка скорректировалось до 57 400 бат, 2 января вы видите глубже других. Спокойный час размышлений сэкономит массу сил на старте рабочей недели.',
        love: 'Тихое взаимопонимание сегодня ценнее любых громких слов.',
        work: 'Внимательный анализ без суеты подготовит точный шаг в понедельник.',
        wellbeing: 'Берегите тепло прохладным вечером и отдохните от экранов.',
        luckyColor: 'Сливовый',
        direction: 'Юг',
      },
      zh: {
        headline: '洞察金价汇率玄机，静思酝酿精准出手',
        forecast: '即便今日泰国金价小幅回调至57,400泰铢，1月2日的你依旧眼光毒辣，擅长看清真正价值。花一小时安静思考，能为下周省去不少弯路。',
        love: '心照不宣的默契胜过千言万语，温馨静谧的夜晚最动人。',
        work: '冷静观察市场与数字，下周开工便可精准落子。',
        wellbeing: '傍晚凉风渐起注意保暖，顺便让双眼远离屏幕好好放松。',
        luckyColor: '梅子紫',
        direction: '正南方',
      },
      fr: {
        headline: 'Flair affûté pour l’or, les devises et la vraie valeur',
        forecast: 'Même avec l’or thaï en léger repli à 57 400 bahts, votre œil fin repère les bonnes pistes ce 2 janvier. Une heure de recul tranquille vous évitera bien des détours lundi.',
        love: 'Complicité silencieuse et douceur choisie valent tous les discours.',
        work: 'Observez posément les chiffres aujourd’hui pour agir juste la semaine prochaine.',
        wellbeing: 'Couvrez-vous contre la fraîcheur du soir et reposez vos yeux.',
        luckyColor: 'Violet prune',
        direction: 'Sud',
      },
      es: {
        headline: 'Olfato fino para el oro, los cambios y el valor real',
        forecast: 'Aunque el oro tailandés ceda ligeramente a 57.400 bahts, tu intuición lee entre líneas mejor que nadie este 2 de enero. Pensar sin prisa hoy te ahorra rodeos el lunes.',
        love: 'La complicidad serena vale hoy más que mil palabras.',
        work: 'Analiza los datos con calma para dar el paso exacto la próxima semana.',
        wellbeing: 'Abrígate si refresca al caer la tarde y descansa la vista de pantallas.',
        luckyColor: 'Violeta ciruela',
        direction: 'Sur',
      },
      it: {
        headline: 'Fiuto sottile per oro, cambi e occasioni autentiche',
        forecast: 'Anche con l’oro thailandese in lieve calo a 57.400 baht, il 2 gennaio cogli sfumature che sfuggono agli altri. Un’ora di riflessione calma ti risparmia molti giri a vuoto lunedì.',
        love: 'Intesa silenziosa e serata raccolta valgono più di mille parole.',
        work: 'Studia con cura numeri e tendenze per colpire nel segno la prossima settimana.',
        wellbeing: 'Riparati dal vento fresco serale e concediti una pausa dagli schermi.',
        luckyColor: 'Viola prugna',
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
    luckyNumbers: ['07', '21', '86'],
    compatibleWith: 'goat',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Pferd', th: 'ปีมะเมีย (ม้า)', en: 'Horse', ru: 'Лошадь', zh: '马', fr: 'Cheval', es: 'Caballo', it: 'Cavallo' },
    readings: {
      de: {
        headline: 'Freie Fahrt im Herzen – selbst wenn die Autobahn bremst',
        forecast: 'Stillstand liegt Ihnen eigentlich gar nicht, doch am 2. Januar zaubert Ihre gute Laune selbst aus einer langen Rückfahrt ein kleines Roadtrip-Fest mit Moo Ping und Lieblingsmusik. Ihre Energie steckt alle Mitreisenden an.',
        love: 'Gemeinsames Lachen unterwegs oder beim Samstags-Markt schweißt wunderbar zusammen.',
        work: 'Ihr frischer Schwung ins Jahr der Ziege öffnet ab Montag überraschend schnelle Türen.',
        wellbeing: 'Bei langen Etappen regelmäßig aussteigen, strecken und reichlich Wasser trinken.',
        luckyColor: 'Mandarinorange',
        direction: 'Süden',
      },
      th: {
        headline: 'ใจยังโลดแล่นสดใส แม้วันนี้ถนนขากลับจะเคลื่อนตัวช้า',
        forecast: 'ปกติคุณไม่ชอบการรอคอย แต่ในวันที่ 2 มกราคมอารมณ์ดีของคุณกลับเปลี่ยนทริปขากลับให้สนุกเหมือนปิกนิกเคลื่อนที่พร้อมเพลงโปรดและหมูปิ้งร้อนๆ พลังบวกของคุณทำให้เพื่อนร่วมทางยิ้มได้ตลอดสาย',
        love: 'เสียงหัวเราะระหว่างเดินทางหรือเดินตลาดเย็นช่วยเติมความหวานอย่างเป็นธรรมชาติ',
        work: 'แรงส่งดีๆ จากปีมะแมคู่สมพงศ์จะช่วยให้เปิดงานวันจันทร์ได้คล่องตัวเกินคาด',
        wellbeing: 'หากนั่งรถนานอย่าลืมแวะยืดเส้นยืดสายและดื่มน้ำให้เพียงพอ',
        luckyColor: 'ส้มแมนดาริน',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Open-road spirit — even when highway traffic crawls',
        forecast: 'Gridlock is never your favorite, yet on January 2 your upbeat playlist and humor turn any return drive into an impromptu road-trip party with warm Moo Ping snacks. Your good cheer lifts everyone in the cabin.',
        love: 'Shared laughs on the road or at a breezy night market draw you closer.',
        work: 'Your natural Goat-year tailwind opens surprisingly swift doors on Monday.',
        wellbeing: 'Stretch your legs at rest stops and stay well hydrated on long stretches.',
        luckyColor: 'Mandarin Orange',
        direction: 'South',
      },
      ru: {
        headline: 'Лёгкость в пути — даже если трасса движется медленно',
        forecast: 'Стоять в пробках не в вашем характере, но 2 января ваша улыбка и любимая музыка превратят любую дорогу домой в весёлое приключение. Вы заряжаете позитивом всех попутчиков.',
        love: 'Общий смех в дороге или прогулка по вечернему рынку подарят тепло.',
        work: 'Попутный ветер года Козы откроет быстрые возможности уже с понедельника.',
        wellbeing: 'В пути чаще разминайтесь на остановках и пейте чистую воду.',
        luckyColor: 'Мандариновый',
        direction: 'Юг',
      },
      zh: {
        headline: '心怀坦途，哪怕返程缓行也能一路欢歌',
        forecast: '向来爱自由的你虽不喜堵车，但1月2日好心情配好歌单，加上沿途烤猪肉串香气，照样把返程开出公路旅行的快乐，感染全车欢笑。',
        love: '旅途中的默契逗趣或夜市漫步，让感情格外热络。',
        work: '六合羊年贵人加持，周一复工便有望迎来顺畅好消息。',
        wellbeing: '长途乘车或驾车记得定时活动筋骨、补充水分。',
        luckyColor: '蜜橘橙',
        direction: '正南方',
      },
      fr: {
        headline: 'Esprit libre et belle humeur, même dans les bouchons',
        forecast: 'L’immobilité n’est pas votre fort, mais ce 2 janvier votre bonne humeur et votre playlist transforment le trajet du retour en escapade joyeuse. Tout le monde profite de votre entrain.',
        love: 'Rires complices en chemin ou au marché du soir rapprochent tendrement.',
        work: 'L’élan de l’année de la Chèvre vous ouvre des pistes rapides dès lundi.',
        wellbeing: 'Pensez à marcher cinq minutes à chaque aire de repos et à bien boire.',
        luckyColor: 'Orange mandarine',
        direction: 'Sud',
      },
      es: {
        headline: 'Espíritu libre y buen humor incluso con tráfico lento',
        forecast: 'No te gustan los atascos, pero este 2 de enero tu música y tu sonrisa convierten cualquier trayecto de vuelta en una fiesta sobre ruedas. Contagias optimismo a todo el grupo.',
        love: 'Risas en ruta o paseando por un mercado nocturno avivan la chispa.',
        work: 'La afinidad con el Año de la Cabra acelera buenas puertas desde el lunes.',
        wellbeing: 'Estira las piernas en las paradas y mantente bien hidratado.',
        luckyColor: 'Naranja mandarina',
        direction: 'Sur',
      },
      it: {
        headline: 'Spirito libero e buonumore anche nel traffico di rientro',
        forecast: 'Restare fermo in coda non fa per te, ma il 2 gennaio la tua allegria e la musica giusta trasformano il viaggio di ritorno in una festa. Porti il sorriso a tutti i compagni di viaggio.',
        love: 'Risate in strada o tra le bancarelle serali accendono complicità.',
        work: 'Il vento amico dell’Anno della Capra apre corsie veloci già da lunedì.',
        wellbeing: 'Sgranchisciti alle aree di sosta e bevi acqua con regolarità.',
        luckyColor: 'Arancio mandarino',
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
    luckyNumbers: ['02', '21', '88'],
    compatibleWith: 'horse',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Ziege', th: 'ปีมะแม (แพะ)', en: 'Goat', ru: 'Коза', zh: '羊', fr: 'Chèvre', es: 'Cabra', it: 'Capra' },
    readings: {
      de: {
        headline: 'Tag zwei Ihres Regentschaftsjahres – Sanftheit gewinnt',
        forecast: 'Auch am 2. Januar bleibt das Scheinwerferlicht freundlich auf Pi Mamae gerichtet! Während draußen kühle Böen wehen, genießen Sie wohltuende Harmonie im Kreis lieber Menschen und spüren genau, welches Herzensprojekt 2027 Priorität hat.',
        love: 'Ehrliche Wärme und feines Taktgefühl verwandeln diesen Samstag in reines Gold.',
        work: 'Ihre diplomatische Ader löst knifflige Terminfragen im Handumdrehen.',
        wellbeing: 'Rundum stimmig — ein entspannter Abend mit gutem Essen nährt Körper und Seele.',
        luckyColor: 'Honiggold',
        direction: 'Osten',
      },
      th: {
        headline: 'วันที่สองแห่งปีมะแม — ความละมุนละไมนำพาโชคใหญ่',
        forecast: 'เข้าสู่วันที่ 2 มกราคม แสงมงคลแห่งปีมะแมยังคงส่องสว่างรอบตัวคุณ ท่ามกลางลมหนาวเย็นสบาย คุณจะได้รับความอบอุ่นจากคนรอบข้างและเห็นภาพชัดเจนว่าโครงการใดคือหัวใจหลักของปี 2027',
        love: 'ความจริงใจและคำพูดนุ่มนวลทำให้วันเสาร์นี้เปี่ยมด้วยความสุข',
        work: 'ศิลปะการประสานงานของคุณช่วยคลี่คลายเรื่องตารางเวลาและแผนงานได้อย่างงดงาม',
        wellbeing: 'กายใจสมดุลเต็มที่ มื้อเย็นอร่อยๆ ในบรรยากาศอบอุ่นช่วยเติมพลังสุดๆ',
        luckyColor: 'ทองน้ำผึ้ง',
        direction: 'ทิศตะวันออก',
      },
      en: {
        headline: 'Day Two of your signature year — grace takes the lead',
        forecast: 'On January 2, the warm spotlight of your Goat year glows even steadier! While brisk winds sweep the country, you enjoy cozy harmony with favorite people and crystal clarity on which 2027 dream deserves first priority.',
        love: 'Gentle sincerity and thoughtful care turn Saturday into pure gold.',
        work: 'Your natural diplomacy smooths out schedules and shared plans effortlessly.',
        wellbeing: 'Wonderfully centered — a comforting meal and early rest recharge you completely.',
        luckyColor: 'Honey Gold',
        direction: 'East',
      },
      ru: {
        headline: 'Второй день вашего года — мягкость побеждает суету',
        forecast: '2 января свет вашего года Козы горит ещё теплее! Пока за окном дует свежий ветер, вы наслаждаетесь душевным уютом и точно понимаете, какая мечта 2027 года достойна первого шага.',
        love: 'Искренняя нежность и такт сделают эту субботу по-настоящему золотой.',
        work: 'Ваша дипломатичность легко уладит любые организационные вопросы.',
        wellbeing: 'Гармония во всём — вкусный ужин и спокойный вечер подарят силы.',
        luckyColor: 'Медовое золото',
        direction: 'Восток',
      },
      zh: {
        headline: '本命羊年第二天，温润气场持续加分',
        forecast: '1月2日，属于你的羊年光环愈发温和明亮！窗外清风阵阵，室内与亲友相聚其乐融融，你也愈发笃定2027年最该优先投入的心愿。',
        love: '真诚体贴与分寸感，让周六洋溢着金色幸福。',
        work: '柔和而得体的沟通力，轻松化解日程与协作难题。',
        wellbeing: '状态圆满松弛，一顿暖心晚餐与好眠让你元气满格。',
        luckyColor: '蜂蜜金',
        direction: '正东方',
      },
      fr: {
        headline: 'Jour 2 de votre année : la douceur mène la danse',
        forecast: 'En ce 2 janvier, la lumière bienveillante de l’année de la Chèvre vous accompagne partout. Malgré la bise fraîche, une belle harmonie familiale éclaire votre priorité phare pour 2027.',
        love: 'Tendresse sincère et délicatesse transforment ce samedi en moment d’or.',
        work: 'Votre diplomatie naturelle dénoue les agendas en un clin d’œil.',
        wellbeing: 'Parfait équilibre : un bon repas chaleureux vous comble.',
        luckyColor: 'Or miel',
        direction: 'Est',
      },
      es: {
        headline: 'Segundo día de tu año: la suavidad abre todos los caminos',
        forecast: 'Este 2 de enero sigue brillando la buena estrella de tu Año de la Cabra. Entre brisas frescas disfrutas de cálida armonía con los tuyos y ves con total claridad tu gran prioridad para 2027.',
        love: 'Cariño sincero y tacto fino convierten el sábado en oro puro.',
        work: 'Tu mano diplomática ordena agendas y acuerdos sin esfuerzo.',
        wellbeing: 'Plenitud serena: una buena cena casera recarga cuerpo y alma.',
        luckyColor: 'Oro miel',
        direction: 'Este',
      },
      it: {
        headline: 'Secondo giorno del tuo anno: la gentilezza vince tutto',
        forecast: 'Anche il 2 gennaio la luce benevola dell’Anno della Capra ti avvolge! Mentre fuori soffia la brezza fresca, vivi armonia autentica con chi ami e metti a fuoco il progetto del cuore per il 2027.',
        love: 'Calore sincero e tatto trasformano questo sabato in oro puro.',
        work: 'La tua diplomazia risolve con eleganza agende e organizzazione.',
        wellbeing: 'Pieno equilibrio: una buona cena calda rigenera corpo e spirito.',
        luckyColor: 'Oro miele',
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
        headline: 'Clevere Schleichwege durch den Rückreise-Samstag',
        forecast: 'Während andere noch über Karten brüten, haben Sie längst die cleverste Umfahrung rund um M6- und Motorway-Engpässe sowie den charmantesten Kaffee-Stopp am 2. Januar entdeckt. Ihr schneller Witz rettet jede noch so zähe Warteschlange.',
        love: 'Charmante Neckereien und gemeinsame Neugier machen den Samstag wunderbar leicht.',
        work: 'Ein wacher Gedanke unterwegs liefert Ihnen den perfekten Impuls für Montag.',
        wellbeing: 'Kühle Brise genießen, aber bei langen Fahrten regelmäßig Beine vertreten.',
        luckyColor: 'Kobaltblau',
        direction: 'Nordwesten',
      },
      th: {
        headline: 'ไหวพริบเฉียบ เลือกเส้นทางเลี่ยงรถติดวันเสาร์ได้อย่างชาญฉลาด',
        forecast: 'ขณะที่คนอื่นยังเปิดแผนที่ดูไปมา คุณกลับเจอเส้นทางลัดเลี่ยงช่วงรถหนาแน่นและร้านกาแฟน่านั่งในวันที่ 2 มกราคมได้ก่อนใคร อารมณ์ขันของคุณช่วยเปลี่ยนช่วงเวลารอคอยให้เต็มไปด้วยเสียงหัวเราะ',
        love: 'การหยอกล้ออย่างน่ารักและชวนกันแวะมุมใหม่ๆ เติมสีสันให้วันหยุดได้ดีเยี่ยม',
        work: 'ไอเดียไวๆ ระหว่างเดินทางจะกลายเป็นจุดเริ่มต้นงานเด่นเมื่อเปิดทำงาน',
        wellbeing: 'สูดลมเย็นให้ชื่นใจและแวะยืดเส้นยืดสายระหว่างนั่งรถนานๆ',
        luckyColor: 'น้ำเงินโคบอลต์',
        direction: 'ตะวันตกเฉียงเหนือ',
      },
      en: {
        headline: 'Sharp instincts outsmart Saturday’s return-traffic bottlenecks',
        forecast: 'While everyone else debates map apps, you have already spotted the cleverest bypass around January 2 highway jams plus the finest roadside coffee stop. Your quick wit keeps every waiting line smiling.',
        love: 'Playful banter and shared curiosity make today effortlessly bright.',
        work: 'One crisp spark on the road gives you a running start for Monday morning.',
        wellbeing: 'Enjoy the brisk breeze and stretch your legs on longer stretches.',
        luckyColor: 'Cobalt Blue',
        direction: 'Northwest',
      },
      ru: {
        headline: 'Смекалка поможет ловко объехать субботние пробки',
        forecast: 'Пока другие спорят над навигатором, вы уже нашли лучший объезд заторов 2 января и самую уютную кофейню по дороге. Ваше остроумие мгновенно разрядит любую очередь.',
        love: 'Лёгкие шутки и общая любознательность сделают субботу особенно тёплой.',
        work: 'Свежая мысль в пути подарит отличный задел к началу рабочей недели.',
        wellbeing: 'Наслаждайтесь свежим ветром и чаще разминайтесь в дороге.',
        luckyColor: 'Кобальтово-синий',
        direction: 'Северо-запад',
      },
      zh: {
        headline: '机灵绕开返程拥堵，解锁周六惬意中途惊喜',
        forecast: '别人还在导航前犹豫，你已巧妙避开1月2日返程车流，并锁定一处风味绝佳的休憩咖啡站。你的幽默风趣，总能把漫长等待变成欢声笑语。',
        love: '轻松逗趣与共同探索的好奇心，让彼此默契倍增。',
        work: '旅途中的灵光一闪，将为下周一开工带来绝佳切入点。',
        wellbeing: '尽享清凉微风，长途出行别忘定时下车活动筋骨。',
        luckyColor: '钴蓝色',
        direction: '西北方',
      },
      fr: {
        headline: 'Flair malin pour déjouer les bouchons du samedi 2 janvier',
        forecast: 'Avant même que les autres ne consultent l’itinéraire, vous avez repéré la déviation maligne et la meilleure halte café de ce samedi de retours. Votre humour allège toutes les attentes.',
        love: 'Complicité vive et petites découvertes illuminent la journée.',
        work: 'Une intuition brillante en chemin vous donne une longueur d’avance pour lundi.',
        wellbeing: 'Savourez la brise fraîche et dégourdissez-vous les jambes sur les longs trajets.',
        luckyColor: 'Bleu cobalt',
        direction: 'Nord-Ouest',
      },
      es: {
        headline: 'Ingenio ágil para sortear el tráfico de regreso del sábado',
        forecast: 'Antes de que el grupo consulte el mapa, ya encontraste el desvío más fluido del 2 de enero y el mejor alto para café. Tu chispa convierte cualquier espera en risas.',
        love: 'Guiños cómplices y curiosidad compartida llenan el sábado de alegría.',
        work: 'Una gran idea en ruta te dará ventaja al abrir la semana laboral.',
        wellbeing: 'Disfruta la brisa fresca y haz pausas breves para estirar en trayectos largos.',
        luckyColor: 'Azul cobalto',
        direction: 'Noroeste',
      },
      it: {
        headline: 'Intuito brillante per aggirare il traffico di rientro del 2 gennaio',
        forecast: 'Prima ancora che gli altri aprano la mappa, hai già scovato la scorciatoia migliore di questo sabato di rientri e la sosta caffè perfetta. La tua ironia rende leggera ogni attesa.',
        love: 'Battute brillanti e curiosità condivisa rendono la giornata spensierata.',
        work: 'Un’intuizione lucida in viaggio ti mette un passo avanti per lunedì.',
        wellbeing: 'Goditi la brezza fresca e fai brevi pause per sgranchirti le gambe.',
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
        headline: 'Klare Luft, kühler Kopf und entspannte Vorbereitung',
        forecast: 'Der frische Nordostwind am 2. Januar bläst nicht nur den Himmel frei, sondern auch Ihren Kopf! Wer heute in Ruhe Koffer auspackt, Papiere sortiert und eine gute Stunde für sich einplant, startet am Montag so souverän wie kaum jemand sonst.',
        love: 'Aufrichtige Wertschätzung und verlässliche Wärme verzaubern heute spürbar.',
        work: 'Ihre saubere Planung für die erste Januarwoche spart Ihnen ab Montag jede Hektik.',
        wellbeing: 'Ausgesprochen klarer Kopf — die sauberere Luft lädt zu einem flotten Spaziergang ein.',
        luckyColor: 'Champagnergold',
        direction: 'Westen',
      },
      th: {
        headline: 'ฟ้าโปร่งใจสบาย เตรียมพร้อมรับสัปดาห์แรกอย่างเหนือชั้น',
        forecast: 'ลมหนาวตะวันออกเฉียงเหนือวันที่ 2 มกราคมช่วยพัดพาทั้งฝุ่นและเรื่องรกใจให้โล่งสบาย หากวันนี้ค่อยๆ จัดกระเป๋าและวางแผนสัปดาห์แรกอย่างเป็นระบบ วันจันทร์คุณจะเริ่มต้นได้อย่างมั่นใจสุดๆ',
        love: 'คำชมจริงใจและความใส่ใจสม่ำเสมอสร้างความประทับใจได้อย่างอบอุ่น',
        work: 'การจัดลำดับงานล่วงหน้าช่วยลดความเร่งรีบและทำให้โดดเด่นตั้งแต่ต้นปี',
        wellbeing: 'อากาศโปร่งขึ้นมาก เหมาะกับการเดินออกกำลังเบาๆ รับลมเย็นยามเช้า',
        luckyColor: 'ทองแชมเปญ',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'Clear skies, crisp focus, and effortless readiness',
        forecast: 'January 2’s brisk northeast breeze clears both the skyline and your thoughts! Taking an unhurried hour to unpack, tidy plans, and savor a calm afternoon sets you up for the smoothest Monday imaginable.',
        love: 'Sincere appreciation and calm dependability shine warmly today.',
        work: 'Your tidy roadmap for January’s first workweek removes every trace of rush.',
        wellbeing: 'Crystal-clear focus — cleaner air makes a brisk outdoor walk doubly rewarding.',
        luckyColor: 'Champagne Gold',
        direction: 'West',
      },
      ru: {
        headline: 'Чистое небо, ясная голова и спокойная подготовка',
        forecast: 'Свежий северо-восточный ветер 2 января очищает и воздух, и мысли! Спокойный час на сборы, порядок и отдых без спешки подарит вам самый уверенный старт в понедельник.',
        love: 'Искренняя признательность и надёжное тепло сегодня особенно ценны.',
        work: 'Чёткий план на первую рабочую неделю января избавит от любой суеты.',
        wellbeing: 'Светлая голова — чистый воздух идеально подходит для бодрой прогулки.',
        luckyColor: 'Золото шампань',
        direction: 'Запад',
      },
      zh: {
        headline: '天清气爽思路明，从容整理迎接新年首周',
        forecast: '1月2日清爽东北风不仅吹散薄霾，更令你头脑格外清明！今天不慌不忙收拾行装、理清下周待办，周一开工便能气定神闲、游刃有余。',
        love: '发自内心的肯定与踏实陪伴，让感情更显细腻动人。',
        work: '提前排好一月首周节奏，省去后续所有仓促与奔波。',
        wellbeing: '空气清透宜人，最适合在微风中快步散心舒展筋骨。',
        luckyColor: '香槟金',
        direction: '正西方',
      },
      fr: {
        headline: 'Ciel limpide, esprit net et préparation tout en douceur',
        forecast: 'La brise fraîche du 2 janvier balaie aussi bien le ciel que les idées floues ! Prendre une heure calme pour ranger, défaire les sacs et souffler vous garantit un lundi exemplaire.',
        love: 'Vos attentions sincères et votre élégance tranquille touchent juste.',
        work: 'Votre planification soignée de la première semaine efface toute précipitation.',
        wellbeing: 'Esprit limpide : profitez de l’air purifié pour une belle marche tonique.',
        luckyColor: 'Or champagne',
        direction: 'Ouest',
      },
      es: {
        headline: 'Cielo despejado, mente nítida y preparación serena',
        forecast: 'La brisa fresca del 2 de enero limpia tanto el horizonte como tus ideas. Dedicar un rato tranquilo a ordenar maletas y agenda te asegurará un lunes impecable.',
        love: 'El aprecio sincero y la calidez constante conquistan hoy con naturalidad.',
        work: 'Tu hoja de ruta clara para la primera semana evitará cualquier prisa.',
        wellbeing: 'Mente muy despejada; el aire más limpio invita a una caminata vivaz.',
        luckyColor: 'Oro champán',
        direction: 'Oeste',
      },
      it: {
        headline: 'Cielo terso, mente lucida e preparazione senza fretta',
        forecast: 'La brezza frizzante del 2 gennaio schiarisce il cielo e i pensieri! Un’ora calma per sistemare bagagli e agenda ti regalerà il lunedì più scorrevole possibile.',
        love: 'Stima sincera e premura affidabile scaldano piacevolmente la giornata.',
        work: 'Una scaletta ordinata per la prima settimana di gennaio azzera ogni corsa.',
        wellbeing: 'Grande lucidità: l’aria più pulita invita a una bella camminata energica.',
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
        headline: 'Herzenswärme an einem frisch-kühlen Samstag',
        forecast: 'Wenn draußen der kühle Nordostwind pfeift, zeigen Sie am 2. Januar Ihre größte Stärke: Geborgenheit und echte Verlässlichkeit. Ein gemeinsames Abendessen, ein herzlicher Abschied auf dem Heimweg oder eine liebevolle Nachricht wärmt mehr als jede Daunenjacke.',
        love: 'Vertrauen und stille Fürsorge schenken ein tiefes Gefühl von Ankommen.',
        work: 'Ihre Handschlagqualität öffnet Ihnen gleich zu Jahresbeginn verlässliche Türen.',
        wellbeing: 'Ein warmer Kräutertee gegen Abend rundet den frischen Wintertag perfekt ab.',
        luckyColor: 'Terrakottarot',
        direction: 'Süden',
      },
      th: {
        headline: 'อบอุ่นหัวใจท่ามกลางวันเสาร์ลมหนาวพัดเย็น',
        forecast: 'แม้ลมหนาววันที่ 2 มกราคมจะพัดแรงขึ้น แต่ความจริงใจและความห่วงใยของคุณกลับยิ่งโดดเด่น มื้อค่ำแสนอบอุ่น คำอวยพรก่อนเดินทางกลับ หรือข้อความถามไถ่จากใจจะทำให้วันนี้พิเศษยิ่งกว่าที่คิด',
        love: 'ความไว้ใจและความเอาใจใส่เรียบง่ายให้ความรู้สึกอุ่นใจอย่างลึกซึ้ง',
        work: 'ความซื่อสัตย์และรักษาคำพูดช่วยเปิดประตูความร่วมมือดีๆ ตั้งแต่ต้นปี',
        wellbeing: 'จิบชาสมุนไพรอุ่นๆ ช่วงค่ำช่วยผ่อนคลายและรับลมเย็นได้อย่างลงตัว',
        luckyColor: 'แดงดินเผา',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Genuine warmth on a crisp, breezy Saturday',
        forecast: 'When January 2’s cool northeast breeze picks up, your finest gift shines brightest: steady care and true loyalty. A warm meal, a thoughtful farewell before the drive home, or a kind message warms more than any jacket.',
        love: 'Trust and quiet thoughtfulness bring a deep feeling of belonging.',
        work: 'Your word is your bond — and that integrity pays dividends early this year.',
        wellbeing: 'A steaming herbal tea this evening pairs perfectly with the cool air.',
        luckyColor: 'Terracotta Red',
        direction: 'South',
      },
      ru: {
        headline: 'Душевное тепло в свежую и ветреную субботу',
        forecast: 'Когда 2 января дует прохладный ветер, ярче всего раскрывается ваша главная сила — искренняя забота и надёжность. Тёплый ужин, добрые слова на прощание или тёплое сообщение согреют лучше любой куртки.',
        love: 'Доверие и тихое внимание дарят глубокое чувство уюта.',
        work: 'Верность слову уже в начале года откроет надёжные перспективы.',
        wellbeing: 'Вечерний травяной чай идеально дополнит прохладный зимний день.',
        luckyColor: 'Терракотовый',
        direction: 'Юг',
      },
      zh: {
        headline: '清凉周六温情相伴，真挚守护最暖人心',
        forecast: '1月2日凉风渐起，恰恰映衬出你最动人的特质——稳重贴心与真诚守候。一顿热腾腾的晚餐、返程前的叮咛或一句暖心问候，比厚外套更能温暖彼此。',
        love: '默契信任与细水长流的关怀，带来满溢归属感。',
        work: '一诺千金的口碑将在新年伊始为你赢得可靠助力。',
        wellbeing: '傍晚泡一杯温热草本茶，驱寒解乏最宜人。',
        luckyColor: '陶土红',
        direction: '正南方',
      },
      fr: {
        headline: 'Chaleur humaine par un samedi vif et lumineux',
        forecast: 'Quand la brise fraîche souffle ce 2 janvier, votre plus belle force rayonne : fidélité et tendresse sincère. Un dîner chaud, un au revoir attentionné ou un mot doux réchauffent mieux qu’un manteau.',
        love: 'Confiance et délicatesse silencieuse offrent un vrai refuge.',
        work: 'Votre fiabilité ouvre dès ce début d’année des appuis solides.',
        wellbeing: 'Une infusion chaude en soirée conclut idéalement cette journée fraîche.',
        luckyColor: 'Rouge terre cuite',
        direction: 'Sud',
      },
      es: {
        headline: 'Calidez sincera en un sábado fresco y ventoso',
        forecast: 'Mientras sopla la brisa fresca del 2 de enero, brilla tu mayor virtud: lealtad y cuidado genuino. Una cena caliente, una despedida cariñosa o un mensaje atento abrigan más que cualquier chaqueta.',
        love: 'Confianza y ternura discreta regalan una honda sensación de hogar.',
        work: 'Tu palabra cumplida abre desde ya puertas muy confiables.',
        wellbeing: 'Una infusión caliente al caer la tarde redondea este día fresco.',
        luckyColor: 'Rojo terracota',
        direction: 'Sur',
      },
      it: {
        headline: 'Calore autentico in un sabato fresco e ventilato',
        forecast: 'Mentre il 2 gennaio soffia la brezza fresca, risplende il tuo dono più bello: lealtà e cura sincera. Una cena calda, un saluto premuroso prima del rientro o un messaggio affettuoso scaldano più di qualsiasi giacca.',
        love: 'Fiducia e premura silenziosa regalano un profondo senso di casa.',
        work: 'La tua affidabilità apre fin da subito porte solide e fidate.',
        wellbeing: 'Una tisana calda in serata chiude alla perfezione la giornata fresca.',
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
        headline: 'Genussvoller Rückenwind am kühlen Samstag',
        forecast: 'Als Glücksverbündeter des Jahres der Ziege 2027 gleiten Sie auch durch den geschäftigen 2. Januar erstaunlich mühelos! Wo andere über Rückreise-Stress stöhnen, finden Sie den gemütlichsten Tisch, dampfendes Streetfood und eine überraschend gute Nachricht.',
        love: 'Herzliche Großzügigkeit und unbeschwerte Nähe prägen den ganzen Samstag.',
        work: 'Ihre sympathische Art zieht 2027 spielend wertvolle Verbündete an.',
        wellbeing: 'Wohlgefühl pur — eine dampfende Suppe oder gegrilltes Moo Ping passt perfekt zum kühlen Abend.',
        luckyColor: 'Lagunenpetrol',
        direction: 'Norden',
      },
      th: {
        headline: 'วันเสาร์ลมเย็นสบาย ดวงคู่บุญหนุนให้ราบรื่นและอิ่มใจ',
        forecast: 'ในฐานะปีสมพงศ์ของปีมะแม 2027 แม้ 2 มกราคมจะคึกคักไปด้วยการเดินทาง แต่คุณกลับผ่านทุกอย่างไปได้แบบชิลๆ แถมยังมีโอกาสเจอร้านอร่อยเด็ดๆ และข่าวดีที่ทำให้ยิ้มกว้างตลอดวัน',
        love: 'ความใจกว้างและบรรยากาศแสนอบอุ่นเติมเต็มความสุขให้คนใกล้ชิด',
        work: 'อัธยาศัยดีเป็นมิตรช่วยดึงดูดพันธมิตรและโอกาสดีตลอดปี 2027',
        wellbeing: 'สบายกายสบายใจเต็มที่ ซุปร้อนๆ หรือหมูปิ้งหอมๆ ยามเย็นเข้ากับลมหนาวสุดๆ',
        luckyColor: 'เขียวน้ำทะเลลากูน',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Effortless good fortune on a cool Saturday',
        forecast: 'As a natural ally of the Year of the Goat 2027, you glide through busy January 2 with enviable ease! While others grumble about holiday traffic, you somehow land the best table, steaming street food, and a cheerful message.',
        love: 'Generous warmth and easygoing laughter color your entire Saturday.',
        work: 'Your welcoming charm effortlessly attracts strong allies for 2027.',
        wellbeing: 'Pure comfort — a steaming bowl of soup or sizzling skewers matches tonight’s cool breeze.',
        luckyColor: 'Lagoon Teal',
        direction: 'North',
      },
      ru: {
        headline: 'Лёгкая удача и уют в прохладную субботу',
        forecast: 'Как главный союзник года Козы 2027, вы проходите насыщенное 2 января удивительно легко! Пока другие ворчат из-за суеты, вам достаются лучший столик, ароматная еда и радостная весть.',
        love: 'Щедрость сердца и лёгкая нежность украсят всю субботу.',
        work: 'Ваше обаяние без труда притягивает надёжных партнёров в 2027 году.',
        wellbeing: 'Полный комфорт — горячий суп или шашлычки идеально согреют прохладным вечером.',
        luckyColor: 'Лагунный бирюзовый',
        direction: 'Север',
      },
      zh: {
        headline: '三合好运护航清凉周六，美食喜讯双丰收',
        forecast: '作为2027羊年的天然贵人搭档，哪怕1月2日返程熙攘，你依然游刃有余！别人抱怨路堵，你却巧遇心仪好座、热气腾腾的地道美食与令人欣喜的好消息。',
        love: '慷慨体贴、笑声不断，与挚爱亲友尽享温馨周末。',
        work: '亲和好人缘为你轻松汇聚2027年的优质合作助力。',
        wellbeing: '身心松弛愉悦，傍晚来碗热汤或炭烤肉串再惬意不过。',
        luckyColor: '泻湖青蓝',
        direction: '正北方',
      },
      fr: {
        headline: 'Douce chance et plaisir simple en ce samedi frais',
        forecast: 'Allié privilégié de l’année de la Chèvre 2027, vous traversez ce samedi 2 janvier animé avec une aisance enviable ! Meilleure table, cuisine fumante et nouvelle réjouissante sont au rendez-vous.',
        love: 'Générosité souriante et tendre complicité illuminent votre samedi.',
        work: 'Votre sens du contact attire naturellement de précieux alliés en 2027.',
        wellbeing: 'Bien-être absolu : une soupe fumante ou des brochettes grillées raviront la soirée fraîche.',
        luckyColor: 'Bleu lagon',
        direction: 'Nord',
      },
      es: {
        headline: 'Viento a favor y buen disfrute en un sábado fresco',
        forecast: 'Como gran aliado del Año de la Cabra 2027, recorres el movido 2 de enero con admirable soltura. Entre buena mesa, comida humeante y una grata noticia, todo fluye a tu favor.',
        love: 'Generosidad cálida y cercanía ligera marcan todo el sábado.',
        work: 'Tu trato amable atrae con naturalidad aliados clave para 2027.',
        wellbeing: 'Puro bienestar: una sopa caliente o brochetas recién hechas sientan de maravilla esta noche.',
        luckyColor: 'Verde laguna',
        direction: 'Norte',
      },
      it: {
        headline: 'Fortuna scorrevole e piaceri genuini in un sabato fresco',
        forecast: 'Alleato naturale dell’Anno della Capra 2027, attraversi il vivace 2 gennaio con invidiabile leggerezza! Tavolo migliore, street food fumante e una bella notizia rendono speciale il tuo sabato.',
        love: 'Generosità sorridente e complicità leggera colorano tutta la giornata.',
        work: 'Il tuo garbo naturale attira alleati preziosi per il 2027.',
        wellbeing: 'Benessere pieno: una zuppa fumante o spiedini alla griglia sono perfetti per la serata fresca.',
        luckyColor: 'Ottanio laguna',
        direction: 'Nord',
      },
    },
  },
] as const;

export function getThaiZodiacSign(signId: ThaiZodiacId): ThaiZodiacSign {
  return THAI_ZODIAC_SIGNS.find((s) => s.id === signId) ?? THAI_ZODIAC_SIGNS[7];
}
