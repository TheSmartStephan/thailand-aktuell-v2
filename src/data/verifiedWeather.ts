import type { LangCode, NewspaperEdition, RegionalWeather, RubricId } from './types';

/**
 * Verified live official weather dataset for Issue No. 18 (30 December 2026 – 1 January 2027).
 *
 * Primary sources queried on 30 Dec 2026:
 * - Thai Meteorological Department (TMD) Daily Weather Forecast & Gulf Marine Bulletin
 *   (issued 30 Dec 2026: high-pressure cold cell weakening by +1–3 °C with morning mist and
 *   lighter winds across upper Thailand, causing PM2.5 accumulation in Greater Bangkok;
 *   NE monsoon winds easing in the Gulf with lingering lower-Gulf swells around 1.5–2 m
 *   subsiding into New Year's Eve; warm 26–31 °C with passing coastal showers along the Andaman)
 * - TMD Regional Observations & 3-Day Provincial Outlook (30 Dec 2026 – 1 Jan 2027)
 */
export const VERIFIED_WEATHER_METADATA = {
  tmdWarningNumber: 'TMD 30.12.2026',
  issuedAtIso: '2026-12-30T06:00:00+07:00',
  effectiveThroughDate: '2027-01-01',
  verifiedAtIso: '2026-12-30T08:15:00+07:00',
} as const;

type FrontCity = NewspaperEdition['frontWeatherCities'][number];
type ConditionKey = FrontCity['conditionKey'];

interface BaseFrontCitySpec {
  highC: number;
  lowC: number;
  conditionKey: ConditionKey;
}

const BASE_FRONT_CITIES: readonly BaseFrontCitySpec[] = [
  { highC: 32, lowC: 20, conditionKey: 'cool-clear' },    // 0 Bangkok (32/20, morning mist, rising PM2.5 haze, 0% rain)
  { highC: 30, lowC: 22, conditionKey: 'cool-clear' },    // 1 Pattaya (30/22, sunny & dry, good air quality, 5% rain)
  { highC: 30, lowC: 21, conditionKey: 'cool-clear' },    // 2 Hua Hin (30/21, dry & bright, light breeze)
  { highC: 31, lowC: 26, conditionKey: 'partly-cloudy' }, // 3 Phuket (31/26, warm, 35% brief coastal shower risk)
  { highC: 31, lowC: 25, conditionKey: 'partly-cloudy' }, // 4 Krabi (31/25, warm, isolated passing shower)
  { highC: 27, lowC: 23, conditionKey: 'partly-cloudy' }, // 5 Koh Samui (27/23, mostly dry ashore, subsiding Gulf swell)
  { highC: 30, lowC: 22, conditionKey: 'cool-clear' },    // 6 Koh Chang (30/22, dry & sunny, calm west bays)
  { highC: 31, lowC: 24, conditionKey: 'partly-cloudy' }, // 7 Hat Yai (31/24, partly cloudy, isolated shower)
  { highC: 28, lowC: 18, conditionKey: 'cool-clear' },    // 8 Chiang Mai (28/18, crisp morning, mountain peaks 4-10°C)
  { highC: 27, lowC: 15, conditionKey: 'cool-clear' },    // 9 Chiang Rai (27/15, valley mist, cool sunrise)
  { highC: 29, lowC: 15, conditionKey: 'cool-clear' },    // 10 Isaan (Korat) (29/15, +1-3°C warming, dry & sunny)
  { highC: 29, lowC: 14, conditionKey: 'cool-clear' },    // 11 Khon Kaen (29/14, crisp 14°C dawn, bright afternoon)
];

const LOCALIZED_CITY_NAMES: Record<LangCode, readonly string[]> = {
  de: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
  th: ['กรุงเทพฯ', 'พัทยา', 'หัวหิน', 'ภูเก็ต', 'กระบี่', 'เกาะสมุย', 'เกาะช้าง', 'หาดใหญ่', 'เชียงใหม่', 'เชียงราย', 'อีสาน (โคราช)', 'ขอนแก่น'],
  en: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
  ru: ['Бангкок', 'Паттайя', 'Хуахин', 'Пхукет', 'Краби', 'Самуи', 'Ко Чанг', 'Хатъяй', 'Чиангмай', 'Чианграй', 'Исан (Корат)', 'Кхонкэн'],
  zh: ['曼谷', '芭堤雅', '华欣', '普吉岛', '甲米', '苏梅岛', '象岛', '合艾', '清迈', '清莱', '依善（呵叻）', '孔敬'],
  fr: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
  es: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
  it: ['Bangkok', 'Pattaya', 'Hua Hin', 'Phuket', 'Krabi', 'Koh Samui', 'Koh Chang', 'Hat Yai', 'Chiang Mai', 'Chiang Rai', 'Isaan (Korat)', 'Khon Kaen'],
};

