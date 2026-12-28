import type { LangCode, NewspaperEdition, RegionalWeather, RubricId } from './types';

/**
 * Verified live official weather dataset for Issue No. 16 (28–30 December 2026).
 *
 * Primary sources queried directly on 28 Dec 2026 (18:52 ICT):
 * - Thai Meteorological Department (TMD) Weather Warning No. 10 (371/2569),
 *   issued 2026-12-28 16:28 ICT (effective through 29 Dec 2026)
 * - TMD Station Observations (28 Dec 2026) & TMD 7-Day Provincial Forecasts (28–30 Dec 2026)
 * - Open-Meteo Forecast & Marine live observations (2026-12-28 18:45 ICT)
 */
export const VERIFIED_WEATHER_METADATA = {
  tmdWarningNumber: '10 (371/2569)',
  issuedAtIso: '2026-12-28T16:28:14+07:00',
  effectiveThroughDate: '2026-12-29',
  verifiedAtIso: '2026-12-28T18:52:00+07:00',
} as const;

type FrontCity = NewspaperEdition['frontWeatherCities'][number];
type ConditionKey = FrontCity['conditionKey'];

interface BaseFrontCitySpec {
  highC: number;
  lowC: number;
  conditionKey: ConditionKey;
}

const BASE_FRONT_CITIES: readonly BaseFrontCitySpec[] = [
  { highC: 30, lowC: 20, conditionKey: 'cool-clear' },    // 0 Bangkok (TMD obs 30.6/21.3, fcst 30/20, 0%)
  { highC: 29, lowC: 20, conditionKey: 'cool-clear' },    // 1 Pattaya (TMD obs 29.5/20.8, fcst 29/20, 0%)
  { highC: 29, lowC: 21, conditionKey: 'cool-clear' },    // 2 Hua Hin (TMD obs 29.1/21.2, 0 mm)
  { highC: 33, lowC: 25, conditionKey: 'partly-cloudy' }, // 3 Phuket (TMD obs 32.9/25.7, fcst 34/25, 10%)
  { highC: 32, lowC: 24, conditionKey: 'partly-cloudy' }, // 4 Krabi (TMD obs 32.0/23.8, 3 mm morning)
  { highC: 30, lowC: 25, conditionKey: 'partly-cloudy' }, // 5 Koh Samui (TMD obs 30.3/26.6, 0.0 mm, Gulf waves 2-4m)
  { highC: 29, lowC: 21, conditionKey: 'partly-cloudy' }, // 6 Koh Chang (TMD Trad 30.5/21.4, 0%, gusts 43 km/h)
  { highC: 31, lowC: 24, conditionKey: 'rain' },          // 7 Hat Yai (TMD obs 31.8/23.4, 3.2 mm, wind 28 km/h)
  { highC: 29, lowC: 16, conditionKey: 'cool-clear' },    // 8 Chiang Mai (TMD obs 30.9/16.5, fcst 29/16, peaks 4-12°C)
  { highC: 27, lowC: 13, conditionKey: 'cool-clear' },    // 9 Chiang Rai (TMD obs 28.0/14.0, fcst 26/13, 0%)
  { highC: 26, lowC: 13, conditionKey: 'cool-clear' },    // 10 Isaan (Korat) (TMD obs 26.7/15.0, fcst 25/13, 0%)
  { highC: 27, lowC: 10, conditionKey: 'cool-clear' },    // 11 Khon Kaen (TMD obs 26.2/13.0, fcst 27/10, 0%)
];

const LOCALIZED_CITY_NAMES: Record<LangCode, readonly string[]> = {
  de: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
  th: ['กรุงเทพฯ', 'พัทยา', 'หัวหิน', 'ภูเก็ต', 'กระบี่', 'เกาะสมุย', 'เกาะช้าง', 'หาดใหญ่', 'เชียงใหม่', 'เชียงราย', 'อีสาน (โคราช)', 'ขอนแก่น'],
  en: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
  ru: ['Бангкок', 'Паттайя', 'Хуахин', 'Пхукет', 'Краби', 'Самуи', 'Ко Чанг', 'Хатъяй', 'Чиангмай', 'Чианграй', 'Исан (Корат)', 'Кхонкэн'],
  zh: ['曼谷', '芭堤雅', '华欣', '普吉岛', '甲米', '苏梅岛', '象岛', '合艾', '清迈', '清莱', '依善（呵叻）', '孔敬'],
  fr: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
  es: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
};

