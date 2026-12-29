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
    subtitle: 'Klassischer 12-Jahres-Tierkreis nach thailändischer Horasasat-Tradition — Ausgabe Nr. 17',
    issueDateBadge: '29. Dezember 2026',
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
    subtitle: 'พยากรณ์ 12 นักษัตรประจำวันอังคารที่ 29 ธันวาคม 2026 — ฉบับที่ 17',
    issueDateBadge: '29 ธันวาคม 2026',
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
    subtitle: 'Traditional 12-year Thai Horasasat almanac — Issue No. 17',
    issueDateBadge: '29 December 2026',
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
    subtitle: 'Традиционный 12-летний тайский календарь на 29 декабря 2026 — Выпуск № 17',
    issueDateBadge: '29 декабря 2026',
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
    subtitle: '传统泰式历法运势指南 · 2026年12月29日 — 第17期',
    issueDateBadge: '2026年12月29日',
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
    subtitle: 'Almanach traditionnel des 12 signes thaïlandais — Édition n° 17',
    issueDateBadge: '29 décembre 2026',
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
    subtitle: 'Almanaque tradicional de los 12 signos tailandeses — Edición n.º 17',
    issueDateBadge: '29 de diciembre de 2026',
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
    subtitle: 'Almanacco tradizionale dei 12 segni thailandesi — Edizione n. 17',
    issueDateBadge: '29 dicembre 2026',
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
    luckyColorHex: '#1F4E79',
    luckyNumbers: ['04', '19', '62'],
    compatibleWith: 'naga',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: {
      de: 'Ratte',
      th: 'ปีชวด (หนู)',
      en: 'Rat',
      ru: 'Крыса',
      zh: '鼠',
      fr: 'Rat',
      es: 'Rata',
      it: 'Topo',
    },
    readings: {
      de: {
        headline: 'Scharfer Spürsinn vor dem Jahreswechsel',
        forecast:
          'Während halb Thailand im Feiertagsstau steht, entdecken Sie heute den eleganten Schleichweg — beruflich wie privat. Eine kurze Nachricht am Vormittag öffnet eine Tür, die schon seit November klemmte.',
        love: 'Ein ehrliches Kompliment beim Abendessen wirkt heute stärker als große Gesten.',
        work: 'Kluge Rücklagen und ein wacher Blick auf Details zahlen sich zum Jahresende aus.',
        wellbeing: 'Frische Morgenluft und ausreichend Wasser halten Ihren Kopf trotz Trubel klar.',
        luckyColor: 'Saphirblau',
        direction: 'Nordwesten',
      },
      th: {
        headline: 'ไหวพริบเฉียบคมรับโค้งสุดท้ายปี',
        forecast:
          'ในวันที่หลายคนเร่งรีบเดินทางส่งท้ายปี คุณกลับมองเห็นทางลัดที่ชาญฉลาดทั้งเรื่องงานและชีวิตส่วนตัว ข่าวดีสั้นๆ ช่วงสายช่วยปลดล็อกเรื่องที่ค้างคามาตั้งแต่เดือนก่อน',
        love: 'คำชื่นชมจริงใจบนโต๊ะอาหารเย็นช่วยเติมความอบอุ่นได้ดีกว่าคำสัญญาใหญ่โต',
        work: 'การวางแผนการเงินอย่างรอบคอบและเก็บรายละเอียดครบถ้วนให้ผลตอบแทนคุ้มค่า',
        wellbeing: 'รับลมเย็นยามเช้าและดื่มน้ำให้เพียงพอช่วยให้สมองปลอดโปร่งตลอดวัน',
        luckyColor: 'น้ำเงินไพลิน',
        direction: 'ตะวันตกเฉียงเหนือ',
      },
      en: {
        headline: 'Sharp instincts ahead of the New Year turn',
        forecast:
          'While half of Thailand crawls in holiday traffic, you spot the clever shortcut in both work and daily plans. A brief morning message quietly unlocks a matter stuck since November.',
        love: 'A sincere compliment over dinner achieves more today than grand promises.',
        work: 'Careful year-end budgeting and sharp attention to fine print pay off cleanly.',
        wellbeing: 'Cool morning air and steady hydration keep your focus crisp through the rush.',
        luckyColor: 'Sapphire Blue',
        direction: 'Northwest',
      },
      ru: {
        headline: 'Тонкое чутьё перед сменой года',
        forecast:
          'Пока полстраны стоит в предновогодних пробках, вы находите изящный обходной путь и в делах, и в планах. Короткое утреннее сообщение сдвинет с места вопрос, зависший с ноября.',
        love: 'Искренний комплимент за ужином сегодня сильнее громких обещаний.',
        work: 'Внимательность к деталям и разумный бюджет под конец года принесут плоды.',
        wellbeing: 'Прохладный утренний воздух и вода сохранят ясность головы.',
        luckyColor: 'Сапфировый',
        direction: 'Северо-запад',
      },
      zh: {
        headline: '跨年前夕直觉敏锐，巧寻捷径',
        forecast:
          '当假期人潮熙攘之际，你总能在工作与生活安排中找到从容的捷径。上午的一条简短消息，有望顺利解开自十一月以来停滞的事项。',
        love: '晚餐时一句真诚的赞美，比宏大承诺更能拉近彼此距离。',
        work: '岁末精细盘点与严谨预算将带来实实在在的回报。',
        wellbeing: '清晨微风与充足饮水让你在忙碌中依然保持头脑清醒。',
        luckyColor: '宝石蓝',
        direction: '西北方',
      },
      fr: {
        headline: 'Flair affûté à l’approche du réveillon',
        forecast:
          'Pendant que le pays ralentit dans les départs de fin d’année, vous trouvez le raccourci élégant dans vos projets. Un bref message matinal débloque une affaire en suspens depuis novembre.',
        love: 'Un compliment sincère au dîner touche plus juste aujourd’hui qu’un grand discours.',
        work: 'Votre sens du détail et une gestion sereine du budget portent leurs fruits.',
        wellbeing: 'L’air frais du matin et une bonne hydratation maintiennent votre énergie vive.',
        luckyColor: 'Bleu saphir',
        direction: 'Nord-Ouest',
      },
      es: {
        headline: 'Instinto certero antes del cambio de año',
        forecast:
          'Mientras media Tailandia avanza despacio en el tráfico festivo, encuentras el atajo inteligente en trabajo y planes. Un mensaje breve por la mañana destraba un asunto pendiente desde noviembre.',
        love: 'Un cumplido sincero durante la cena vale hoy más que las grandes promesas.',
        work: 'Revisar la letra pequeña y ordenar cuentas al cierre del año dará resultados.',
        wellbeing: 'La brisa matinal y buena hidratación mantienen tu mente despejada.',
        luckyColor: 'Azul zafiro',
        direction: 'Noroeste',
      },
      it: {
        headline: 'Intuito affilato alla vigilia del nuovo anno',
        forecast:
          'Mentre mezza Thailandia rallenta nel traffico festivo, oggi trovi la scorciatoia più intelligente sul lavoro e nei piani personali. Un breve messaggio mattutino sblocca una questione ferma da novembre.',
        love: 'Un complimento sincero a cena oggi vale più di mille promesse solenni.',
        work: 'Attenzione ai dettagli e gestione oculata del budget di fine anno premiano.',
        wellbeing: 'Aria fresca al mattino e buona idratazione mantengono lucida la mente.',
        luckyColor: 'Blu zaffiro',
        direction: 'Nord-Ovest',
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
    luckyColorHex: '#2E6B46',
    luckyNumbers: ['08', '24', '71'],
    compatibleWith: 'rooster',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: {
      de: 'Büffel',
      th: 'ปีฉลู (วัว)',
      en: 'Ox',
      ru: 'Бык',
      zh: '牛',
      fr: 'Buffle',
      es: 'Buey',
      it: 'Bue',
    },
    readings: {
      de: {
        headline: 'Ruhe als Geheimwaffe im Jahresendspurt',
        forecast:
          'Ihre Gelassenheit beeindruckt heute alle, die hektisch nach Last-Minute-Lösungen suchen. Bleiben Sie bei Ihrem bewährten Tempo — am Nachmittag zahlt sich Verlässlichkeit in barer Münze oder Dank aus.',
        love: 'Verlässliche kleine Taten sagen Ihrem Gegenüber heute mehr als lange Debatten.',
        work: 'Beste Aussichten für solide Abschlüsse und langfristige Verträge ohne Druck.',
        wellbeing: 'Gönnen Sie Schultern und Nacken eine kurze Dehnpause oder Thai-Massage.',
        luckyColor: 'Jadegrün',
        direction: 'Norden',
      },
      th: {
        headline: 'ความนิ่งคือแต้มต่อสำคัญส่งท้ายปี',
        forecast:
          'ความใจเย็นของคุณสร้างความน่าเชื่อถือท่ามกลางความเร่งรีบของคนรอบข้าง เดินตามจังหวะที่มั่นคงของคุณต่อไป ช่วงบ่ายมีเกณฑ์ได้รับคำขอบคุณหรือผลตอบแทนที่จับต้องได้',
        love: 'การดูแลเอาใจใส่เรื่องเล็กน้อยสื่อความหมายได้ชัดเจนกว่าคำพูดมากมาย',
        work: 'เหมาะกับการปิดงานสำคัญและการวางแผนระยะยาวอย่างไม่รีบร้อน',
        wellbeing: 'ยืดเหยียดช่วงบ่าและคอ หรือแวะนวดแผนไทยเบาๆ ช่วยคลายล้าได้ดี',
        luckyColor: 'เขียวหยก',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'Steady calm becomes your year-end edge',
        forecast:
          'Your quiet composure stands out while everyone else scrambles for last-minute fixes. Keep your trusted pace — by afternoon, reliability earns tangible gratitude or a clean deal.',
        love: 'Quiet, dependable gestures speak louder today than long conversations.',
        work: 'Favorable hours for solid wrap-ups and steady long-term agreements.',
        wellbeing: 'Give your shoulders and neck a gentle stretch or a soothing Thai massage.',
        luckyColor: 'Jade Green',
        direction: 'North',
      },
      ru: {
        headline: 'Спокойствие как главное преимущество',
        forecast:
          'Ваша выдержка впечатляет всех вокруг в предпраздничной суете. Держите привычный уверенный темп — к вечеру надёжность принесёт осязаемый результат.',
        love: 'Спокойная забота и конкретные поступки сегодня важнее долгих разговоров.',
        work: 'Отличный день для основательного завершения задач и надёжных договорённостей.',
        wellbeing: 'Лёгкая разминка для шеи и плеч или тайский массаж снимут усталость.',
        luckyColor: 'Нефритовый',
        direction: 'Север',
      },
      zh: {
        headline: '沉稳节奏，成为岁末最大优势',
        forecast:
          '当旁人忙于临时抱佛脚时，你的从容与稳健格外令人信赖。保持既定步调，午后便会收获实在的认可与回报。',
        love: '踏实细微的关怀，比冗长表白更让人倍感安心。',
        work: '适合稳步收尾年度重点事务，并敲定长期合作方案。',
        wellbeing: '适当舒展肩颈或体验一次轻柔泰式按摩，有助恢复精力。',
        luckyColor: '翡翠绿',
        direction: '正北方',
      },
      fr: {
        headline: 'Le calme olympien fait la différence',
        forecast:
          'Votre sérénité impressionne face à la frénésie de fin d’année. Gardez votre rythme régulier : dès l’après-midi, votre fiabilité est récompensée concrètement.',
        love: 'Les petites attentions fidèles valent mieux aujourd’hui que de longs discours.',
        work: 'Créneau propice aux accords durables et aux dossiers bouclés proprement.',
        wellbeing: 'Offrez à vos épaules quelques étirements ou un massage thaï apaisant.',
        luckyColor: 'Vert jade',
        direction: 'Nord',
      },
      es: {
        headline: 'La serenidad marca la diferencia hoy',
        forecast:
          'Tu temple destaca mientras todos corren detrás de soluciones de última hora. Mantén tu paso firme: por la tarde, tu constancia recibe una recompensa tangible.',
        love: 'Los gestos cotidianos y fiables dicen hoy mucho más que las largas charlas.',
        work: 'Jornada ideal para cerrar acuerdos sólidos sin prisas ni sobresaltos.',
        wellbeing: 'Regala a cuello y hombros una pausa de estiramiento o masaje tailandés.',
        luckyColor: 'Verde jade',
        direction: 'Norte',
      },
      it: {
        headline: 'La calma è la tua arma segreta di fine anno',
        forecast:
          'La tua pacatezza spicca mentre tutti rincorrono soluzioni dell’ultimo minuto. Mantieni il tuo passo sicuro: nel pomeriggio la costanza porta gratitudine e risultati concreti.',
        love: 'Piccoli gesti affidabili parlano oggi più forte di lunghi discorsi.',
        work: 'Ore propizie per chiudere accordi solidi e pianificazioni di lungo respiro.',
        wellbeing: 'Concedi a spalle e collo un po’ di stretching o un rilassante massaggio thai.',
        luckyColor: 'Verde giada',
        direction: 'Nord',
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
    luckyColorHex: '#B85D19',
    luckyNumbers: ['03', '17', '59'],
    compatibleWith: 'horse',
    ratings: { love: 5, work: 4, wellbeing: 4 },
    names: {
      de: 'Tiger',
      th: 'ปีขาล (เสือ)',
      en: 'Tiger',
      ru: 'Тигр',
      zh: '虎',
      fr: 'Tigre',
      es: 'Tigre',
      it: 'Tigre',
    },
    readings: {
      de: {
        headline: 'Tatendrang mit dem richtigen Maß an Charme',
        forecast:
          'Sie sprühen vor Unternehmungslust und stecken Ihr Umfeld mühelos an. Bremsen Sie lediglich bei spontanen Einkäufen oder waghalsigen Überholmanövern — die besten Chancen kommen von selbst auf Sie zu.',
        love: 'Magnetische Ausstrahlung: Ein unerwartetes Gespräch sorgt für Funkenflug.',
        work: 'Mutige Ideen stoßen auf offene Ohren, wenn Sie klare Zahlen mitliefern.',
        wellbeing: 'Bewegung am späten Nachmittag kanalisiert Ihren Energieüberschuss optimal.',
        luckyColor: 'Safranorange',
        direction: 'Osten',
      },
      th: {
        headline: 'พลังเต็มเปี่ยมพร้อมเสน่ห์ดึงดูดใจ',
        forecast:
          'วันนี้คุณมีความกระตือรือร้นสูงและสร้างแรงบันดาลใจให้คนรอบข้างได้ง่าย เพียงชะลอใจเรื่องการใช้จ่ายตามอารมณ์และการเร่งรีบ โอกาสดีๆ จะเข้ามาหาคุณเอง',
        love: 'เสน่ห์โดดเด่น บทสนทนาที่ไม่ได้คาดคิดอาจจุดประกายความประทับใจ',
        work: 'แนวคิดกล้าได้กล้าเสียได้รับการตอบรับดี หากมีข้อมูลตัวเลขรองรับชัดเจน',
        wellbeing: 'ออกกำลังกายเบาๆ ช่วงเย็นช่วยระบายพลังและทำให้หลับสบาย',
        luckyColor: 'ส้มหญ้าฝรั่น',
        direction: 'ทิศตะวันออก',
      },
      en: {
        headline: 'Bold momentum paired with effortless charm',
        forecast:
          'Your restless energy sparks enthusiasm across the room today. Ease off only on impulse purchases and hasty detours — the best openings naturally walk right up to you.',
        love: 'Magnetic presence: an unplanned chat could turn delightfully memorable.',
        work: 'Ambitious pitches win backing when anchored with clear numbers.',
        wellbeing: 'A brisk late-afternoon walk channels your extra spark into calm sleep.',
        luckyColor: 'Saffron Orange',
        direction: 'East',
      },
      ru: {
        headline: 'Смелый импульс и природное обаяние',
        forecast:
          'Сегодня ваша энергия легко заряжает окружающих. Придержите лишь спонтанные траты и спешку в пути — лучшие возможности сами найдут вас.',
        love: 'Яркое притяжение: случайный разговор может обернуться тёплой симпатией.',
        work: 'Смелые идеи найдут поддержку, если подкрепить их чёткими расчётами.',
        wellbeing: 'Активная прогулка к вечеру гармонично снимет лишнее напряжение.',
        luckyColor: 'Шафрановый',
        direction: 'Восток',
      },
      zh: {
        headline: '干劲十足，魅力自然流露',
        forecast:
          '今天你活力充沛，很容易带动身边气氛。唯独在冲动消费或赶路时稍放缓脚步，真正的好机会会主动靠近。',
        love: '个人魅力升温，一次不期而遇的交谈带来意外惊喜。',
        work: '大胆构想只要辅以清晰数据，就能赢得关键支持。',
        wellbeing: '傍晚适度运动或快走，有助于释放多余精力并改善睡眠。',
        luckyColor: '藏红花橙',
        direction: '正东方',
      },
      fr: {
        headline: 'Élan audacieux et charme naturel',
        forecast:
          'Votre enthousiasme est contagieux aujourd’hui. Freinez seulement les achats impulsifs et les décisions trop rapides : les plus belles pistes viennent à vous.',
        love: 'Présence magnétique : un échange imprévu pourrait bien faire des étincelles.',
        work: 'Vos idées ambitieuses séduisent lorsqu’elles s’appuient sur des chiffres précis.',
        wellbeing: 'Une marche dynamique en fin d’après-midi canalise parfaitement votre énergie.',
        luckyColor: 'Orange safran',
        direction: 'Est',
      },
      es: {
        headline: 'Impulso valiente con encanto natural',
        forecast:
          'Tu energía contagia entusiasmo a quienes te rodean. Modera solo las compras impulsivas y las prisas: las mejores oportunidades se acercan sin forzarlas.',
        love: 'Magnetismo en alza: una conversación espontánea promete chispa.',
        work: 'Las propuestas audaces triunfan hoy si las acompañas de cifras claras.',
        wellbeing: 'Caminar a paso vivo al atardecer equilibra tu exceso de vitalidad.',
        luckyColor: 'Naranja azafrán',
        direction: 'Este',
      },
      it: {
        headline: 'Slancio deciso e fascino naturale',
        forecast:
          'La tua energia contagia facilmente chi ti sta intorno. Frena soltanto sugli acquisti d’impulso e sulla fretta: le occasioni migliori oggi arrivano da sole.',
        love: 'Presenza magnetica: una chiacchierata imprevista accende scintille piacevoli.',
        work: 'Le idee ambiziose convincono se sostenute da numeri chiari e concreti.',
        wellbeing: 'Una camminata vivace nel tardo pomeriggio scarica bene l’energia in eccesso.',
        luckyColor: 'Arancio zafferano',
        direction: 'Est',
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
    luckyColorHex: '#5B7C4F',
    luckyNumbers: ['06', '22', '48'],
    compatibleWith: 'goat',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: {
      de: 'Hase',
      th: 'ปีเถาะ (กระต่าย)',
      en: 'Rabbit',
      ru: 'Кролик',
      zh: '兔',
      fr: 'Lièvre',
      es: 'Conejo',
      it: 'Coniglio',
    },
    readings: {
      de: {
        headline: 'Sanfte Diplomatie löst jeden Knoten',
        forecast:
          'Wo andere heute laut diskutieren, reicht Ihnen ein freundliches Lächeln und ein wohlgesetzter Satz. Ideal für Familienpläne, kreative Entwürfe und ein entspanntes Treffen am Wasser.',
        love: 'Besonders harmonischer Tag für Zweisamkeit, Versöhnung und warme Gespräche.',
        work: 'Feingefühl in Verhandlungen bringt Ihnen heute unerwartetes Entgegenkommen.',
        wellbeing: 'Kräutertee und ein ruhiger Abend ohne Bildschirm tun Wunder.',
        luckyColor: 'Salbeigrün',
        direction: 'Südosten',
      },
      th: {
        headline: 'ความอ่อนโยนคลี่คลายทุกปมปัญหา',
        forecast:
          'ในขณะที่คนอื่นอาจถกเถียงกันเสียงดัง รอยยิ้มและถ้อยคำนุ่มนวลของคุณกลับช่วยให้ทุกอย่างราบรื่น เหมาะกับแผนครอบครัว งานสร้างสรรค์ และการพักผ่อนริมสายน้ำ',
        love: 'วันแห่งความกลมกลืน เหมาะแก่การปรับความเข้าใจและใช้เวลาร่วมกันอย่างอบอุ่น',
        work: 'ชั้นเชิงการเจรจาที่นุ่มนวลช่วยให้ได้รับความร่วมมือเกินคาด',
        wellbeing: 'ชาสมุนไพรอุ่นๆ และช่วงค่ำที่พักสายตาจากหน้าจอช่วยเติมพลังใจได้ดี',
        luckyColor: 'เขียวใบเสจ',
        direction: 'ตะวันออกเฉียงใต้',
      },
      en: {
        headline: 'Gentle diplomacy unties every knot',
        forecast:
          'Where others raise their voices today, a calm smile and one thoughtful sentence win the room. Ideal for family gatherings, creative work, and quiet moments near the water.',
        love: 'A wonderfully harmonious day for warmth, reconciliation, and unhurried talks.',
        work: 'Tactful negotiation brings unexpected goodwill and smoother terms.',
        wellbeing: 'Herbal tea and a screen-light evening restore your inner calm.',
        luckyColor: 'Sage Green',
        direction: 'Southeast',
      },
      ru: {
        headline: 'Мягкая дипломатия развязывает любые узлы',
        forecast:
          'Там, где другие спорят на повышенных тонах, вам хватит спокойной улыбки и точного слова. Прекрасный день для семьи, творчества и прогулки у воды.',
        love: 'Гармоничный вечер для душевного общения, тепла и примирения.',
        work: 'Тактичность в переговорах принесёт неожиданную поддержку.',
        wellbeing: 'Травяной чай и тихий вечер без лишних экранов восстановят силы.',
        luckyColor: 'Шалфейный',
        direction: 'Юго-восток',
      },
      zh: {
        headline: '温和善言，轻松化解僵局',
        forecast:
          '当外界争执不休时，你的温和微笑与得体表达反而最具说服力。今天适合家庭相聚、创意构思以及在临水处放松身心。',
        love: '情感氛围温柔融洽，非常适合深入交流或冰释前嫌。',
        work: '细腻周全的沟通方式为你赢得意料之外的配合。',
        wellbeing: '一杯草本热茶加上减少屏幕时间的夜晚，让你倍感舒心。',
        luckyColor: '鼠尾草绿',
        direction: '东南方',
      },
      fr: {
        headline: 'Une diplomatie douce dénoue tout',
        forecast:
          'Là où d’autres haussent le ton, un sourire calme et une phrase juste suffisent aujourd’hui. Journée idéale pour la famille, la création et une pause au bord de l’eau.',
        love: 'Climat très harmonieux pour la tendresse, les confidences et l’apaisement.',
        work: 'Votre tact dans les discussions vous vaut des concessions inattendues.',
        wellbeing: 'Une infusion aux herbes et une soirée loin des écrans vous ressourcent.',
        luckyColor: 'Vert sauge',
        direction: 'Sud-Est',
      },
      es: {
        headline: 'La diplomacia serena desata cada nudo',
        forecast:
          'Donde otros discuten en voz alta, hoy te bastan una sonrisa amable y la palabra justa. Día perfecto para planes familiares, creatividad y calma junto al agua.',
        love: 'Jornada muy armónica para el afecto, las charlas sinceras y la reconciliación.',
        work: 'Tu tacto negociador despierta una disposición favorable inesperada.',
        wellbeing: 'Infusión de hierbas y una noche tranquila lejos de pantallas.',
        luckyColor: 'Verde salvia',
        direction: 'Sureste',
      },
      it: {
        headline: 'Diplomazia gentile che scioglie ogni nodo',
        forecast:
          'Dove altri alzano la voce, oggi ti bastano un sorriso calmo e una frase misurata. Giornata ideale per la famiglia, idee creative e una pausa rilassante vicino all’acqua.',
        love: 'Clima armonioso per dialoghi sinceri, tenerezza e riavvicinamenti.',
        work: 'Il tatto nelle trattative porta aperture e collaborazione inattese.',
        wellbeing: 'Tisana alle erbe e serata tranquilla lontano dagli schermi.',
        luckyColor: 'Verde salvia',
        direction: 'Sud-Est',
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
    luckyColorHex: '#9A6B1F',
    luckyNumbers: ['09', '27', '81'],
    compatibleWith: 'rat',
    ratings: { love: 4, work: 5, wellbeing: 5 },
    names: {
      de: 'Naga (Drache)',
      th: 'ปีมะโรง (พญานาค)',
      en: 'Naga (Dragon)',
      ru: 'Нага (Дракон)',
      zh: '龙（那伽）',
      fr: 'Naga (Dragon)',
      es: 'Naga (Dragón)',
      it: 'Naga (Drago)',
    },
    readings: {
      de: {
        headline: 'Große Bühne für weitsichtige Pläne',
        forecast:
          'Die thailändische Naga steht für Würde und Rückenwind — genau diese Mischung begleitet Sie heute. Ein Projekt für 2027 gewinnt plötzlich klare Konturen, wenn Sie das große Ganze im Blick behalten.',
        love: 'Großzügigkeit und Humor bringen neuen Glanz in vertraute Beziehungen.',
        work: 'Starker Tag für Präsentationen, Leitungsentscheidungen und kluge Investitionen.',
        wellbeing: 'Hohe Vitalität — nutzen Sie das Tageslicht für einen frischen Perspektivwechsel.',
        luckyColor: 'Tempelgold',
        direction: 'Südwesten',
      },
      th: {
        headline: 'จังหวะเปิดทางให้แผนการใหญ่ปีหน้า',
        forecast:
          'พลังแห่งพญานาคหนุนส่งความสง่างามและวิสัยทัศน์ วันนี้แผนการสำหรับปี 2027 เริ่มเห็นรูปธรรมชัดเจนขึ้นเมื่อคุณมองภาพรวมอย่างไม่หวั่นไหวต่อรายละเอียดจุกจิก',
        love: 'ความใจกว้างและอารมณ์ขันช่วยเติมความสดใสให้ความสัมพันธ์ที่คุ้นเคย',
        work: 'เด่นมากเรื่องการนำเสนอ การตัดสินใจระดับผู้นำ และการวางแผนลงทุน',
        wellbeing: 'พลังกายดีเยี่ยม ออกไปรับแสงแดดอ่อนยามเช้าช่วยเปิดมุมมองใหม่ๆ',
        luckyColor: 'สีทองสุก',
        direction: 'ตะวันตกเฉียงใต้',
      },
      en: {
        headline: 'A wide stage for far-sighted plans',
        forecast:
          'In Thai astrology, the Great Naga brings poise and tailwind — and both favor you today. A 2027 ambition snaps into sharp focus the moment you step back and view the whole horizon.',
        love: 'Generosity and warm humor bring fresh sparkle to familiar bonds.',
        work: 'Standout day for leadership calls, pitches, and confident portfolio planning.',
        wellbeing: 'High vitality — soak up daylight outdoors for a welcome change of view.',
        luckyColor: 'Temple Gold',
        direction: 'Southwest',
      },
      ru: {
        headline: 'Широкий простор для дальновидных планов',
        forecast:
          'В тайской традиции Великий Нага дарит достоинство и попутный ветер — сегодня оба на вашей стороне. Замысел на 2027 год обретёт чёткие очертания.',
        love: 'Щедрость и лёгкий юмор освежат привычные отношения.',
        work: 'Сильный день для презентаций, лидерских решений и вдумчивых вложений.',
        wellbeing: 'Высокий тонус — прогулка при дневном свете подарит свежий взгляд.',
        luckyColor: 'Храмовое золото',
        direction: 'Юго-запад',
      },
      zh: {
        headline: '视野开阔，长远蓝图渐趋清晰',
        forecast:
          '在泰式历法中，那伽（龙）象征气度与顺风助力，今日正为你加持。着眼大局时，关于2027年的重要计划将迅速浮现清晰脉络。',
        love: '慷慨大度与幽默感，为熟悉的关系注入新的光彩。',
        work: '极利于提案展示、关键决策与稳健的长线财务规划。',
        wellbeing: '精力充沛，趁着晴好日光外出走走会带来焕然一新的视角。',
        luckyColor: '琉璃金',
        direction: '西南方',
      },
      fr: {
        headline: 'Bel horizon pour vos projets d’envergure',
        forecast:
          'Dans l’astrologie thaïlandaise, le Grand Naga incarne prestance et élan favorable. Une ambition pour 2027 prend forme nettement dès que vous prenez de la hauteur.',
        love: 'Générosité et humour redonnent un bel éclat à vos liens proches.',
        work: 'Excellente journée pour convaincre, décider et structurer vos placements.',
        wellbeing: 'Belle vitalité : profitez de la lumière du jour pour changer d’air.',
        luckyColor: 'Or de temple',
        direction: 'Sud-Ouest',
      },
      es: {
        headline: 'Gran escenario para planes con visión',
        forecast:
          'En la tradición tailandesa, el Gran Naga aporta aplomo y viento a favor. Una meta para 2027 cobra contornos nítidos en cuanto miras el panorama completo.',
        love: 'La generosidad y el buen humor devuelven brillo a los vínculos cercanos.',
        work: 'Día destacado para presentaciones, liderazgo y decisiones financieras serenas.',
        wellbeing: 'Vitalidad alta: aprovecha la luz natural para cambiar de perspectiva.',
        luckyColor: 'Oro ceremonial',
        direction: 'Suroeste',
      },
      it: {
        headline: 'Palcoscenico ideale per progetti lungimiranti',
        forecast:
          'Nella tradizione thailandese il Grande Naga porta autorevolezza e vento in poppa. Un obiettivo per il 2027 prende forma nitida non appena osservi il quadro d’insieme.',
        love: 'Generosità e ironia portano nuova luce nei legami consolidati.',
        work: 'Giornata brillante per presentazioni, decisioni di guida e scelte finanziarie.',
        wellbeing: 'Ottima vitalità: approfitta della luce del giorno per cambiare orizzonte.',
        luckyColor: 'Oro templare',
        direction: 'Sud-Ovest',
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
    luckyColorHex: '#7A2029',
    luckyNumbers: ['05', '18', '44'],
    compatibleWith: 'ox',
    ratings: { love: 4, work: 4, wellbeing: 4 },
    names: {
      de: 'Schlange',
      th: 'ปีมะเส็ง (งูเล็ก)',
      en: 'Snake',
      ru: 'Змея',
      zh: '蛇',
      fr: 'Serpent',
      es: 'Serpiente',
      it: 'Serpente',
    },
    readings: {
      de: {
        headline: 'Kluge Beobachtung schlägt lautes Tempo',
        forecast:
          'Sie hören heute zwischen den Zeilen Dinge heraus, die anderen komplett entgehen. Warten Sie mit Ihrer Antwort bis zum Nachmittag — dann treffen Sie exakt den richtigen Ton.',
        love: 'Leise Aufmerksamkeit und tiefe Gespräche schaffen echtes Vertrauen.',
        work: 'Verlassen Sie sich bei einer kniffligen Abwägung auf Ihr Bauchgefühl und Fakten.',
        wellbeing: 'Eine ruhige Auszeit am Mittag lädt Ihre Reserven nachhaltig auf.',
        luckyColor: 'Rubinrot',
        direction: 'Süden',
      },
      th: {
        headline: 'สังเกตเงียบๆ เห็นชัดกว่าเร่งลงมือ',
        forecast:
          'วันนี้คุณจับสัญญาณเบื้องหลังคำพูดได้แม่นยำกว่าใคร ลองรอให้ถึงช่วงบ่ายก่อนให้คำตอบสุดท้าย แล้วคุณจะเลือกถ้อยคำได้ลงตัวที่สุด',
        love: 'การรับฟังอย่างตั้งใจและบทสนทนาลึกซึ้งช่วยเสริมความไว้วางใจ',
        work: 'หากต้องตัดสินใจเรื่องซับซ้อน ให้ใช้ทั้งสัญชาตญาณและข้อมูลจริงควบคู่กัน',
        wellbeing: 'พักเงียบๆ ช่วงกลางวันสักครู่ช่วยชาร์จพลังได้อย่างยอดเยี่ยม',
        luckyColor: 'แดงทับทิม',
        direction: 'ทิศใต้',
      },
      en: {
        headline: 'Quiet observation outsmarts noisy haste',
        forecast:
          'You catch subtle clues between the lines that everyone else overlooks today. Hold your final reply until afternoon — your timing and phrasing will land effortlessly.',
        love: 'Attentive listening and unhurried talks deepen trust today.',
        work: 'Blend sharp intuition with hard facts when weighing a tricky choice.',
        wellbeing: 'A quiet midday pause recharges your focus far better than another espresso.',
        luckyColor: 'Ruby Red',
        direction: 'South',
      },
      ru: {
        headline: 'Внимательный взгляд сильнее суеты',
        forecast:
          'Сегодня вы улавливаете тонкие оттенки между строк, которые ускользают от остальных. Не спешите с ответом до полудня — и попадёте точно в цель.',
        love: 'Тихая внимательность и глубокий диалог укрепят доверие.',
        work: 'В непростом выборе соедините интуицию с проверенными фактами.',
        wellbeing: 'Короткая спокойная пауза в середине дня отлично восстановит силы.',
        luckyColor: 'Рубиновый',
        direction: 'Юг',
      },
      zh: {
        headline: '静观其变，洞见胜过急躁',
        forecast:
          '今天你擅长从细节与言外之意中读出关键线索。重要答复不妨留待午后再定，届时拿捏分寸会格外精准。',
        love: '安静倾听与坦诚深谈，能显著增进彼此信任。',
        work: '面对复杂权衡时，将敏锐直觉与客观事实结合最稳妥。',
        wellbeing: '午间短暂静休，比多喝一杯咖啡更能提神养气。',
        luckyColor: '宝石红',
        direction: '正南方',
      },
      fr: {
        headline: 'L’observation fine devance la précipitation',
        forecast:
          'Vous captez aujourd’hui entre les lignes ce qui échappe à la foule. Attendez l’après-midi avant de répondre : votre ton tombera juste au millimètre.',
        love: 'Une écoute sincère et des échanges profonds renforcent la confiance.',
        work: 'Face à un choix délicat, mariez intuition lucide et faits vérifiés.',
        wellbeing: 'Une pause calme à la mi-journée recharge durablement votre énergie.',
        luckyColor: 'Rouge rubis',
        direction: 'Sud',
      },
      es: {
        headline: 'La observación serena supera a la prisa',
        forecast:
          'Hoy percibes entre líneas detalles que pasan inadvertidos para los demás. Reserva tu respuesta clave para la tarde y acertarás de pleno.',
        love: 'Escuchar con atención y conversar sin prisas fortalece la confianza.',
        work: 'Combina intuición fina con datos concretos ante una decisión delicada.',
        wellbeing: 'Una pausa silenciosa al mediodía recarga tus baterías de verdad.',
        luckyColor: 'Rojo rubí',
        direction: 'Sur',
      },
      it: {
        headline: 'L’osservazione attenta batte la fretta',
        forecast:
          'Oggi cogli tra le righe sfumature che sfuggono agli altri. Attendi il pomeriggio prima della risposta definitiva: troverai il tono perfetto.',
        love: 'Ascolto attento e dialoghi profondi rafforzano la fiducia reciproca.',
        work: 'Di fronte a un bivio delicato, unisci intuito lucido e dati concreti.',
        wellbeing: 'Una breve pausa silenziosa a metà giornata ricarica davvero le energie.',
        luckyColor: 'Rosso rubino',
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
    luckyColorHex: '#8B1E24',
    luckyNumbers: ['07', '29', '66'],
    compatibleWith: 'tiger',
    ratings: { love: 5, work: 5, wellbeing: 4 },
    names: {
      de: 'Pferd',
      th: 'ปีมะเมีย (ม้า)',
      en: 'Horse',
      ru: 'Лошадь',
      zh: '马',
      fr: 'Cheval',
      es: 'Caballo',
      it: 'Cavallo',
    },
    readings: {
      de: {
        headline: 'Heimspiel im eigenen Jahr — voller Schwung ins Finale',
        forecast:
          '2026 ist das Jahr des Pferdes (Pi Mamia), und kurz vor dem Silvestergong laufen Sie noch einmal zu großer Form auf. Ob Reiseplanung, Einladung oder spontaner Aufbruch: Heute stimmt das Timing.',
        love: 'Lebendige Freude und Offenheit ziehen heute genau die richtigen Menschen an.',
        work: 'Ein zügiger Abschluss schafft freien Kopf für ehrgeizige Neujahrspläne.',
        wellbeing: 'Planen Sie bei Fahrten ein paar Minuten Puffer ein — Gelassenheit schützt.',
        luckyColor: 'Karmesinrot',
        direction: 'Nordosten',
      },
      th: {
        headline: 'จังหวะทองส่งท้ายปีมะเมียอย่างงดงาม',
        forecast:
          'ปี 2026 เป็นปีมะเมียของคุณ และในช่วงโค้งสุดท้ายก่อนเข้าสู่ปีใหม่นี้ พลังความคล่องตัวกลับมาโดดเด่นอีกครั้ง ไม่ว่าจะเป็นการเดินทาง นัดหมาย หรือเริ่มต้นเรื่องใหม่ จังหวะวันนี้ลงตัวมาก',
        love: 'ความสดใสและเปิดใจดึงดูดมิตรภาพและความรักที่ดีเข้ามาหา',
        work: 'ปิดจ๊อบงานค้างได้รวดเร็ว เปิดพื้นที่ให้แผนใหญ่รับปีใหม่',
        wellbeing: 'เผื่อเวลาเดินทางเล็กน้อย ความไม่เร่งรีบช่วยให้ปลอดภัยและสบายใจ',
        luckyColor: 'แดงชาด',
        direction: 'ตะวันออกเฉียงเหนือ',
      },
      en: {
        headline: 'Home-field stride in the Year of the Horse',
        forecast:
          '2026 belongs to the Horse (Pi Mamia), and right before the New Year bell you hit a smooth, effortless stride. Travel plans, invitations, and fresh starts align neatly today.',
        love: 'Warm openness and quick laughter draw the right company effortlessly.',
        work: 'A crisp finish today clears the desk for ambitious January milestones.',
        wellbeing: 'Leave ten extra minutes for holiday roads — unhurried travel keeps you bright.',
        luckyColor: 'Crimson Red',
        direction: 'Northeast',
      },
      ru: {
        headline: 'Уверенный финиш в собственный год Лошади',
        forecast:
          '2026-й — год Лошади (Пи Мамиа), и накануне новогоднего боя часов вы снова на пике формы. Поездки, приглашения и свежие начинания складываются удивительно гладко.',
        love: 'Живость и открытость легко притягивают близких по духу людей.',
        work: 'Быстрое завершение дел освободит пространство для планов на январь.',
        wellbeing: 'Закладывайте небольшой запас времени в дороге — спокойствие бережёт силы.',
        luckyColor: 'Карминный',
        direction: 'Северо-восток',
      },
      zh: {
        headline: '本命年收官冲刺，步履生风',
        forecast:
          '2026年正是马年（Pi Mamia），临近跨年钟声之际你的状态愈发昂扬。无论是出行安排、聚会邀约还是新计划筹备，今日时机都恰到好处。',
        love: '爽朗真诚的笑容，轻松吸引志同道合的良缘与好友。',
        work: '利落收尾手头事务，为明年初的新目标腾出充裕空间。',
        wellbeing: '假期出行多预留十分钟缓冲，从容节奏最护平安。',
        luckyColor: '朱砂红',
        direction: '东北方',
      },
      fr: {
        headline: 'Bel élan final en votre année du Cheval',
        forecast:
          '2026 est l’année du Cheval (Pi Mamia), et à l’approche du passage à l’an neuf vous retrouvez votre foulée la plus fluide. Déplacements, invitations et élans nouveaux s’alignent.',
        love: 'Votre franchise lumineuse attire naturellement les belles rencontres.',
        work: 'Boucler vite vos dossiers libère l’esprit pour vos projets de janvier.',
        wellbeing: 'Prévoyez une petite marge sur la route : la sérénité reste votre meilleure alliée.',
        luckyColor: 'Rouge carmin',
        direction: 'Nord-Est',
      },
      es: {
        headline: 'Zancada ganadora en tu año del Caballo',
        forecast:
          '2026 es el año del Caballo (Pi Mamia) y, a las puertas de la Nochevieja, recuperas tu mejor ritmo. Viajes, invitaciones y planes espontáneos encajan con precisión.',
        love: 'Tu entusiasmo abierto atrae hoy la compañía más afín.',
        work: 'Un cierre ágil despeja el camino para tus metas de enero.',
        wellbeing: 'Sal con unos minutos de margen en carretera: la calma te protege.',
        luckyColor: 'Rojo carmesí',
        direction: 'Noreste',
      },
      it: {
        headline: 'Passo vincente nel tuo anno del Cavallo',
        forecast:
          'Il 2026 è l’anno del Cavallo (Pi Mamia) e, a un passo dal Capodanno, ritrovi un ritmo brillante e naturale. Viaggi, inviti e nuovi slanci si incastrano al momento giusto.',
        love: 'Spontaneità e sorriso aperto attirano oggi le persone giuste.',
        work: 'Una chiusura rapida libera spazio mentale per i traguardi di gennaio.',
        wellbeing: 'Concediti qualche minuto di margine negli spostamenti: la calma è una forza.',
        luckyColor: 'Rosso cremisi',
        direction: 'Nord-Est',
      },
    },
  },
  {
    id: 'goat',
    order: 8,
    thaiName: 'ปีมะแม',
    phonetic: 'Mamae',
    element: 'earth',
    sampleYears: [1967, 1979, 1991, 2003, 2015],
    luckyColorHex: '#8C6D46',
    luckyNumbers: ['02', '16', '53'],
    compatibleWith: 'rabbit',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: {
      de: 'Ziege',
      th: 'ปีมะแม (แพะ)',
      en: 'Goat',
      ru: 'Коза',
      zh: '羊',
      fr: 'Chèvre',
      es: 'Cabra',
      it: 'Capra',
    },
    readings: {
      de: {
        headline: 'Sinn für Schönheit und herzliche Begegnungen',
        forecast:
          'Heute haben Sie ein feines Gespür für Atmosphäre, gutes Essen und echte Freundschaft. Lassen Sie sich nicht von fremder Hektik anstecken — Ihre Kreativität blüht in entspannter Runde auf.',
        love: 'Herzlichkeit öffnet Herzen: Ein gemeinsamer Ausflug bleibt lange in Erinnerung.',
        work: 'Teamarbeit gelingt mühelos, besonders bei gestalterischen oder beratenden Aufgaben.',
        wellbeing: 'Warme Küche, Musik und ein gemächlicher Spaziergang schenken tiefe Balance.',
        luckyColor: 'Warmes Ocker',
        direction: 'Südwesten',
      },
      th: {
        headline: 'สุนทรียะและมิตรภาพอบอุ่นรอบตัว',
        forecast:
          'วันนี้คุณสัมผัสได้ถึงบรรยากาศดีๆ อาหารอร่อย และมิตรภาพที่จริงใจ อย่าปล่อยให้ความเร่งรีบของคนอื่นมากวนใจ ความคิดสร้างสรรค์ของคุณจะเบ่งบานในวงสนทนาที่ผ่อนคลาย',
        love: 'ความจริงใจเปิดทางความหวาน การออกไปเที่ยวด้วยกันจะกลายเป็นความทรงจำดีๆ',
        work: 'งานเป็นทีมราบรื่น โดยเฉพาะงานออกแบบ งานศิลปะ หรือการให้คำปรึกษา',
        wellbeing: 'อาหารอุ่นๆ เสียงเพลง และการเดินเล่นสบายๆ ช่วยเติมสมดุลให้จิตใจ',
        luckyColor: 'สีทองอำพัน',
        direction: 'ตะวันตกเฉียงใต้',
      },
      en: {
        headline: 'An eye for beauty and warm company',
        forecast:
          'Today sharpens your appreciation for atmosphere, good food, and genuine friendship. Let other people rush past — your best ideas bloom in unhurried conversation.',
        love: 'Genuine warmth wins hearts; a shared outing creates a lasting memory.',
        work: 'Collaborative work flows smoothly, especially in design, hospitality, or advice.',
        wellbeing: 'A comforting meal, gentle music, and an unhurried stroll bring deep balance.',
        luckyColor: 'Warm Ochre',
        direction: 'Southwest',
      },
      ru: {
        headline: 'Вкус к красоте и тёплым встречам',
        forecast:
          'Сегодня вы особенно тонко чувствуете атмосферу, хорошую кухню и искреннюю дружбу. Не поддавайтесь чужой суете — ваши лучшие идеи рождаются в спокойном кругу.',
        love: 'Душевность сближает: совместная прогулка надолго останется в памяти.',
        work: 'Командная работа складывается легко, особенно в творческих задачах.',
        wellbeing: 'Тёплый ужин, любимая музыка и неспешный променад подарят гармонию.',
        luckyColor: 'Тёплая охра',
        direction: 'Юго-запад',
      },
      zh: {
        headline: '品味生活之美，温情相伴左右',
        forecast:
          '今天你对氛围、美食与真挚情谊格外敏锐。不必被外界匆忙裹挟，在轻松愉悦的交流中，你的创意灵感会自然绽放。',
        love: '真诚温情最动人心，一次结伴出游将留下美好回忆。',
        work: '团队协作顺畅无阻，设计、策划与咨询类事务尤为出色。',
        wellbeing: '暖心热食、舒缓音乐与悠闲散步为你带来由内而外的平衡。',
        luckyColor: '暖赭色',
        direction: '西南方',
      },
      fr: {
        headline: 'Sens de la beauté et rencontres chaleureuses',
        forecast:
          'Vous savourez aujourd’hui l’atmosphère, la bonne table et les amitiés sincères. Ne cédez pas à l’agitation ambiante : votre créativité s’épanouit dans la douceur.',
        love: 'Votre chaleur ouvre les cœurs ; une sortie à deux marquera les esprits.',
        work: 'Le travail d’équipe coule de source, surtout dans la création et le conseil.',
        wellbeing: 'Un bon plat chaud, de la musique et une balade tranquille vous équilibrent.',
        luckyColor: 'Ocre chaud',
        direction: 'Sud-Ouest',
      },
      es: {
        headline: 'Sensibilidad estética y encuentros cálidos',
        forecast:
          'Hoy afinas tu gusto por el buen ambiente, la buena mesa y la amistad verdadera. No te contagies de las prisas ajenas: tu creatividad florece en calma.',
        love: 'La cercanía abre corazones; una salida compartida dejará grato recuerdo.',
        work: 'El trabajo en equipo fluye de maravilla en tareas creativas o de asesoría.',
        wellbeing: 'Comida reconfortante, buena música y un paseo pausado equilibran el día.',
        luckyColor: 'Ocre cálido',
        direction: 'Suroeste',
      },
      it: {
        headline: 'Gusto per la bellezza e incontri sinceri',
        forecast:
          'Oggi cogli con finezza atmosfere, buona cucina e amicizie autentiche. Non farti trascinare dalla fretta altrui: la tua creatività sboccia nella calma.',
        love: 'Il calore sincero apre i cuori: una passeggiata insieme lascerà un bel ricordo.',
        work: 'Ottima intesa nel lavoro di squadra, specie in ambito creativo o consulenziale.',
        wellbeing: 'Un pasto caldo, buona musica e una camminata lenta riportano pieno equilibrio.',
        luckyColor: 'Ocra calda',
        direction: 'Sud-Ovest',
      },
    },
  },
  {
    id: 'monkey',
    order: 9,
    thaiName: 'ปีวอก',
    phonetic: 'Wok',
    element: 'metal',
    sampleYears: [1968, 1980, 1992, 2004, 2016],
    luckyColorHex: '#5C646B',
    luckyNumbers: ['11', '34', '79'],
    compatibleWith: 'rat',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: {
      de: 'Affe',
      th: 'ปีวอก (ลิง)',
      en: 'Monkey',
      ru: 'Обезьяна',
      zh: '猴',
      fr: 'Singe',
      es: 'Mono',
      it: 'Scimmia',
    },
    readings: {
      de: {
        headline: 'Geistesblitz im rechten Augenblick',
        forecast:
          'Ihr Witz und Ihre Wendigkeit machen Sie heute zum gefragtesten Problemlöser am Tisch. Achten Sie nur darauf, nicht drei Dinge gleichzeitig anzufangen — eines davon hat echtes Gold-Potenzial.',
        love: 'Verspielte Leichtigkeit löst jede kleine Spannung im Handumdrehen.',
        work: 'Clevere Improvisation spart heute Zeit und beeindruckt Entscheider.',
        wellbeing: 'Kurze Pausen zwischen Terminen bewahren Ihren Kopf vor Überhitzung.',
        luckyColor: 'Silbergrau',
        direction: 'Westen',
      },
      th: {
        headline: 'ไอเดียเฉียบไว แก้เกมได้ทันเวลา',
        forecast:
          'อารมณ์ขันและความคล่องแคล่วทำให้คุณกลายเป็นผู้แก้ปัญหาที่ทุกคนนึกถึงวันนี้ เพียงโฟกัสให้ชัดอย่าจับหลายเรื่องพร้อมกัน เพราะหนึ่งในนั้นมีแววปังที่สุด',
        love: 'ความขี้เล่นและอารมณ์ขันช่วยคลายความตึงเครียดเล็กๆ ได้ทันตา',
        work: 'การพลิกแพลงอย่างชาญฉลาดช่วยประหยัดเวลาและสร้างความประทับใจให้ผู้ใหญ่',
        wellbeing: 'พักหายใจสั้นๆ ระหว่างนัดหมายช่วยให้สมองไม่ล้าจนเกินไป',
        luckyColor: 'สีเทาเงิน',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'A bright spark right when it counts',
        forecast:
          'Quick wit and agility make you the sharpest problem-solver in the room today. Resist juggling three projects at once — pick the single best idea and watch it shine.',
        love: 'Playful humor melts minor tensions in seconds.',
        work: 'Clever improvisation saves hours and quietly impresses key people.',
        wellbeing: 'Brief breathers between errands keep your lively mind from running hot.',
        luckyColor: 'Silver Grey',
        direction: 'West',
      },
      ru: {
        headline: 'Яркая идея в самый нужный момент',
        forecast:
          'Остроумие и находчивость сделают вас главным решателем задач дня. Главное — не хвататься за три дела сразу: у одного из них по-настоящему золотой потенциал.',
        love: 'Лёгкость и шутка мгновенно снимут мелкую напряжённость.',
        work: 'Умная импровизация сэкономит время и произведёт сильное впечатление.',
        wellbeing: 'Короткие передышки между встречами уберегут от переутомления.',
        luckyColor: 'Серебристо-серый',
        direction: 'Запад',
      },
      zh: {
        headline: '灵光乍现，恰逢其时',
        forecast:
          '机智灵活让你今天成为团队中最可靠的解题高手。只需避免同时铺开太多事务，聚焦最具潜力的那一项，必有亮眼收获。',
        love: '风趣幽默的轻松氛围，能瞬间化解微小隔阂。',
        work: '巧妙应变不仅省时省力，也能赢得重要人士赏识。',
        wellbeing: '在紧凑日程间留出片刻歇息，避免思绪过度紧绷。',
        luckyColor: '银灰色',
        direction: '正西方',
      },
      fr: {
        headline: 'L’éclair d’esprit au bon moment',
        forecast:
          'Votre vivacité et votre humour font de vous l’atout majeur du jour. Évitez simplement de courir trois lièvres à la fois : une piste en particulier vaut de l’or.',
        love: 'Un brin d’espièglerie dissipe immédiatement les petites tensions.',
        work: 'Une improvisation brillante fait gagner du temps et marque des points.',
        wellbeing: 'De courtes pauses entre deux rendez-vous gardent l’esprit alerte.',
        luckyColor: 'Gris argent',
        direction: 'Ouest',
      },
      es: {
        headline: 'Chispa ingeniosa en el instante preciso',
        forecast:
          'Tu agilidad mental y sentido del humor resuelven hoy lo que parecía atascado. Evita dispersarte en tres frentes: concéntrate en la idea más prometedora.',
        love: 'Un toque de humor y ligereza deshace cualquier pequeño roce.',
        work: 'Una improvisación inteligente ahorra horas y deja gran impresión.',
        wellbeing: 'Breves respiros entre gestiones mantienen tu mente fresca.',
        luckyColor: 'Gris plata',
        direction: 'Oeste',
      },
      it: {
        headline: 'Lampo di genio al momento giusto',
        forecast:
          'Prontezza e ironia ti rendono oggi il miglior risolutore di problemi al tavolo. Evita solo di aprire tre cantieri insieme: una sola idea vale oro.',
        love: 'Leggerezza e spirito giocoso sciolgono in un attimo piccole tensioni.',
        work: 'Una trovata agile fa risparmiare tempo e conquista chi conta.',
        wellbeing: 'Brevi pause tra un impegno e l’altro tengono fresca la lucidità.',
        luckyColor: 'Grigio argento',
        direction: 'Ovest',
      },
    },
  },
  {
    id: 'rooster',
    order: 10,
    thaiName: 'ปีระกา',
    phonetic: 'Raka',
    element: 'metal',
    sampleYears: [1969, 1981, 1993, 2005, 2017],
    luckyColorHex: '#C28B2C',
    luckyNumbers: ['01', '25', '88'],
    compatibleWith: 'ox',
    ratings: { love: 4, work: 5, wellbeing: 4 },
    names: {
      de: 'Hahn',
      th: 'ปีระกา (ไก่)',
      en: 'Rooster',
      ru: 'Петух',
      zh: '鸡',
      fr: 'Coq',
      es: 'Gallo',
      it: 'Gallo',
    },
    readings: {
      de: {
        headline: 'Klare Kante und glänzende Ordnung',
        forecast:
          'Pünktlichkeit und Präzision zahlen sich heute doppelt aus. Während andere noch nach Tickets oder Unterlagen kramen, haben Sie alles griffbereit — und genießen am Abend wohlverdiente Bewunderung.',
        love: 'Ehrliche Worte ohne Umwege kommen heute erfrischend gut an.',
        work: 'Perfekter Tag, um Rechnungen, Steuerbelege oder Reisepläne sauber abzuschließen.',
        wellbeing: 'Ein früher Start in den Tag schenkt Ihnen ein spürbares Plus an Leichtigkeit.',
        luckyColor: 'Messinggold',
        direction: 'Westen',
      },
      th: {
        headline: 'เป๊ะทุกจังหวะ จัดการทุกเรื่องลงตัว',
        forecast:
          'ความตรงต่อเวลาและความเป็นระเบียบส่งผลดีเป็นสองเท่าวันนี้ ขณะที่คนอื่นยังวุ่นหาเอกสารหรือตั๋วเดินทาง คุณกลับเตรียมพร้อมทุกอย่างไว้เรียบร้อยแล้ว',
        love: 'คำพูดตรงไปตรงมาแต่จริงใจสร้างความประทับใจได้อย่างสดชื่น',
        work: 'เหมาะอย่างยิ่งกับการสะสางบิล เอกสารสำคัญ และตารางเดินทางให้เรียบร้อย',
        wellbeing: 'เริ่มต้นเช้าวันใหม่เร็วกว่าปกตินิดหน่อยช่วยให้ทั้งวันโล่งสบาย',
        luckyColor: 'สีทองเหลือง',
        direction: 'ทิศตะวันตก',
      },
      en: {
        headline: 'Crisp precision and spotless order',
        forecast:
          'Punctuality and polish pay off twice over today. While others hunt for bookings or receipts, you have everything neatly lined up — leaving your evening wonderfully free.',
        love: 'Straightforward honesty lands with refreshing warmth today.',
        work: 'Prime hours to settle accounts, paperwork, and travel checklists cleanly.',
        wellbeing: 'An early start rewards you with a calm, unhurried afternoon.',
        luckyColor: 'Brass Gold',
        direction: 'West',
      },
      ru: {
        headline: 'Чёткость, порядок и блестящий результат',
        forecast:
          'Пунктуальность и аккуратность сегодня окупаются вдвойне. Пока остальные ищут билеты и бумаги, у вас всё под рукой — и вечер остаётся свободным для отдыха.',
        love: 'Искренние и ясные слова сегодня воспринимаются с особой теплотой.',
        work: 'Идеальный день, чтобы закрыть счета, документы и дорожные списки.',
        wellbeing: 'Ранний подъём подарит ощущение лёгкости на весь день.',
        luckyColor: 'Латунное золото',
        direction: 'Запад',
      },
      zh: {
        headline: '条理分明，效率出众',
        forecast:
          '守时与细致今天带来双倍回报。当旁人仍在翻找票据与资料时，你已安排妥当，傍晚更能安心享受自在时光。',
        love: '坦率真诚的表达，今日格外令人感到清爽舒心。',
        work: '极适合清点账目、整理文件与核对节前出行清单。',
        wellbeing: '早起片刻开启一天，会让你整日步调从容轻快。',
        luckyColor: '古铜金',
        direction: '正西方',
      },
      fr: {
        headline: 'Précision impeccable et belle maîtrise',
        forecast:
          'Ponctualité et sens de l’ordre vous réussissent doublement aujourd’hui. Pendant que d’autres cherchent leurs billets, tout est prêt chez vous pour savourer la soirée.',
        love: 'La franchise bienveillante fait mouche avec fraîcheur aujourd’hui.',
        work: 'Moment idéal pour clore factures, dossiers et préparatifs de voyage.',
        wellbeing: 'Un lever un peu matinal vous offre une journée nettement plus fluide.',
        luckyColor: 'Or laiton',
        direction: 'Ouest',
      },
      es: {
        headline: 'Precisión impecable y orden brillante',
        forecast:
          'Tu puntualidad y pulcritud rinden hoy el doble. Mientras otros buscan reservas o papeles, tú lo tienes todo bajo control y disfrutas la tarde sin sobresaltos.',
        love: 'Hablar claro y con cariño resulta hoy especialmente refrescante.',
        work: 'Día ideal para dejar listos pagos, documentos e itinerarios.',
        wellbeing: 'Empezar temprano te regala una sensación de ligereza todo el día.',
        luckyColor: 'Oro latón',
        direction: 'Oeste',
      },
      it: {
        headline: 'Precisione nitida e ordine impeccabile',
        forecast:
          'Puntualità e metodo oggi ripagano due volte. Mentre altri cercano prenotazioni e documenti, tu hai già tutto in ordine e ti godi la serata con leggerezza.',
        love: 'Parole schiette e affettuose oggi arrivano dritte al cuore.',
        work: 'Giornata perfetta per sistemare conti, pratiche e programmi di viaggio.',
        wellbeing: 'Partire presto al mattino regala ritmo disteso fino a sera.',
        luckyColor: 'Oro ottone',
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
    sampleYears: [1970, 1982, 1994, 2006, 2018],
    luckyColorHex: '#3D5A80',
    luckyNumbers: ['09', '31', '64'],
    compatibleWith: 'horse',
    ratings: { love: 5, work: 4, wellbeing: 4 },
    names: {
      de: 'Hund',
      th: 'ปีจอ (สุนัข)',
      en: 'Dog',
      ru: 'Собака',
      zh: '狗',
      fr: 'Chien',
      es: 'Perro',
      it: 'Cane',
    },
    readings: {
      de: {
        headline: 'Loyalität zahlt sich unerwartet aus',
        forecast:
          'Ein Gefallen, den Sie vor Monaten ganz selbstverständlich getan haben, kehrt heute als willkommene Unterstützung zurück. Vertrauen Sie bewährten Weggefährten und genießen Sie ehrliche Gesellschaft.',
        love: 'Tiefe Verbundenheit — ideal, um gemeinsam Pläne für das neue Jahr zu schmieden.',
        work: 'Ihr Sinn für Fairness schafft klare Verhältnisse und erspart unnötige Reibung.',
        wellbeing: 'Ein Spaziergang im Grünen oder am Strand erdet Sie spürbar.',
        luckyColor: 'Indigoblau',
        direction: 'Nordwesten',
      },
      th: {
        headline: 'ความจริงใจย้อนกลับมาเป็นข่าวดี',
        forecast:
          'น้ำใจที่คุณเคยหยิบยื่นให้ผู้อื่นเมื่อหลายเดือนก่อน มีเกณฑ์ย้อนกลับมาเป็นความช่วยเหลือที่ถูกจังหวะในวันนี้ เชื่อมั่นในมิตรแท้และใช้เวลากับคนที่ไว้ใจได้',
        love: 'ความผูกพันแน่นแฟ้น เหมาะกับการวางแผนปีใหม่ร่วมกันอย่างอบอุ่น',
        work: 'ความยุติธรรมและตรงไปตรงมาช่วยให้ทุกฝ่ายทำงานร่วมกันได้อย่างสบายใจ',
        wellbeing: 'เดินรับลมในสวนสาธารณะหรือริมทะเลช่วยให้จิตใจผ่อนคลายลงมาก',
        luckyColor: 'สีคราม',
        direction: 'ตะวันตกเฉียงเหนือ',
      },
      en: {
        headline: 'Old loyalty returns as welcome goodwill',
        forecast:
          'A favor you offered effortlessly months ago circles back today as timely help. Lean on trusted companions and enjoy straightforward, unpretentious company.',
        love: 'Deep steadiness — a lovely day to sketch New Year plans together.',
        work: 'Your instinct for fairness clears confusion and prevents friction.',
        wellbeing: 'A quiet walk in a park or along the shore grounds your energy.',
        luckyColor: 'Indigo Blue',
        direction: 'Northwest',
      },
      ru: {
        headline: 'Верность возвращается добрым откликом',
        forecast:
          'Помощь, которую вы бескорыстно оказали несколько месяцев назад, сегодня вернётся своевременной поддержкой. Опирайтесь на проверенных друзей.',
        love: 'Глубокое доверие — прекрасный повод наметить общие планы на новый год.',
        work: 'Ваше чувство справедливости устранит недоразумения и укрепит авторитет.',
        wellbeing: 'Прогулка в парке или вдоль берега заметно восстановит внутренний покой.',
        luckyColor: 'Индиго',
        direction: 'Северо-запад',
      },
      zh: {
        headline: '昔日善意化作今日暖心回馈',
        forecast:
          '数月前你随手给予的一份善意与帮助，今天有望以恰到好处的支持回到你身边。信赖久经考验的伙伴，享受真诚自在的相聚。',
        love: '彼此默契深厚，十分适合共同勾勒新年的温馨计划。',
        work: '公允坦荡的处事原则，能轻松化解分歧并赢得信任。',
        wellbeing: '到公园绿荫或海边漫步片刻，让身心重新安定踏实。',
        luckyColor: '靛青蓝',
        direction: '西北方',
      },
      fr: {
        headline: 'La loyauté porte aujourd’hui ses fruits',
        forecast:
          'Un coup de main donné sans compter il y a quelques mois vous revient aujourd’hui sous forme d’un précieux soutien. Entourez-vous de visages fidèles.',
        love: 'Complicité solide : beau moment pour dessiner vos projets de nouvelle année.',
        work: 'Votre sens de l’équité clarifie les rôles et évite les frictions.',
        wellbeing: 'Une marche au vert ou en bord de mer vous ancre sereinement.',
        luckyColor: 'Bleu indigo',
        direction: 'Nord-Ouest',
      },
      es: {
        headline: 'La lealtad regresa en forma de apoyo',
        forecast:
          'Un favor que hiciste sin darle importancia hace meses vuelve hoy convertido en ayuda oportuna. Rodéate de personas de confianza y disfruta de su cercanía.',
        love: 'Complicidad serena: día excelente para trazar planes juntos para el año nuevo.',
        work: 'Tu sentido de la justicia aclara malentendidos y evita roces.',
        wellbeing: 'Caminar por un parque o junto al mar te devuelve la calma.',
        luckyColor: 'Azul índigo',
        direction: 'Noroeste',
      },
      it: {
        headline: 'La lealtà di ieri oggi porta frutti inattesi',
        forecast:
          'Un favore offerto con naturalezza mesi fa torna oggi sotto forma di un aiuto prezioso. Affidati agli amici di sempre e goditi una compagnia autentica.',
        love: 'Intesa profonda: momento perfetto per immaginare insieme i piani del nuovo anno.',
        work: 'Il tuo senso di equità porta chiarezza e previene attriti inutili.',
        wellbeing: 'Una passeggiata nel verde o sul lungomare ti rimette subito in equilibrio.',
        luckyColor: 'Blu indaco',
        direction: 'Nord-Ovest',
      },
    },
  },
  {
    id: 'pig',
    order: 12,
    thaiName: 'ปีกุน',
    phonetic: 'Kun',
    element: 'water',
    sampleYears: [1971, 1983, 1995, 2007, 2019],
    luckyColorHex: '#2C6E73',
    luckyNumbers: ['06', '28', '74'],
    compatibleWith: 'rabbit',
    ratings: { love: 5, work: 4, wellbeing: 5 },
    names: {
      de: 'Schwein',
      th: 'ปีกุน (หมู)',
      en: 'Pig',
      ru: 'Свинья',
      zh: '猪',
      fr: 'Cochon',
      es: 'Cerdo',
      it: 'Maiale',
    },
    readings: {
      de: {
        headline: 'Genussvoller Ausklang mit glücklicher Hand',
        forecast:
          'Großzügigkeit und Lebensfreude sind heute Ihre besten Begleiter. Ein gutes Essen, ein herzliches Telefonat oder ein kleines Dankeschön an das Jahr 2026 bringen überraschend viel Rückenwind.',
        love: 'Besonders warme Stimmung: Gastfreundschaft und Lachen verbinden heute mühelos.',
        work: 'Freundliche Kontakte öffnen eine vielversprechende Perspektive für den Januar.',
        wellbeing: 'Genießen Sie bewusst ohne Eile — erholsamer Schlaf ist heute fast garantiert.',
        luckyColor: 'Türkisblau',
        direction: 'Norden',
      },
      th: {
        headline: 'ส่งท้ายปีอย่างอิ่มใจและมีโชคเล็กๆ',
        forecast:
          'ความมีน้ำใจและอารมณ์เบิกบานเป็นเสน่ห์นำโชคของคุณวันนี้ มื้ออร่อย การโทรทักทายคนที่รัก หรือการขอบคุณสิ่งดีๆ ตลอดปี 2026 จะดึงดูดพลังบวกเข้ามาอย่างคาดไม่ถึง',
        love: 'บรรยากาศอบอุ่นเป็นพิเศษ รอยยิ้มและการแบ่งปันทำให้หัวใจใกล้กันมากขึ้น',
        work: 'มิตรภาพและคอนเนกชันที่ดีช่วยเปิดประตูโอกาสใหม่รับเดือนมกราคม',
        wellbeing: 'ใช้เวลาอย่างไม่เร่งรีบและพักผ่อนให้เต็มที่ คืนนี้หลับสนิทสบายใจ',
        luckyColor: 'ฟ้าอมเขียว',
        direction: 'ทิศเหนือ',
      },
      en: {
        headline: 'A generous finish with a lucky touch',
        forecast:
          'Warmth and joie de vivre are your best compass today. A shared meal, a thoughtful phone call, or a quiet toast to 2026 brings unexpectedly kind momentum your way.',
        love: 'A cozy, joyful mood — hospitality and shared laughter bridge every gap.',
        work: 'Friendly ties open an encouraging lead for early January.',
        wellbeing: 'Savor the day unhurriedly; deep, restful sleep comes easily tonight.',
        luckyColor: 'Teal Blue',
        direction: 'North',
      },
      ru: {
        headline: 'Тёплое завершение года и лёгкая удача',
        forecast:
          'Щедрость и вкус к жизни станут сегодня вашими лучшими проводниками. Вкусный ужин, душевный звонок и благодарность уходящему году принесут приятный поворот.',
        love: 'Очень уютная атмосфера: гостеприимство и смех сближают без усилий.',
        work: 'Дружеские контакты откроют обнадёживающую перспективу на январь.',
        wellbeing: 'Наслаждайтесь днём без спешки — вечером ждёт глубокий спокойный сон.',
        luckyColor: 'Бирюзовый',
        direction: 'Север',
      },
      zh: {
        headline: '惬意收尾，福气随喜而来',
        forecast:
          '慷慨与乐观是你今天最好的幸运符。一顿温暖聚餐、一通问候电话，或是对2026年的一声感谢，都会悄然带来顺心好势头。',
        love: '氛围格外温馨，热情待人与欢声笑语让情谊更加深厚。',
        work: '友善的人脉互动，为一月初带来令人期待的新契机。',
        wellbeing: '从容享受当下不必匆忙，今晚将收获安稳好眠。',
        luckyColor: '孔雀蓝',
        direction: '正北方',
      },
      fr: {
        headline: 'Fin d’année savoureuse et main heureuse',
        forecast:
          'Générosité et joie de vivre guident parfaitement votre journée. Un bon repas partagé, un appel chaleureux ou un clin d’œil reconnaissant à 2026 attirent un bel élan.',
        love: 'Ambiance très douce : hospitalité et rires rapprochent sans effort.',
        work: 'Des échanges amicaux ouvrent une piste prometteuse dès janvier.',
        wellbeing: 'Savourez le rythme sans hâte : une nuit réparatrice vous attend.',
        luckyColor: 'Bleu sarcelle',
        direction: 'Nord',
      },
      es: {
        headline: 'Cierre placentero con buena estrella',
        forecast:
          'Tu generosidad y alegría de vivir son hoy tu mejor brújula. Una buena comida, una llamada cariñosa o un brindis por 2026 atraen un impulso muy amable.',
        love: 'Ambiente muy cálido: hospitalidad y risas unen hoy sin esfuerzo.',
        work: 'Un contacto cordial abre una oportunidad ilusionante para enero.',
        wellbeing: 'Disfruta sin prisas: esta noche te espera un descanso profundo.',
        luckyColor: 'Azul turquesa',
        direction: 'Norte',
      },
      it: {
        headline: 'Chiusura d’anno piacevole e mano felice',
        forecast:
          'Generosità e gioia di vivere sono oggi la tua bussola migliore. Una buona tavola, una telefonata affettuosa o un brindisi grato al 2026 portano un’onda favorevole.',
        love: 'Clima caloroso: ospitalità e risate avvicinano tutti con naturalezza.',
        work: 'Contatti cordiali aprono una prospettiva promettente per gennaio.',
        wellbeing: 'Goditi la giornata senza fretta: stasera il riposo sarà profondo.',
        luckyColor: 'Blu ottanio',
        direction: 'Nord',
      },
    },
  },
] as const;

export function getThaiZodiacSign(signId: ThaiZodiacId): ThaiZodiacSign {
  return THAI_ZODIAC_SIGNS.find((s) => s.id === signId) ?? THAI_ZODIAC_SIGNS[6];
}
