import type { LangCode, NewspaperEdition, RegionalWeather, RubricId } from './types';

/**
 * Verified live official weather dataset for Issue No. 19 (31 December 2026 – 2 January 2027).
 *
 * Primary sources queried on 31 Dec 2026:
 * - Thai Meteorological Department (TMD) Daily Weather Forecast & New Year Cold-Snap Outlook
 *   (issued 31 Dec 2026: warm & hazy New Year's Eve Dec 31 – Jan 1 across upper Thailand with
 *   red/orange PM2.5 smog accumulation across all 50 Bangkok districts averaging 58.6 µg/m³;
 *   Gulf swells subsiding to 1–1.5 m for midnight celebrations; sharp cold front arriving
 *   Jan 2–9 dropping temperatures by 2–4 °C across North & Isaan and bringing localized southern rain)
 * - TMD Regional Observations & 3-Day Provincial Outlook (31 Dec 2026 – 2 Jan 2027)
 */
export const VERIFIED_WEATHER_METADATA = {
  tmdWarningNumber: 'TMD 31.12.2026',
  issuedAtIso: '2026-12-31T06:00:00+07:00',
  effectiveThroughDate: '2027-01-02',
  verifiedAtIso: '2026-12-31T07:30:00+07:00',
} as const;

type FrontCity = NewspaperEdition['frontWeatherCities'][number];
type ConditionKey = FrontCity['conditionKey'];

interface BaseFrontCitySpec {
  highC: number;
  lowC: number;
  conditionKey: ConditionKey;
}