const LOCALIZED_FRONT_CONDITIONS: Record<LangCode, readonly string[]> = {
  de: [
    'Klar & trocken, kühler Morgen',
    'Klar & trocken, Golf-Hinweis',
    'Trocken & klar, frische Brise',
    'Warm, bewölkt, lokaler Schauer',
    'Warm, Wolken, kurzer Schauer',
    'Trocken an Land, Golf 2–4 m',
    'Trocken (0 %), Böen bis 43 km/h',
    'Windig, einzelne Schauer (3 mm)',
    'Kühl & klar, Gipfel 4–12 °C',
    'Klar & frisch, Reif auf Höhen',
    'Kalt & klar, trockene Luft',
    'Kalte klare Nacht (10–13 °C)',
  ],
  th: [
    'ฟ้าโปร่ง ไร้ฝน อากาศเย็นตอนเช้า',
    'โปร่งไร้ฝน เฝ้าระวังคลื่นอ่าวไทย',
    'ฟ้าโปร่ง อากาศแห้ง ลมชายฝั่งเย็น',
    'อบอุ่น มีเมฆมาก ฝนบางแห่งเล็กน้อย',
    'อบอุ่น มีเมฆ ฝนช่วงเช้าเล็กน้อย',
    'บนเกาะแห้ง (0 มม.) คลื่นอ่าวไทย 2–4 ม.',
    'แห้งไร้ฝน ลมกระโชกถึง 43 กม./ชม.',
    'ลมแรง มีฝนโปรยเป็นระยะ (3 มม.)',
    'เย็นฟ้าใส ยอดดอย 4–12 °C',
    'เช้าหนาวฟ้าใส ยอดดอยมีน้ำค้างแข็ง',
    'หนาวฟ้าใส อากาศแห้ง',
    'กลางคืนหนาว (10–13 °C) ฟ้าโปร่ง',
  ],
  en: [
    'Clear & dry, cool morning',
    'Clear & dry, Gulf boat caution',
    'Clear & dry, fresh coastal breeze',
    'Warm, clouds, isolated shower',
    'Warm, clouds, brief shower',
    'Dry ashore (0 mm), Gulf 2–4 m',
    'Dry (0%), NE gusts to 43 km/h',
    'Windy, passing showers (3 mm)',
    'Cool & clear, peaks 4–12 °C',
    'Crisp & clear, summit frost',
    'Cold & clear, dry air',
    'Cold clear night (10–13 °C)',
  ],
  ru: [
    'Ясно и сухо, прохладное утро',
    'Ясно и сухо, сводка по заливу',
    'Ясно и сухо, свежий бриз',
    'Тепло, облака, краткий дождь',
    'Тепло, облачно, местами дождь',
    'Сухо (0 мм), волны 2–4 м в заливе',
    'Сухо (0 %), порывы до 43 км/ч',
    'Ветрено, кратковременные дожди',
    'Прохладно и ясно, горы 4–12 °C',
    'Холодное ясное утро, иней в горах',
    'Холодно и ясно, сухой воздух',
    'Холодная ясная ночь (10–13 °C)',
  ],
  zh: [
    '晴朗干燥，清晨凉爽',
    '晴朗无雨，泰国湾小船谨慎',
    '晴朗干爽，海风轻拂',
    '温暖多云，局部零星阵雨',
    '温暖多云，晨间短时阵雨',
    '岛上无雨（0毫米），外海浪2–4米',
    '干燥无雨，阵风达43公里/小时',
    '大风伴短时阵雨（3毫米）',
    '清凉晴朗，山顶4–12 °C',
    '清晨寒冷晴朗，山地局部结霜',
    '寒冷晴朗，空气干燥',
    '夜间寒冷晴朗（10–13 °C）',
  ],
  fr: [
    'Clair et sec, matinée fraîche',
    'Clair et sec, vigilance Golfe',
    'Clair et sec, brise côtière',
    'Chaud, nuages, averse isolée',
    'Chaud, nuageux, brève averse',
    'Sec à terre (0 mm), Golfe 2–4 m',
    'Sec (0 %), rafales à 43 km/h',
    'Venteux, averses passagères',
    'Frais et clair, sommets 4–12 °C',
    'Matin froid et clair, givre',
    'Froid et clair, air sec',
    'Nuit froide et claire (10–13 °C)',
  ],
  es: [
    'Despejado y seco, mañana fresca',
    'Despejado y seco, aviso en Golfo',
    'Despejado y seco, brisa fresca',
    'Cálido, nubes, chubasco aislado',
    'Cálido, nubes, breve chubasco',
    'Seco (0 mm), olas 2–4 m en Golfo',
    'Seco (0 %), rachas hasta 43 km/h',
    'Ventoso, chubascos breves (3 mm)',
    'Fresco y claro, cumbres 4–12 °C',
    'Mañana fría y clara, escarcha',
    'Frío y despejado, aire seco',
    'Noche fría y clara (10–13 °C)',
  ],
};

function buildFrontCities(lang: LangCode): FrontCity[] {
  return BASE_FRONT_CITIES.map((base, idx) => ({
    city: LOCALIZED_CITY_NAMES[lang][idx],
    highC: base.highC,
    lowC: base.lowC,
    conditionKey: base.conditionKey,
    conditionText: LOCALIZED_FRONT_CONDITIONS[lang][idx],
  }));
}

export const VERIFIED_FRONT_WEATHER: Record<LangCode, FrontCity[]> = {
  de: buildFrontCities('de'),
  th: buildFrontCities('th'),
  en: buildFrontCities('en'),
  ru: buildFrontCities('ru'),
  zh: buildFrontCities('zh'),
  fr: buildFrontCities('fr'),
  es: buildFrontCities('es'),
};

interface BaseRubricWeatherSpec {
  regionKey: string;
  currentC: number;
  days: readonly [
    { conditionKey: ConditionKey; highC: number; lowC: number; rainPct: number },
    { conditionKey: ConditionKey; highC: number; lowC: number; rainPct: number },
    { conditionKey: ConditionKey; highC: number; lowC: number; rainPct: number },
  ];
}