const LOCALIZED_FRONT_CONDITIONS: Record<LangCode, readonly string[]> = {
  de: [
    'Morgennebel, schwacher Wind & PM2.5-Dunst',
    'Sonnig & trocken, gute Luft, Brise flaut ab',
    'Klar & freundlich, angenehmer Abend',
    'Warm, locker bewölkt, 35 % Schauerrisiko',
    'Warm, wechselnd bewölkt, kurzer Schauer',
    'Meist trocken, Golf-Dünung flaut ab (2 m)',
    'Trocken & sonnig, ruhige Weststrände',
    'Heiter bis wolkig, vereinzelter Schauer',
    'Kühler Morgen, sonnig, Gipfel 4–10 °C',
    'Talnebel am Morgen, klar & mild',
    'Trocken & sonnig, +1–3 °C milder',
    'Frischer Morgen (14 °C), wolkenloser Tag',
  ],
  th: [
    'หมอกบางเช้า ลมอ่อน ฝุ่น PM2.5 สะสมเพิ่ม',
    'แดดดีอากาศแห้ง อากาศบริสุทธิ์ ลมเริ่มเบา',
    'ฟ้าโปร่งอบอุ่น ช่วงเย็นอากาศสบาย',
    'อบอุ่น มีเมฆบางส่วน โอกาสฝน 35%',
    'อบอุ่น มีเมฆสลับแดด ฝนเล็กน้อยบางแห่ง',
    'บนเกาะแห้ง คลื่นอ่าวไทยเริ่มลดลง (2 ม.)',
    'แดดสวยไร้ฝน ชายหาดฝั่งตะวันตกสงบ',
    'มีเมฆเป็นส่วนมาก ฝนบางแห่งช่วงบ่าย',
    'เช้าเย็นสบาย กลางวันแดดดี ยอดดอย 4–10 °C',
    'หมอกบางในหุบเขายามเช้า กลางวันฟ้าใส',
    'แดดจ้าอากาศแห้ง อุ่นขึ้น 1–3 °C',
    'เช้าเย็น 14 °C กลางวันฟ้าโปร่งไร้ฝน',
  ],
  en: [
    'Morning mist, light wind & rising PM2.5 haze',
    'Sunny & dry, clean air, easing sea breeze',
    'Bright & dry, pleasant evening breeze',
    'Warm, scattered clouds, 35% passing shower',
    'Warm, partly cloudy, isolated coastal shower',
    'Mostly dry ashore, Gulf swell easing (2 m)',
    'Dry & sunny, sheltered calm west bays',
    'Partly cloudy, isolated brief shower',
    'Crisp morning, sunny, peaks 4–10 °C',
    'Valley mist at dawn, bright mild day',
    'Dry & sunny, +1–3 °C warming trend',
    'Crisp 14 °C dawn, cloudless afternoon',
  ],
  ru: [
    'Утренний туман, слабый ветер и дымка PM2.5',
    'Солнечно и сухо, чистый воздух, бриз стихает',
    'Ясно и сухо, приятный вечерний бриз',
    'Тепло, переменно, шанс дождя 35 %',
    'Тепло, облачно с прояснениями, местами дождь',
    'Сухо на острове, зыбь в заливе спадает (2 м)',
    'Солнечно и сухо, спокойные западные бухты',
    'Переменная облачность, краткий дождь',
    'Свежее утро, солнечно, горы 4–10 °C',
    'Туман в долине на рассвете, ясно днём',
    'Сухо и солнечно, теплее на +1–3 °C',
    'Прохладное утро (14 °C), безоблачный день',
  ],
  zh: [
    '清晨轻雾，风弱致PM2.5轻度积聚',
    '晴朗干爽，空气洁净，海风趋缓',
    '明媚干燥，傍晚微风宜人',
    '温暖多云，局部阵雨概率35%',
    '温暖多云间晴，零星沿海短雨',
    '岛上多云干燥，泰国湾涌浪回落（2米）',
    '晴朗无雨，西岸海湾风平浪静',
    '多云间晴，局部偶有短时阵雨',
    '清晨清凉白天晴好，山顶4–10 °C',
    '晨间山谷轻雾，白天明朗温和',
    '晴朗干燥，升温1–3 °C',
    '清晨14 °C清凉，午后万里无云',
  ],
  fr: [
    'Brume matinale, vent faible et hausse PM2.5',
    'Soleil et air pur, brise en baisse',
    'Clair et sec, soirée très agréable',
    'Chaud, éclaircies, 35 % risque d’averse',
    'Chaud, nuages épars, brève averse côtière',
    'Sec à terre, houle du Golfe en baisse (2 m)',
    'Sec et ensoleillé, baies ouest calmes',
    'Éclaircies et nuages, averse isolée',
    'Matin frais, soleil, sommets 4–10 °C',
    'Brume en vallée à l’aube, journée claire',
    'Sec et ensoleillé, +1–3 °C plus doux',
    'Aube fraîche (14 °C), ciel sans nuage',
  ],
  es: [
    'Bruma matinal, viento flojo y repunte PM2.5',
    'Soleado y seco, aire limpio, brisa suave',
    'Despejado y seco, tarde muy agradable',
    'Cálido, intervalos, 35 % riesgo de chubasco',
    'Cálido, parcialmente nuboso, chubasco aislado',
    'Seco en tierra, oleaje del Golfo cediendo (2 m)',
    'Seco y soleado, bahías del oeste calmas',
    'Nubes y claros, chubasco breve aislado',
    'Mañana fresca, sol, cumbres 4–10 °C',
    'Niebla matinal en valle, día despejado',
    'Seco y soleado, subida de +1–3 °C',
    'Amanecer fresco (14 °C), tarde sin nubes',
  ],
  it: [
    'Foschia al mattino, vento debole e foschia PM2.5',
    'Soleggiato e asciutto, aria pulita, brezza mite',
    'Limpido e asciutto, serata piacevole',
    'Caldo, nuvole sparse, 35 % rischio rovescio',
    'Caldo, parzialmente nuvoloso, breve rovescio',
    'Asciutto a terra, onda del Golfo in calo (2 m)',
    'Asciutto e soleggiato, baie occidentali calme',
    'Variabile con schiarite, isolato rovescio',
    'Mattino fresco, sole, vette 4–10 °C',
    'Foschia in valle all’alba, giornata tersa',
    'Asciutto e soleggiato, +1–3 °C più mite',
    'Alba fresca (14 °C), pomeriggio sereno',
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
  it: buildFrontCities('it'),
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
    currentC: 29,
    days: [
      { conditionKey: 'cool-clear', highC: 30, lowC: 14, rainPct: 5 },
      { conditionKey: 'sun', highC: 31, lowC: 15, rainPct: 5 },
      { conditionKey: 'sun', highC: 32, lowC: 16, rainPct: 5 },
    ],
  },
  bangkok: {
    regionKey: 'bangkok',
    currentC: 30,
    days: [
      { conditionKey: 'cool-clear', highC: 32, lowC: 20, rainPct: 0 },
      { conditionKey: 'sun', highC: 33, lowC: 21, rainPct: 5 },
      { conditionKey: 'sun', highC: 33, lowC: 21, rainPct: 5 },
    ],
  },
  pattaya: {
    regionKey: 'pattaya',
    currentC: 29,
    days: [
      { conditionKey: 'cool-clear', highC: 30, lowC: 22, rainPct: 5 },
      { conditionKey: 'sun', highC: 31, lowC: 22, rainPct: 5 },
      { conditionKey: 'sun', highC: 31, lowC: 22, rainPct: 5 },
    ],
  },
  'koh-samui': {
    regionKey: 'samui',
    currentC: 27,
    days: [
      { conditionKey: 'partly-cloudy', highC: 27, lowC: 23, rainPct: 15 },
      { conditionKey: 'partly-cloudy', highC: 29, lowC: 24, rainPct: 10 },
      { conditionKey: 'sun', highC: 30, lowC: 24, rainPct: 10 },
    ],
  },
  'koh-chang': {
    regionKey: 'chang',
    currentC: 29,
    days: [
      { conditionKey: 'cool-clear', highC: 30, lowC: 22, rainPct: 0 },
      { conditionKey: 'sun', highC: 31, lowC: 22, rainPct: 5 },
      { conditionKey: 'sun', highC: 31, lowC: 23, rainPct: 5 },
    ],
  },
  phuket: {
    regionKey: 'phuket',
    currentC: 30,
    days: [
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 26, rainPct: 35 },
      { conditionKey: 'partly-cloudy', highC: 32, lowC: 25, rainPct: 25 },
      { conditionKey: 'sun', highC: 32, lowC: 25, rainPct: 15 },
    ],
  },
  'chiang-mai': {
    regionKey: 'chiang-mai',
    currentC: 26,
    days: [
      { conditionKey: 'cool-clear', highC: 28, lowC: 18, rainPct: 10 },
      { conditionKey: 'cool-clear', highC: 29, lowC: 16, rainPct: 5 },
      { conditionKey: 'sun', highC: 30, lowC: 15, rainPct: 0 },
    ],
  },
  isaan: {
    regionKey: 'isaan',
    currentC: 27,
    days: [
      { conditionKey: 'cool-clear', highC: 29, lowC: 14, rainPct: 0 },
      { conditionKey: 'sun', highC: 30, lowC: 15, rainPct: 0 },
      { conditionKey: 'sun', highC: 31, lowC: 16, rainPct: 0 },
    ],
  },
};