const BASE_FRONT_CITIES: readonly BaseFrontCitySpec[] = [
  { highC: 33, lowC: 22, conditionKey: 'partly-cloudy' }, // 0 Bangkok (33/22, morning mist & red/orange PM2.5 smog in all 50 districts)
  { highC: 32, lowC: 23, conditionKey: 'sun' },           // 1 Pattaya (32/23, sunny & dry, calm seas <1 m, ideal NYE)
  { highC: 31, lowC: 22, conditionKey: 'sun' },           // 2 Hua Hin (31/22, clear & mild NYE evening)
  { highC: 32, lowC: 25, conditionKey: 'partly-cloudy' }, // 3 Phuket (32/25, warm, mostly sunny, 20% brief shower, calm Andaman)
  { highC: 32, lowC: 24, conditionKey: 'partly-cloudy' }, // 4 Krabi (32/24, sunny intervals, 20% passing shower)
  { highC: 30, lowC: 24, conditionKey: 'partly-cloudy' }, // 5 Koh Samui (30/24, partly cloudy, Gulf swell subsided to 1-1.5 m; Jan 2 rain watch)
  { highC: 31, lowC: 23, conditionKey: 'sun' },           // 6 Koh Chang (31/23, dry & sunny, calm west bays)
  { highC: 31, lowC: 24, conditionKey: 'partly-cloudy' }, // 7 Hat Yai (31/24, partly cloudy, coastal showers returning Jan 2)
  { highC: 30, lowC: 17, conditionKey: 'cool-clear' },    // 8 Chiang Mai (30/17, crisp morning mist, peaks 6-14°C, -3-4°C Jan 2)
  { highC: 29, lowC: 14, conditionKey: 'cool-clear' },    // 9 Chiang Rai (29/14, valley fog at dawn, sunny, sharp chill Jan 2)
  { highC: 32, lowC: 16, conditionKey: 'cool-clear' },    // 10 Isaan (Korat) (32/16, cool sunrise, sunny dry NYE, -4°C cold snap Jan 2)
  { highC: 32, lowC: 15, conditionKey: 'cool-clear' },    // 11 Khon Kaen (32/15, cool morning, bright dry day, cold snap Jan 2)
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
    'Morgennebel & roter/oranger PM2.5-Smog (58,6 µg/m³)',
    'Sonnig & trocken, ruhige See (<1 m), top Silvester',
    'Klar & mild, idealer Jahreswechsel',
    'Warm, meist sonnig, 20 % Schauer, ruhige See',
    'Sonnige Abschnitte, 20 % kurzer Schauer',
    'Heiter, Golf-Dünung ruhig (1–1,5 m), ab 02.01. Regen',
    'Trocken & sonnig, spiegelglatte Westbuchten',
    'Heiter bis wolkig, ab 02.01. wieder Schauer',
    'Frischer Morgen mit Nebel, Gipfel 6–14 °C',
    'Talnebel am Morgen, sonnig, ab 02.01. Kältewelle',
    'Sonniges Silvester, ab 02.01. Kälteschub (−4 °C)',
    'Kühler Morgen (15 °C), ab 02.01. deutlich kälter',
  ],
  th: [
    'หมอกเช้าและฝุ่น PM2.5 สีแดง/ส้มครบ 50 เขต (58.6 µg/m³)',
    'แดดดีอากาศแห้ง ทะเลสงบ (<1 ม.) เหมาะเคาท์ดาวน์',
    'ฟ้าโปร่งอบอุ่น คืนส่งท้ายปีอากาศสบาย',
    'อบอุ่น แดดดีเป็นส่วนใหญ่ โอกาสฝน 20% ทะเลสงบ',
    'แดดสลับเมฆ โอกาสฝนผ่านสั้นๆ 20%',
    'มีเมฆบางส่วน คลื่นลดเหลือ 1–1.5 ม. ระวังฝน 2 ม.ค.',
    'แดดสวยไร้ฝน อ่าวฝั่งตะวันตกคลื่นสงบ',
    'มีเมฆเป็นส่วนมาก ฝนชายฝั่งเพิ่มตั้งแต่ 2 ม.ค.',
    'เช้าเย็นมีหมอก ยอดดอย 6–14 °C จ่อเย็นลงอีก 2 ม.ค.',
    'หมอกหุบเขายามเช้า แดดดี 2 ม.ค. หนาวลงฉับพลัน',
    'ส่งท้ายปีแดดดี เตรียมรับลมหนาว −4 °C วันที่ 2 ม.ค.',
    'เช้าเย็น 15 °C กลางวันฟ้าใส เย็นลงชัด 2 ม.ค.',
  ],
  en: [
    'Morning mist & red/orange PM2.5 smog (58.6 µg/m³)',
    'Sunny & dry, calm seas (<1 m), prime NYE',
    'Clear & mild New Year’s Eve',
    'Warm, mostly sunny, 20% shower, calm Andaman',
    'Sunny intervals, 20% passing shower',
    'Partly cloudy, 1–1.5 m Gulf swell, Jan 2 rain watch',
    'Dry & sunny, calm sheltered west bays',
    'Partly cloudy, showers increasing from Jan 2',
    'Crisp misty dawn, peaks 6–14 °C, colder Jan 2',
    'Valley fog at dawn, sunny, sharp chill Jan 2',
    'Sunny dry NYE, sharp −4 °C cold snap from Jan 2',
    'Cool 15 °C morning, bright day, cold wave Jan 2',
  ],
  ru: [
    'Утренний туман и смог PM2.5 в 50 районах (58,6 мкг/м³)',
    'Солнечно и сухо, море <1 м, идеал на 31.12',
    'Ясно и мягко в новогоднюю ночь',
    'Тепло, солнечно, 20 % шанс дождя, спокойное море',
    'Солнечные прояснения, 20 % краткий дождь',
    'Переменно, зыбь стихла (1–1,5 м), 02.01 дожди',
    'Сухо и солнечно, тихие западные бухты',
    'Переменная облачность, 02.01 усиление дождей',
    'Свежее утро с туманом, горы 6–14 °C',
    'Туман в долинах, солнечно, 02.01 похолодание',
    'Сухой Новый год, с 02.01 волна холода (−4 °C)',
    'Прохладное утро (15 °C), с 02.01 резкий холод',
  ],
  zh: [
    '晨雾叠加全城50区PM2.5红橙预警（58.6 µg/m³）',
    '晴朗干爽、浪高不足1米，绝佳跨年夜',
    '晴朗温和，跨年夜气候宜人',
    '温暖多晴，短雨概率20%，安达曼海平静',
    '晴间多云，局部偶有20%短雨',
    '多云间晴，涌浪降至1–1.5米，1月2日起防雨',
    '晴朗无雨，西岸海湾风平浪静',
    '多云间晴，1月2日起沿海阵雨增多',
    '晨间清凉伴雾，山顶6–14 °C，2日降温',
    '山谷晨雾、白天晴好，2日冷空气来袭',
    '跨年干爽晴朗，1月2日起骤降4 °C',
    '清晨15 °C凉爽，1月2日起迎来新一轮寒潮',
  ],
  fr: [
    'Brume matinale & alerte smog PM2.5 (58,6 µg/m³)',
    'Soleil et temps sec, mer calme (<1 m), idéal',
    'Ciel clair et doux pour le réveillon',
    'Chaud, beau soleil, 20 % averse, Andaman calme',
    'Belles éclaircies, 20 % brève averse',
    'Éclaircies, houle calmée (1–1,5 m), pluie le 2 janv.',
    'Sec et ensoleillé, baies ouest limpides',
    'Nuages et éclaircies, averses en hausse dès le 2',
    'Aube fraîche brumeuse, sommets 6–14 °C',
    'Brouillard en vallée, soleil, coup de froid le 2',
    'Réveillon ensoleillé, chute de −4 °C dès le 2 janv.',
    'Matin frais (15 °C), froid vif annoncé le 2 janv.',
  ],
  es: [
    'Bruma matinal y alerta smog PM2.5 (58,6 µg/m³)',
    'Soleado y seco, mar calma (<1 m), Nochevieja ideal',
    'Despejado y suave para despedir el año',
    'Cálido, mayormente soleado, 20 % lluvia, mar calma',
    'Intervalos soleados, 20 % chubasco pasajero',
    'Parcialmente nuboso, Golfo a 1–1,5 m; lluvias el 2',
    'Seco y soleado, bahías del oeste tranquilas',
    'Nubes y claros, chubascos en aumento desde el 2',
    'Alba fresca con niebla, cumbres 6–14 °C',
    'Niebla en valles, sol, golpe frío el 2 ene.',
    'Nochevieja soleada, bajón de −4 °C desde el 2 ene.',
    'Mañana fresca (15 °C), frente frío el 2 ene.',
  ],
  it: [
    'Foschia e allerta smog PM2.5 su 50 distretti (58,6 µg/m³)',
    'Soleggiato e asciutto, mare calmo (<1 m), top 31 dic.',
    'Sereno e mite per la notte di San Silvestro',
    'Caldo, prevalenza di sole, 20 % rovescio, mare calmo',
    'Ampie schiarite, 20 % breve rovescio',
    'Variabile, onda in calo (1–1,5 m), piogge dal 2 gen.',
    'Asciutto e soleggiato, baie occidentali calme',
    'Parzialmente nuvoloso, piogge in aumento dal 2 gen.',
    'Alba fresca con foschia, vette 6–14 °C',
    'Nebbia in valle, sole, brusco freddo dal 2 gen.',
    'San Silvestro soleggiato, calo di −4 °C dal 2 gen.',
    'Mattino fresco (15 °C), ondata fredda dal 2 gen.',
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
    currentC: 31,
    days: [
      { conditionKey: 'partly-cloudy', highC: 32, lowC: 15, rainPct: 5 },
      { conditionKey: 'sun', highC: 32, lowC: 16, rainPct: 10 },
      { conditionKey: 'cool-clear', highC: 28, lowC: 12, rainPct: 20 },
    ],
  },
  bangkok: {
    regionKey: 'bangkok',
    currentC: 31,
    days: [
      { conditionKey: 'partly-cloudy', highC: 33, lowC: 22, rainPct: 5 },
      { conditionKey: 'partly-cloudy', highC: 33, lowC: 22, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 30, lowC: 19, rainPct: 5 },
    ],
  },
  pattaya: {
    regionKey: 'pattaya',
    currentC: 30,
    days: [
      { conditionKey: 'sun', highC: 32, lowC: 23, rainPct: 5 },
      { conditionKey: 'sun', highC: 32, lowC: 23, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 30, lowC: 21, rainPct: 10 },
    ],
  },
  'koh-samui': {
    regionKey: 'samui',
    currentC: 29,
    days: [
      { conditionKey: 'partly-cloudy', highC: 30, lowC: 24, rainPct: 15 },
      { conditionKey: 'partly-cloudy', highC: 30, lowC: 24, rainPct: 25 },
      { conditionKey: 'rain', highC: 28, lowC: 24, rainPct: 55 },
    ],
  },
  'koh-chang': {
    regionKey: 'chang',
    currentC: 30,
    days: [
      { conditionKey: 'sun', highC: 31, lowC: 23, rainPct: 5 },
      { conditionKey: 'sun', highC: 31, lowC: 23, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 30, lowC: 21, rainPct: 10 },
    ],
  },
  phuket: {
    regionKey: 'phuket',
    currentC: 31,
    days: [
      { conditionKey: 'partly-cloudy', highC: 32, lowC: 25, rainPct: 20 },
      { conditionKey: 'sun', highC: 32, lowC: 25, rainPct: 20 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 24, rainPct: 35 },
    ],
  },
  'chiang-mai': {
    regionKey: 'chiang-mai',
    currentC: 28,
    days: [
      { conditionKey: 'cool-clear', highC: 30, lowC: 17, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 29, lowC: 16, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 26, lowC: 13, rainPct: 0 },
    ],
  },
  isaan: {
    regionKey: 'isaan',
    currentC: 30,
    days: [
      { conditionKey: 'cool-clear', highC: 32, lowC: 15, rainPct: 0 },
      { conditionKey: 'sun', highC: 31, lowC: 15, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 27, lowC: 11, rainPct: 0 },
    ],
  },
};