const BASE_RUBRIC_SPECS: Record<RubricId, BaseRubricWeatherSpec> = {
  ueberregional: {
    regionKey: 'national',
    currentC: 27,
    days: [
      { conditionKey: 'cool-clear', highC: 27, lowC: 10, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 29, lowC: 11, rainPct: 0 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 12, rainPct: 5 },
    ],
  },
  bangkok: {
    regionKey: 'bangkok',
    currentC: 28,
    days: [
      { conditionKey: 'cool-clear', highC: 30, lowC: 20, rainPct: 0 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 18, rainPct: 0 },
      { conditionKey: 'partly-cloudy', highC: 32, lowC: 18, rainPct: 0 },
    ],
  },
  pattaya: {
    regionKey: 'pattaya',
    currentC: 27,
    days: [
      { conditionKey: 'cool-clear', highC: 29, lowC: 20, rainPct: 0 },
      { conditionKey: 'partly-cloudy', highC: 30, lowC: 20, rainPct: 0 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 21, rainPct: 0 },
    ],
  },
  'koh-samui': {
    regionKey: 'samui',
    currentC: 29,
    days: [
      { conditionKey: 'partly-cloudy', highC: 30, lowC: 25, rainPct: 10 },
      { conditionKey: 'partly-cloudy', highC: 30, lowC: 24, rainPct: 10 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 24, rainPct: 10 },
    ],
  },
  'koh-chang': {
    regionKey: 'chang',
    currentC: 28,
    days: [
      { conditionKey: 'partly-cloudy', highC: 29, lowC: 21, rainPct: 0 },
      { conditionKey: 'partly-cloudy', highC: 30, lowC: 21, rainPct: 0 },
      { conditionKey: 'sun', highC: 31, lowC: 22, rainPct: 0 },
    ],
  },
  phuket: {
    regionKey: 'phuket',
    currentC: 30,
    days: [
      { conditionKey: 'partly-cloudy', highC: 33, lowC: 25, rainPct: 10 },
      { conditionKey: 'partly-cloudy', highC: 34, lowC: 25, rainPct: 15 },
      { conditionKey: 'partly-cloudy', highC: 34, lowC: 25, rainPct: 15 },
    ],
  },
  'chiang-mai': {
    regionKey: 'chiang-mai',
    currentC: 26,
    days: [
      { conditionKey: 'cool-clear', highC: 29, lowC: 16, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 29, lowC: 16, rainPct: 0 },
      { conditionKey: 'sun', highC: 30, lowC: 16, rainPct: 0 },
    ],
  },
  isaan: {
    regionKey: 'isaan',
    currentC: 24,
    days: [
      { conditionKey: 'cool-clear', highC: 27, lowC: 10, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 29, lowC: 11, rainPct: 0 },
      { conditionKey: 'sun', highC: 31, lowC: 12, rainPct: 0 },
    ],
  },
};

const DAY_LABELS: Record<LangCode, readonly [string, string, string]> = {
  de: ['Mo 28.12.', 'Di 29.12.', 'Mi 30.12.'],
  th: ['จ 28.12.', 'อ 29.12.', 'พ 30.12.'],
  en: ['Mon 28.12.', 'Tue 29.12.', 'Wed 30.12.'],
  ru: ['Пн 28.12.', 'Вт 29.12.', 'Ср 30.12.'],
  zh: ['周一 28.12.', '周二 29.12.', '周三 30.12.'],
  fr: ['Lun 28.12.', 'Mar 29.12.', 'Mer 30.12.'],
  es: ['Lun 28.12.', 'Mar 29.12.', 'Mié 30.12.'],
};

interface LocalizedRubricCopy {
  regionName: string;
  summary: string;
  dayTexts: readonly [string, string, string];
}

