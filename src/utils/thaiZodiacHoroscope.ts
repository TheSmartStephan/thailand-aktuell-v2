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
    subtitle: 'Klassischer 12-Jahres-Tierkreis nach thailändischer Horasasat-Tradition — Ausgabe Nr. 18',
    issueDateBadge: '30. Dezember 2026',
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
    subtitle: 'พยากรณ์ 12 นักษัตรประจำวันพุธที่ 30 ธันวาคม 2026 — ฉบับที่ 18',
    issueDateBadge: '30 ธันวาคม 2026',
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
    subtitle: 'Traditional 12-year Thai Horasasat almanac — Issue No. 18',
    issueDateBadge: '30 December 2026',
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
    subtitle: 'Традиционный 12-летний тайский календарь на 30 декабря 2026 — Выпуск № 18',
    issueDateBadge: '30 декабря 2026',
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
    subtitle: '传统泰式历法运势指南 · 2026年12月30日 — 第18期',
    issueDateBadge: '2026年12月30日',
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
    subtitle: 'Almanach traditionnel des 12 signes thaïlandais — Édition n° 18',
    issueDateBadge: '30 décembre 2026',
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
    subtitle: 'Almanaque tradicional de los 12 signos tailandeses — Edición n.º 18',
    issueDateBadge: '30 de diciembre de 2026',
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
    subtitle: 'Almanacco tradizionale dei 12 segni thailandesi — Edizione n. 18',
    issueDateBadge: '30 dicembre 2026',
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
    luckyColorHex: '#25635D',
    luckyNumbers: ['07', '18', '54'],
    compatibleWith: 'ox',
    ratings: { love: 5, work: 4, wellbeing: 4 },
    names: { de: 'Ratte', th: 'ปีชวด (หนู)', en: 'Rat', ru: 'Крыса', zh: '鼠', fr: 'Rat', es: 'Rata', it: 'Topo' },
    readings: {
      de: {
        headline: 'Ruhiger Kopf am Vorabend von Silvester',
        forecast: 'Während überall letzte Einkäufe erledigt werden, ziehen Sie heute elegant einen Schlussstrich unter offene Aufgaben. Ein unerwarteter Anruf am Nachmittag liefert die fehlende Information für einen entspannten Start ins neue Jahr.',
        love: 'Gemeinsame Pläne für 2027 schweißen heute spürbar zusammen.',
        work: 'Günstiger Mittwoch für kleine Finanzchecks und kluge Preisvergleiche.',
        wellbeing: 'Ein früher Spaziergang an der frischen Luft tut Kopf und Kreislauf gut.',
        luckyColor: 'Smaragdtürkis',
        direction: 'Norden',
      },
      th: {
        headline: 'ใจสงบเฉียบคมก่อนคืนส่งท้ายปี',
        forecast: 'ท่ามกลางความคึกคักก่อนวันสิ้นปี คุณกลับปิดจ๊อบค้างคาได้อย่างเรียบร้อยและสง่างาม สายโทรศัพท์ช่วงบ่ายอาจนำคำตอบสำคัญที่ช่วยให้เริ่มต้นปีใหม่ได้อย่างสบายใจ',
        love: 'การวางแผนปี 2027 ร่วมกันช่วยเติมความผูกพันให้อบอุ่นยิ่งขึ้น',
        work: 'วันพุธเหมาะกับการตรวจเช็กบัญชีและเปรียบเทียบความคุ้มค่าอย่างรอบคอบ',
        wellbeing: 'เดินรับอากาศยามเช้าช่วยปรับสมดุลกายและใจได้ดี',
        luckyColor: 'เขียวมรกตอมฟ้า',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Cool clarity on the eve of New Year’s Eve',
        forecast: 'While others scramble with last-minute errands, you neatly wrap up lingering loose ends. An unexpected afternoon call delivers the missing detail that guarantees a relaxed entry into 2027.',
        love: 'Sketching shared plans for 2027 deepens warmth and closeness today.',
        work: 'A smart Wednesday for quick budget checks and sharp bargain hunting.',
        wellbeing: 'An early fresh-air walk steadies your energy ahead of holiday nights.',
        luckyColor: 'Emerald Teal',
        direction: 'North',
      },
      ru: {
        headline: 'Ясная голова накануне предновогодней суеты',
        forecast: 'Пока все спешат с последними покупками, вы спокойно закрываете все хвосты. Неожиданный дневной звонок даст недостающую деталь для лёгкого старта 2027 года.',
        love: 'Совместные планы на 2027 год сегодня особенно сближают.',
        work: 'Удачная среда для проверки бюджета и выгодных решений.',
        wellbeing: 'Утренняя прогулка на свежем воздухе укрепит тонус.',
        luckyColor: 'Изумрудно-бирюзовый',
        direction: 'Север',
      },
      zh: {
        headline: '跨年前夕头脑清明，从容收官',
        forecast: '当周遭忙于节前奔波时，你却能利落了结手头未完事项。午后一通意外来电，带来迎接2027年的关键好消息。',
        love: '共同勾画2027年计划，让彼此心意更加贴近。',
        work: '周三适宜梳理岁末账目与货比三家，精打细算见成效。',
        wellbeing: '清晨散步呼吸新鲜空气，为跨年夜蓄满活力。',
        luckyColor: '翠青绿',
        direction: '正北方',
      },
      fr: {
        headline: 'Esprit clair à la veille de la Saint-Sylvestre',
        forecast: 'Pendant que tout s’agite autour des derniers préparatifs, vous bouclez sereinement vos dossiers en attente. Un appel l’après-midi apporte la pièce manquante pour aborder 2027 l’esprit libre.',
        love: 'Imaginer vos projets communs pour 2027 renforce votre complicité.',
        work: 'Mercredi favorable aux petits bilans financiers et aux choix avisés.',
        wellbeing: 'Une marche matinale au grand air équilibre votre vitalité.',
        luckyColor: 'Vert émeraude',
        direction: 'Nord',
      },
      es: {
        headline: 'Mente despejada antes de Nochevieja',
        forecast: 'Mientras todos corren con los últimos recados, cierras con elegancia tus asuntos pendientes. Una llamada por la tarde trae el dato clave para entrar en 2027 sin estrés.',
        love: 'Compartir planes para 2027 refuerza hoy la complicidad.',
        work: 'Buen miércoles para revisar cuentas y aprovechar oportunidades sensatas.',
        wellbeing: 'Un paseo temprano al aire libre renueva tu energía.',
        luckyColor: 'Verde esmeralda',
        direction: 'Norte',
      },
      it: {
        headline: 'Mente lucida alla vigilia di San Silvestro',
        forecast: 'Mentre tutti rincorrono le ultime commissioni, oggi chiudi con eleganza ogni pratica rimasta in sospeso. Una telefonata nel pomeriggio porta il tassello mancante per un 2027 sereno.',
        love: 'Disegnare insieme i piani per il 2027 accende una bella intesa.',
        work: 'Mercoledì ideale per rapidi controlli di budget e scelte accorte.',
        wellbeing: 'Una passeggiata mattutina all’aria fresca ricarica le energie.',
        luckyColor: 'Verde smeraldo',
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
    luckyColorHex: '#8A5A2B',
    luckyNumbers: ['11', '26', '80'],
    compatibleWith: 'snake',
    ratings: { love: 4, work: 5, wellbeing: 5 },
    names: { de: 'Büffel', th: 'ปีฉลู (วัว)', en: 'Ox', ru: 'Бык', zh: '牛', fr: 'Buffle', es: 'Buey', it: 'Bue' },
    readings: {
      de: {
        headline: 'Geduld bringt heute den schönsten Lohn',
        forecast: 'Auch wenn Fähren, Autobahnen oder Nachrichten heute etwas länger brauchen: Ihre stoische Ruhe verwandelt jede Wartezeit in eine angenehme Pause. Abends wartet eine herzliche Begegnung.',
        love: 'Zuhören statt Ratschläge geben sorgt heute für tiefe Verbundenheit.',
        work: 'Ein kluger Gedanke vom Mittwoch legt den Grundstein für Ihren Januar-Erfolg.',
        wellbeing: 'Kräftige Konstitution — warmes Essen und ruhige Musik tun besonders gut.',
        luckyColor: 'Sandbronze',
        direction: 'Südosten',
      },
      th: {
        headline: 'ความอดทนนำพาผลลัพธ์ที่งดงาม',
        forecast: 'แม้การเดินทางหรือข่าวสารวันนี้จะช้ากว่าที่คิด แต่ความใจเย็นหนักแน่นของคุณช่วยเปลี่ยนเวลารอคอยให้เป็นช่วงพักผ่อนที่สบายใจ ช่วงค่ำมีเกณฑ์พบปะผู้คนที่อบอุ่น',
        love: 'การรับฟังอย่างตั้งใจโดยไม่รีบตัดสินช่วยกระชับความสัมพันธ์ให้แน่นแฟ้น',
        work: 'แนวคิดดีๆ ในวันพุธนี้จะกลายเป็นรากฐานความสำเร็จในเดือนมกราคม',
        wellbeing: 'ร่างกายแข็งแรง อาหารอุ่นๆ และเสียงเพลงเบาๆ ช่วยเติมพลังได้ดี',
        luckyColor: 'น้ำตาลสำริด',
        direction: 'ตะวันออกเฉียงใต้',
      },
      en: {
        headline: 'Patience earns the sweetest reward today',
        forecast: 'Even if ferries, highways, or replies run a little slow, your unruffled poise turns any wait into an enjoyable breather. A warm, genuine reunion brightens your evening.',
        love: 'Listening quietly rather than fixing things creates real closeness today.',
        work: 'One practical insight this Wednesday plants the seed for January success.',
        wellbeing: 'Strong vitality — warm comfort food and mellow tunes restore you fully.',
        luckyColor: 'Warm Bronze',
        direction: 'Southeast',
      },
      ru: {
        headline: 'Терпение принесёт сегодня лучшую награду',
        forecast: 'Даже если дороги и дела движутся неспешно, ваша выдержка превратит паузу в приятный отдых. Вечером ждёт тёплая встреча.',
        love: 'Умение выслушать без лишних советов укрепит доверие.',
        work: 'Практичная идея этой среды заложит прочный фундамент на январь.',
        wellbeing: 'Отличный запас сил — тёплый ужин и спокойная музыка восстановят баланс.',
        luckyColor: 'Тёплая бронза',
        direction: 'Юго-восток',
      },
      zh: {
        headline: '从容耐心，收获意外温情回报',
        forecast: '即便旅途或消息稍有延迟，你的沉着气度也能把等待化为惬意小憩。傍晚有望迎来一次温暖真诚的相聚。',
        love: '今天静心倾听比急于支招更能赢得对方信赖。',
        work: '周三浮现的一个务实构想，将为明年一月奠定坚实基础。',
        wellbeing: '体能充沛，一顿温热美食配轻柔音乐格外惬意。',
        luckyColor: '暖铜棕',
        direction: '东南方',
      },
      fr: {
        headline: 'La patience offre sa plus belle récompense',
        forecast: 'Même si les trajets ou les réponses prennent un peu plus de temps, votre calme transforme l’attente en pause agréable. Une belle rencontre réchauffe votre soirée.',
        love: 'Écouter avec douceur plutôt que conseiller crée une vraie proximité.',
        work: 'Une idée concrète ce mercredi prépare déjà vos succès de janvier.',
        wellbeing: 'Belle endurance : un bon plat chaud et une musique douce vous comblent.',
        luckyColor: 'Bronze doré',
        direction: 'Sud-Est',
      },
      es: {
        headline: 'La paciencia trae hoy su mejor recompensa',
        forecast: 'Aunque los trayectos o mensajes tarden un poco más, tu serenidad convierte cada espera en un respiro agradable. Un reencuentro cálido alegra la noche.',
        love: 'Escuchar sin prisas crea hoy una cercanía muy especial.',
        work: 'Una idea práctica de este miércoles siembra tu impulso de enero.',
        wellbeing: 'Buena vitalidad: comida reconfortante y música suave te equilibran.',
        luckyColor: 'Bronce cálido',
        direction: 'Sureste',
      },
      it: {
        headline: 'La pazienza porta oggi il premio più bello',
        forecast: 'Anche se traghetti, strade o risposte rallentano un po’, la tua calma trasforma l’attesa in una pausa piacevole. In serata arriva un incontro caloroso.',
        love: 'Ascoltare con attenzione senza fretta rafforza oggi l’intesa.',
        work: 'Un’intuizione pratica di questo mercoledì getta basi solide per gennaio.',
        wellbeing: 'Ottima tenuta fisica: un pasto caldo e musica distensiva rigenerano.',
        luckyColor: 'Bronzo caldo',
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
    luckyColorHex: '#2E6B46',
    luckyNumbers: ['05', '21', '68'],
    compatibleWith: 'dog',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: { de: 'Tiger', th: 'ปีขาล (เสือ)', en: 'Tiger', ru: 'Тигр', zh: '虎', fr: 'Tigre', es: 'Tigre', it: 'Tigre' },
    readings: {
      de: {
        headline: 'Frischer Aufbruch kurz vor Mitternacht des Jahres',
        forecast: 'Der Mittwoch gehört Ihrer Tatkraft: Sie sortieren mutig aus, was 2026 nicht mehr passt, und schaffen Raum für Neues. Eine spontane Einladung lohnt sich — sagen Sie ohne Zögern zu.',
        love: 'Ehrliche Worte öffnen ein Herz schneller als perfekt inszenierte Abende.',
        work: 'Klare Entscheidungen bringen Anerkennung im Team und Rückenwind fürs Budget.',
        wellbeing: 'Kurze Pausen unterwegs bewahren Sie vor unnötiger Hektik.',
        luckyColor: 'Waldgrün',
        direction: 'Nordosten',
      },
      th: {
        headline: 'พลังเริ่มต้นใหม่รับโค้งสุดท้ายของปี',
        forecast: 'วันพุธนี้เหมาะกับความกล้าตัดสินใจ คุณพร้อมตัดสิ่งที่ไม่จำเป็นในปี 2026 เพื่อเปิดพื้นที่ให้สิ่งใหม่ หากมีคำชวนกะทันหัน ลองตอบรับดูแล้วจะพบความประทับใจ',
        love: 'คำพูดตรงไปตรงมาด้วยความจริงใจเปิดใจอีกฝ่ายได้ดีกว่าพิธีรีตอง',
        work: 'การตัดสินใจที่เด็ดขาดสร้างความเชื่อมั่นในทีมและช่วยบริหารงบได้ลงตัว',
        wellbeing: 'แวะพักระหว่างเดินทางช่วยลดความเร่งรีบและรักษาพลังได้ดี',
        luckyColor: 'เขียวไพร',
        direction: 'ตะวันออกเฉียงเหนือ',
      },
      en: {
        headline: 'Fresh momentum right before the year turns',
        forecast: 'Wednesday rewards your bold clarity: you decisively clear away what outlived 2026 and make room for new horizons. A last-minute invitation is well worth saying yes to.',
        love: 'Honest, direct words warm hearts faster than overly rehearsed evenings.',
        work: 'Decisive leadership earns team respect and keeps budgets briskly on track.',
        wellbeing: 'Short breather stops on the road keep your drive smooth, not frantic.',
        luckyColor: 'Forest Green',
        direction: 'Northeast',
      },
      ru: {
        headline: 'Свежий рывок перед сменой календаря',
        forecast: 'Среда благоволит вашей решительности: вы смело отпускаете лишнее из 2026 года и открываете простор для нового. Не отказывайтесь от спонтанного приглашения.',
        love: 'Искренность сегодня трогает глубже, чем безупречный сценарий вечера.',
        work: 'Чёткие решения укрепят авторитет и помогут с финансами.',
        wellbeing: 'Короткие паузы в пути уберегут от лишней суеты.',
        luckyColor: 'Лесной зелёный',
        direction: 'Северо-восток',
      },
      zh: {
        headline: '辞旧迎新果断断舍离，好运随行',
        forecast: '周三利于展现魄力，果断放下2026年不再契合的包袱，为新年腾出空间。若收到临时邀约，不妨欣然应允。',
        love: '坦诚真挚的表达，比刻意安排的浪漫更能打动人心。',
        work: '明快决策赢得团队赞许，也有助稳住财务节奏。',
        wellbeing: '旅途适时小憩，让充沛干劲保持从容不迫。',
        luckyColor: '森林绿',
        direction: '东北方',
      },
      fr: {
        headline: 'Élan neuf juste avant le passage à 2027',
        forecast: 'Ce mercredi récompense votre audace : vous triez franchement ce qui appartient à 2026 pour libérer de l’espace. Une invitation improvisée mérite un grand oui.',
        love: 'Des mots vrais touchent plus vite qu’une soirée trop mise en scène.',
        work: 'Des choix nets vous attirent respect et sérénité budgétaire.',
        wellbeing: 'De brèves pauses en chemin évitent toute précipitation inutile.',
        luckyColor: 'Vert forêt',
        direction: 'Nord-Est',
      },
      es: {
        headline: 'Impulso renovado antes de despedir el año',
        forecast: 'El miércoles premia tu determinación: despejas lo que ya cumplió su ciclo en 2026 y abres hueco a lo nuevo. Acepta sin dudar una invitación espontánea.',
        love: 'La franqueza afectuosa conquista hoy más que cualquier gran montaje.',
        work: 'Decidir con firmeza refuerza tu liderazgo y ordena tus cuentas.',
        wellbeing: 'Pequeños descansos en ruta mantienen tu energía equilibrada.',
        luckyColor: 'Verde bosque',
        direction: 'Noreste',
      },
      it: {
        headline: 'Slancio nuovo a un passo dal 2027',
        forecast: 'Mercoledì premia la tua grinta: lasci indietro ciò che non serve più del 2026 e fai spazio a progetti freschi. Un invito improvvisato merita un sì immediato.',
        love: 'Parole sincere scaldano il cuore più di serate troppo studiate.',
        work: 'Decisioni limpide portano stima nel team e ordine nei conti.',
        wellbeing: 'Brevi soste durante gli spostamenti evitano ogni frenesia.',
        luckyColor: 'Verde bosco',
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
    luckyColorHex: '#3B6E8C',
    luckyNumbers: ['02', '16', '49'],
    compatibleWith: 'pig',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: { de: 'Hase', th: 'ปีเถาะ (กระต่าย)', en: 'Rabbit', ru: 'Кролик', zh: '兔', fr: 'Lièvre', es: 'Conejo', it: 'Coniglio' },
    readings: {
      de: {
        headline: 'Leichte Brise für Herz, Kunst und Gastfreundschaft',
        forecast: 'Heute gelingt Ihnen alles, was Feingefühl verlangt — vom liebevollen Silvester-Menü bis zum versöhnlichen Gespräch. Ein altes Missverständnis löst sich wie Morgennebel in der Sonne auf.',
        love: 'Zärtlichkeit und Humor machen den Mittwoch zu einem echten Wohlfühltag.',
        work: 'Kreative Vorschläge treffen auf überraschend begeisterte Resonanz.',
        wellbeing: 'Angenehme innere Balance — ideal für ein Café am Fluss oder Meer.',
        luckyColor: 'Himmelblau',
        direction: 'Westen',
      },
      th: {
        headline: 'สายลมอ่อนโยนหนุนเรื่องหัวใจและความคิดสร้างสรรค์',
        forecast: 'วันนี้ทุกเรื่องที่ต้องใช้ความละเอียดอ่อนจะราบรื่นเป็นพิเศษ ทั้งการเตรียมมื้อพิเศษหรือการพูดคุยปรับความเข้าใจ เรื่องค้างคาใจในอดีตจะคลี่คลายเหมือนหมอกยามเช้าที่จางหาย',
        love: 'ความอ่อนหวานและอารมณ์ขันทำให้วันพุธนี้อบอวลด้วยความสุข',
        work: 'ไอเดียสร้างสรรค์ได้รับการตอบรับอย่างกระตือรือร้นเกินคาด',
        wellbeing: 'จิตใจโปร่งสบาย เหมาะกับการจิบกาแฟริมน้ำหรือริมทะเล',
        luckyColor: 'ฟ้าครามอ่อน',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'A gentle breeze for heart, craft, and hospitality',
        forecast: 'Everything requiring tact and taste shines today — from planning a festive table to smoothing over a lingering misunderstanding, which dissolves like morning mist in sunlight.',
        love: 'Tenderness and light humor make Wednesday a genuinely feel-good day.',
        work: 'Creative proposals earn unexpectedly enthusiastic backing.',
        wellbeing: 'Calm inner balance — ideal for a quiet riverside or seaside coffee.',
        luckyColor: 'Sky Blue',
        direction: 'West',
      },
      ru: {
        headline: 'Лёгкий ветер для сердца, уюта и вдохновения',
        forecast: 'Сегодня удаётся всё, где важны вкус и такт — от праздничного стола до примирительного разговора. Старое недоразумение рассеется, как утренний туман.',
        love: 'Нежность и мягкий юмор сделают среду по-настоящему тёплой.',
        work: 'Творческие идеи встретят неожиданно горячий отклик.',
        wellbeing: 'Внутреннее равновесие — прекрасный день для кофе у воды.',
        luckyColor: 'Небесно-голубой',
        direction: 'Запад',
      },
      zh: {
        headline: '清风拂面，情意与灵感双双在线',
        forecast: '今天凡需细腻心思之事皆得心应手，无论是筹备跨年聚餐还是温言沟通，昔日误会都将如晨雾般悄然消散。',
        love: '温柔与默契的幽默，让这个周三充满惬意暖意。',
        work: '富有巧思的创意方案，将收获出乎意料的热烈反响。',
        wellbeing: '身心平和舒畅，适合在江畔或海边静享一杯咖啡。',
        luckyColor: '天青蓝',
        direction: '正西方',
      },
      fr: {
        headline: 'Douce brise pour le cœur et l’art de recevoir',
        forecast: 'Tout ce qui demande finesse réussit aujourd’hui — des préparatifs de fête aux échanges apaisés. Un ancien malentendu se dissipe comme la brume au soleil.',
        love: 'Tendresse et humour font de ce mercredi un vrai moment de douceur.',
        work: 'Vos idées créatives suscitent un enthousiasme inattendu.',
        wellbeing: 'Bel équilibre intérieur : savourez un café au bord de l’eau.',
        luckyColor: 'Bleu ciel',
        direction: 'Ouest',
      },
      es: {
        headline: 'Brisa suave para el afecto y la creatividad',
        forecast: 'Hoy brilla todo lo que pide delicadeza, desde preparar la cena festiva hasta una charla conciliadora. Un viejo malentendido se disuelve como la bruma matinal.',
        love: 'Ternura y buen humor convierten el miércoles en un día muy grato.',
        work: 'Tus ideas creativas despiertan un entusiasmo inesperado.',
        wellbeing: 'Equilibrio sereno, perfecto para un café frente al río o el mar.',
        luckyColor: 'Azul cielo',
        direction: 'Oeste',
      },
      it: {
        headline: 'Brezza leggera per cuore, gusto e creatività',
        forecast: 'Oggi riesce benissimo tutto ciò che richiede tatto: dalla tavola delle feste a una parola chiarificatrice. Un vecchio malinteso svanisce come nebbia al sole.',
        love: 'Tenerezza e ironia rendono questo mercoledì davvero piacevole.',
        work: 'Le proposte creative ricevono un consenso superiore alle attese.',
        wellbeing: 'Ottimo equilibrio interiore: ideale un caffè tranquillo vicino all’acqua.',
        luckyColor: 'Azzurro cielo',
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
    luckyColorHex: '#7A2E3A',
    luckyNumbers: ['09', '30', '88'],
    compatibleWith: 'monkey',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: { de: 'Naga (Drache)', th: 'ปีมะโรง (พญานาค)', en: 'Naga (Dragon)', ru: 'Нага (Дракон)', zh: '龙（那伽）', fr: 'Naga (Dragon)', es: 'Naga (Dragón)', it: 'Naga (Drago)' },
    readings: {
      de: {
        headline: 'Goldener Rückenwind für mutige Visionen 2027',
        forecast: 'Die schützende Kraft der Naga verleiht Ihnen heute Souveränität und Strahlkraft. Ob im Familienkreis oder im Jahresgespräch: Menschen hören Ihnen aufmerksam zu und greifen Ihre Impulse gern auf.',
        love: 'Charisma auf Höchststand — ein Abendspaziergang sorgt für bleibende Erinnerungen.',
        work: 'Hervorragender Tag für strategische Weichenstellungen und kluge Kooperationen.',
        wellbeing: 'Achten Sie bei allem Tatendrang auf genügend Schlaf vor Silvester.',
        luckyColor: 'Rubinrot',
        direction: 'Osten',
      },
      th: {
        headline: 'แรงหนุนมงคลสู่วิสัยทัศน์ใหญ่ปี 2027',
        forecast: 'บารมีแห่งพญานาคเสริมความสง่างามและความมั่นใจในวันนี้ ไม่ว่าจะในวงครอบครัวหรือการพูดคุยเรื่องงาน ทุกคนพร้อมรับฟังและต่อยอดความคิดของคุณอย่างเต็มใจ',
        love: 'เสน่ห์โดดเด่น เดินเล่นรับลมยามเย็นช่วยสร้างความทรงจำดีๆ ร่วมกัน',
        work: 'เหมาะกับการวางหมากกลยุทธ์และสร้างความร่วมมือระยะยาว',
        wellbeing: 'แม้พลังจะเต็มเปี่ยม อย่าลืมพักผ่อนให้เพียงพอก่อนคืนเคาท์ดาวน์',
        luckyColor: 'แดงทับทิม',
        direction: 'ทิศตะวันออก',
      },
      en: {
        headline: 'Golden tailwind for bold 2027 ambitions',
        forecast: 'The Naga’s poise lends you natural authority and warmth today. Whether with family or colleagues, people tune in closely and gladly champion your forward-looking ideas.',
        love: 'Charisma runs high — an unhurried evening stroll creates lasting warmth.',
        work: 'Prime timing for strategic roadmaps and mutually rewarding alliances.',
        wellbeing: 'Protect a full night’s sleep tonight before New Year’s Eve festivities.',
        luckyColor: 'Ruby Red',
        direction: 'East',
      },
      ru: {
        headline: 'Золотой попутный ветер для планов на 2027 год',
        forecast: 'Сила Наги дарит сегодня уверенность и яркое обаяние. И близкие, и коллеги охотно прислушиваются к вашим идеям и поддерживают ваши шаги.',
        love: 'Харизма на пике — вечерняя прогулка подарит тёплые воспоминания.',
        work: 'Прекрасный день для стратегических решений и союзов.',
        wellbeing: 'Несмотря на прилив сил, выспитесь как следует перед 31 декабря.',
        luckyColor: 'Рубиновый',
        direction: 'Восток',
      },
      zh: {
        headline: '气场全开，为2027宏图注入顺风',
        forecast: '那伽之力今日赋予你从容气度与感染力。无论在亲友聚会还是工作商谈中，你的远见都备受重视并收获助力。',
        love: '魅力值拉满，傍晚漫步将留下温馨难忘的回忆。',
        work: '极利布局来年战略与推进强强联合。',
        wellbeing: '热情高涨之余，别忘了在跨年夜前保证充足睡眠。',
        luckyColor: '红宝石色',
        direction: '正东方',
      },
      fr: {
        headline: 'Vent porteur pour vos ambitions 2027',
        forecast: 'La force du Naga vous offre aujourd’hui assurance et rayonnement. En famille comme au travail, vos idées fédèrent naturellement autour de vous.',
        love: 'Charisme au sommet : une balade en soirée laisse un souvenir lumineux.',
        work: 'Excellente journée pour poser vos grands axes et sceller des alliances.',
        wellbeing: 'Préservez une bonne nuit de repos avant la fête de demain.',
        luckyColor: 'Rouge rubis',
        direction: 'Est',
      },
      es: {
        headline: 'Viento a favor para tus grandes planes de 2027',
        forecast: 'El espíritu del Naga te aporta hoy aplomo y magnetismo. Tanto en familia como en proyectos, tu visión convence y despierta apoyos sinceros.',
        love: 'Carisma en su punto alto: un paseo al atardecer dejará huella.',
        work: 'Día sobresaliente para trazar estrategias y alianzas de futuro.',
        wellbeing: 'Descansa bien esta noche para llegar con frescura a Nochevieja.',
        luckyColor: 'Rojo rubí',
        direction: 'Este',
      },
      it: {
        headline: 'Vento in poppa per le visioni del 2027',
        forecast: 'L’energia del Naga ti dona oggi autorevolezza e calore. In famiglia come nei progetti, le persone ti ascoltano con attenzione e sostengono i tuoi spunti.',
        love: 'Carisma al massimo: una passeggiata serale lascia un bel ricordo.',
        work: 'Giornata eccellente per tracciare strategie e alleanze lungimiranti.',
        wellbeing: 'Con tutta questa carica, proteggi comunque il riposo prima di domani.',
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
    luckyColorHex: '#5E4B7A',
    luckyNumbers: ['06', '24', '73'],
    compatibleWith: 'rooster',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: { de: 'Schlange', th: 'ปีมะเส็ง (งูเล็ก)', en: 'Snake', ru: 'Змея', zh: '蛇', fr: 'Serpent', es: 'Serpiente', it: 'Serpente' },
    readings: {
      de: {
        headline: 'Kluge Beobachtung schlägt lautes Tempo',
        forecast: 'Sie merken heute sofort, welches Angebot Substanz hat und was bloß Glitzer ist. Vertrauen Sie Ihrem ersten Gefühl bei Verträgen, Reisebuchungen und Gesprächen — es liegt goldrichtig.',
        love: 'Geheimnisvolle Gelassenheit macht Sie heute besonders anziehend.',
        work: 'Ein ruhiger Blick auf Zahlen und Wechselkurse spart bares Geld.',
        wellbeing: 'Abstand vom Trubel und ein gutes Buch laden Ihre Batterien blitzschnell auf.',
        luckyColor: 'Amethystviolett',
        direction: 'Süden',
      },
      th: {
        headline: 'สายตาแหลมคมมองทะลุทุกโอกาส',
        forecast: 'วันนี้คุณแยกแยะได้ทันทีว่าสิ่งใดคุ้มค่าจริงและสิ่งใดเป็นเพียงเปลือกนอก เชื่อมั่นในสัญชาตญาณแรกทั้งเรื่องเอกสาร การเดินทาง และบทสนทนาสำคัญ',
        love: 'ความสงบนิ่งมีเสน่ห์ทำให้คุณน่าค้นหาเป็นพิเศษในวันนี้',
        work: 'การตรวจทานตัวเลขและอัตราแลกเปลี่ยนอย่างละเอียดช่วยประหยัดได้อย่างน่าทึ่ง',
        wellbeing: 'ปลีกตัวจากความวุ่นวายสักครู่พร้อมหนังสือดีๆ ช่วยชาร์จพลังได้เร็วมาก',
        luckyColor: 'ม่วงอเมทิสต์',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Quiet discernment beats noisy haste',
        forecast: 'You immediately tell genuine value from holiday glitter today. Trust your calm first instinct on bookings, agreements, and side conversations — it hits the mark cleanly.',
        love: 'Composed, understated poise makes you quietly magnetic today.',
        work: 'A close look at figures and exchange rates saves real baht.',
        wellbeing: 'A quiet hour away from crowds with a good read recharges you fast.',
        luckyColor: 'Amethyst Violet',
        direction: 'South',
      },
      ru: {
        headline: 'Тонкий расчёт сильнее громкой спешки',
        forecast: 'Сегодня вы мгновенно отличаете суть от мишуры. Доверьтесь первому спокойному впечатлению в поездках, сделках и беседах — оно окажется точным.',
        love: 'Сдержанная загадочность делает вас особенно притягательными.',
        work: 'Внимательность к цифрам и курсам валют сбережёт ощутимую сумму.',
        wellbeing: 'Тихий час вдали от шума быстро восстановит внутренний ресурс.',
        luckyColor: 'Аметистовый',
        direction: 'Юг',
      },
      zh: {
        headline: '静观其变，慧眼识真机',
        forecast: '今天你一眼便能看穿哪些机会货真价实、哪些只是虚张声势。在预订行程、签约或沟通时，不妨信赖你的第一直觉。',
        love: '从容内敛的气质令你格外富有吸引力。',
        work: '细心核对账目与汇率波动，有望省下可观开销。',
        wellbeing: '远离喧嚣独处片刻，读一本好书即可迅速充电。',
        luckyColor: '紫水晶色',
        direction: '正南方',
      },
      fr: {
        headline: 'La clairvoyance l’emporte sur la hâte',
        forecast: 'Vous distinguez d’un coup d’œil ce qui a de la valeur de ce qui brille en surface. Faites confiance à votre première intuition pour vos réservations et échanges.',
        love: 'Votre calme élégant exerce aujourd’hui un charme discret mais sûr.',
        work: 'Un regard attentif sur les chiffres et les taux de change vous fait gagner gros.',
        wellbeing: 'Un moment au calme loin de la foule recharge vite vos batteries.',
        luckyColor: 'Violet améthyste',
        direction: 'Sud',
      },
      es: {
        headline: 'La observación fina supera a la prisa',
        forecast: 'Hoy distingues al instante lo valioso del mero brillo pasajero. Confía en tu primera intuición para reservas, acuerdos y charlas importantes.',
        love: 'Tu serenidad elegante resulta hoy especialmente magnética.',
        work: 'Revisar cifras y tipos de cambio con calma te ahorrará dinero.',
        wellbeing: 'Una hora tranquila lejos del bullicio recarga tu mente al instante.',
        luckyColor: 'Violeta amatista',
        direction: 'Sur',
      },
      it: {
        headline: 'Osservazione acuta batte la fretta',
        forecast: 'Oggi riconosci subito la sostanza rispetto ai semplici lustrini. Fidati del tuo primo istinto su prenotazioni, accordi e dialoghi: ci prende in pieno.',
        love: 'Una calma elegante e discreta ti rende oggi molto affascinante.',
        work: 'Uno sguardo attento a cifre e cambi valutari fa risparmiare bene.',
        wellbeing: 'Un’ora di quiete lontano dalla folla ricarica subito le batterie.',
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
    luckyNumbers: ['01', '19', '66'],
    compatibleWith: 'tiger',
    ratings: { love: 5, work: 5, wellbeing: 5 },
    names: { de: 'Pferd', th: 'ปีมะเมีย (ม้า)', en: 'Horse', ru: 'Лошадь', zh: '马', fr: 'Cheval', es: 'Caballo', it: 'Cavallo' },
    readings: {
      de: {
        headline: 'Ihr Jahreszeichen verabschiedet 2026 im Galopp',
        forecast: 'Als Zeichen des Jahres 2026 stehen Sie am vorletzten Tag noch einmal im Scheinwerferlicht! Reisepläne flutschen, Begegnungen sprühen vor Lebensfreude und ein lange erhofftes „Ja“ kommt pünktlich an.',
        love: 'Funkenflug und Leichtigkeit: Ein perfekter Mittwoch für Herzklopfen und Lachen.',
        work: 'Starke Schlussbilanz — feiern Sie ruhig, was Sie dieses Jahr gestemmt haben.',
        wellbeing: 'Topform! Bewegung im Freien verstärkt Ihre gute Laune zusätzlich.',
        luckyColor: 'Sonnenterrakotta',
        direction: 'Südwesten',
      },
      th: {
        headline: 'ปีนักษัตรเจ้าบ้านส่งท้ายปี 2026 อย่างสง่างาม',
        forecast: 'ในฐานะปีมะเมียประจำปี 2026 โค้งสุดท้ายนี้สปอตไลต์ยังคงส่องมาที่คุณ การเดินทางราบรื่น บทสนทนาเต็มไปด้วยเสียงหัวเราะ และคำตอบรับที่รอคอยกำลังมาถึงตรงเวลา',
        love: 'สดใสมีชีวิตชีวา เป็นวันพุธที่เต็มไปด้วยรอยยิ้มและความอบอุ่น',
        work: 'ปิดปีได้อย่างสวยงาม สมควรให้รางวัลความตั้งใจของตัวเอง',
        wellbeing: 'พลังกายใจยอดเยี่ยม กิจกรรมกลางแจ้งช่วยเพิ่มความสดชื่นยิ่งขึ้น',
        luckyColor: 'ส้มดินเผาอบอุ่น',
        direction: 'ตะวันตกเฉียงใต้',
      },
      en: {
        headline: 'The Year of the Horse takes a victorious final lap',
        forecast: 'As 2026’s signature sign, you hold the spotlight on the penultimate day of the year! Journeys flow smoothly, company sparkles with laughter, and a long-awaited “yes” arrives right on cue.',
        love: 'Playful sparks and easy warmth make Wednesday shine for romance.',
        work: 'A proud year-end finish — take a moment to celebrate what you built.',
        wellbeing: 'Peak vitality! Outdoor movement amplifies your bright mood even further.',
        luckyColor: 'Sun Terracotta',
        direction: 'Southwest',
      },
      ru: {
        headline: 'Знак года провожает 2026-й победным галопом',
        forecast: 'Как главный знак 2026 года, вы вновь в центре внимания! Дороги складываются легко, встречи дарят смех, а долгожданное согласие приходит точно вовремя.',
        love: 'Лёгкость и яркие эмоции сделают среду по-настоящему праздничной.',
        work: 'Достойное завершение года — повод гордиться проделанной работой.',
        wellbeing: 'Отличная форма! Активность на свежем воздухе удвоит бодрость.',
        luckyColor: 'Солнечная терракота',
        direction: 'Юго-запад',
      },
      zh: {
        headline: '本命生肖压轴冲刺，喜迎完美收官',
        forecast: '作为2026年的当值生肖，你在岁末倒数第二天再度成为焦点！出行顺畅、相聚欢愉，期盼已久的肯定答复也将如约而至。',
        love: '默契与欢笑交织，情感运势明朗升温。',
        work: '年度收尾亮眼，值得为这一年的辛勤耕耘好好喝彩。',
        wellbeing: '状态绝佳，户外舒展筋骨让好心情加倍。',
        luckyColor: '暖阳赤陶',
        direction: '西南方',
      },
      fr: {
        headline: 'Le signe de 2026 boucle l’année au galop',
        forecast: 'Signe phare de 2026, vous restez sous les projecteurs à la veille du réveillon ! Vos trajets se déroulent à merveille et un « oui » attendu arrive juste à point.',
        love: 'Étincelles et légèreté : un mercredi lumineux pour le cœur.',
        work: 'Beau bilan de fin d’année : savourez le chemin accompli.',
        wellbeing: 'Forme olympique ! Bouger en plein air décuple votre entrain.',
        luckyColor: 'Terre cuite solaire',
        direction: 'Sud-Ouest',
      },
      es: {
        headline: 'El signo de 2026 cierra el año al galope',
        forecast: 'Como protagonista de 2026, vuelves a brillar en la penúltima jornada del año. Los viajes fluyen, las risas sobran y ese «sí» esperado llega justo a tiempo.',
        love: 'Chispa y ligereza hacen de este miércoles una delicia afectiva.',
        work: 'Gran balance final: celebra con orgullo todo lo conseguido.',
        wellbeing: 'Energía al máximo; moverte al aire libre multiplica tu buen humor.',
        luckyColor: 'Terracota solar',
        direction: 'Suroeste',
      },
      it: {
        headline: 'Il segno del 2026 chiude l’anno al galoppo',
        forecast: 'Da protagonista del 2026, resti sotto i riflettori nel penultimo giorno dell’anno! Gli spostamenti filano lisci, la compagnia è allegra e un «sì» atteso arriva puntuale.',
        love: 'Leggerezza e scintille: un mercoledì radioso per i sentimenti.',
        work: 'Bilancio di fine anno brillante: festeggia ciò che hai costruito.',
        wellbeing: 'Forma smagliante: movimento all’aperto per amplificare il buonumore.',
        luckyColor: 'Terracotta solare',
        direction: 'Sud-Ovest',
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
    luckyNumbers: ['08', '27', '70'],
    compatibleWith: 'rabbit',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: { de: 'Ziege', th: 'ปีมะแม (แพะ)', en: 'Goat', ru: 'Коза', zh: '羊', fr: 'Chèvre', es: 'Cabra', it: 'Capra' },
    readings: {
      de: {
        headline: 'Vorfreude auf Ihr eigenes Glücksjahr 2027',
        forecast: 'Noch zwei Tage, dann übernimmt Ihr Zeichen das Ruder für 2027! Schon heute spüren Sie frische Leichtigkeit, herzliche Unterstützung aus dem Freundeskreis und Lust auf schöne Pläne.',
        love: 'Warme Gesten und offene Gespräche schaffen Geborgenheit.',
        work: 'Freundliche Kontakte liefern heute eine inspirierende Idee fürs erste Quartal.',
        wellbeing: 'Wohlige Entspannung — ein Tempelbesuch oder ruhiger Sonnenuntergang passt perfekt.',
        luckyColor: 'Champagnergold',
        direction: 'Südosten',
      },
      th: {
        headline: 'กลิ่นอายความโชคดีต้อนรับปีมะแม 2027 ที่ใกล้เข้ามา',
        forecast: 'อีกเพียงไม่กี่วันก็จะก้าวเข้าสู่ปีนักษัตรของคุณแล้ว วันนี้คุณสัมผัสได้ถึงความเบาสบาย มิตรภาพที่อบอุ่น และแรงบันดาลใจใหม่ๆ สำหรับปีหน้าที่กำลังจะมาถึง',
        love: 'ความใส่ใจเล็กๆ น้อยๆ และบทสนทนาที่จริงใจสร้างความอุ่นใจได้ดี',
        work: 'การพูดคุยกับคนคุ้นเคยจุดประกายไอเดียน่าสนใจสำหรับไตรมาสแรก',
        wellbeing: 'จิตใจสงบสุข เหมาะแก่การแวะทำบุญไหว้พระหรือชมแสงเย็นสบายๆ',
        luckyColor: 'ทองแชมเปญ',
        direction: 'ตะวันออกเฉียงใต้',
      },
      en: {
        headline: 'Early glow ahead of your own 2027 zodiac year',
        forecast: 'Just two days remain before your sign takes the helm for 2027! You already feel lighter spirits, generous backing from friends, and genuine excitement for fresh chapters ahead.',
        love: 'Warm gestures and candid talks weave deep comfort today.',
        work: 'A casual chat sparks a bright, workable idea for early Q1.',
        wellbeing: 'Peaceful energy — a quiet temple stop or sunset view fits beautifully.',
        luckyColor: 'Champagne Gold',
        direction: 'Southeast',
      },
      ru: {
        headline: 'Предвкушение собственного счастливого 2027 года',
        forecast: 'Всего два дня до того, как ваш знак примет эстафету 2027 года! Уже сегодня чувствуется лёгкость, поддержка друзей и вдохновение для новых планов.',
        love: 'Тёплые знаки внимания и душевные беседы дарят уют.',
        work: 'Дружеское общение подарит ценную идею для первого квартала.',
        wellbeing: 'Гармония и покой — идеально подойдут прогулка на закате или визит в храм.',
        luckyColor: 'Золотое шампанское',
        direction: 'Юго-восток',
      },
      zh: {
        headline: '喜迎2027本命年，吉兆抢先报到',
        forecast: '再过两天便将迎来属于你的2027羊年！今天你已提前感受到轻盈顺遂的气息、挚友的暖心支持以及对新年的满怀期待。',
        love: '细腻体贴与坦诚交流，营造出浓浓安全感。',
        work: '老友闲谈间闪现灵感，为明年第一季度打开新思路。',
        wellbeing: '心境宁和，去寺庙祈福或静赏日落再合适不过。',
        luckyColor: '香槟金',
        direction: '东南方',
      },
      fr: {
        headline: 'Douce effervescence avant votre année 2027',
        forecast: 'Plus que deux jours avant que votre signe prenne les rênes de 2027 ! Déjà, une belle légèreté, des amis chaleureux et l’envie d’entreprendre illuminent votre mercredi.',
        love: 'Petites attentions et échanges sincères créent un vrai cocon.',
        work: 'Une discussion amicale fait germer une belle piste pour le premier trimestre.',
        wellbeing: 'Sérénité douce : une visite de temple ou un coucher de soleil vous ravit.',
        luckyColor: 'Or champagne',
        direction: 'Sud-Est',
      },
      es: {
        headline: 'Ilusión anticipada por tu gran año 2027',
        forecast: 'Faltan solo dos días para que tu signo tome el relevo en 2027. Hoy ya sientes una ligereza especial, apoyo sincero de amistades y entusiasmo por estrenar etapa.',
        love: 'Gestos cálidos y charlas abiertas llenan el día de bienestar.',
        work: 'Un encuentro cordial enciende una gran idea para el arranque del año.',
        wellbeing: 'Calma luminosa: ideal contemplar el atardecer o visitar un templo.',
        luckyColor: 'Oro champán',
        direction: 'Sureste',
      },
      it: {
        headline: 'Luce anticipata in vista del tuo 2027',
        forecast: 'Mancano solo due giorni prima che il tuo segno guidi il 2027! Già oggi avverti leggerezza, sostegno sincero dagli amici e tanta voglia di nuovi orizzonti.',
        love: 'Gesti premurosi e parole schiette creano una calda serenità.',
        work: 'Una chiacchierata amichevole accende un’idea valida per il primo trimestre.',
        wellbeing: 'Bella quiete interiore: perfetto un tramonto lento o una tappa in un tempio.',
        luckyColor: 'Oro champagne',
        direction: 'Sud-Est',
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
    luckyNumbers: ['04', '15', '52'],
    compatibleWith: 'naga',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: { de: 'Affe', th: 'ปีวอก (ลิง)', en: 'Monkey', ru: 'Обезьяна', zh: '猴', fr: 'Singe', es: 'Mono', it: 'Scimmia' },
    readings: {
      de: {
        headline: 'Einfallsreich durch jedes Feiertags-Labyrinth',
        forecast: 'Wo andere an vollen Schaltern verzweifeln, zaubern Sie mit Charme und Einfallsreichtum sofort Plan B hervor. Ein witziger Austausch am Mittag hebt die Stimmung der gesamten Runde.',
        love: 'Spielerischer Wortwitz bringt heute frischen Schwung ins Gespräch.',
        work: 'Blitzschnelle Problemlösung bringt Ihnen Lob — und frühes Abschalten.',
        wellbeing: 'Lachen bleibt Ihr bestes Elixier; trinken Sie bei warmem Wetter genug Wasser.',
        luckyColor: 'Indigoblau',
        direction: 'Nordwesten',
      },
      th: {
        headline: 'ไหวพริบไวคลี่คลายทุกสถานการณ์เฉพาะหน้า',
        forecast: 'เมื่อคนอื่นติดขัดกับคิวยาวหรือแผนเปลี่ยน คุณกลับคิดแผนสำรองได้อย่างคล่องแคล่วและมีเสน่ห์ มุกตลกสบายๆ ช่วงเที่ยงช่วยสร้างบรรยากาศสดใสให้ทั้งวงสนทนา',
        love: 'อารมณ์ขันและความช่างคุยช่วยเติมความสดใหม่ให้หัวใจ',
        work: 'การแก้ปัญหาเฉพาะหน้าอย่างรวดเร็วทำให้ได้รับคำชมและปิดงานได้ไว',
        wellbeing: 'เสียงหัวเราะคือยาวิเศษ แต่อย่าลืมดื่มน้ำให้เพียงพอระหว่างวัน',
        luckyColor: 'น้ำเงินคราม',
        direction: 'ตะวันตกเฉียงเหนือ',
      },
      en: {
        headline: 'Clever improvisation beats every holiday snag',
        forecast: 'Where others sigh at crowded queues, your quick wit and charm instantly conjure a better Plan B. A lively lunchtime exchange lifts the spirits of everyone around you.',
        love: 'Playful banter brings fresh sparkle to your conversations today.',
        work: 'Fast problem-solving wins praise — and lets you sign off early.',
        wellbeing: 'Laughter is your best tonic; stay hydrated through warm afternoon hours.',
        luckyColor: 'Indigo Blue',
        direction: 'Northwest',
      },
      ru: {
        headline: 'Находчивость проведёт через любой лабиринт',
        forecast: 'Там, где другие теряются в очередях, вы с улыбкой и смекалкой находите отличный план Б. Весёлая беседа за обедом поднимет настроение всей компании.',
        love: 'Лёгкая ирония и остроумие добавят искрам в общении.',
        work: 'Быстрое решение сложной мелочи принесёт похвалу и свободный вечер.',
        wellbeing: 'Смех заряжает лучше всего; не забывайте пить воду днём.',
        luckyColor: 'Индиго',
        direction: 'Северо-запад',
      },
      zh: {
        headline: '机智应变，轻松化解节前小插曲',
        forecast: '当别人在长队前犯愁时，你凭巧思与好口才转眼就能变出更优方案。午间一次风趣畅谈，让全场气氛瞬间活跃。',
        love: '机灵幽默的互动，为情感增添满满新鲜感。',
        work: '迅速化解棘手细节赢得好评，也能提早安心收工。',
        wellbeing: '保持好心情与笑声，午后暖阳下记得及时补水。',
        luckyColor: '靛青蓝',
        direction: '西北方',
      },
      fr: {
        headline: 'L’ingéniosité déjoue tous les imprévus',
        forecast: 'Là où d’autres bloquent devant l’affluence, votre humour et votre vivacité inventent aussitôt le plan B parfait. Un déjeuner animé met tout le monde de belle humeur.',
        love: 'La complicité espiègle donne du piment aux échanges.',
        work: 'Votre réactivité résout un souci en un clin d’œil et libère votre soirée.',
        wellbeing: 'Le rire vous porte ; pensez simplement à bien vous hydrater.',
        luckyColor: 'Bleu indigo',
        direction: 'Nord-Ouest',
      },
      es: {
        headline: 'Ingenio ágil frente a cualquier imprevisto',
        forecast: 'Donde otros se atascan con las colas festivas, sacas de la manga un plan B impecable con sonrisa incluida. Una comida divertida anima a todo el grupo.',
        love: 'El ingenio y la complicidad ponen hoy una chispa muy fresca.',
        work: 'Resolver rápido un detalle pendiente te gana elogios y tarde libre.',
        wellbeing: 'Reír te recarga; hidrátate bien durante las horas cálidas.',
        luckyColor: 'Azul índigo',
        direction: 'Noroeste',
      },
      it: {
        headline: 'Ingegno pronto in ogni piccolo imprevisto',
        forecast: 'Dove altri si fermano davanti alle code, tiri fuori con charme e prontezza il piano B migliore. Un pranzo vivace mette di buonumore tutta la compagnia.',
        love: 'Battute brillanti e leggerezza accendono un’ottima sintonia.',
        work: 'Risolvere al volo un dettaglio tecnico porta elogi e serata libera.',
        wellbeing: 'Il sorriso è il tuo segreto; bevi a sufficienza nelle ore più miti.',
        luckyColor: 'Blu indaco',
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
    luckyNumbers: ['10', '28', '64'],
    compatibleWith: 'snake',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: { de: 'Hahn', th: 'ปีระกา (ไก่)', en: 'Rooster', ru: 'Петух', zh: '鸡', fr: 'Coq', es: 'Gallo', it: 'Gallo' },
    readings: {
      de: {
        headline: 'Präzision mit einem Augenzwinkern',
        forecast: 'Ihre Checkliste ist heute Gold wert: Nichts wird vergessen, von der Reiseapotheke bis zum besten Tisch für morgen Abend. Gönnen Sie anderen nur etwas Spielraum, wenn nicht alles im Sekundentakt läuft.',
        love: 'Ein kleines Zeichen der Anerkennung bewirkt heute Wunder.',
        work: 'Bestnote für Ordnung, Pünktlichkeit und saubere Jahresabschlüsse.',
        wellbeing: 'Früh loslegen, abends bewusst die Füße hochlegen.',
        luckyColor: 'Honiggold',
        direction: 'Westen',
      },
      th: {
        headline: 'เป๊ะทุกขั้นตอนพร้อมรอยยิ้มผ่อนคลาย',
        forecast: 'การวางแผนที่เป็นระบบของคุณช่วยได้มากในวันนี้ ไม่มีอะไรตกหล่นตั้งแต่ของใช้เดินทางไปจนถึงโต๊ะอาหารคืนพรุ่งนี้ เพียงเปิดใจยืดหยุ่นเล็กน้อยหากบางอย่างไม่เป๊ะตามนาที',
        love: 'คำขอบคุณหรือคำชมเล็กๆ สร้างพลังใจให้อีกฝ่ายได้อย่างดีเยี่ยม',
        work: 'โดดเด่นเรื่องความเรียบร้อย ตรงเวลา และการปิดบัญชีสิ้นปีอย่างสมบูรณ์',
        wellbeing: 'เริ่มวันให้ไวแล้วพักผ่อนเต็มที่ช่วงค่ำจะช่วยให้สดชื่นมาก',
        luckyColor: 'ทองน้ำผึ้ง',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'Crisp organization with a playful wink',
        forecast: 'Your checklist is pure gold today: nothing slips through the cracks, from travel essentials to tomorrow’s dinner table. Just grant others a little grace if timing bends slightly.',
        love: 'A small word of genuine appreciation works wonders today.',
        work: 'Top marks for precision, punctuality, and tidy year-end wrap-ups.',
        wellbeing: 'Start briskly in the morning, then kick your feet up guilt-free tonight.',
        luckyColor: 'Honey Gold',
        direction: 'West',
      },
      ru: {
        headline: 'Точность и порядок с лёгкой улыбкой',
        forecast: 'Ваш список дел сегодня на вес золота: ничего не забыто, от дорожных мелочей до брони на завтра. Лишь оставьте близким немного свободы в ритме дня.',
        love: 'Искреннее слово благодарности сегодня творит чудеса.',
        work: 'Высший балл за аккуратность, пунктуальность и порядок в делах.',
        wellbeing: 'Активное утро и спокойный отдых вечером восстановят силы.',
        luckyColor: 'Медово-золотой',
        direction: 'Запад',
      },
      zh: {
        headline: '井井有条，细节见真章',
        forecast: '你的清单今天格外管用，从行囊物品到明晚聚会安排都滴水不漏。只需对身边人多留一丝弹性空间，气氛便更加融洽。',
        love: '一句不吝赞美的小肯定，就能让感情倍增暖意。',
        work: '条理清晰、守时高效，年度收尾堪称典范。',
        wellbeing: '清晨利落办事，夜晚安心歇脚放松。',
        luckyColor: '蜂蜜金',
        direction: '正西方',
      },
      fr: {
        headline: 'Précision impeccable et sourire indulgent',
        forecast: 'Votre sens de l’organisation brille aujourd’hui : rien n’est oublié pour le réveillon. Laissez juste un peu de souplesse autour de vous si tout ne suit pas la montre à la seconde.',
        love: 'Un mot d’estime sincère illumine votre relation aujourd’hui.',
        work: 'Mention très bien pour votre rigueur et vos bilans propres.',
        wellbeing: 'Matinée dynamique, soirée tout en détente les pieds en éventail.',
        luckyColor: 'Or miel',
        direction: 'Ouest',
      },
      es: {
        headline: 'Precisión brillante con un toque relajado',
        forecast: 'Tu lista de tareas vale oro hoy: no se escapa ni un detalle de cara a mañana. Concede un pequeño margen de flexibilidad a los demás y todo saldrá redondo.',
        love: 'Un gesto sincero de gratitud obra maravillas hoy.',
        work: 'Sobresaliente en orden, puntualidad y cierre impecable del año.',
        wellbeing: 'Arranca temprano y regálate una noche de descanso sin culpas.',
        luckyColor: 'Oro miel',
        direction: 'Oeste',
      },
      it: {
        headline: 'Precisione impeccabile con un sorriso',
        forecast: 'La tua scaletta oggi vale oro: non sfugge nulla, dai preparativi del viaggio al tavolo di domani sera. Concedi solo un pizzico di elasticità a chi ha ritmi più lenti.',
        love: 'Un piccolo riconoscimento sincero oggi fa miracoli.',
        work: 'Ottimi risultati grazie a ordine, puntualità e chiusure pulite.',
        wellbeing: 'Partenza sprint al mattino, relax totale in serata.',
        luckyColor: 'Oro miele',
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
    luckyNumbers: ['03', '22', '75'],
    compatibleWith: 'horse',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: { de: 'Hund', th: 'ปีจอ (สุนัข)', en: 'Dog', ru: 'Собака', zh: '狗', fr: 'Chien', es: 'Perro', it: 'Cane' },
    readings: {
      de: {
        headline: 'Echte Loyalität zahlt sich doppelt aus',
        forecast: 'Menschen, denen Sie im Laufe von 2026 den Rücken gestärkt haben, revanchieren sich heute auf herzerwärmende Weise. Ein verlässlicher Ratgeber hilft Ihnen zudem bei einer kniffligen Entscheidung.',
        love: 'Tiefe Verlässlichkeit und offene Arme machen den Abend besonders schön.',
        work: 'Gute Aussichten im Team — faire Absprachen halten langfristig.',
        wellbeing: 'Ausgedehnter Spaziergang oder Zeit in der Natur tut rundum gut.',
        luckyColor: 'Ziegelrot',
        direction: 'Süden',
      },
      th: {
        headline: 'ความจริงใจที่เคยมอบให้ย้อนกลับมาเป็นพลังบวก',
        forecast: 'คนที่คุณเคยช่วยเหลือและเคียงข้างตลอดปี 2026 มีเกณฑ์ตอบแทนน้ำใจอย่างน่าประทับใจ นอกจากนี้คำแนะนำจากผู้ใหญ่หรือเพื่อนที่ไว้ใจได้จะช่วยคลี่คลายเรื่องที่ลังเลอยู่',
        love: 'ความซื่อสัตย์และการเปิดใจทำให้ช่วงค่ำเต็มไปด้วยความสุขสงบ',
        work: 'การทำงานเป็นทีมราบรื่น ข้อตกลงที่ยุติธรรมจะส่งผลดีในระยะยาว',
        wellbeing: 'การเดินเล่นท่ามกลางธรรมชาติช่วยฟื้นฟูทั้งกายและใจ',
        luckyColor: 'แดงอิฐอบอุ่น',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Steady loyalty comes full circle today',
        forecast: 'People you stood by during 2026 return the kindness in heartwarming ways today. A trusted confidant also helps clarify a choice you have been mulling over.',
        love: 'Deep trust and open warmth make tonight genuinely comforting.',
        work: 'Strong teamwork — fair agreements forged now stand the test of time.',
        wellbeing: 'A brisk outdoor walk or green park pause refreshes you completely.',
        luckyColor: 'Brick Red',
        direction: 'South',
      },
      ru: {
        headline: 'Верность и поддержка возвращаются сторицей',
        forecast: 'Те, кому вы помогали в 2026 году, сегодня тепло отблагодарят вас. Совет надёжного человека поможет принять верное решение.',
        love: 'Доверие и душевное тепло сделают вечер особенно светлым.',
        work: 'Слаженная командная работа и честные договорённости окупятся.',
        wellbeing: 'Прогулка на природе или в парке быстро снимет усталость.',
        luckyColor: 'Кирпично-красный',
        direction: 'Юг',
      },
      zh: {
        headline: '赤诚相待，岁末收获温暖回响',
        forecast: '2026年你曾真诚扶持过的人，今天将以暖心的方式回馈你的善意。一位挚友或长辈的忠告，也能帮你理清纠结已久的选择。',
        love: '笃定信任与真诚陪伴，让夜晚温馨满溢。',
        work: '团队协作顺畅，公平坦诚的约定将带来长远收益。',
        wellbeing: '到公园或大自然中漫步片刻，身心倍感舒展。',
        luckyColor: '暖砖红',
        direction: '正南方',
      },
      fr: {
        headline: 'Votre loyauté vous revient au centuple',
        forecast: 'Ceux que vous avez soutenus en 2026 vous témoignent aujourd’hui une belle gratitude. Un proche de confiance éclaire aussi un choix qui vous trottait en tête.',
        love: 'Confiance profonde et gestes tendres rendent la soirée très douce.',
        work: 'Bel esprit d’équipe : les accords équitables durent longtemps.',
        wellbeing: 'Une grande balade au vert recharge pleinement votre énergie.',
        luckyColor: 'Rouge brique',
        direction: 'Sud',
      },
      es: {
        headline: 'Tu lealtad recibe hoy una cálida respuesta',
        forecast: 'Quienes recibieron tu apoyo en 2026 te devuelven hoy el gesto con afecto sincero. Un consejo de alguien fiable despeja además una duda pendiente.',
        love: 'Confianza plena y cercanía convierten la velada en un refugio feliz.',
        work: 'Buena sintonía en equipo; los tratos justos perduran.',
        wellbeing: 'Un buen paseo al aire libre o en un parque te sienta de maravilla.',
        luckyColor: 'Rojo teja',
        direction: 'Sur',
      },
      it: {
        headline: 'La tua lealtà oggi torna indietro raddoppiata',
        forecast: 'Le persone che hai sostenuto nel 2026 ricambiano oggi con affetto sincero. Un consiglio fidato chiarisce anche una scelta che stavi valutando.',
        love: 'Fiducia profonda e calore rendono la serata davvero speciale.',
        work: 'Ottimo gioco di squadra: gli accordi equi durano nel tempo.',
        wellbeing: 'Una bella passeggiata nel verde rimette in moto energia e serenità.',
        luckyColor: 'Rosso mattone',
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
    luckyNumbers: ['06', '18', '90'],
    compatibleWith: 'goat',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: { de: 'Schwein', th: 'ปีกุน (หมู)', en: 'Pig', ru: 'Свинья', zh: '猪', fr: 'Cochon', es: 'Cerdo', it: 'Maiale' },
    readings: {
      de: {
        headline: 'Offenes Herz, volle Tafel, sanftes Glück',
        forecast: 'Genuss ohne Reue lautet Ihr Motto für diesen Mittwoch: Ein gemeinsames Essen, eine herzliche Nachricht aus der Ferne und ein kleines Quäntchen Zufallsglück runden Ihr Jahr 2026 stimmungsvoll ab.',
        love: 'Großzügige Wärme zieht heute genau die richtigen Menschen an.',
        work: 'Sympathie öffnet Türen — pflegen Sie heute locker Ihre besten Kontakte.',
        wellbeing: 'Ausgeglichener Rhythmus und tiefe Erholung stehen in den Sternen.',
        luckyColor: 'Lagunenblau',
        direction: 'Norden',
      },
      th: {
        headline: 'หัวใจเปิดกว้าง มื้ออร่อย และโชคเล็กๆ ส่งท้ายปี',
        forecast: 'วันพุธแห่งความสุขเรียบง่าย มื้ออาหารแสนอร่อย ข้อความทักทายจากคนแดนไกล และความบังเอิญดีๆ เล็กน้อยช่วยเติมเต็มปลายปี 2026 ให้สมบูรณ์แบบ',
        love: 'ความอบอุ่นและน้ำใจดึงดูดผู้คนที่จริงใจเข้ามาใกล้ชิด',
        work: 'อัธยาศัยไมตรีเปิดทางให้โอกาสใหม่ การทักทายเพื่อนร่วมงานอย่างเป็นกันเองให้ผลดี',
        wellbeing: 'จังหวะชีวิตลงตัวและได้พักผ่อนอย่างเต็มอิ่ม',
        luckyColor: 'ฟ้าลากูน',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Open heart, festive table, and gentle luck',
        forecast: 'Unrushed enjoyment is your Wednesday theme: a delicious shared meal, a warm note from afar, and a small stroke of serendipity wrap up 2026 on a deeply joyful note.',
        love: 'Generous warmth naturally draws the right company closer today.',
        work: 'Goodwill opens doors — send a friendly note to key contacts.',
        wellbeing: 'Balanced pace and deeply restorative rest are written in your stars.',
        luckyColor: 'Lagoon Blue',
        direction: 'North',
      },
      ru: {
        headline: 'Открытое сердце, щедрый стол и мягкая удача',
        forecast: 'Девиз этой среды — радость без спешки: вкусный ужин, тёплая весточка издалека и приятная случайность красиво завершат 2026 год.',
        love: 'Искреннее тепло притягивает сегодня именно тех, кто вам близок.',
        work: 'Доброжелательность открывает двери — напомните о себе хорошим контактам.',
        wellbeing: 'Спокойный ритм дня подарит глубокий и сладкий отдых.',
        luckyColor: 'Лагунный синий',
        direction: 'Север',
      },
      zh: {
        headline: '心怀豁达，美食相伴，小确幸不断',
        forecast: '这个周三适合从容享乐：一桌暖心佳肴、一封远方问候，加上一点恰到好处的小幸运，为你的2026年画上圆满句号。',
        love: '慷慨温和的气场，自然吸引志同道合的人靠近。',
        work: '好人缘带来好契机，轻松问候重要伙伴收获颇丰。',
        wellbeing: '作息舒缓平衡，今晚将享受深沉安稳的休息。',
        luckyColor: '泻湖蓝',
        direction: '正北方',
      },
      fr: {
        headline: 'Cœur ouvert, belle table et douce chance',
        forecast: 'Savourer sans hâte est votre devise du mercredi : un repas convivial, un message venu de loin et un joli clin d’œil du hasard concluent 2026 avec bonheur.',
        love: 'Votre chaleur généreuse attire aujourd’hui les plus belles présences.',
        work: 'La sympathie ouvre bien des portes : saluez vos contacts clés.',
        wellbeing: 'Rythme apaisé et repos profond sont au rendez-vous.',
        luckyColor: 'Bleu lagon',
        direction: 'Nord',
      },
      es: {
        headline: 'Corazón abierto, buena mesa y suerte amable',
        forecast: 'Disfrutar sin prisas marca tu miércoles: una comida compartida, un saludo desde lejos y un pequeño golpe de fortuna cierran 2026 con sonrisa.',
        love: 'Tu calidez generosa atrae hoy a la mejor compañía.',
        work: 'La simpatía abre puertas: cuida tus contactos clave con un saludo cordial.',
        wellbeing: 'Ritmo sereno y descanso reparador garantizados.',
        luckyColor: 'Azul laguna',
        direction: 'Norte',
      },
      it: {
        headline: 'Cuore aperto, buona tavola e fortuna gentile',
        forecast: 'Godersi il momento senza fretta è la chiave di questo mercoledì: un pasto in compagnia, un saluto da lontano e un piccolo colpo di fortuna chiudono bene il 2026.',
        love: 'Il tuo calore generoso attira oggi le persone giuste.',
        work: 'La simpatia apre molte porte: coltiva i tuoi contatti con un messaggio cordiale.',
        wellbeing: 'Ritmo equilibrato e riposo davvero rigenerante.',
        luckyColor: 'Blu laguna',
        direction: 'Nord',
      },
    },
  },
] as const;

export function getThaiZodiacSign(signId: ThaiZodiacId): ThaiZodiacSign {
  return THAI_ZODIAC_SIGNS.find((s) => s.id === signId) ?? THAI_ZODIAC_SIGNS[6];
}