const DAY_LABELS: Record<LangCode, readonly [string, string, string]> = {
  de: ['Do 31.12.', 'Fr 01.01.', 'Sa 02.01.'],
  th: ['พฤ 31.12.', 'ศ 01.01.', 'ส 02.01.'],
  en: ['Thu 31.12.', 'Fri 01.01.', 'Sat 02.01.'],
  ru: ['Чт 31.12.', 'Пт 01.01.', 'Сб 02.01.'],
  zh: ['周四 31.12.', '周五 01.01.', '周六 02.01.'],
  fr: ['Jeu 31.12.', 'Ven 01.01.', 'Sam 02.01.'],
  es: ['Jue 31.12.', 'Vie 01.01.', 'Sáb 02.01.'],
  it: ['Gio 31.12.', 'Ven 01.01.', 'Sab 02.01.'],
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
        'TMD-Bericht vom 31.12.: Warmes, teils dunstiges Silvester- und Neujahrswetter im ganzen Land (PM2.5-Alarm in Bangkok), während der Seegang im Golf pünktlich zum Countdown auf 1–1,5 m abflaut. Ab dem 2. Januar fegt jedoch ein neues chinesisches Kältehoch über Nord- und Nordostthailand (−2 bis −4 °C), begleitet von frischen Regenschauern im Süden.',
      dayTexts: ['Warmes Silvester, PM2.5-Dunst', 'Sonniges Neujahr 2027', 'Kältewelle (−4 °C) & Süd-Regen'],
    },
    bangkok: {
      regionName: 'Großraum Bangkok',
      summary:
        'Silvestermorgen bei 22 °C mit Nebel und massivem Feinstaub-Alarm in allen 50 Bezirken (Stadtschnitt 58,6 µg/m³; Pathum Wan rote Zone mit 75,3 µg/m³). Tagsüber trocken bis 33 °C. Erst der auffrischende Nordostwind ab dem 2. Januar bläst den Smog spürbar fort.',
      dayTexts: ['PM2.5-Alarm (58,6 µg/m³), 33 °C', 'Warmes, dunstiges Neujahr', 'Frischer Wind, klarere Luft (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Ostküste',
      summary:
        'Bilderbuch-Silvester an der Beach Road: 32 °C / 23 °C, sonnig, trocken (5 % Regen) und spiegelruhige See unter 1 m für den Feuerwerksponton vor dem Strand und die Fähren nach Koh Larn. Ab 2. Januar bringt das neue Hoch eine angenehm frische Brise.',
      dayTexts: ['Sonnig, See <1 m, top Countdown', 'Traumhafter Neujahrstag (32 °C)', 'Frischere Brise, klar & trocken'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Pünktlich zur Silvesternacht hat sich der Golf auf 1–1,5 m beruhigt: 30 °C / 24 °C, heiter und meist trocken (15 % Schauerrisiko) für die Strandpartys in Chaweng. Ab dem 2. Januar verstärkt der Nordostmonsun jedoch wieder die lokale Schauerneigung (55 %).',
      dayTexts: ['Ruhigere See (1–1,5 m), 15 % Regen', 'Heiteres Neujahr, einzelne Schauer', 'Ab 02.01. stärkere Südschauer (55 %)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Trockener Sonnenschein bei 31 °C / 23 °C und glatte Westbuchten an White Sand und Klong Prao entschädigen für die 1,5-km-Fährschlange in Ao Thammachat. Auch der Neujahrstag bleibt wolkenarm und warm, ehe am 2. Januar eine leicht kühlere Brise weht.',
      dayTexts: ['Sonnig & trocken, ruhige Westküste', 'Klares Neujahrs-Strandwetter', 'Leicht frischere Brise, freundlich'],
    },
    phuket: {
      regionName: 'Phuket & Andamanenküste',
      summary:
        'Warmes, meist sonniges Silvester bei 32 °C / 25 °C mit nur 20 % Risiko für einen kurzen Schauer und entspannter Andamanensee (ca. 1 m). Ideale Bedingungen für die Countdowns in Old Town und Patong; ab 2. Januar leicht zunehmende Wolken.',
      dayTexts: ['Warm, meist sonnig (20 % Schauer)', 'Strahlendes Neujahr, ruhige See', 'Wechselnd bewölkt, 35 % Schauer'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Frischer Silvestermorgen mit Talnebel (17 °C in Chiang Mai, 14 °C in Chiang Rai, 6–14 °C auf den Gipfeln), tagsüber sonnige 30 °C. Achtung ab 2. Januar: TMD meldet einen kräftigen Temperatursturz um 3–4 °C mit winterlichen Nächten im Tal.',
      dayTexts: ['Morgennebel, sonniges Silvester', 'Klarer Neujahrstag (29 °C)', 'Kälteschub (−4 °C), frische 13 °C'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Kühler Sonnenaufgang (15–16 °C), gefolgt von trockenem, sonnigem Silvesterwetter bis 32 °C für die großen Countdown-Bühnen in Korat und Khon Kaen. Ab 2. Januar erreicht eine neue Kältefront den Nordosten (−4 °C, nachts 11 °C im Tal, 7 °C auf den Höhen).',
      dayTexts: ['Kühler Morgen, sonniges Silvester', 'Trockenes Neujahr (31 °C)', 'Kältewelle (−4 °C), knackig klar'],
    },
  },
  th: {
    ueberregional: {
      regionName: 'แนวโน้มทั่วประเทศ (กรมอุตุฯ)',
      summary:
        'รายงานกรมอุตุฯ 31 ธ.ค.: คืนส่งท้ายปีและวันขึ้นปีใหม่ตอนบนอุ่นขึ้นและมีหมอกควัน (กรุงเทพฯ เตือนภัยฝุ่น PM2.5 ครบ 50 เขต) ขณะที่คลื่นอ่าวไทยลดเหลือ 1–1.5 ม. แต่ตั้งแต่วันที่ 2 ม.ค. มวลอากาศเย็นกำลังแรงระลอกใหม่จะแผ่ลงมาทำให้อุณหภูมิลดฮวบ 2–4 °C พร้อมฝนเพิ่มในภาคใต้',
      dayTexts: ['ส่งท้ายปีอบอุ่น ฝุ่นสะสมตอนบน', 'วันปีใหม่ 2027 แดดดี', '2 ม.ค. หนาวลง (−4 °C) ใต้มีฝน'],
    },
    bangkok: {
      regionName: 'กรุงเทพฯ และปริมณฑล',
      summary:
        'เช้าวันสิ้นปี 22 °C มีหมอกบางและฝุ่น PM2.5 เกินมาตรฐานครบทั้ง 50 เขต (เฉลี่ย 58.6 µg/m³ เขตปทุมวันแตะสีแดง 75.3 µg/m³) กลางวันร้อนแห้ง 33 °C ต้องรอลมหนาวระลอกใหม่วันที่ 2 ม.ค. ช่วยพัดระบายฝุ่นให้คลี่คลาย',
      dayTexts: ['เตือนภัย PM2.5 (58.6 µg/m³) 33 °C', 'วันปีใหม่อุ่นและมีหมอกฝุ่น', 'ลมแรงขึ้น ฝุ่นลดลง (30 °C)'],
    },
    pattaya: {
      regionName: 'พัทยาและฝั่งตะวันออก',
      summary:
        'สภาพอากาศสมบูรณ์แบบรับคืนส่งท้ายปีริมหาดพัทยา: 32 / 23 °C แดดดีไร้ฝน (โอกาสฝน 5%) และคลื่นต่ำกว่า 1 ม. เหมาะสำหรับเรือยิงพลุกลางทะเลและเฟอร์รี่เกาะล้าน วันที่ 2 ม.ค. ลมเย็นสบายพัดเข้ามาเพิ่มความสดชื่น',
      dayTexts: ['แดดดี ทะเล <1 ม. เหมาะเคาท์ดาวน์', 'วันปีใหม่ฟ้าใส (32 °C)', 'ลมเย็นสดชื่น ฟ้าโปร่ง'],
    },
    'koh-samui': {
      regionName: 'เกาะสมุย · พะงัน · เกาะเต่า',
      summary:
        'ทะเลอ่าวไทยลดกำลังลงเหลือ 1–1.5 ม. ทันงานเคาท์ดาวน์หาดเฉวง: 30 / 24 °C มีเมฆบางส่วนและโอกาสฝนเพียง 15% แต่ตั้งแต่วันที่ 2 ม.ค. มรสุมตะวันออกเฉียงเหนือจะแรงขึ้น ทำให้ฝนกลับมาตกหนักบางแห่ง (55%)',
      dayTexts: ['คลื่นสงบขึ้น (1–1.5 ม.) ฝน 15%', 'วันปีใหม่มีแดด ฝนประปราย', '2 ม.ค. ระวังฝนตกหนักบางแห่ง (55%)'],
    },
    'koh-chang': {
      regionName: 'เกาะช้าง · เกาะกูด · ตราด',
      summary:
        'แดดสวยไร้ฝน 31 / 23 °C และทะเลฝั่งตะวันตกเรียบสงบที่หาดทรายขาวและคลองพร้าว ช่วยให้หายเหนื่อยจากคิวเฟอร์รี่ 1.5 กม. ที่อ่าวธรรมชาติ วันปีใหม่ยังคงแจ่มใส ก่อนลมเย็นอ่อนๆ มาเยือนวันที่ 2 ม.ค.',
      dayTexts: ['แดดจ้าไร้ฝน ชายฝั่งตะวันตกสงบ', 'วันปีใหม่ฟ้าใสเหมาะเล่นน้ำ', 'ลมเย็นสบาย อากาศแจ่มใส'],
    },
    phuket: {
      regionName: 'ภูเก็ตและฝั่งอันดามัน',
      summary:
        'ส่งท้ายปีอบอุ่นแดดสวย 32 / 25 °C โอกาสฝนสั้นๆ เพียง 20% ทะเลอันดามันสงบราว 1 ม. เหมาะกับเวทีเคาท์ดาวน์ย่านเมืองเก่าและป่าตอง วันที่ 2 ม.ค. เมฆเพิ่มขึ้นเล็กน้อยพร้อมฝนบางแห่ง 35%',
      dayTexts: ['อบอุ่น แดดดีเป็นส่วนใหญ่ (ฝน 20%)', 'วันปีใหม่สดใส ทะเลสงบ', 'มีเมฆมากขึ้น โอกาสฝน 35%'],
    },
    'chiang-mai': {
      regionName: 'เชียงใหม่และเชียงราย',
      summary:
        'เช้าวันสิ้นปีเย็นสบายมีหมอก (เชียงใหม่ 17 °C เชียงราย 14 °C ยอดดอย 6–14 °C) กลางวันแดดอุ่น 30 °C กรมอุตุฯ เตือนวันที่ 2 ม.ค. อากาศจะหนาวลงอีก 3–4 °C รับลมหนาวระลอกใหม่',
      dayTexts: ['หมอกเช้า คืนสิ้นปีฟ้าโปร่ง', 'วันขึ้นปีใหม่แดดสวย (29 °C)', '2 ม.ค. หนาวลง (−4 °C) เหลือ 13 °C'],
    },
    isaan: {
      regionName: 'อีสาน (โคราช · ขอนแก่น · อุดรธานี)',
      summary:
        'เช้าเย็น 15–16 °C กลางวันแดดจัดไร้ฝน 32 °C เหมาะสำหรับเวทีเคาท์ดาวน์โคราชและขอนแก่น แต่วันที่ 2 ม.ค. เตรียมรับมือมวลอากาศเย็นกำลังแรงที่ทำให้อุณหภูมิลดฮวบ −4 °C (พื้นราบ 11 °C ยอดภู 7 °C)',
      dayTexts: ['เช้าเย็น กลางวันแดดดีรับสิ้นปี', 'วันปีใหม่อากาศแห้งแจ่มใส (31 °C)', '2 ม.ค. หนาวลงฉับพลัน (−4 °C)'],
    },
  },
  en: {
    ueberregional: {
      regionName: 'National Trend (TMD)',
      summary:
        'TMD 31 Dec outlook: warm, hazy New Year’s Eve and New Year’s Day nationwide (red/orange PM2.5 smog across all 50 Bangkok districts) while Gulf swells calm to 1–1.5 m for midnight fireworks. From Jan 2, a sharp cold front drops upper Thailand temperatures by 2–4 °C alongside renewed localized southern rain.',
      dayTexts: ['Warm hazy NYE, PM2.5 smog', 'Sunny New Year’s Day 2027', 'Cold snap (−4 °C) & South rain'],
    },
    bangkok: {
      regionName: 'Greater Bangkok',
      summary:
        'Misty 22 °C NYE dawn with a citywide PM2.5 smog alert across all 50 districts (average 58.6 µg/m³; Pathum Wan hits red zone at 75.3 µg/m³). Dry 33 °C afternoon; freshening NE winds from Jan 2 finally sweep the haze away.',
      dayTexts: ['PM2.5 alert (58.6 µg/m³), 33 °C', 'Warm hazy New Year’s Day', 'Brisker wind, cleaner air (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Eastern Seaboard',
      summary:
        'Picture-perfect Countdown weather on Beach Road: 32 °C / 23 °C, sunny, dry (5% rain), and calm seas below 1 m for the offshore fireworks barge and Koh Larn ferries. A refreshing breeze arrives Jan 2.',
      dayTexts: ['Sunny, seas <1 m, prime NYE', 'Bright New Year’s Day (32 °C)', 'Fresher breeze, clear & dry'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Gulf swells have eased to 1–1.5 m just in time for Chaweng’s midnight celebrations: 30 °C / 24 °C, partly cloudy and mostly dry (15% shower risk). From Jan 2, strengthening NE winds bring back localized heavy showers (55%).',
      dayTexts: ['Calmer Gulf (1–1.5 m), 15% rain', 'Bright New Year, passing shower', 'Jan 2 rain watch (55% showers)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Dry 31 °C / 23 °C sunshine and calm western bays along White Sand and Klong Prao reward travelers who braved Ao Thammachat’s 1.5-km ferry queue. Clear beach weather holds through Jan 1 before turning slightly cooler Jan 2.',
      dayTexts: ['Dry & sunny, calm west bays', 'Clear New Year beach day', 'Slightly fresher breeze, bright'],
    },
    phuket: {
      regionName: 'Phuket & Andaman Coast',
      summary:
        'Warm, mostly sunny NYE at 32 °C / 25 °C with just a 20% chance of a brief shower and smooth 1 m Andaman seas — ideal for Old Town and Patong countdown stages. Slightly more passing clouds return Jan 2.',
      dayTexts: ['Warm, mostly sunny (20% rain)', 'Sunny New Year, calm seas', 'Partly cloudy, 35% shower risk'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Crisp misty NYE dawn (17 °C Chiang Mai, 14 °C Chiang Rai, 6–14 °C on peaks) warming to a sunny 30 °C afternoon. Pack an extra layer for Jan 2, when TMD forecasts a sharp 3–4 °C drop back into chilly valley nights.',
      dayTexts: ['Morning mist, sunny NYE', 'Crisp bright New Year (29 °C)', 'Cold snap (−4 °C), brisk 13 °C'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Cool 15–16 °C sunrise giving way to sunny, dry 32 °C NYE skies for Korat and Khon Kaen countdown stages. From Jan 2, a vigorous cold wave drops readings by up to 4 °C (11 °C in towns, 7 °C on highland ridges).',
      dayTexts: ['Cool dawn, sunny dry NYE', 'Dry bright New Year (31 °C)', 'Sharp cold snap (−4 °C), clear'],
    },
  },
  ru: {
    ueberregional: {
      regionName: 'Сводка по стране (TMD)',
      summary:
        'Прогноз TMD от 31.12: тёплая и слегка дымная новогодняя ночь по всей стране (смог PM2.5 во всех 50 районах Бангкока), волнение в заливе стихло до 1–1,5 м к салютам. Но уже с 2 января свежий холодный фронт снизит температуру на севере и в Исане на 2–4 °C и вернёт ливни на юг.',
      dayTexts: ['Тёплый Новый год, дымка PM2.5', 'Солнечное 1 января 2027', 'Волна холода (−4 °C) и дожди юга'],
    },
    bangkok: {
      regionName: 'Большой Бангкок',
      summary:
        'Утром 31 декабря 22 °C с туманом и тревогой по PM2.5 во всех 50 районах (среднее 58,6 мкг/м³, Патхумван — красная зона 75,3 мкг/м³). Днём сухо до 33 °C. Лишь усиление ветра со 2 января рассеет смог.',
      dayTexts: ['Тревога PM2.5 (58,6), 33 °C', 'Тёплый дымный Новый год', 'Свежий ветер, воздух чище (30 °C)'],
    },
    pattaya: {
      regionName: 'Паттайя и Восточное побережье',
      summary:
        'Безупречная новогодняя погода на Бич-роуд: 32 °C / 23 °C, солнечно, сухо (5 % дождя) и море спокойнее 1 м для баржи с фейерверками и паромов на Ко Лан. Со 2 января повеет свежий бриз.',
      dayTexts: ['Солнечно, море <1 м, идеал', 'Яркое 1 января (32 °C)', 'Свежий бриз, ясно и сухо'],
    },
    'koh-samui': {
      regionName: 'Самуи · Пханган · Ко Тао',
      summary:
        'Зыбь в заливе стихла до 1–1,5 м точно к празднику на Чавенге: 30 °C / 24 °C, облачно с прояснениями и лишь 15 % риска дождя. Со 2 января усиление муссона вновь принесёт локальные ливни (55 %).',
      dayTexts: ['Залив тише (1–1,5 м), дождь 15 %', 'Ясное 1 января, редкий дождь', 'Со 2.01 усиление ливней (55 %)'],
    },
    'koh-chang': {
      regionName: 'Ко Чанг · Ко Куд · Трат',
      summary:
        'Сухое солнце 31 °C / 23 °C и спокойные бухты Уайт-Сэнд и Клонг-Прао вознаградят туристов после 1,5-километровой очереди в Ао Тхаммачат. Ясная погода держится и 1 января, со 2 января чуть свежее.',
      dayTexts: ['Сухо и солнечно, тихие бухты', 'Чистый пляжный день 1 января', 'Слегка прохладный бриз, ясно'],
    },
    phuket: {
      regionName: 'Пхукет и Андаманское побережье',
      summary:
        'Тёплый, преимущественно солнечный канун Нового года (32 °C / 25 °C), лишь 20 % риска краткого дождя и ровное море около 1 м — идеально для сцен Старого города и Патонга. Со 2 января чуть больше облаков.',
      dayTexts: ['Тепло, солнечно (дождь 20 %)', 'Солнечный Новый год, штиль', 'Переменная облачность, 35 % дождь'],
    },
    'chiang-mai': {
      regionName: 'Чиангмай и Чианграй',
      summary:
        'Бодрое туманное утро 31 декабря (17 °C в Чиангмае, 14 °C в Чианграе, 6–14 °C на вершинах), днём солнечно до 30 °C. Со 2 января TMD предупреждает о резком похолодании на 3–4 °C.',
      dayTexts: ['Утренний туман, солнце 31.12', 'Свежий ясный Новый год (29 °C)', 'Похолодание (−4 °C), 13 °C утром'],
    },
    isaan: {
      regionName: 'Исан (Корат · Кхонкэн · Удонтхани)',
      summary:
        'Прохладный рассвет (15–16 °C) и сухой солнечный день 32 °C к концертам в Корате и Кхонкэне. Со 2 января новая волна холода опустит термометры на −4 °C (до 11 °C в городах и 7 °C в горах).',
      dayTexts: ['Свежее утро, солнечный 31.12', 'Сухое ясное 1 января (31 °C)', 'Резкая волна холода (−4 °C)'],
    },
  },
  zh: {
    ueberregional: {
      regionName: '全国趋势（TMD）',
      summary:
        '泰国气象局12月31日预报：跨年夜与元旦全国温暖少雨，但中北部多雾霾（曼谷50区PM2.5超标），泰国湾浪高已回落至1–1.5米。1月2日起新一股强冷空气南下，泰北与东北部骤降2–4 °C，南部局地再迎降雨。',
      dayTexts: ['跨年暖和伴轻霾', '2027元旦晴好', '2日寒潮（−4 °C）与南部降雨'],
    },
    bangkok: {
      regionName: '大曼谷地区',
      summary:
        '跨年清晨22 °C伴雾，全城50区PM2.5全面超标（均值58.6 µg/m³，巴吞旺区达75.3 µg/m³红色警戒），白天干燥33 °C。待1月2日东北风加强后，空气质量将明显改善。',
      dayTexts: ['PM2.5预警（58.6），33 °C', '元旦温暖伴轻度雾霾', '风力增强、空气转清（30 °C）'],
    },
    pattaya: {
      regionName: '芭堤雅与东海岸',
      summary:
        '海滩路绝佳跨年天气：32 / 23 °C、阳光干爽（降雨5%），近海浪高不足1米，海上烟花驳船与格兰岛渡轮畅行无阻。1月2日起迎来清爽微风。',
      dayTexts: ['晴朗、浪<1米，完美跨年', '明媚元旦（32 °C）', '清风徐来，晴朗干爽'],
    },
    'koh-samui': {
      regionName: '苏梅岛 · 帕岸岛 · 涛岛',
      summary:
        '泰国湾涌浪如期回落至1–1.5米，查汶海滩跨年派对迎来30 / 24 °C多云少雨天气（降雨概率15%）。但1月2日起东北季风再度增强，需防局地较强降雨（55%）。',
      dayTexts: ['海浪转稳（1–1.5米），雨15%', '元旦晴间多云，偶有短雨', '2日起防较强阵雨（55%）'],
    },
    'koh-chang': {
      regionName: '象岛 · 狗骨岛 · 达叻府',
      summary:
        '31 / 23 °C干爽晴天与白沙滩、孔抛湾平静海面，慰藉历经奥塔玛查码头1.5公里车龙的旅人。元旦继续晴好，1月2日微转清凉。',
      dayTexts: ['晴朗干爽，西岸风平浪静', '元旦清澈海滩好天气', '微风转凉，依然明媚'],
    },
    phuket: {
      regionName: '普吉岛与安达曼海岸',
      summary:
        '温暖多晴的跨年夜（32 / 25 °C），短时阵雨概率仅20%，安达曼海平稳约1米，极利老城区与芭东跨年盛典。1月2日起云量略增。',
      dayTexts: ['温暖多晴（降雨20%）', '元旦晴好、海面平稳', '多云间晴，阵雨概率35%'],
    },
    'chiang-mai': {
      regionName: '清迈与清莱',
      summary:
        '清晨凉爽带雾（清迈17 °C、清莱14 °C、山顶6–14 °C），午后晴暖30 °C。气象局提醒1月2日起气温将骤降3–4 °C，夜间重回深冬寒意。',
      dayTexts: ['晨雾清凉，跨年晴暖', '元旦明朗清新（29 °C）', '寒潮来袭（−4 °C），早晚13 °C'],
    },
    isaan: {
      regionName: '依善（呵叻 · 孔敬 · 乌隆他尼）',
      summary:
        '清晨15–16 °C凉爽宜人，白天晴朗干爽达32 °C，护航呵叻与孔敬跨年舞台。1月2日起强冷空气杀到，降温可达−4 °C（平地11 °C、山地7 °C）。',
      dayTexts: ['清晨凉爽，跨年晴好', '元旦干爽晴朗（31 °C）', '强冷空气骤降（−4 °C）'],
    },
  },
  fr: {
    ueberregional: {
      regionName: 'Tendance nationale (TMD)',
      summary:
        'Bulletin TMD du 31 déc. : réveillon et 1er janvier chauds et brumeux dans le pays (alerte smog PM2.5 sur les 50 districts de Bangkok), tandis que la houle du Golfe retombe à 1–1,5 m pour minuit. Dès le 2 janvier, un front froid fera chuter le mercure de 2–4 °C au Nord/Isaan avec retour des pluies au Sud.',
      dayTexts: ['Réveillon doux, smog PM2.5', '1er janvier 2027 ensoleillé', 'Coup de froid (−4 °C) & pluie Sud'],
    },
    bangkok: {
      regionName: 'Grand Bangkok',
      summary:
        'Aube brumeuse à 22 °C et alerte PM2.5 rouge/orange sur les 50 districts (moyenne 58,6 µg/m³, Pathum Wan à 75,3 µg/m³). Après-midi sec à 33 °C. Le retour du vent de NE dès le 2 janvier dissipera enfin la pollution.',
      dayTexts: ['Alerte PM2.5 (58,6), 33 °C', '1er janvier chaud et brumeux', 'Vent plus vif, air purifié (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Côte Est',
      summary:
        'Réveillon de carte postale sur Beach Road : 32 °C / 23 °C, soleil, air sec (5 % pluie) et mer calme sous 1 m pour la barge de feux d’artifice et les ferries de Koh Larn. Brise plus fraîche dès le 2 janvier.',
      dayTexts: ['Soleil, mer <1 m, réveillon idéal', 'Superbe 1er janvier (32 °C)', 'Brise fraîche, ciel limpide'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'La houle du Golfe est retombée à 1–1,5 m juste à temps pour les fêtes de Chaweng : 30 °C / 24 °C, éclaircies et 15 % de risque d’averse. Dès le 2 janvier, le regain de mousson ramène des averses locales (55 %).',
      dayTexts: ['Golfe calmé (1–1,5 m), 15 % pluie', '1er janvier clair, brève averse', 'Pluies de retour le 2 janv. (55 %)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Soleil sec (31 °C / 23 °C) et baies ouest parfaitement calmes à White Sand et Klong Prao récompensent les voyageurs patients d’Ao Thammachat. Même beau temps le 1er janvier avant une brise plus douce le 2.',
      dayTexts: ['Sec et ensoleillé, mer calme', 'Plage idéale le 1er janvier', 'Brise légèrement plus fraîche'],
    },
    phuket: {
      regionName: 'Phuket & Côte d’Andaman',
      summary:
        'Saint-Sylvestre chaude et ensoleillée à 32 °C / 25 °C, seulement 20 % de risque d’averse brève et mer d’Andaman calme (1 m) pour les scènes d’Old Town et Patong. Nuages un peu plus présents le 2 janvier.',
      dayTexts: ['Chaud, beau soleil (20 % pluie)', '1er janvier radieux, mer calme', 'Éclaircies et 35 % d’averse'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Matin frais avec brume (17 °C à Chiang Mai, 14 °C à Chiang Rai, 6–14 °C sur les sommets), 30 °C au soleil l’après-midi. Attention dès le 2 janvier : le TMD annonce une chute brutale de 3–4 °C.',
      dayTexts: ['Brume matinale, 31 ensoleillé', '1er janvier limpide (29 °C)', 'Coup de froid (−4 °C), 13 °C'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Lever du jour frais (15–16 °C), puis temps sec et ensoleillé jusqu’à 32 °C pour les scènes de Korat et Khon Kaen. Dès le 2 janvier, une nouvelle vague froide fera plonger le thermomètre de −4 °C.',
      dayTexts: ['Matin frais, réveillon sec', '1er janvier sec et clair (31 °C)', 'Vague froide (−4 °C), air vif'],
    },
  },
  es: {
    ueberregional: {
      regionName: 'Tendencia nacional (TMD)',
      summary:
        'Boletín TMD del 31 dic.: Nochevieja y Año Nuevo cálidos y algo brumosos en el país (alerta smog PM2.5 en los 50 distritos de Bangkok), mientras el Golfo baja a 1–1,5 m para medianoche. Desde el 2 de enero un frente frío desplomará 2–4 °C el norte/Isaan con lluvias renovadas en el sur.',
      dayTexts: ['Nochevieja cálida, smog PM2.5', 'Año Nuevo 2027 soleado', 'Frente frío (−4 °C) y lluvia sur'],
    },
    bangkok: {
      regionName: 'Área Metropolitana de Bangkok',
      summary:
        'Amanecer brumoso de 22 °C con alerta PM2.5 roja/naranja en los 50 distritos (media 58,6 µg/m³; Pathum Wan llega a 75,3 µg/m³). Tarde seca de 33 °C. El viento del NE desde el 2 de enero despejará el aire.',
      dayTexts: ['Alerta PM2.5 (58,6), 33 °C', 'Año Nuevo cálido y brumoso', 'Viento más vivo, aire limpio (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya y Costa Este',
      summary:
        'Nochevieja de postal en Beach Road: 32 °C / 23 °C, sol seco (5 % lluvia) y mar en calma (<1 m) para la barcaza de fuegos artificiales y los ferris a Koh Larn. El 2 de enero refresca ligeramente la brisa.',
      dayTexts: ['Sol, mar <1 m, Nochevieja ideal', 'Año Nuevo radiante (32 °C)', 'Brisa más fresca, despejado'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'El oleaje del Golfo cedió a 1–1,5 m a tiempo para las fiestas de Chaweng: 30 °C / 24 °C, claros y solo 15 % de riesgo de chubasco. Desde el 2 de enero el monzón del NE reactiva lluvias locales (55 %).',
      dayTexts: ['Golfo calmo (1–1,5 m), 15 % lluvia', 'Año Nuevo claro, chubasco breve', 'Aviso de lluvias el 2 ene. (55 %)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Sol seco de 31 °C / 23 °C y bahías occidentales lisas en White Sand y Klong Prao recompensan la cola de 1,5 km en el ferri de Ao Thammachat. Sol firme el 1 de enero antes de una brisa más fresca el día 2.',
      dayTexts: ['Seco y soleado, mar en calma', 'Playa espléndida el 1 de enero', 'Brisa algo más fresca y clara'],
    },
    phuket: {
      regionName: 'Phuket y Costa de Andamán',
      summary:
        'Nochevieja cálida y soleada con 32 °C / 25 °C, solo 20 % de probabilidad de chubasco breve y mar de Andamán calmo (1 m) para los escenarios de Old Town y Patong. Algo más de nubes el 2 de enero.',
      dayTexts: ['Cálido, sol dominante (20 % lluvia)', 'Año Nuevo soleado, mar calma', 'Parcialmente nuboso, 35 % lluvia'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai y Chiang Rai',
      summary:
        'Mañana fresca con niebla (17 °C en Chiang Mai, 14 °C en Chiang Rai, 6–14 °C en cumbres) y tarde soleada de 30 °C. Atención desde el 2 de enero: el TMD prevé un descenso brusco de 3–4 °C.',
      dayTexts: ['Niebla matinal, 31 soleado', 'Año Nuevo claro (29 °C)', 'Bajón frío (−4 °C), 13 °C al alba'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Amanecer fresco (15–16 °C) seguido de Nochevieja soleada y seca hasta 32 °C para los cuatro escenarios de Korat. Desde el 2 de enero una nueva ola fría recortará −4 °C en la región.',
      dayTexts: ['Alba fresca, Nochevieja seca', 'Año Nuevo seco y claro (31 °C)', 'Ola fría (−4 °C), cielo limpio'],
    },
  },
  it: {
    ueberregional: {
      regionName: 'Tendenza nazionale (TMD)',
      summary:
        'Bollettino TMD del 31 dic.: San Silvestro e Capodanno caldi e un po’ foschi (allerta smog PM2.5 in tutti i 50 distretti di Bangkok), con mare del Golfo calato a 1–1,5 m per mezzanotte. Dal 2 gennaio un fronte freddo taglierà 2–4 °C su Nord/Isaan riportando piogge al Sud.',
      dayTexts: ['San Silvestro caldo, smog PM2.5', 'Capodanno 2027 soleggiato', 'Ondata fredda (−4 °C) e piogge Sud'],
    },
    bangkok: {
      regionName: 'Area metropolitana di Bangkok',
      summary:
        'Alba fosca a 22 °C con allerta PM2.5 rossa/arancione in tutti i 50 distretti (media 58,6 µg/m³, Pathum Wan a 75,3 µg/m³). Pomeriggio asciutto a 33 °C. Solo il vento di NE dal 2 gennaio ripulirà l’aria.',
      dayTexts: ['Allerta PM2.5 (58,6), 33 °C', 'Capodanno caldo e fosco', 'Vento teso, aria più pulita (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya e Costa Orientale',
      summary:
        'San Silvestro da cartolina su Beach Road: 32 °C / 23 °C, sole asciutto (5 % pioggia) e mare sotto 1 m per la chiatta dei fuochi e i traghetti per Koh Larn. Dal 2 gennaio brezza più frizzante.',
      dayTexts: ['Sole, mare <1 m, top 31 dic.', 'Capodanno splendente (32 °C)', 'Brezza più fresca, sereno'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Il moto ondoso nel Golfo è sceso a 1–1,5 m in tempo per le feste di Chaweng: 30 °C / 24 °C, schiarite e solo 15 % di rischio rovesci. Dal 2 gennaio il monsone di NE riporta piogge locali (55 %).',
      dayTexts: ['Golfo più calmo (1–1,5 m), 15 %', 'Capodanno sereno, breve rovescio', 'Allerta piogge dal 2 gen. (55 %)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Sole asciutto a 31 °C / 23 °C e baie occidentali calme a White Sand e Klong Prao ripagano la coda di 1,5 km ai traghetti di Ao Thammachat. Bel tempo stabile anche l’1 gennaio prima di una brezza più mite il 2.',
      dayTexts: ['Asciutto e soleggiato, mare calmo', 'Capodanno perfetto in spiaggia', 'Brezza un po’ più fresca, limpido'],
    },
    phuket: {
      regionName: 'Phuket e Costa delle Andamane',
      summary:
        'San Silvestro caldo e soleggiato a 32 °C / 25 °C con solo 20 % di rischio breve rovescio e mare delle Andamane calmo (1 m) per i palchi di Old Town e Patong. Nuvole in lieve aumento il 2 gennaio.',
      dayTexts: ['Caldo, tanto sole (20 % pioggia)', 'Capodanno radioso, mare calmo', 'Variabile, 35 % rischio rovescio'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai e Chiang Rai',
      summary:
        'Mattino fresco con foschia (17 °C a Chiang Mai, 14 °C a Chiang Rai, 6–14 °C sulle vette) e pomeriggio soleggiato a 30 °C. Dal 2 gennaio il TMD prevede un brusco calo termico di 3–4 °C.',
      dayTexts: ['Foschia mattutina, 31 soleggiato', 'Capodanno terso (29 °C)', 'Ondata fredda (−4 °C), 13 °C'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Alba fresca (15–16 °C), seguita da un 31 dicembre asciutto e soleggiato fino a 32 °C per i palchi di Korat e Khon Kaen. Dal 2 gennaio una nuova ondata fredda taglierà fino a −4 °C.',
      dayTexts: ['Alba fresca, 31 dic. asciutto', 'Capodanno limpido (31 °C)', 'Ondata fredda (−4 °C), terso'],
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