const LOCALIZED_RUBRIC_COPY: Record<LangCode, Record<RubricId, LocalizedRubricCopy>> = {
  de: {
    ueberregional: {
      regionName: 'Landesweiter Trend (TMD)',
      summary:
        'TMD-Warnung Nr. 10 (371/2569, gültig bis 29.12.): Hochdruck aus China sorgt im Norden, Isaan und Zentrum für kühle bis kalte, trockene Luft (Gipfel 4–12 °C mit vereinzeltem Reif, erhöhte Brandgefahr). Im Golf von Thailand bleiben Wellen bis 2–4 m und der Kleinboot-Stopp bis Dienstag aktiv.',
      dayTexts: ['Kalt & klar, Golf 2–4 m', 'Klar, Gipfel 4–12 °C', 'Milder, Golf beruhigt sich'],
    },
    bangkok: {
      regionName: 'Großraum Bangkok',
      summary:
        'Laut TMD-Messung vom 28.12. blieb Bangkok bei 30,6 °C / 21,3 °C vollkommen trocken (0,0 mm) und nahezu wolkenlos. Am Dienstag und Mittwoch kühlen die Morgenstunden auf angenehme 18 °C ab, tagsüber bleibt es trocken und freundlich.',
      dayTexts: ['Klar & trocken, kühler Morgen', 'Morgens 18 °C, freundlich', 'Tagsüber wärmer, trocken'],
    },
    pattaya: {
      regionName: 'Pattaya & Ostküste',
      summary:
        'TMD-Station Pattaya meldet 29,5 °C / 20,8 °C und 0,0 mm Regen bei klarem Himmel. In der geschützten Bucht bleibt die Dünung moderat (ca. 0,6 m), draußen im offenen Golf gilt jedoch bis Dienstag TMD-Warnung Nr. 10 für 2–4 m Wellen und Kleinboot-Stopp.',
      dayTexts: ['Klar & trocken, Golf-Hinweis', 'Freundlich, frische Brise', 'Wärmer, ruhigerer Golf'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Auf Koh Samui blieb es heute trocken (TMD-Station: 30,3 °C / 26,6 °C, 0,0 mm Regen, nur 10 % Schauerrisiko). Entscheidend ist TMD-Warnung Nr. 10 (bis 29.12.): kräftiger Nordostmonsun erzeugt 2–4 m hohe Wellen im offenen Golf – Kleinboote bleiben an Land.',
      dayTexts: ['Meist trocken, Golf 2–4 m', 'Windig, Kleinboote an Land', 'Seegang lässt nach, heiter'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'TMD Trat meldet 0 % Regenrisiko und 30,5 °C / 21,4 °C. Über Koh Chang wehen frische Nordostböen (bis 43 km/h) bei ca. 0,8 m Küstendünung; große Autofähren laufen regulär, draußen im Golf gilt der TMD-Hinweis für Kleinboote bis Dienstag.',
      dayTexts: ['Trocken, Böen bis 43 km/h', 'Trocken, Böen lassen nach', 'Sonnig, ruhige Westbuchten'],
    },
    phuket: {
      regionName: 'Phuket & Andamanenküste',
      summary:
        'Warmes Andamanen-Wetter bei 33 °C / 25 °C (TMD-Station Stadt: 32,9 °C / 25,7 °C; Flughafen morgens 3,6 mm Schauer). Wechselnd bewölkt mit nur 10–15 % Risiko für kurze Einzelschauer und moderaten 0,8 m Wellen vor der Küste.',
      dayTexts: ['Warm, Wolken, 10 % Schauer', 'Sehr warm, teils bewölkt', 'Freundlich, leichter Seegang'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'TMD Chiang Mai maß am 28.12. 30,9 °C / 16,5 °C bei klarem Himmel und 0,0 mm Regen. Laut TMD-Warnung Nr. 10 sinken die Temperaturen auf Nord-Gipfeln bis Dienstag auf 4–12 °C mit vereinzeltem Reif; im Tal bleibt es trocken und windschwach.',
      dayTexts: ['Klar & kühl, Gipfel 4–12 °C', 'Frischer Morgen, klar', 'Sonnig, trocken & mild'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Kälteste Region Thailands bei 0 % Regen und wolkenlosem Himmel: TMD erwartet 27 °C / 10 °C in Khon Kaen (gemessen 26,2 °C / 13,0 °C) und 25–26 °C / 13 °C in Korat, auf Höhen 4–12 °C sowie erhöhte Trockenheits-Brandgefahr bis Dienstag.',
      dayTexts: ['Kalte klare Nacht, trocken', 'Frischer Morgen, viel Sonne', 'Tagsüber wärmer, klar'],
    },
  },
  th: {
    ueberregional: {
      regionName: 'แนวโน้มทั่วประเทศ (กรมอุตุฯ)',
      summary:
        'ประกาศกรมอุตุนิยมวิทยา ฉบับที่ 10 (371/2569 ถึง 29 ธ.ค.): มวลอากาศเย็นจากจีนปกคลุมไทยตอนบน ทำให้อากาศเย็นถึงหนาวและแห้ง (ยอดดอยและยอดภู 4–12 °C มีน้ำค้างแข็งบางแห่ง) ส่วนอ่าวไทยคลื่นสูง 2–4 ม. เรือเล็กควรงดออกจากฝั่งถึงวันอังคาร',
      dayTexts: ['หนาวฟ้าใส อ่าวไทยคลื่น 2–4 ม.', 'โปร่ง ยอดดอย 4–12 °C', 'อุ่นขึ้นเล็กน้อย คลื่นเริ่มเบา'],
    },
    bangkok: {
      regionName: 'กรุงเทพฯ และปริมณฑล',
      summary:
        'สถานีกรมอุตุฯ ตรวจวัดวันที่ 28 ธ.ค. สูงสุด 30.6 °C ต่ำสุด 21.3 °C ฝน 0.0 มม. ท้องฟ้าโปร่ง วันอังคารและพุธอากาศเช้าจะเย็นลงราว 18 °C อากาศแห้งและไม่มีฝน',
      dayTexts: ['โปร่งไร้ฝน เช้าอากาศเย็น', 'เช้า 18 °C แดดดี', 'กลางวันอุ่นขึ้น อากาศแห้ง'],
    },
    pattaya: {
      regionName: 'พัทยาและฝั่งตะวันออก',
      summary:
        'สถานีพัทยาวัดได้ 29.5 / 20.8 °C ฝน 0.0 มม. ท้องฟ้าโปร่ง ในอ่าวพัทยาคลื่นราว 0.6 ม. แต่นอกฝั่งอ่าวไทยยังมีคลื่นแรง 2–4 ม. ตามประกาศฉบับที่ 10 ถึงวันอังคาร เรือเล็กงดออกสู่ทะเลเปิด',
      dayTexts: ['โปร่งไร้ฝน เฝ้าระวังอ่าวไทย', 'แดดดี ลมชายฝั่งพัดเย็น', 'อุ่นขึ้น ทะเลเริ่มสงบ'],
    },
    'koh-samui': {
      regionName: 'เกาะสมุย · พะงัน · เกาะเต่า',
      summary:
        'สถานีเกาะสมุย 28 ธ.ค. ฝน 0.0 มม. อุณหภูมิ 30.3 / 26.6 °C อากาศบนเกาะส่วนใหญ่แห้ง (โอกาสฝน 10%) แต่ประกาศกรมอุตุฯ ฉบับที่ 10 ยังเตือนคลื่นสูง 2–4 ม. ในอ่าวไทยถึงวันที่ 29 ธ.ค. เรือเล็กงดออกจากฝั่ง',
      dayTexts: ['บนเกาะแห้ง คลื่นอ่าวไทย 2–4 ม.', 'ลมแรง เรือเล็กงดออกฝั่ง', 'คลื่นเริ่มลดลง มีแดดสลับเมฆ'],
    },
    'koh-chang': {
      regionName: 'เกาะช้าง · เกาะกูด · ตราด',
      summary:
        'สถานีตราดวัดได้ 30.5 / 21.4 °C ฝน 0.0 มม. (โอกาสฝน 0%) บนเกาะช้างมีลมตะวันออกเฉียงเหนือกระโชกถึง 43 กม./ชม. คลื่นชายฝั่งราว 0.8 ม. เรือเฟอร์รี่ใหญ่เดินเรือปกติ ส่วนเรือเล็กนอกฝั่งควรระวังถึงวันอังคาร',
      dayTexts: ['แห้งไร้ฝน ลมกระโชก 43 กม./ชม.', 'แห้ง ลมกระโชกเริ่มเบาลง', 'แดดสวย อ่าวตะวันตกสงบ'],
    },
    phuket: {
      regionName: 'ภูเก็ตและฝั่งอันดามัน',
      summary:
        'อากาศอบอุ่น 33 / 25 °C (สถานีภูเก็ต 32.9 / 25.7 °C สนามบินมีฝนเช้า 3.6 มม.) มีเมฆเป็นส่วนมาก โอกาสฝนเล็กน้อย 10–15% คลื่นฝั่งอันดามันราว 0.8 ม. สงบกว่าอ่าวไทยมาก',
      dayTexts: ['อบอุ่น เมฆมาก ฝน 10%', 'อบอุ่นมาก มีเมฆบางส่วน', 'อากาศดี คลื่นฝั่งอันดามันเบา'],
    },
    'chiang-mai': {
      regionName: 'เชียงใหม่และเชียงราย',
      summary:
        'สถานีเชียงใหม่ 28 ธ.ค. 30.9 / 16.5 °C ฝน 0.0 มม. ท้องฟ้าโปร่ง ลมอ่อน ตามประกาศกรมอุตุฯ ฉบับที่ 10 ยอดดอยภาคเหนือหนาวถึงหนาวจัด 4–12 °C และมีน้ำค้างแข็งบางแห่งถึงวันอังคาร',
      dayTexts: ['เย็นฟ้าใส ยอดดอย 4–12 °C', 'เช้าเย็น ท้องฟ้าโปร่ง', 'แดดสวย อากาศแห้งสบาย'],
    },
    isaan: {
      regionName: 'อีสาน (โคราช · ขอนแก่น · อุดรธานี)',
      summary:
        'ภูมิภาคที่หนาวที่สุดของไทย ท้องฟ้าโปร่งและฝน 0%: กรมอุตุฯ คาดการณ์ขอนแก่น 27 / 10 °C (วัดจริง 26.2 / 13.0 °C) โคราช 25–26 / 13 °C ยอดภู 4–12 °C และเตือนระวังอัคคีภัยจากอากาศแห้งถึงวันอังคาร',
      dayTexts: ['กลางคืนหนาว ฟ้าใสแห้ง', 'เช้าหนาว แดดจ้าทั้งวัน', 'กลางวันอุ่นขึ้น ท้องฟ้าโปร่ง'],
    },
  },
  en: {
    ueberregional: {
      regionName: 'National Trend (TMD)',
      summary:
        'TMD Warning No. 10 (371/2569, effective through 29 Dec): high pressure from China keeps upper Thailand cool to cold and dry (mountaintops 4–12 °C with isolated frost; fire caution in dry air). Strong NE monsoon drives 2–4 m Gulf waves with small boats ashore through Tuesday.',
      dayTexts: ['Cold & clear, Gulf 2–4 m', 'Clear, peaks 4–12 °C', 'Milder, Gulf seas easing'],
    },
    bangkok: {
      regionName: 'Greater Bangkok',
      summary:
        'TMD 28 Dec readings confirm 30.6 °C / 21.3 °C, 0.0 mm rain, and clear skies across Bangkok. Tuesday and Wednesday mornings cool further to a crisp 18 °C with dry air and bright daytime weather.',
      dayTexts: ['Clear & dry, cool morning', 'Crisp 18 °C dawn, bright', 'Warmer afternoon, dry air'],
    },
    pattaya: {
      regionName: 'Pattaya & Eastern Seaboard',
      summary:
        'TMD Pattaya measured 29.5 °C / 20.8 °C and 0.0 mm rain under clear skies. Sheltered Pattaya Bay sees moderate ~0.6 m swell, while TMD Warning No. 10 warns of 2–4 m open-Gulf waves and keeps small craft ashore through Tuesday.',
      dayTexts: ['Clear & dry, Gulf caution', 'Bright sun, fresh breeze', 'Warmer, calmer Gulf'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Ashore on Koh Samui it remained dry today (TMD station: 30.3 °C / 26.6 °C, 0.0 mm rain, just 10% shower risk). However, TMD Warning No. 10 stays in effect through 29 Dec for 2–4 m waves in the open Gulf—small boats must stay ashore.',
      dayTexts: ['Mostly dry, Gulf 2–4 m', 'Windy, small boats ashore', 'Swell easing, bright spells'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'TMD Trat reports 0% rain risk and 30.5 °C / 21.4 °C. Brisk NE gusts up to 43 km/h sweep Koh Chang with ~0.8 m coastal swell; large car ferries run normally while TMD Gulf small-boat caution applies offshore through Tuesday.',
      dayTexts: ['Dry, NE gusts to 43 km/h', 'Dry, gusts gradually easing', 'Sunny, calm western bays'],
    },
    phuket: {
      regionName: 'Phuket & Andaman Coast',
      summary:
        'Warm Andaman conditions at 33 °C / 25 °C (TMD Town: 32.9 °C / 25.7 °C; 3.6 mm morning shower at airport). Variable clouds with only a 10–15% chance of an isolated shower and moderate 0.8 m offshore waves.',
      dayTexts: ['Warm, clouds, 10% shower', 'Very warm, partly cloudy', 'Fair beach day, light swell'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'TMD Chiang Mai recorded 30.9 °C / 16.5 °C under clear, dry skies (0.0 mm rain). Per TMD Warning No. 10, northern mountaintops dip to 4–12 °C with isolated frost through Tuesday while valleys stay sunny and calm.',
      dayTexts: ['Cool & clear, peaks 4–12 °C', 'Crisp morning, clear sky', 'Sunny, dry & pleasant'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Thailand’s coldest region under clear skies and 0% rain: TMD forecasts 27 °C / 10 °C in Khon Kaen (26.2 °C / 13.0 °C observed) and 25–26 °C / 13 °C in Korat, with 4–12 °C on peaks and elevated dry-air fire risk through Tuesday.',
      dayTexts: ['Cold clear night, dry air', 'Crisp dawn, bright sun', 'Warmer afternoon, clear'],
    },
  },
  ru: {
    ueberregional: {
      regionName: 'Сводка по стране (TMD)',
      summary:
        'Предупреждение TMD № 10 (371/2569 до 29.12): антициклон из Китая сохраняет прохладную и сухую погоду на севере, в Исане и центре (на вершинах 4–12 °C, местами иней, сухая пожароопасность). В Сиамском заливе волны 2–4 м, малым судам запрещён выход до вторника.',
      dayTexts: ['Холодно и ясно, залив 2–4 м', 'Ясно, вершины 4–12 °C', 'Теплее, море успокаивается'],
    },
    bangkok: {
      regionName: 'Большой Бангкок',
      summary:
        'По замерам TMD за 28.12 в Бангкоке 30,6 / 21,3 °C, 0,0 мм осадков и ясное небо. Во вторник и среду утром посвежеет до 18 °C при сухой и солнечной дневной погоде.',
      dayTexts: ['Ясно и сухо, свежее утро', 'Утром 18 °C, солнечно', 'Днём теплее, сухой бриз'],
    },
    pattaya: {
      regionName: 'Паттайя и Восточное побережье',
      summary:
        'Станция TMD Паттайя зафиксировала 29,5 / 20,8 °C и 0,0 мм осадков при ясном небе. В самой бухте волны умеренные (ок. 0,6 м), но в открытом заливе до вторника действует сводка TMD № 10 (волны 2–4 м, малые суда на берегу).',
      dayTexts: ['Ясно и сухо, сводка залива', 'Солнечно, свежий ветер', 'Теплее, залив спокойнее'],
    },
    'koh-samui': {
      regionName: 'Самуи · Пханган · Ко Тао',
      summary:
        'На суше на Самуи сегодня сухо (станция TMD: 30,3 / 26,6 °C, 0,0 мм осадков, шанс дождя лишь 10 %). Но до 29.12 действует предупреждение TMD № 10: сильный муссон поднимает волны 2–4 м в открытом заливе, малым судам рекомендовано не выходить.',
      dayTexts: ['Сухо, волны 2–4 м в заливе', 'Ветрено, малые суда на берегу', 'Волнение спадает, прояснения'],
    },
    'koh-chang': {
      regionName: 'Ко Чанг · Ко Куд · Трат',
      summary:
        'Станция TMD Трат фиксирует 0 % осадков и 30,5 / 21,4 °C. На Ко Чанге порывы северо-восточного ветра до 43 км/ч и прибрежная зыбь около 0,8 м; крупные паромы идут по расписанию, в открытом заливе действует сводка TMD до вторника.',
      dayTexts: ['Сухо, порывы до 43 км/ч', 'Сухо, порывы ослабевают', 'Солнечно, тихие бухты'],
    },
    phuket: {
      regionName: 'Пхукет и Андаманское побережье',
      summary:
        'Тёплая погода на Андамане: 33 / 25 °C (станция TMD город: 32,9 / 25,7 °C; утром в аэропорту 3,6 мм). Переменная облачность, риск краткого дождя 10–15 %, умеренные волны 0,8 м.',
      dayTexts: ['Тепло, облака, дождь 10 %', 'Очень тепло, переменно', 'Хороший пляжный день'],
    },
    'chiang-mai': {
      regionName: 'Чиангмай и Чианграй',
      summary:
        'Станция TMD Чиангмай отметила 30,9 / 16,5 °C, ясно и 0,0 мм осадков. По сводке TMD № 10 на вершинах севера до вторника 4–12 °C с локальным инеем; в долине солнечно, сухо и тихо.',
      dayTexts: ['Прохладно, горы 4–12 °C', 'Свежее утро, безоблачно', 'Солнечно, сухо и мягко'],
    },
    isaan: {
      regionName: 'Исан (Корат · Кхонкэн · Удонтхани)',
      summary:
        'Самый холодный регион при 0 % осадков и ясном небе: прогноз TMD для Кхонкэна 27 / 10 °C (факт 26,2 / 13,0 °C), для Кората 25–26 / 13 °C, на высотах 4–12 °C, повышенная пожароопасность из-за сухости до вторника.',
      dayTexts: ['Холодная ясная ночь, сухо', 'Свежий рассвет, солнце', 'Днём теплее, безоблачно'],
    },
  },
  zh: {
    ueberregional: {
      regionName: '全国趋势（TMD）',
      summary:
        '泰国气象局第10号预警（371/2569，有效期至12月29日）：中国高压令泰北、依善及中部清凉寒冷且干燥（山顶4–12 °C并有局部霜冻，注意防火）。泰国湾外海浪高2–4米，小型船只至周二禁止出海。',
      dayTexts: ['干冷晴朗，泰国湾浪2–4米', '晴朗，山顶4–12 °C', '略回暖，泰国湾风浪趋缓'],
    },
    bangkok: {
      regionName: '大曼谷地区',
      summary:
        '气象局12月28日实测曼谷最高30.6 °C、最低21.3 °C，降水0.0毫米，天空晴朗。周二及周三清晨将进一步降至舒适的18 °C，白天干爽明媚。',
      dayTexts: ['晴朗干燥，清晨凉爽', '清晨18 °C，晴朗舒适', '午后回暖，空气干爽'],
    },
    pattaya: {
      regionName: '芭堤雅与东海岸',
      summary:
        '芭堤雅气象站实测29.5 / 20.8 °C，降水0.0毫米，晴空万里。近岸海湾浪高仅约0.6米，但第10号预警提示泰国湾外海浪高2–4米至周二，小型船只应留港避浪。',
      dayTexts: ['晴朗无雨，留意泰国湾浪况', '晴朗干爽，海风清凉', '气温回升，海面趋稳'],
    },
    'koh-samui': {
      regionName: '苏梅岛 · 帕岸岛 · 涛岛',
      summary:
        '苏梅岛陆地今日无雨（气象站实测30.3 / 26.6 °C，降水0.0毫米，降雨概率仅10%）。但气象局第10号预警仍持续至12月29日：强东北季风令泰国湾外海浪高2–4米，小型船只切勿出海。',
      dayTexts: ['岛上无雨，外海浪2–4米', '风力较大，小船留港', '风浪减弱，多云间晴'],
    },
    'koh-chang': {
      regionName: '象岛 · 狗骨岛 · 达叻府',
      summary:
        '达叻气象站实测30.5 / 21.4 °C，降雨概率0%。象岛东北阵风达43公里/小时，近岸浪高约0.8米；大型汽车渡轮正常运营，外海小船需遵守气象局提示至周二。',
      dayTexts: ['干燥无雨，阵风43公里/小时', '干燥少云，阵风渐弱', '阳光明媚，西湾平稳'],
    },
    phuket: {
      regionName: '普吉岛与安达曼海岸',
      summary:
        '安达曼海天气温暖，33 / 25 °C（市区站32.9 / 25.7 °C，机场晨间阵雨3.6毫米）。多云间晴，局部短时阵雨概率仅10–15%，外海浪高约0.8米，远较泰国湾平稳。',
      dayTexts: ['温暖多云，10%零星阵雨', '温暖晴热，局部多云', '适宜海滩，海浪轻缓'],
    },
    'chiang-mai': {
      regionName: '清迈与清莱',
      summary:
        '清迈气象站12月28日实测30.9 / 16.5 °C，降水0.0毫米，晴朗微风。据第10号通告，北部山顶至周二最低4–12 °C并有局部霜冻，谷地白天晴暖干爽。',
      dayTexts: ['清凉晴朗，山顶4–12 °C', '清晨凉爽，万里无云', '阳光充足，温和干爽'],
    },
    isaan: {
      regionName: '依善（呵叻 · 孔敬 · 乌隆他尼）',
      summary:
        '全泰最冷地区，万里无云且降雨概率0%：气象局预报孔敬27 / 10 °C（实测26.2 / 13.0 °C）、呵叻25–26 / 13 °C，山地4–12 °C，至周二空气极为干燥需严防火灾。',
      dayTexts: ['夜间寒冷晴朗，空气干燥', '清晨寒凉，阳光灿烂', '午后回暖，晴朗无云'],
    },
  },
  fr: {
    ueberregional: {
      regionName: 'Tendance nationale (TMD)',
      summary:
        'Bulletin TMD n° 10 (371/2569 jusqu’au 29 déc.) : l’anticyclone chinois maintient un temps frais à froid et sec dans le Nord, l’Isaan et le Centre (sommets 4–12 °C avec givre local, vigilance incendie). Dans le Golfe, vagues de 2–4 m et petits bateaux à quai jusqu’à mardi.',
      dayTexts: ['Froid et clair, Golfe 2–4 m', 'Clair, sommets 4–12 °C', 'Plus doux, Golfe apaisé'],
    },
    bangkok: {
      regionName: 'Grand Bangkok',
      summary:
        'Selon le relevé TMD du 28 déc., Bangkok affiche 30,6 / 21,3 °C, 0,0 mm de pluie et un ciel dégagé. Mardi et mercredi matin, fraîcheur agréable de 18 °C suivie d’après-midis secs et lumineux.',
      dayTexts: ['Clair et sec, matin frais', '18 °C à l’aube, beau temps', 'Plus chaud, air sec'],
    },
    pattaya: {
      regionName: 'Pattaya & Côte Est',
      summary:
        'La station TMD de Pattaya relève 29,5 / 20,8 °C et 0,0 mm de pluie sous un ciel dégagé. Houle modérée (~0,6 m) en baie abritée, mais l’avis TMD n° 10 maintient 2–4 m au large du Golfe et petits bateaux à quai jusqu’à mardi.',
      dayTexts: ['Clair et sec, vigilance Golfe', 'Ensoleillé, brise fraîche', 'Plus chaud, Golfe plus calme'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Temps sec à terre sur Samui aujourd’hui (station TMD : 30,3 / 26,6 °C, 0,0 mm de pluie, 10 % de risque d’averse). En revanche, l’alerte TMD n° 10 reste active jusqu’au 29 déc. pour des vagues de 2 à 4 m au large du Golfe.',
      dayTexts: ['Plutôt sec, Golfe 2–4 m', 'Venteux, petits bateaux à quai', 'Houle en baisse, éclaircies'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'TMD Trat signale 0 % de pluie et 30,5 / 21,4 °C. Des rafales de nord-est jusqu’à 43 km/h soufflent sur Koh Chang avec ~0,8 m de houle côtière ; les grands bacs circulent normalement, prudence au large jusqu’à mardi.',
      dayTexts: ['Sec, rafales jusqu’à 43 km/h', 'Sec, vent en léger recul', 'Ensoleillé, baies ouest calmes'],
    },
    phuket: {
      regionName: 'Phuket & Côte d’Andaman',
      summary:
        'Temps chaud sur la mer d’Andaman à 33 / 25 °C (station TMD : 32,9 / 25,7 °C ; averse matinale de 3,6 mm à l’aéroport). Passages nuageux, seulement 10–15 % de risque d’averse brève et houle modérée de 0,8 m.',
      dayTexts: ['Chaud, nuages, 10 % averse', 'Très chaud, variable', 'Belle journée, houle faible'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'TMD Chiang Mai a mesuré 30,9 / 16,5 °C sous un ciel clair et sec (0,0 mm). Selon le bulletin TMD n° 10, les sommets du Nord descendent à 4–12 °C avec givre isolé jusqu’à mardi, tandis que les vallées restent calmes et ensoleillées.',
      dayTexts: ['Frais et clair, pics 4–12 °C', 'Matin vif, ciel dégagé', 'Ensoleillé, sec et doux'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Région la plus froide sous un ciel dégagé et 0 % de pluie : TMD prévoit 27 / 10 °C à Khon Kaen (26,2 / 13,0 °C mesurés) et 25–26 / 13 °C à Korat, 4–12 °C en altitude et risque d’incendie par air sec jusqu’à mardi.',
      dayTexts: ['Nuit froide et claire, sec', 'Aube fraîche, grand soleil', 'Après-midi plus doux, clair'],
    },
  },
  es: {
    ueberregional: {
      regionName: 'Tendencia nacional (TMD)',
      summary:
        'Aviso TMD n.º 10 (371/2569 hasta el 29 dic.): el anticiclón chino mantiene tiempo fresco a frío y seco en el norte, noreste y centro (cumbres 4–12 °C con escarcha aislada y alerta por aire seco). En el Golfo, olas de 2–4 m y barcas a puerto hasta el martes.',
      dayTexts: ['Frío y claro, Golfo 2–4 m', 'Despejado, cumbres 4–12 °C', 'Más templado, cede el Golfo'],
    },
    bangkok: {
      regionName: 'Área Metropolitana de Bangkok',
      summary:
        'Según la medición TMD del 28 dic., Bangkok registró 30,6 / 21,3 °C, 0,0 mm de lluvia y cielo despejado. Martes y miércoles amanecerán frescos en torno a 18 °C con tardes secas y luminosas.',
      dayTexts: ['Claro y seco, mañana fresca', 'Alba de 18 °C, buen tiempo', 'Tarde más cálida, aire seco'],
    },
    pattaya: {
      regionName: 'Pattaya y Costa Este',
      summary:
        'La estación TMD de Pattaya registró 29,5 / 20,8 °C y 0,0 mm de lluvia con cielo claro. En la bahía el oleaje ronda 0,6 m, pero mar adentro en el Golfo sigue activo el aviso TMD n.º 10 (2–4 m y pequeñas barcas en puerto hasta el martes).',
      dayTexts: ['Claro y seco, aviso Golfo', 'Soleado, brisa fresca', 'Más cálido, Golfo más calmo'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'En tierra en Koh Samui el día permaneció seco (estación TMD: 30,3 / 26,6 °C, 0,0 mm de lluvia, solo 10 % de riesgo). Sigue vigente hasta el 29 dic. la alerta TMD n.º 10 por olas de 2–4 m en el Golfo abierto: embarcaciones pequeñas en puerto.',
      dayTexts: ['Seco en tierra, Golfo 2–4 m', 'Ventoso, barcas en puerto', 'Baja el oleaje, más claros'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'TMD Trat registra 0 % de lluvia y 30,5 / 21,4 °C. Rachas del noreste de hasta 43 km/h soplan en Koh Chang con ~0,8 m de oleaje costero; los grandes ferris operan con normalidad y el aviso TMD mar adentro rige hasta el martes.',
      dayTexts: ['Seco, rachas hasta 43 km/h', 'Seco, amainan las rachas', 'Soleado, bahías en calma'],
    },
    phuket: {
      regionName: 'Phuket y Costa de Andamán',
      summary:
        'Ambiente cálido en el mar de Andamán con 33 / 25 °C (TMD ciudad: 32,9 / 25,7 °C; chubasco matinal de 3,6 mm en aeropuerto). Nubes variables, solo 10–15 % de probabilidad de chubasco breve y olas moderadas de 0,8 m.',
      dayTexts: ['Cálido, nubes, 10 % lluvia', 'Muy cálido, intervalos', 'Buen día playero, mar calmo'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai y Chiang Rai',
      summary:
        'TMD Chiang Mai midió 30,9 / 16,5 °C con cielo despejado y 0,0 mm de lluvia. Según el aviso TMD n.º 10, las cumbres del norte bajan a 4–12 °C con escarcha aislada hasta el martes mientras el valle sigue seco y soleado.',
      dayTexts: ['Fresco y claro, cimas 4–12 °C', 'Mañana fresca, despejado', 'Soleado, seco y agradable'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Región más fría del país con cielo despejado y 0 % de lluvia: TMD prevé 27 / 10 °C en Khon Kaen (26,2 / 13,0 °C medidos) y 25–26 / 13 °C en Korat, 4–12 °C en zonas altas y alerta por sequedad hasta el martes.',
      dayTexts: ['Noche fría y clara, seco', 'Amanecer frío, sol radiante', 'Tarde más cálida, despejado'],
    },
  },
};

function buildRubricWeatherForLang(lang: LangCode): Record<RubricId, RegionalWeather> {
  const dayLabels = DAY_LABELS[lang];
  const rubricIds = Object.keys(BASE_RUBRIC_SPECS) as RubricId[];
  const result = {} as Record<RubricId, RegionalWeather>;
  for (const rubricId of rubricIds) {
    const base = BASE_RUBRIC_SPECS[rubricId];
    const copy = LOCALIZED_RUBRIC_COPY[lang][rubricId];
    result[rubricId] = {
      regionKey: base.regionKey,
      regionName: copy.regionName,
      currentC: base.currentC,
      summary: copy.summary,
      days: [
        {
          dayLabel: dayLabels[0],
          conditionKey: base.days[0].conditionKey,
          conditionText: copy.dayTexts[0],
          highC: base.days[0].highC,
          lowC: base.days[0].lowC,
          rainPct: base.days[0].rainPct,
        },
        {
          dayLabel: dayLabels[1],
          conditionKey: base.days[1].conditionKey,
          conditionText: copy.dayTexts[1],
          highC: base.days[1].highC,
          lowC: base.days[1].lowC,
          rainPct: base.days[1].rainPct,
        },
        {
          dayLabel: dayLabels[2],
          conditionKey: base.days[2].conditionKey,
          conditionText: copy.dayTexts[2],
          highC: base.days[2].highC,
          lowC: base.days[2].lowC,
          rainPct: base.days[2].rainPct,
        },
      ],
    };
  }
  return result;
}

export const VERIFIED_RUBRIC_WEATHER: Record<LangCode, Record<RubricId, RegionalWeather>> = {
  de: buildRubricWeatherForLang('de'),
  th: buildRubricWeatherForLang('th'),
  en: buildRubricWeatherForLang('en'),
  ru: buildRubricWeatherForLang('ru'),
  zh: buildRubricWeatherForLang('zh'),
  fr: buildRubricWeatherForLang('fr'),
  es: buildRubricWeatherForLang('es'),
};