const DAY_LABELS: Record<LangCode, readonly [string, string, string]> = {
  de: ['Mi 30.12.', 'Do 31.12.', 'Fr 01.01.'],
  th: ['พ 30.12.', 'พฤ 31.12.', 'ศ 01.01.'],
  en: ['Wed 30.12.', 'Thu 31.12.', 'Fri 01.01.'],
  ru: ['Ср 30.12.', 'Чт 31.12.', 'Пт 01.01.'],
  zh: ['周三 30.12.', '周四 31.12.', '周五 01.01.'],
  fr: ['Mer 30.12.', 'Jeu 31.12.', 'Ven 01.01.'],
  es: ['Mié 30.12.', 'Jue 31.12.', 'Vie 01.01.'],
  it: ['Mer 30.12.', 'Gio 31.12.', 'Ven 01.01.'],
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
        'TMD-Bericht vom 30.12.: Das Kältehoch über Nord- und Zentralthailand schwächt sich weiter um +1–3 °C ab. Schwächere Winde bringen Morgennebel und steigende PM2.5-Werte im Großraum Bangkok. Im Golf von Thailand flaut der Seegang rechtzeitig bis Silvester auf 1–2 m ab; perfekte Bedingungen für den Jahreswechsel 2027.',
      dayTexts: ['Milder (+2 °C), Golf beruhigt sich', 'Freundliches Silvesterwetter', 'Sonniger Neujahrstag 2027'],
    },
    bangkok: {
      regionName: 'Großraum Bangkok',
      summary:
        'Milder Morgen bei 20 °C mit leichtem Nebel, tagsüber trocken bis 32 °C (0 % Regen). Weil der Nordostwind abflaut, steigen die Feinstaubwerte (PM2.5) vor allem im Westen der Hauptstadt (Nong Khaem, Bang Phlat) wieder in den orangen Warnbereich.',
      dayTexts: ['Morgennebel, PM2.5-Dunst, 32 °C', 'Warmes Silvester, klarer Abend', 'Sonniges Neujahr, 33 °C'],
    },
    pattaya: {
      regionName: 'Pattaya & Ostküste',
      summary:
        'Bestes Countdown-Wetter am Golf: 30 °C / 22 °C, trockene Luft (5 % Regenrisiko) und saubere Küstenluft. Die Nordostbrise lässt spürbar nach, sodass die Fähren nach Koh Larn und die Beach-Road-Konzerte unter ruhigen Bedingungen stattfinden.',
      dayTexts: ['Sonnig & stabil, gute Luft', 'Perfektes Silvester-Strandwetter', 'Freundlicher Neujahrstag'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'An Land angenehm und meist trocken bei 27 °C / 23 °C (15 % Schauerrisiko). Im unteren Golf laufen heute noch Restwellen um 1,5–2 m aus – Kleinboote bleiben vorsichtig, bevor die See pünktlich zur Silvesternacht ruhiger wird.',
      dayTexts: ['Meist trocken, Restdünung 2 m', 'Ruhigere See zum Countdown', 'Sonniger Start ins Jahr 2027'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Trockenes, sonniges Inselwetter (0 % Regen, 30 °C / 22 °C) belohnt Urlauber nach den langen Fährschlangen in Trat. Die Nordostbrise flaut ab und sorgt an White Sand Beach und Kai Bae für spiegelglatte Westbuchten.',
      dayTexts: ['Trocken & sonnig, Brise flaut ab', 'Traumhaftes Silvester am Meer', 'Klares Neujahrs-Badewetter'],
    },
    phuket: {
      regionName: 'Phuket & Andamanenküste',
      summary:
        'Warmes Andamanen-Wetter bei 31 °C / 26 °C mit sonnigen Abschnitten und 35 % Risiko für kurze, vorüberziehende Tropenschauer an der Küste. Die See bleibt mit 1–1,5 m angenehm für Bootsausflüge.',
      dayTexts: ['Warm, kurzer Küstenschauer (35 %)', 'Freundliches Silvester, 25 % Regen', 'Sonniger Neujahrstag, 32 °C'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Klare, frische Hochsaison bei 28 °C / 18 °C im Tal und winterlichen 4–10 °C auf dem Doi Inthanon. Vereinzelt kann über den Nordbergen ein kurzer Schauer fallen; früh auf Bergstraßen dichter Talnebel.',
      dayTexts: ['Frischer Morgen, isolierter Bergschauer', 'Klar & trocken zu Silvester', 'Sonniges Neujahr, saubere Luft'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Nach den eisigen Nächten steigt das Thermometer um +1–3 °C: Morgens noch knackig frisch (14 °C in Khon Kaen, 15 °C in Korat), tagsüber wolkenlos und trocken bis 29–31 °C. Perfektes Reisewetter für die Heimkehrer.',
      dayTexts: ['Frischer Morgen (14 °C), wolkenlos', 'Trockenes, klares Silvester', 'Sonniges Neujahr, 31 °C'],
    },
  },
  th: {
    ueberregional: {
      regionName: 'แนวโน้มทั่วประเทศ (กรมอุตุฯ)',
      summary:
        'รายงานกรมอุตุฯ 30 ธ.ค.: มวลอากาศเย็นตอนบนอ่อนกำลังลงต่อเนื่อง อุณหภูมิสูงขึ้น 1–3 °C ลมอ่อนทำให้มีหมอกบางยามเช้าและฝุ่น PM2.5 สะสมเพิ่มในกรุงเทพฯ ส่วนคลื่นอ่าวไทยเริ่มลดลงเหลือ 1–2 ม. ทันคืนส่งท้ายปีเก่า 2027',
      dayTexts: ['อุ่นขึ้น (+2 °C) คลื่นอ่าวไทยเริ่มเบา', 'อากาศดีรับคืนส่งท้ายปีเก่า', 'วันขึ้นปีใหม่ 2027 แดดสวย'],
    },
    bangkok: {
      regionName: 'กรุงเทพฯ และปริมณฑล',
      summary:
        'เช้าอากาศเย็นสบาย 20 °C มีหมอกบาง กลางวันแห้งสูงสุด 32 °C (ฝน 0%) แต่เนื่องจากลมอ่อนลง ค่าฝุ่น PM2.5 โดยเฉพาะฝั่งธนบุรี–หนองแขม และบางพลัด กลับขึ้นมาแตะระดับสีส้มอีกครั้ง',
      dayTexts: ['หมอกบางเช้า ฝุ่น PM2.5 เพิ่ม 32 °C', 'คืนเคาท์ดาวน์ฟ้าโปร่งอบอุ่น', 'วันปีใหม่แดดดี 33 °C'],
    },
    pattaya: {
      regionName: 'พัทยาและฝั่งตะวันออก',
      summary:
        'สภาพอากาศเหมาะที่สุดสำหรับงานเคาท์ดาวน์: 30 / 22 °C อากาศแห้งและโปร่งใส (โอกาสฝน 5%) ลมตะวันออกเฉียงเหนือเริ่มอ่อนลง เรือเฟอร์รี่เกาะล้านและคอนเสิร์ตริมหาดจัดได้ราบรื่น',
      dayTexts: ['แดดดีอากาศบริสุทธิ์ ลมเบาลง', 'อากาศเหมาะฉลองปีใหม่ริมหาด', 'วันปีใหม่ฟ้าใสแดดสวย'],
    },
    'koh-samui': {
      regionName: 'เกาะสมุย · พะงัน · เกาะเต่า',
      summary:
        'บนเกาะอากาศเย็นสบายและส่วนใหญ่แห้ง 27 / 23 °C (โอกาสฝน 15%) แต่อ่าวไทยตอนล่างยังมีคลื่นตกค้างราว 1.5–2 ม. เรือเล็กควรเดินเรือด้วยความระมัดระวังก่อนทะเลสงบลงในคืนสิ้นปี',
      dayTexts: ['บนเกาะแห้ง คลื่นอ่าวไทยลดลง (2 ม.)', 'ทะเลสงบขึ้นรับคืนเคาท์ดาวน์', 'วันปีใหม่ฟ้าโปร่งแดดดี'],
    },
    'koh-chang': {
      regionName: 'เกาะช้าง · เกาะกูด · ตราด',
      summary:
        'อากาศแห้งไร้ฝน (0%, 30 / 22 °C) คุ้มค่าการรอคิวเฟอร์รี่ที่ตราด ลมตะวันออกเฉียงเหนืออ่อนกำลังลง ทำให้หาดทรายขาวและไก่แบ้ฝั่งตะวันตกน้ำใสและคลื่นสงบ',
      dayTexts: ['แดดสวยไร้ฝน ลมเริ่มเบาลง', 'คืนส่งท้ายปีฟ้าใสริมทะเล', 'วันปีใหม่เหมาะเล่นน้ำทะเล'],
    },
    phuket: {
      regionName: 'ภูเก็ตและฝั่งอันดามัน',
      summary:
        'อากาศอบอุ่นฝั่งอันดามัน 31 / 26 °C แดดสลับเมฆ มีโอกาสฝนโปรยปรายระยะสั้นริมชายฝั่งราว 35% คลื่นทะเล 1–1.5 ม. เหมาะแก่การท่องเที่ยวทางทะเล',
      dayTexts: ['อบอุ่น ฝนผ่านสั้นๆ ชายฝั่ง (35%)', 'คืนเคาท์ดาวน์อากาศดี โอกาสฝน 25%', 'วันปีใหม่แดดสวย 32 °C'],
    },
    'chiang-mai': {
      regionName: 'เชียงใหม่และเชียงราย',
      summary:
        'ไฮซีซันอากาศเย็นสดชื่น 28 / 18 °C ในตัวเมือง และหนาวจัด 4–10 °C บนยอดดอยอินทนนท์ อาจมีฝนตกเล็กน้อยบางจุดตามแนวเขา และหมอกหนาช่วงเช้าบนถนนขึ้นดอย',
      dayTexts: ['เช้าเย็น อาจมีฝนบางแห่งบนดอย', 'คืนสิ้นปีฟ้าโปร่งอากาศแห้ง', 'วันปีใหม่แดดดี อากาศสะอาด'],
    },
    isaan: {
      regionName: 'อีสาน (โคราช · ขอนแก่น · อุดรธานี)',
      summary:
        'หลังอากาศหนาวจัด อุณหภูมิขยับขึ้น 1–3 °C เช้ายังเย็นสดชื่น (ขอนแก่น 14 °C โคราช 15 °C) กลางวันฟ้าโปร่งไร้ฝน 29–31 °C เหมาะแก่การเดินทางกลับภูมิลำเนา',
      dayTexts: ['เช้าเย็น 14 °C ฟ้าโปร่งทั้งวัน', 'คืนส่งท้ายปีอากาศแห้งเย็นสบาย', 'วันขึ้นปีใหม่แดดดี 31 °C'],
    },
  },
  en: {
    ueberregional: {
      regionName: 'National Trend (TMD)',
      summary:
        'TMD 30 Dec outlook: upper Thailand’s cold high-pressure cell weakens further by +1–3 °C. Lighter winds trigger morning mist and rising PM2.5 haze in Greater Bangkok. Gulf swells subside to 1–2 m in time for New Year’s Eve 2027 celebrations.',
      dayTexts: ['Milder (+2 °C), Gulf swell easing', 'Fine New Year’s Eve weather', 'Sunny New Year’s Day 2027'],
    },
    bangkok: {
      regionName: 'Greater Bangkok',
      summary:
        'Mild 20 °C morning with light mist, warming to a dry 32 °C (0% rain). As NE winds slacken, fine-dust PM2.5 levels rebound into the orange alert range across western districts such as Nong Khaem and Bang Phlat.',
      dayTexts: ['Morning mist, PM2.5 haze, 32 °C', 'Warm clear New Year’s Eve', 'Sunny New Year’s Day, 33 °C'],
    },
    pattaya: {
      regionName: 'Pattaya & Eastern Seaboard',
      summary:
        'Prime Countdown conditions along the Eastern Seaboard: 30 °C / 22 °C, dry skies (5% rain risk), and clean coastal air. Easing NE winds keep Koh Larn ferries and Beach Road concerts running smoothly.',
      dayTexts: ['Sunny & stable, clean air', 'Ideal beach weather for NYE', 'Bright sunny New Year’s Day'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Pleasant and mostly dry ashore at 27 °C / 23 °C (15% shower chance). Lingering 1.5–2 m lower-Gulf swells warrant small-boat caution today before seas calm noticeably for New Year’s Eve.',
      dayTexts: ['Mostly dry, 2 m lingering swell', 'Calmer seas for Countdown', 'Sunny start to 2027'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Dry, sunny island weather (0% rain, 30 °C / 22 °C) rewards holidaymakers after long Trat ferry queues. Easing NE breezes leave White Sand Beach and Kai Bae calm and crystal clear.',
      dayTexts: ['Dry & sunny, easing breeze', 'Clear skies for NYE by the sea', 'Bright New Year beach day'],
    },
    phuket: {
      regionName: 'Phuket & Andaman Coast',
      summary:
        'Warm Andaman conditions at 31 °C / 26 °C with sunny intervals and a 35% chance of brief passing tropical coastal showers. Seas hold at a comfortable 1–1.5 m for island excursions.',
      dayTexts: ['Warm, brief coastal shower (35%)', 'Pleasant NYE, 25% rain risk', 'Sunny New Year’s Day, 32 °C'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Crisp high-season air at 28 °C / 18 °C in the valley and wintry 4–10 °C atop Doi Inthanon. Isolated mountain showers are possible, with thick early-morning fog along hill routes.',
      dayTexts: ['Crisp dawn, isolated hill shower', 'Clear & dry New Year’s Eve', 'Sunny New Year, clean air'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Temperatures climb +1–3 °C after chilly nights: crisp mornings (14 °C in Khon Kaen, 15 °C in Korat) give way to cloudless, dry afternoons at 29–31 °C — ideal weather for holiday homecomings.',
      dayTexts: ['Crisp dawn (14 °C), cloudless', 'Dry clear New Year’s Eve', 'Sunny New Year’s Day, 31 °C'],
    },
  },
  ru: {
    ueberregional: {
      regionName: 'Сводка по стране (TMD)',
      summary:
        'Прогноз TMD от 30.12: антициклон над севером и центром продолжает слабеть (+1–3 °C). Ослабление ветра вызывает утренний туман и рост PM2.5 в Бангкоке. В Сиамском заливе волнение стихает до 1–2 м к встрече 2027 года.',
      dayTexts: ['Теплее (+2 °C), залив тише', 'Отличная погода на Новый год', 'Солнечное 1 января 2027'],
    },
    bangkok: {
      regionName: 'Большой Бангкок',
      summary:
        'Мягкое утро 20 °C с лёгким туманом, днём сухо до 32 °C (0 % дождя). Из-за слабого ветра концентрация PM2.5 в западных районах (Нонгкхэм, Бангпхлат) вновь поднялась до оранжевого уровня.',
      dayTexts: ['Утренний туман, дымка PM2.5, 32 °C', 'Тёплый ясный канун Нового года', 'Солнечный Новый год, 33 °C'],
    },
    pattaya: {
      regionName: 'Паттайя и Восточное побережье',
      summary:
        'Идеальные условия для новогоднего фестиваля: 30 °C / 22 °C, сухо (5 % риска дождя) и чистый морской воздух. Ветер ослабевает — паромы на Ко Лан и концерты на Бич-роуд проходят спокойно.',
      dayTexts: ['Солнечно и стабильно, чистый воздух', 'Отличная погода 31 декабря', 'Ясный праздничный день 1 января'],
    },
    'koh-samui': {
      regionName: 'Самуи · Пханган · Ко Тао',
      summary:
        'На острове комфортно и преимущественно сухо при 27 °C / 23 °C (15 % шанс дождя). В южной части залива сохраняется остаточная зыбь 1,5–2 м — малым катерам нужна осторожность до новогоднего затишья.',
      dayTexts: ['Сухо на суше, остаточная зыбь 2 м', 'Спокойнее к новогодней ночи', 'Солнечный старт 2027 года'],
    },
    'koh-chang': {
      regionName: 'Ко Чанг · Ко Куд · Трат',
      summary:
        'Сухая солнечная погода (0 % дождя, 30 °C / 22 °C) вознаграждает туристов после длинных очередей на паромы в Трате. Бриз ослабевает, оставляя западные пляжи спокойными и прозрачными.',
      dayTexts: ['Сухо и солнечно, бриз стихает', 'Ясное новогоднее небо у моря', 'Чистый пляжный день 1 января'],
    },
    phuket: {
      regionName: 'Пхукет и Андаманское побережье',
      summary:
        'Тёплая погода на Андамане при 31 °C / 26 °C с солнцем и 35 % вероятностью кратких тропических дождей у побережья. Волны 1–1,5 м комфортны для морских прогулок.',
      dayTexts: ['Тепло, краткий дождь (35 %)', 'Приятный вечер 31.12, дождь 25 %', 'Солнечное 1 января, 32 °C'],
    },
    'chiang-mai': {
      regionName: 'Чиангмай и Чианграй',
      summary:
        'Свежий пик прохладного сезона: 28 °C / 18 °C в долине и зимние 4–10 °C на Дой Интанон. В горах возможен изолированный краткий дождь, утром плотный туман на горных дорогах.',
      dayTexts: ['Свежее утро, редкий дождь в горах', 'Ясная сухая новогодняя ночь', 'Солнечный Новый год, чистый воздух'],
    },
    isaan: {
      regionName: 'Исан (Корат · Кхонкэн · Удонтхани)',
      summary:
        'После холодных ночей теплеет на +1–3 °C: бодрящее утро (14 °C в Кхонкэне, 15 °C в Корате) сменяется безоблачным сухим днём 29–31 °C — идеальная погода для поездок к родным.',
      dayTexts: ['Свежее утро (14 °C), безоблачно', 'Сухой ясный канун Нового года', 'Солнечное 1 января, 31 °C'],
    },
  },
  zh: {
    ueberregional: {
      regionName: '全国趋势（TMD）',
      summary:
        '泰国气象局12月30日预报：泰国中北部冷高压继续减弱回暖1–3 °C，风力转弱带来清晨轻雾及大曼谷地区PM2.5轻度积聚。泰国湾风浪正及时回落至1–2米，迎2027跨年好天气。',
      dayTexts: ['继续回暖（+2 °C），泰国湾风浪趋缓', '跨年天气晴好宜人', '2027元旦阳光明媚'],
    },
    bangkok: {
      regionName: '大曼谷地区',
      summary:
        '清晨温和20 °C伴轻雾，白天干燥升至32 °C（0%降水）。随着东北风减弱，曼谷西部（农肯、邦帕等区）PM2.5细颗粒物再次升至橙色预警区间。',
      dayTexts: ['清晨轻雾，PM2.5轻度积聚，32 °C', '跨年夜温暖晴朗', '元旦晴好，33 °C'],
    },
    pattaya: {
      regionName: '芭堤雅与东海岸',
      summary:
        '东海岸绝佳跨年天气：30 / 22 °C、干燥少雨（降水概率5%）且空气洁净。东北风明显放缓，格兰岛渡轮与海滩路跨年演唱会顺利开展。',
      dayTexts: ['晴朗稳定，空气优良', '跨年海滩天气极佳', '元旦明媚晴朗'],
    },
    'koh-samui': {
      regionName: '苏梅岛 · 帕岸岛 · 涛岛',
      summary:
        '岛上凉爽舒适且以干燥为主，27 / 23 °C（短雨概率15%）。泰国湾南部今日仍有1.5–2米残留涌浪，小船需保持谨慎，跨年夜海况将进一步转稳。',
      dayTexts: ['岛上干燥，残留涌浪2米', '跨年夜海面趋稳', '2027阳光开局'],
    },
    'koh-chang': {
      regionName: '象岛 · 狗骨岛 · 达叻府',
      summary:
        '干燥晴空（0%降水，30 / 22 °C）犒劳经历达叻码头长队候船的游客。东北风减弱，白沙滩与卡贝海滩等西岸海湾平静清澈。',
      dayTexts: ['晴朗无雨，风势趋缓', '跨年海滨晴空万里', '元旦清澈戏水好天气'],
    },
    phuket: {
      regionName: '普吉岛与安达曼海岸',
      summary:
        '安达曼海温暖宜人，31 / 26 °C，晴间多云，沿海偶有短时热带阵雨（概率35%）。海浪保持在1–1.5米，适宜出海观光。',
      dayTexts: ['温暖，沿海短时阵雨（35%）', '跨年宜人，降雨概率25%', '元旦阳光明媚，32 °C'],
    },
    'chiang-mai': {
      regionName: '清迈与清莱',
      summary:
        '凉季旺季清冽怡人，谷地28 / 18 °C、因他农山顶低至4–10 °C。北部山地偶有零星短雨，清晨山路有较浓谷雾。',
      dayTexts: ['早凉清澈，山地零星短雨', '跨年夜干爽晴朗', '元旦晴空，空气洁净'],
    },
    isaan: {
      regionName: '依善（呵叻 · 孔敬 · 乌隆他尼）',
      summary:
        '寒夜过后气温回升1–3 °C：清晨清凉（孔敬14 °C、呵叻15 °C），白天晴空万里干燥29–31 °C，极利返乡团聚出行。',
      dayTexts: ['清晨14 °C，晴空万里', '跨年夜清凉干爽', '元旦明媚，31 °C'],
    },
  },
  fr: {
    ueberregional: {
      regionName: 'Tendance nationale (TMD)',
      summary:
        'Bulletin TMD du 30 déc. : l’anticyclone froid faiblit encore de +1–3 °C dans le Nord et le Centre. Des vents plus calmes favorisent la brume matinale et un regain de PM2.5 à Bangkok. Dans le Golfe, la houle retombe à 1–2 m juste à temps pour la Saint-Sylvestre 2027.',
      dayTexts: ['Plus doux (+2 °C), Golfe apaisé', 'Beau temps pour le réveillon', 'Jour de l’An ensoleillé'],
    },
    bangkok: {
      regionName: 'Grand Bangkok',
      summary:
        'Matinée douce à 20 °C avec brume légère, puis journée sèche jusqu’à 32 °C (0 % de pluie). Le fléchissement du vent fait remonter les particules PM2.5 en zone orange dans l’ouest (Nong Khaem, Bang Phlat).',
      dayTexts: ['Brume matinale, pic PM2.5, 32 °C', 'Réveillon doux et dégagé', '1er janvier ensoleillé, 33 °C'],
    },
    pattaya: {
      regionName: 'Pattaya & Côte Est',
      summary:
        'Météo idéale pour le compte à rebours : 30 °C / 22 °C, ciel sec (5 % de risque de pluie) et air pur. La brise de nord-est faiblit, facilitant les traversées vers Koh Larn et les concerts de Beach Road.',
      dayTexts: ['Ensoleillé et stable, air pur', 'Météo parfaite pour le 31 déc.', 'Beau Jour de l’An ensoleillé'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Agréable et majoritairement sec à terre (27 °C / 23 °C, 15 % de risque d’averse). Une houle résiduelle de 1,5–2 m persiste aujourd’hui dans le bas du Golfe avant un net apaisement pour la nuit du 31.',
      dayTexts: ['Sec à terre, houle résiduelle 2 m', 'Mer plus calme pour le 31', 'Début 2027 sous le soleil'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Soleil et temps sec (0 % pluie, 30 °C / 22 °C) récompensent les voyageurs après les files aux embarcadères de Trat. La brise de NE s’assagit et laisse les plages ouest calmes et limpides.',
      dayTexts: ['Sec et ensoleillé, brise douce', 'Ciel clair pour le réveillon', 'Baignade idéale le 1er janvier'],
    },
    phuket: {
      regionName: 'Phuket & Côte d’Andaman',
      summary:
        'Temps chaud sur la mer d’Andaman à 31 °C / 26 °C avec belles éclaircies et 35 % de risque de brèves averses tropicales côtières. Mer modérée de 1–1,5 m pour les excursions.',
      dayTexts: ['Chaud, brève averse côtière (35 %)', 'Réveillon agréable, 25 % pluie', '1er janvier ensoleillé, 32 °C'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Pic de saison fraîche très agréable : 28 °C / 18 °C en vallée et 4–10 °C sur le Doi Inthanon. Rares averses isolées en montagne et brouillard dense tôt le matin sur les routes d’altitude.',
      dayTexts: ['Aube fraîche, averse isolée en mont.', 'Nuit du 31 claire et sèche', '1er janvier ensoleillé, air pur'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Le thermomètre remonte de +1–3 °C après les nuits froides : matinées vives (14 °C à Khon Kaen, 15 °C à Korat), suivies d’après-midis secs sans nuages à 29–31 °C pour les retours en famille.',
      dayTexts: ['Matin frais (14 °C), ciel pur', 'Réveillon sec et dégagé', '1er janvier ensoleillé, 31 °C'],
    },
  },
  es: {
    ueberregional: {
      regionName: 'Tendencia nacional (TMD)',
      summary:
        'Boletín TMD del 30 dic.: el anticiclón frío sigue debilitándose (+1–3 °C) en el norte y centro. Los vientos flojos traen bruma matinal y repunte de PM2.5 en Bangkok. En el Golfo el oleaje baja a 1–2 m justo a tiempo para Nochevieja 2027.',
      dayTexts: ['Más suave (+2 °C), cede el Golfo', 'Buen tiempo para Nochevieja', 'Año Nuevo 2027 soleado'],
    },
    bangkok: {
      regionName: 'Área Metropolitana de Bangkok',
      summary:
        'Mañana templada de 20 °C con bruma ligera y tarde seca de 32 °C (0 % lluvia). Al aflojar el viento del NE, los niveles de PM2.5 regresan a aviso naranja en el oeste capitalino (Nong Khaem, Bang Phlat).',
      dayTexts: ['Bruma matinal, repunte PM2.5, 32 °C', 'Nochevieja cálida y despejada', 'Año Nuevo soleado, 33 °C'],
    },
    pattaya: {
      regionName: 'Pattaya y Costa Este',
      summary:
        'Clima inmejorable para la cuenta atrás: 30 °C / 22 °C, cielos secos (5 % lluvia) y aire limpio. La brisa del NE amaina, facilitando los ferris a Koh Larn y los conciertos de Beach Road.',
      dayTexts: ['Soleado y estable, aire limpio', 'Tiempo ideal para el 31 dic.', 'Día de Año Nuevo soleado'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Agradable y mayormente seco en tierra con 27 °C / 23 °C (15 % chubasco). En el bajo Golfo persiste aún mar de fondo residual de 1,5–2 m antes de amainar para Nochevieja.',
      dayTexts: ['Seco en tierra, resaca de 2 m', 'Mar más calmo en Nochevieja', 'Arranque soleado de 2027'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Tiempo insular seco y soleado (0 % lluvia, 30 °C / 22 °C) que recompensa las largas colas de ferri en Trat. La brisa cede y deja las bahías occidentales en calma cristalina.',
      dayTexts: ['Seco y soleado, brisa más suave', 'Cielo despejado en Nochevieja', 'Año Nuevo ideal para la playa'],
    },
    phuket: {
      regionName: 'Phuket y Costa de Andamán',
      summary:
        'Ambiente cálido en Andamán con 31 °C / 26 °C, intervalos soleados y 35 % de probabilidad de breves chubascos costeros pasajeros. Mar cómodo de 1–1,5 m para excursiones.',
      dayTexts: ['Cálido, chubasco costero (35 %)', 'Nochevieja agradable, 25 % lluvia', 'Año Nuevo soleado, 32 °C'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai y Chiang Rai',
      summary:
        'Aire fresco de temporada alta con 28 °C / 18 °C en el valle y 4–10 °C invernales en Doi Inthanon. Posible chubasco aislado en montaña y niebla densa a primera hora en carreteras serranas.',
      dayTexts: ['Alba fresca, chubasco en montaña', 'Nochevieja seca y despejada', 'Año Nuevo soleado, aire puro'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Tras noches muy frías, las temperaturas suben +1–3 °C: mañanas frescas (14 °C en Khon Kaen, 15 °C en Korat) y tardes soleadas y secas de 29–31 °C, ideales para el regreso familiar.',
      dayTexts: ['Mañana fresca (14 °C), sin nubes', 'Nochevieja seca y despejada', 'Año Nuevo soleado, 31 °C'],
    },
  },
  it: {
    ueberregional: {
      regionName: 'Tendenza nazionale (TMD)',
      summary:
        'Bollettino TMD del 30 dic.: l’anticiclone freddo si attenua ulteriormente (+1–3 °C) su Nord e Centro. Venti più deboli favoriscono foschia mattutina e accumulo di PM2.5 a Bangkok. Nel Golfo il moto ondoso scende a 1–2 m in tempo per Capodanno 2027.',
      dayTexts: ['Più mite (+2 °C), Golfo in calo', 'Bel tempo per San Silvestro', 'Capodanno 2027 soleggiato'],
    },
    bangkok: {
      regionName: 'Area metropolitana di Bangkok',
      summary:
        'Mattina mite a 20 °C con leggera foschia, pomeriggio asciutto fino a 32 °C (0 % pioggia). Con l’attenuazione del vento, i livelli di PM2.5 tornano in fascia arancione nei quartieri occidentali (Nong Khaem, Bang Phlat).',
      dayTexts: ['Foschia, picco PM2.5, 32 °C', 'San Silvestro caldo e sereno', 'Primo dell’anno col sole, 33 °C'],
    },
    pattaya: {
      regionName: 'Pattaya e Costa Orientale',
      summary:
        'Condizioni ideali per il conto alla rovescia: 30 °C / 22 °C, clima asciutto (5 % pioggia) e aria pulita. La brezza di NE si attenua, favorendo i traghetti per Koh Larn e i concerti su Beach Road.',
      dayTexts: ['Soleggiato e stabile, aria pulita', 'Clima perfetto per il 31 dic.', 'Capodanno luminoso in spiaggia'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Clima gradevole e perlopiù asciutto a terra con 27 °C / 23 °C (15 % rischio rovesci). Nel basso Golfo persiste oggi un’onda lunga residua di 1,5–2 m prima di placarsi per la notte di San Silvestro.',
      dayTexts: ['Asciutto a terra, onda residua 2 m', 'Mare più calmo per il Countdown', 'Inizio 2027 sotto il sole'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Tempo insulare asciutto e soleggiato (0 % pioggia, 30 °C / 22 °C) che ripaga le lunghe attese ai traghetti di Trat. La brezza cala e lascia le baie occidentali limpide e calme.',
      dayTexts: ['Asciutto e soleggiato, brezza mite', 'Cielo limpido a San Silvestro', 'Capodanno ideale per il mare'],
    },
    phuket: {
      regionName: 'Phuket e Costa delle Andamane',
      summary:
        'Clima caldo sulle Andamane con 31 °C / 26 °C, ampie schiarite e 35 % di probabilità di brevi rovesci tropicali costieri. Mare gradevole su 1–1,5 m per le escursioni in barca.',
      dayTexts: ['Caldo, breve rovescio (35 %)', 'San Silvestro piacevole, 25 % pioggia', 'Capodanno soleggiato, 32 °C'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai e Chiang Rai',
      summary:
        'Aria frizzante di alta stagione con 28 °C / 18 °C a fondovalle e 4–10 °C invernali sul Doi Inthanon. Possibile isolato rovescio sui rilievi e nebbia fitta all’alba lungo le strade montane.',
      dayTexts: ['Alba fresca, isolato rovescio mont.', 'San Silvestro sereno e asciutto', 'Capodanno soleggiato, aria pura'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Dopo notti pungenti, le temperature salgono di +1–3 °C: mattine frizzanti (14 °C a Khon Kaen, 15 °C a Korat) seguite da pomeriggi tersi e asciutti tra 29 e 31 °C per i rientri in famiglia.',
      dayTexts: ['Mattino fresco (14 °C), cielo puro', 'San Silvestro asciutto e limpido', 'Capodanno soleggiato, 31 °C'],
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
  it: buildRubricWeatherForLang('it'),
};
