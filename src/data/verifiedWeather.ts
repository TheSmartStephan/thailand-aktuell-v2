import type { LangCode, NewspaperEdition, RegionalWeather, RubricId } from './types';

/**
 * Verified live official weather dataset for Issue No. 17 (29–31 December 2026).
 *
 * Primary sources queried on 29 Dec 2026:
 * - Thai Meteorological Department (TMD) Daily Weather Forecast & Gulf Marine Advisory
 *   (issued 29 Dec 2026: cold high-pressure cell weakening by +1–3 °C with morning light fog
 *   across upper Thailand; strong NE monsoon persisting in the Gulf with 2–3 m waves, >3 m in
 *   thundershowers, small boats ashore through Tuesday 29 Dec; easing from Wed 30 Dec)
 * - TMD Regional Observations & 3-Day Provincial Outlook (29–31 Dec 2026)
 */
export const VERIFIED_WEATHER_METADATA = {
  tmdWarningNumber: 'TMD 29.12.2026',
  issuedAtIso: '2026-12-29T06:00:00+07:00',
  effectiveThroughDate: '2026-12-31',
  verifiedAtIso: '2026-12-29T08:30:00+07:00',
} as const;

type FrontCity = NewspaperEdition['frontWeatherCities'][number];
type ConditionKey = FrontCity['conditionKey'];

interface BaseFrontCitySpec {
  highC: number;
  lowC: number;
  conditionKey: ConditionKey;
}

const BASE_FRONT_CITIES: readonly BaseFrontCitySpec[] = [
  { highC: 31, lowC: 19, conditionKey: 'cool-clear' },    // 0 Bangkok (31/19, morning light fog, dry)
  { highC: 31, lowC: 20, conditionKey: 'cool-clear' },    // 1 Pattaya (31/20, NE 20-35 km/h, coastal 1-2 m)
  { highC: 30, lowC: 20, conditionKey: 'cool-clear' },    // 2 Hua Hin (30/20, clear & dry, fresh breeze)
  { highC: 33, lowC: 25, conditionKey: 'partly-cloudy' }, // 3 Phuket (33/25, Andaman 1-2 m, 15% shower)
  { highC: 32, lowC: 24, conditionKey: 'partly-cloudy' }, // 4 Krabi (32/24, isolated shower)
  { highC: 30, lowC: 24, conditionKey: 'partly-cloudy' }, // 5 Koh Samui (30/24, Gulf 2-3 m+, small boats ashore)
  { highC: 30, lowC: 21, conditionKey: 'partly-cloudy' }, // 6 Koh Chang (30/21, dry, NE 20-35 km/h)
  { highC: 31, lowC: 24, conditionKey: 'rain' },          // 7 Hat Yai (31/24, scattered showers, gusty)
  { highC: 31, lowC: 15, conditionKey: 'cool-clear' },    // 8 Chiang Mai (31/15, morning light fog, peaks 4-12°C)
  { highC: 29, lowC: 13, conditionKey: 'cool-clear' },    // 9 Chiang Rai (29/13, crisp dawn, valley fog)
  { highC: 28, lowC: 13, conditionKey: 'cool-clear' },    // 10 Isaan (Korat) (28/13, +1-3°C warming, dry)
  { highC: 28, lowC: 11, conditionKey: 'cool-clear' },    // 11 Khon Kaen (28/11, cold dawn, peaks 5-14°C)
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
    'Morgennebel, tagsüber sonnig & mild',
    'Sonnig, NO 20–35 km/h, Golf 1–2 m',
    'Klar & trocken, frische Küstenbrise',
    'Warm, locker bewölkt, See 1–2 m',
    'Warm, Wolken, kurzer Einzelschauer',
    'Meist trocken, Golf 2–3 m+ (Warnung)',
    'Trocken (0 %), NO-Brise 20–35 km/h',
    'Windig, vereinzelte Schauer',
    'Morgennebel, klar, Gipfel 4–12 °C',
    'Kühler Morgen, Nebel im Tal',
    'Trocken & klar, +1–3 °C milder',
    'Kalt am Morgen (11 °C), Gipfel 5–14 °C',
  ],
  th: [
    'หมอกบางยามเช้า แดดดี อากาศเริ่มอุ่น',
    'แดดดี ลม ตอ.เฉียงเหนือ 20–35 กม./ชม.',
    'ฟ้าโปร่ง อากาศแห้ง ลมชายฝั่งเย็น',
    'อบอุ่น มีเมฆบางส่วน คลื่นอันดามัน 1–2 ม.',
    'อบอุ่น มีเมฆ ฝนฟ้าคะนองบางแห่ง',
    'บนเกาะส่วนใหญ่แห้ง คลื่นอ่าวไทย 2–3 ม.+',
    'แห้งไร้ฝน ลม ตอ.เฉียงเหนือ 20–35 กม./ชม.',
    'ลมแรง มีฝนฟ้าคะนองเป็นแห่งๆ',
    'หมอกบางยามเช้า ยอดดอย 4–12 °C',
    'เช้าหนาว มีหมอกบางในหุบเขา',
    'ฟ้าโปร่งแห้ง อุณหภูมิสูงขึ้น 1–3 °C',
    'เช้าหนาว (11 °C) ยอดภู 5–14 °C',
  ],
  en: [
    'Light morning fog, bright & mild',
    'Sunny, NE 20–35 km/h, coastal 1–2 m',
    'Clear & dry, brisk coastal breeze',
    'Warm, scattered clouds, sea 1–2 m',
    'Warm, clouds, isolated shower',
    'Mostly dry ashore, Gulf 2–3 m+ alert',
    'Dry (0%), NE breeze 20–35 km/h',
    'Breezy with scattered showers',
    'Morning fog, clear, peaks 4–12 °C',
    'Crisp dawn, light valley mist',
    'Dry & clear, +1–3 °C warming',
    'Cold dawn (11 °C), peaks 5–14 °C',
  ],
  ru: [
    'Утренний туман, днём ясно и мягко',
    'Солнечно, СВ 20–35 км/ч, волны 1–2 м',
    'Ясно и сухо, свежий бриз',
    'Тепло, переменно, Андаман 1–2 м',
    'Тепло, облачно, местами дождь',
    'Сухо на суше, залив 2–3 м+ (шторм)',
    'Сухо (0 %), бриз СВ 20–35 км/ч',
    'Ветрено, местами ливни',
    'Утренний туман, ясно, горы 4–12 °C',
    'Свежий рассвет, дымка в долине',
    'Ясно и сухо, теплее на 1–3 °C',
    'Холодное утро (11 °C), горы 5–14 °C',
  ],
  zh: [
    '清晨轻雾，白天晴朗渐暖',
    '晴朗，东北风20–35公里/小时，浪1–2米',
    '晴朗干爽，海风清凉',
    '温暖多云，安达曼海浪1–2米',
    '温暖多云，局部短时阵雨',
    '岛上多云干燥，泰国湾浪2–3米以上',
    '干燥无雨，东北风20–35公里/小时',
    '风大伴分散性阵雨',
    '清晨轻雾晴朗，山顶4–12 °C',
    '清晨寒凉，山谷有轻雾',
    '晴朗干燥，升温1–3 °C',
    '清晨寒冷（11 °C），山地5–14 °C',
  ],
  fr: [
    'Brouillard matinal, doux et ensoleillé',
    'Soleil, NE 20–35 km/h, houle 1–2 m',
    'Clair et sec, brise côtière fraîche',
    'Chaud, éclaircies, mer 1–2 m',
    'Chaud, nuages, averse isolée',
    'Sec à terre, Golfe 2–3 m+ (alerte)',
    'Sec (0 %), brise NE 20–35 km/h',
    'Venteux, averses éparses',
    'Brume matinale, clair, pics 4–12 °C',
    'Aube vive, léger brouillard',
    'Sec et clair, radoucissement +1–3 °C',
    'Matin froid (11 °C), sommets 5–14 °C',
  ],
  es: [
    'Niebla matinal, tarde soleada y suave',
    'Sol, NE 20–35 km/h, oleaje 1–2 m',
    'Despejado y seco, brisa fresca',
    'Cálido, nubes y claros, mar 1–2 m',
    'Cálido, nuboso, chubasco aislado',
    'Seco en tierra, Golfo 2–3 m+ (alerta)',
    'Seco (0 %), brisa NE 20–35 km/h',
    'Ventoso con chubascos dispersos',
    'Niebla matinal, claro, cimas 4–12 °C',
    'Amanecer frío, bruma en valle',
    'Seco y claro, sube 1–3 °C',
    'Mañana fría (11 °C), cumbres 5–14 °C',
  ],
  it: [
    'Nebbia mattutina, soleggiato e mite',
    'Sole, NE 20–35 km/h, mare 1–2 m',
    'Sereno e asciutto, brezza fresca',
    'Caldo, nuvole sparse, mare 1–2 m',
    'Caldo, nubi, breve rovescio isolato',
    'Asciutto a terra, Golfo 2–3 m+ (allerta)',
    'Asciutto (0 %), brezza NE 20–35 km/h',
    'Ventoso con rovesci sparsi',
    'Nebbia al mattino, vette 4–12 °C',
    'Alba fresca, nebbia nelle valli',
    'Asciutto e sereno, +1–3 °C più mite',
    'Mattino freddo (11 °C), rilievi 5–14 °C',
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
    currentC: 28,
    days: [
      { conditionKey: 'cool-clear', highC: 29, lowC: 11, rainPct: 5 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 13, rainPct: 5 },
      { conditionKey: 'sun', highC: 32, lowC: 14, rainPct: 5 },
    ],
  },
  bangkok: {
    regionKey: 'bangkok',
    currentC: 29,
    days: [
      { conditionKey: 'cool-clear', highC: 31, lowC: 19, rainPct: 0 },
      { conditionKey: 'partly-cloudy', highC: 32, lowC: 20, rainPct: 0 },
      { conditionKey: 'sun', highC: 33, lowC: 21, rainPct: 5 },
    ],
  },
  pattaya: {
    regionKey: 'pattaya',
    currentC: 29,
    days: [
      { conditionKey: 'cool-clear', highC: 31, lowC: 20, rainPct: 0 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 21, rainPct: 0 },
      { conditionKey: 'sun', highC: 32, lowC: 21, rainPct: 5 },
    ],
  },
  'koh-samui': {
    regionKey: 'samui',
    currentC: 29,
    days: [
      { conditionKey: 'partly-cloudy', highC: 30, lowC: 24, rainPct: 15 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 24, rainPct: 10 },
      { conditionKey: 'sun', highC: 31, lowC: 25, rainPct: 10 },
    ],
  },
  'koh-chang': {
    regionKey: 'chang',
    currentC: 29,
    days: [
      { conditionKey: 'partly-cloudy', highC: 30, lowC: 21, rainPct: 0 },
      { conditionKey: 'sun', highC: 31, lowC: 22, rainPct: 0 },
      { conditionKey: 'sun', highC: 31, lowC: 22, rainPct: 5 },
    ],
  },
  phuket: {
    regionKey: 'phuket',
    currentC: 31,
    days: [
      { conditionKey: 'partly-cloudy', highC: 33, lowC: 25, rainPct: 15 },
      { conditionKey: 'partly-cloudy', highC: 33, lowC: 25, rainPct: 15 },
      { conditionKey: 'sun', highC: 34, lowC: 25, rainPct: 10 },
    ],
  },
  'chiang-mai': {
    regionKey: 'chiang-mai',
    currentC: 27,
    days: [
      { conditionKey: 'cool-clear', highC: 31, lowC: 15, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 31, lowC: 16, rainPct: 0 },
      { conditionKey: 'sun', highC: 32, lowC: 16, rainPct: 0 },
    ],
  },
  isaan: {
    regionKey: 'isaan',
    currentC: 26,
    days: [
      { conditionKey: 'cool-clear', highC: 28, lowC: 11, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 30, lowC: 13, rainPct: 0 },
      { conditionKey: 'sun', highC: 31, lowC: 14, rainPct: 0 },
    ],
  },
};

const DAY_LABELS: Record<LangCode, readonly [string, string, string]> = {
  de: ['Di 29.12.', 'Mi 30.12.', 'Do 31.12.'],
  th: ['อ 29.12.', 'พ 30.12.', 'พฤ 31.12.'],
  en: ['Tue 29.12.', 'Wed 30.12.', 'Thu 31.12.'],
  ru: ['Вт 29.12.', 'Ср 30.12.', 'Чт 31.12.'],
  zh: ['周二 29.12.', '周三 30.12.', '周四 31.12.'],
  fr: ['Mar 29.12.', 'Mer 30.12.', 'Jeu 31.12.'],
  es: ['Mar 29.12.', 'Mié 30.12.', 'Jue 31.12.'],
  it: ['Mar 29.12.', 'Mer 30.12.', 'Gio 31.12.'],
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
        'TMD-Bericht vom 29.12.: Das Kältehoch aus China schwächt sich leicht ab (+1–3 °C mit leichtem Morgennebel in Nord- und Zentralthailand; Gipfel weiter 4–14 °C). Im Golf von Thailand bleibt der Nordostmonsun heute noch stark mit 2–3 m Wellen (über 3 m in Gewitterböen) – Kleinboote bleiben bis Dienstagabend an Land, ab Mittwoch beruhigt sich die See rechtzeitig zu Silvester.',
      dayTexts: ['Morgennebel, Golf 2–3 m+', 'Milder (+2 °C), See ruhiger', 'Freundliches Silvesterwetter'],
    },
    bangkok: {
      regionName: 'Großraum Bangkok',
      summary:
        'Kühler, trockener Morgen bei 19 °C und stellenweise leichtem Morgennebel, tagsüber sonnig bis 31 °C (0 % Regen). Weil der Nordostwind abflaut, steigen bis Silvester die Nachmittagswerte auf 32–33 °C und die Feinstaub-Werte schwanken lokal leicht.',
      dayTexts: ['Morgennebel, tagsüber 31 °C', 'Trocken & freundlich, 32 °C', 'Warmes Silvester, klarer Abend'],
    },
    pattaya: {
      regionName: 'Pattaya & Ostküste',
      summary:
        'Sonniger Start in den „Pattaya Countdown 2027“ bei 31 °C / 20 °C und 0 % Regen. Frischer Nordostwind mit 20–35 km/h sorgt draußen für 1–2 m Wellen – große Koh-Larn-Fähren laufen regulär, Kleinboote beachten heute noch den Golf-Hinweis.',
      dayTexts: ['Sonnig, NO 20–35 km/h', 'Freundlich, Wind lässt nach', 'Perfektes Silvester-Strandwetter'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Auf den Inseln bleibt es bei 30 °C / 24 °C überwiegend trocken (15 % Schauerrisiko). Im offenen Golf erzeugt der Nordostmonsun heute jedoch weiter 2–3 m Wellen (über 3 m in Gewitterböen) samt auflandiger Brandung; ab Mittwoch deutliche Entspannung.',
      dayTexts: ['Meist trocken, Golf 2–3 m+', 'Wellen flauen ab, heiter', 'Ruhigere See zum Jahreswechsel'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Trockenes Inselwetter (0 % Regen, 30 °C / 21 °C) begleitet den Neujahrs-Ansturm an den Piers von Trat. Frische Nordostbrise (20–35 km/h) hält die Weststrände wie White Sand Beach und Kai Bae gut geschützt und klar.',
      dayTexts: ['Trocken, NO 20–35 km/h', 'Sonnig, Brise beruhigt sich', 'Traumhaftes Silvester auf See'],
    },
    phuket: {
      regionName: 'Phuket & Andamanenküste',
      summary:
        'Warmes Hochsaison-Wetter an der Andamanensee bei 33 °C / 25 °C, lockerer Bewölkung und nur 15 % Risiko für kurze Einzelschauer (vor allem Richtung Krabi/Trang). Wellen bleiben mit 1–2 m gut beherrschbar.',
      dayTexts: ['Warm, locker bewölkt, 1–2 m', 'Freundlich, kurzes Schauerrisiko', 'Sonniges Silvester, ruhige See'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Kühler Morgen mit leichtem Talnebel (15 °C in Chiang Mai, 13 °C in Chiang Rai, 4–12 °C auf den Gipfeln), tagsüber sonnig und spürbar milder bei 31 °C (+1–3 °C). Klare, smogfreie Luft für den „Glow Countdown“.',
      dayTexts: ['Morgennebel, klar, 31 °C', 'Frischer Morgen, viel Sonne', 'Klare, trockene Silvesternacht'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Nach frostigen Nächten kündigt das TMD +1–3 °C Milderung an: Morgens noch knackig kalt (11 °C in Khon Kaen, 13 °C in Korat, 5–14 °C auf den Höhen), tagsüber wolkenlos und trocken bei 28–31 °C. Weiterhin erhöhte Trockenheits-Brandgefahr.',
      dayTexts: ['Kalt am Morgen, trocken & klar', 'Milder (+2 °C), wolkenlos', 'Trockenes, klares Silvester'],
    },
  },
  th: {
    ueberregional: {
      regionName: 'แนวโน้มทั่วประเทศ (กรมอุตุฯ)',
      summary:
        'รายงานกรมอุตุฯ 29 ธ.ค.: มวลอากาศเย็นจากจีนเริ่มอ่อนกำลังลง อุณหภูมิไทยตอนบนสูงขึ้น 1–3 °C มีหมอกบางยามเช้า (ยอดดอยและยอดภูยังหนาว 4–14 °C) ส่วนอ่าวไทยมรสุมยังแรง คลื่น 2–3 ม. (ฝนฟ้าคะนองสูงกว่า 3 ม.) เรือเล็กงดออกจากฝั่งถึงคืนวันอังคาร ก่อนเริ่มสงบตั้งแต่วันพุธ',
      dayTexts: ['หมอกบางเช้า อ่าวไทยคลื่น 2–3 ม.+', 'อุ่นขึ้น (+2 °C) คลื่นเริ่มเบา', 'อากาศดีรับคืนส่งท้ายปีเก่า'],
    },
    bangkok: {
      regionName: 'กรุงเทพฯ และปริมณฑล',
      summary:
        'เช้าอากาศเย็นสบาย 19 °C มีหมอกบางบางพื้นที่ กลางวันแดดดีสูงสุด 31 °C ไร้ฝน (0%) เมื่อลมตะวันออกเฉียงเหนือเริ่มอ่อนลง ช่วงสิ้นปีอุณหภูมิจะแตะ 32–33 °C และควรติดตามค่าฝุ่น PM2.5 เป็นระยะ',
      dayTexts: ['หมอกบางยามเช้า กลางวัน 31 °C', 'แดดดีอากาศแห้ง 32 °C', 'คืนเคาท์ดาวน์ฟ้าโปร่ง อบอุ่น'],
    },
    pattaya: {
      regionName: 'พัทยาและฝั่งตะวันออก',
      summary:
        'เปิดฉากงาน “Pattaya Countdown 2027” ท่ามกลางแดดสวย 31 / 20 °C ฝน 0% ลมตะวันออกเฉียงเหนือ 20–35 กม./ชม. คลื่นชายฝั่ง 1–2 ม. เรือเฟอร์รี่ใหญ่ไปเกาะล้านวิ่งปกติ แต่เรือเล็กยังต้องระวังคลื่นในอ่าวไทยวันนี้',
      dayTexts: ['แดดดี ลม ตอ.เฉียงเหนือ 20–35 กม./ชม.', 'ฟ้าโปร่ง ลมเริ่มเบาลง', 'อากาศเหมาะฉลองปีใหม่ริมหาด'],
    },
    'koh-samui': {
      regionName: 'เกาะสมุย · พะงัน · เกาะเต่า',
      summary:
        'บนเกาะส่วนใหญ่แห้งและอบอุ่น 30 / 24 °C (โอกาสฝน 15%) แต่มรสุมตะวันออกเฉียงเหนือในอ่าวไทยวันนี้ยังทำให้คลื่นสูง 2–3 ม. และมากกว่า 3 ม. บริเวณฝนฟ้าคะนอง เรือเล็กงดออกจากฝั่งก่อนคลื่นลดลงวันพุธ',
      dayTexts: ['บนเกาะแห้ง คลื่นอ่าวไทย 2–3 ม.+', 'คลื่นเริ่มลดลง มีแดดสลับเมฆ', 'ทะเลสงบขึ้นรับคืนปีใหม่'],
    },
    'koh-chang': {
      regionName: 'เกาะช้าง · เกาะกูด · ตราด',
      summary:
        'อากาศแห้งไร้ฝน (0%, 30 / 21 °C) รองรับคลื่นนักท่องเที่ยวที่ท่าเรือตราด ลมตะวันออกเฉียงเหนือ 20–35 กม./ชม. ชายหาดฝั่งตะวันตกอย่างหาดทรายขาวและไก่แบ้ยังคงสงบและน้ำใส',
      dayTexts: ['แห้งไร้ฝน ลม 20–35 กม./ชม.', 'แดดสวย ลมเริ่มอ่อนลง', 'ฟ้าใสเหมาะฉลองปีใหม่บนเกาะ'],
    },
    phuket: {
      regionName: 'ภูเก็ตและฝั่งอันดามัน',
      summary:
        'อากาศอบอุ่นรับไฮซีซัน 33 / 25 °C มีเมฆบางส่วน โอกาสฝนเพียง 15% (ส่วนใหญ่แถวกระบี่–ตรัง) คลื่นทะเลอันดามัน 1–2 ม. เหมาะแก่การท่องเที่ยวและงานส่งท้ายปีเก่า',
      dayTexts: ['อบอุ่น เมฆบางส่วน คลื่น 1–2 ม.', 'อากาศดี โอกาสฝนเล็กน้อย', 'แดดสวยรับคืนเคาท์ดาวน์'],
    },
    'chiang-mai': {
      regionName: 'เชียงใหม่และเชียงราย',
      summary:
        'เช้าอากาศเย็นมีหมอกบาง (เชียงใหม่ 15 °C เชียงราย 13 °C ยอดดอย 4–12 °C) กลางวันแดดจ้าและอุ่นขึ้นเป็น 31 °C (+1–3 °C) อากาศปลอดโปร่งไร้หมอกควันรับงาน “Glow Countdown”',
      dayTexts: ['หมอกบางเช้า ฟ้าใส 31 °C', 'เช้าเย็น แดดสวยทั้งวัน', 'คืนสิ้นปีฟ้าโปร่งอากาศแห้ง'],
    },
    isaan: {
      regionName: 'อีสาน (โคราช · ขอนแก่น · อุดรธานี)',
      summary:
        'หลังอากาศหนาวจัด กรมอุตุฯ คาดอุ่นขึ้น 1–3 °C: เช้ายังหนาว (ขอนแก่น 11 °C โคราช 13 °C ยอดภู 5–14 °C) กลางวันแดดแรงและแห้ง 28–31 °C ยังคงเตือนระวังอัคคีภัยจากอากาศแห้ง',
      dayTexts: ['เช้าหนาว ฟ้าใสไร้ฝน', 'อุ่นขึ้น (+2 °C) ท้องฟ้าโปร่ง', 'คืนส่งท้ายปีอากาศแห้งเย็นสบาย'],
    },
  },
  en: {
    ueberregional: {
      regionName: 'National Trend (TMD)',
      summary:
        'TMD 29 Dec outlook: the Chinese cold high-pressure cell is easing (+1–3 °C warming with light morning fog across upper Thailand; peaks still 4–14 °C). Strong NE monsoon keeps Gulf waves at 2–3 m (>3 m in thundershowers) with small boats ashore through Tuesday; seas calm from Wednesday in time for New Year’s Eve.',
      dayTexts: ['Morning fog, Gulf 2–3 m+', 'Milder (+2 °C), seas easing', 'Fine New Year’s Eve weather'],
    },
    bangkok: {
      regionName: 'Greater Bangkok',
      summary:
        'Crisp, dry 19 °C morning with patchy light mist, warming to a sunny 31 °C (0% rain). As NE winds ease into New Year’s Eve, afternoon highs climb to 32–33 °C with localized PM2.5 fluctuations.',
      dayTexts: ['Light dawn fog, sunny 31 °C', 'Dry & bright, 32 °C', 'Warm clear New Year’s Eve'],
    },
    pattaya: {
      regionName: 'Pattaya & Eastern Seaboard',
      summary:
        'Sunny kickoff for “Pattaya Countdown 2027” at 31 °C / 20 °C and 0% rain. NE winds of 20–35 km/h kick up 1–2 m coastal waves; large Koh Larn ferries run normally while small boats observe Gulf caution today.',
      dayTexts: ['Sunny, NE 20–35 km/h', 'Bright, wind gradually easing', 'Ideal beach weather for NYE'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Mostly dry ashore at 30 °C / 24 °C (15% shower chance). Across the open Gulf, however, the NE monsoon maintains 2–3 m waves (>3 m in thundershowers) and inshore surges today before easing noticeably from Wednesday.',
      dayTexts: ['Mostly dry, Gulf 2–3 m+', 'Swell easing, brighter skies', 'Calmer seas for NYE'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Dry island weather (0% rain, 30 °C / 21 °C) greets the New Year ferry rush in Trat. A steady 20–35 km/h NE breeze leaves western beaches like White Sand Beach and Kai Bae sheltered and clear.',
      dayTexts: ['Dry, NE 20–35 km/h', 'Sunny, breeze calming down', 'Clear skies for New Year’s Eve'],
    },
    phuket: {
      regionName: 'Phuket & Andaman Coast',
      summary:
        'Warm peak-season Andaman weather at 33 °C / 25 °C with scattered clouds and just a 15% isolated shower chance (mostly toward Krabi/Trang). Waves hold at a manageable 1–2 m.',
      dayTexts: ['Warm, scattered clouds, 1–2 m', 'Fair skies, brief shower risk', 'Sunny NYE, calmer sea'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Cool morning with light valley mist (15 °C in Chiang Mai, 13 °C in Chiang Rai, 4–12 °C on northern peaks), warming under clear sun to 31 °C (+1–3 °C). Crisp, smog-free air for “Glow Countdown”.',
      dayTexts: ['Morning mist, clear 31 °C', 'Crisp dawn, bright sunshine', 'Clear dry New Year’s Eve'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Following biting winter nights, TMD expects +1–3 °C warming: mornings stay cold (11 °C in Khon Kaen, 13 °C in Korat, 5–14 °C on peaks), followed by cloudless dry afternoons at 28–31 °C. Dry-air fire caution remains.',
      dayTexts: ['Cold dawn, dry & clear', 'Milder (+2 °C), cloudless', 'Crisp dry New Year’s Eve'],
    },
  },
  ru: {
    ueberregional: {
      regionName: 'Сводка по стране (TMD)',
      summary:
        'Прогноз TMD от 29.12: антициклон из Китая начинает слабеть (потепление на +1–3 °C и утренний туман на севере и в центре; на вершинах 4–14 °C). В Сиамском заливе муссон ещё удерживает волны 2–3 м (до 3 м+ при грозе), малые суда на берегу до вечера вторника; со среды море успокоится к Новому году.',
      dayTexts: ['Утренний туман, залив 2–3 м+', 'Теплее (+2 °C), море тише', 'Хорошая погода на Новый год'],
    },
    bangkok: {
      regionName: 'Большой Бангкок',
      summary:
        'Прохладное сухое утро при 19 °C и местами лёгкий туман, днём солнечно до 31 °C (0 % осадков). По мере ослабления ветра к 31 декабря потеплеет до 32–33 °C, возможны локальные колебания PM2.5.',
      dayTexts: ['Лёгкий туман, днём 31 °C', 'Сухо и ясно, 32 °C', 'Тёплый ясный канун Нового года'],
    },
    pattaya: {
      regionName: 'Паттайя и Восточное побережье',
      summary:
        'Солнечный старт фестиваля «Pattaya Countdown 2027»: 31 °C / 20 °C и 0 % дождя. Северо-восточный ветер 20–35 км/ч поднимает прибрежные волны 1–2 м; крупные паромы на Ко Лан ходят по графику, малые суда соблюдают осторожность.',
      dayTexts: ['Солнечно, СВ 20–35 км/ч', 'Ясно, ветер ослабевает', 'Отличная пляжная погода 31.12'],
    },
    'koh-samui': {
      regionName: 'Самуи · Пханган · Ко Тао',
      summary:
        'На суше преимущественно сухо при 30 °C / 24 °C (вероятность дождя 15 %). В открытом заливе северо-восточный муссон сегодня ещё гонит волны 2–3 м (свыше 3 м в грозовых порывах); со среды заметное ослабление.',
      dayTexts: ['Сухо на острове, залив 2–3 м+', 'Волны спадают, прояснения', 'Спокойнее к новогодней ночи'],
    },
    'koh-chang': {
      regionName: 'Ко Чанг · Ко Куд · Трат',
      summary:
        'Сухая островная погода (0 % осадков, 30 °C / 21 °C) сопровождает предновогодний наплыв на паромы в Трате. Свежий СВ бриз 20–35 км/ч оставляет западные пляжи защищёнными и прозрачными.',
      dayTexts: ['Сухо, СВ 20–35 км/ч', 'Солнечно, бриз стихает', 'Ясное новогоднее небо'],
    },
    phuket: {
      regionName: 'Пхукет и Андаманское побережье',
      summary:
        'Тёплая погода высокого сезона на Андамане: 33 °C / 25 °C, переменная облачность и лишь 15 % риск краткого дождя (главным образом у Краби/Транга). Волны умеренные — 1–2 м.',
      dayTexts: ['Тепло, переменно, 1–2 м', 'Ясно, слабый риск дождя', 'Солнечный канун Нового года'],
    },
    'chiang-mai': {
      regionName: 'Чиангмай и Чианграй',
      summary:
        'Прохладное утро с лёгким туманом (15 °C в Чиангмае, 13 °C в Чианграе, 4–12 °C на вершинах), днём солнечно и мягче — 31 °C (+1–3 °C). Чистый воздух без смога к «Glow Countdown».',
      dayTexts: ['Утренний туман, ясно 31 °C', 'Свежий рассвет, много солнца', 'Ясная сухая новогодняя ночь'],
    },
    isaan: {
      regionName: 'Исан (Корат · Кхонкэн · Удонтхани)',
      summary:
        'После морозных ночей TMD прогнозирует потепление на +1–3 °C: утром ещё холодно (11 °C в Кхонкэне, 13 °C в Корате, 5–14 °C в горах), днём сухо и безоблачно 28–31 °C. Сохраняется пожароопасность из-за сухости.',
      dayTexts: ['Холодное утро, сухо и ясно', 'Теплее (+2 °C), безоблачно', 'Свежий ясный канун Нового года'],
    },
  },
  zh: {
    ueberregional: {
      regionName: '全国趋势（TMD）',
      summary:
        '泰国气象局12月29日预报：来自中国的冷高压开始减弱，泰国中北部气温回升1–3 °C并伴有清晨轻雾（山地仍冷至4–14 °C）。泰国湾今日东北季风依旧强劲，浪高2–3米（雷雨区超3米），小船至周二晚仍须留港；周三起海况趋稳迎跨年。',
      dayTexts: ['晨雾渐散，泰国湾浪2–3米+', '回暖（+2 °C），风浪趋缓', '跨年天气晴好宜人'],
    },
    bangkok: {
      regionName: '大曼谷地区',
      summary:
        '清晨清凉干燥约19 °C并伴局部轻雾，白天晴朗升至31 °C（降雨概率0%）。随着东北风减弱，至跨年夜午后升至32–33 °C，局部PM2.5数值略有波动。',
      dayTexts: ['清晨轻雾，白天31 °C', '晴朗干爽，32 °C', '跨年夜温暖晴朗'],
    },
    pattaya: {
      regionName: '芭堤雅与东海岸',
      summary:
        '“芭堤雅2027跨年倒计时”在晴空下启幕，气温31 / 20 °C、降雨概率0%。东北风20–35公里/小时带来1–2米近岸浪；往返格兰岛的大型渡轮正常运营，小船今日仍需注意外海风浪。',
      dayTexts: ['晴朗，东北风20–35公里/小时', '晴好，风力逐步减弱', '跨年海滩天气极佳'],
    },
    'koh-samui': {
      regionName: '苏梅岛 · 帕岸岛 · 涛岛',
      summary:
        '岛上陆地大多干燥温暖，30 / 24 °C（短时阵雨概率15%）。但今日泰国湾外海仍受东北季风影响，浪高2–3米、雷雨阵风超3米并伴近岸涌浪；周三起明显趋稳。',
      dayTexts: ['岛上干燥，外海浪2–3米+', '风浪回落，多云间晴', '跨年夜海面趋于平静'],
    },
    'koh-chang': {
      regionName: '象岛 · 狗骨岛 · 达叻府',
      summary:
        '干燥晴朗（0%降水，30 / 21 °C）伴随达叻码头新年车流高峰。20–35公里/小时东北风令白沙滩和卡贝海滩等西岸海湾避风清澈。',
      dayTexts: ['干燥无雨，东北风20–35公里/小时', '晴朗，风势渐缓', '跨年海岛晴空万里'],
    },
    phuket: {
      regionName: '普吉岛与安达曼海岸',
      summary:
        '安达曼海旺季暖阳，33 / 25 °C，多云间晴，局部短时阵雨概率仅15%（多集中在甲米/董里方向）。海浪保持在1–2米可控范围。',
      dayTexts: ['温暖多云，海浪1–2米', '天气晴好，零星阵雨风险', '跨年阳光明媚，海面平稳'],
    },
    'chiang-mai': {
      regionName: '清迈与清莱',
      summary:
        '清晨清凉并伴谷地轻雾（清迈15 °C、清莱13 °C、北部山顶4–12 °C），午后晴朗明显回暖至31 °C（+1–3 °C）。空气清澈无雾霾，适合参与“Glow Countdown”。',
      dayTexts: ['清晨轻雾，晴朗31 °C', '早凉午暖，阳光充足', '跨年夜干爽清澈'],
    },
    isaan: {
      regionName: '依善（呵叻 · 孔敬 · 乌隆他尼）',
      summary:
        '经历严寒夜晚后，气象局预计气温回升1–3 °C：清晨依旧寒凉（孔敬11 °C、呵叻13 °C、山地5–14 °C），白天万里无云且干燥28–31 °C，仍需严防干燥火灾。',
      dayTexts: ['清晨寒冷，晴朗干燥', '回暖（+2 °C），万里无云', '跨年夜清凉干爽'],
    },
  },
  fr: {
    ueberregional: {
      regionName: 'Tendance nationale (TMD)',
      summary:
        'Bulletin TMD du 29 déc. : l’anticyclone froid venu de Chine s’atténue (+1–3 °C et brouillard matinal dans le Nord et le Centre ; sommets encore à 4–14 °C). La mousson de nord-est maintient aujourd’hui des vagues de 2–3 m (>3 m sous orage) dans le Golfe avec petits bateaux à quai ; accalmie dès mercredi pour le réveillon.',
      dayTexts: ['Brume matinale, Golfe 2–3 m+', 'Plus doux (+2 °C), mer calmée', 'Beau temps pour le réveillon'],
    },
    bangkok: {
      regionName: 'Grand Bangkok',
      summary:
        'Matinée fraîche et sèche à 19 °C avec bancs de brume, puis après-midi ensoleillé jusqu’à 31 °C (0 % de pluie). Avec le fléchissement du vent de nord-est, les maximales atteindront 32–33 °C d’ici la Saint-Sylvestre avec de légères variations de PM2.5.',
      dayTexts: ['Brume matinale, soleil 31 °C', 'Sec et lumineux, 32 °C', 'Réveillon doux et dégagé'],
    },
    pattaya: {
      regionName: 'Pattaya & Côte Est',
      summary:
        'Lancement ensoleillé du « Pattaya Countdown 2027 » sous 31 °C / 20 °C et 0 % de pluie. Vent de nord-est de 20–35 km/h et houle côtière de 1–2 m ; les grands ferries pour Koh Larn circulent normalement, prudence au large pour les petits bateaux.',
      dayTexts: ['Ensoleillé, NE 20–35 km/h', 'Beau temps, vent en baisse', 'Météo idéale pour le 31 déc.'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Temps majoritairement sec à terre (30 °C / 24 °C, 15 % de risque d’averse). Au large du Golfe, la mousson de NE maintient toutefois des vagues de 2–3 m (>3 m sous grains) et une forte houle côtière aujourd’hui avant une nette accalmie mercredi.',
      dayTexts: ['Sec à terre, Golfe 2–3 m+', 'Houle en baisse, éclaircies', 'Mer plus calme pour le 31'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Temps insulaire sec (0 % de pluie, 30 °C / 21 °C) malgré l’affluence record aux embarcadères de Trat. La brise de NE (20–35 km/h) laisse les plages occidentales comme White Sand Beach et Kai Bae bien abritées.',
      dayTexts: ['Sec, NE 20–35 km/h', 'Ensoleillé, brise adoucie', 'Ciel clair pour le réveillon'],
    },
    phuket: {
      regionName: 'Phuket & Côte d’Andaman',
      summary:
        'Conditions chaudes de haute saison sur la mer d’Andaman à 33 °C / 25 °C, nuages épars et seulement 15 % de risque de courte averse (plutôt vers Krabi/Trang). Houle modérée de 1–2 m.',
      dayTexts: ['Chaud, éclaircies, 1–2 m', 'Agréable, faible risque pluie', 'Réveillon ensoleillé, mer calme'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Matinée fraîche avec légère brume en vallée (15 °C à Chiang Mai, 13 °C à Chiang Rai, 4–12 °C sur les sommets), puis grand soleil et redoux à 31 °C (+1–3 °C). Air limpide sans smog pour le « Glow Countdown ».',
      dayTexts: ['Brume matinale, clair 31 °C', 'Aube fraîche, grand soleil', 'Nuit du 31 claire et sèche'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Après des nuits glacées, TMD prévoit +1–3 °C : matinées encore froides (11 °C à Khon Kaen, 13 °C à Korat, 5–14 °C en altitude), suivies d’après-midis secs et sans nuages à 28–31 °C. Vigilance incendie maintenue.',
      dayTexts: ['Matin froid, sec et clair', 'Plus doux (+2 °C), ciel pur', 'Réveillon frais et dégagé'],
    },
  },
  es: {
    ueberregional: {
      regionName: 'Tendencia nacional (TMD)',
      summary:
        'Boletín TMD del 29 dic.: el anticiclón frío chino se debilita (+1–3 °C y niebla matinal ligera en el norte y centro; cumbres aún entre 4–14 °C). En el Golfo de Tailandia el monzón del NE mantiene olas de 2–3 m (>3 m con tormentas) y barcas en puerto hoy martes; el mar amaina desde el miércoles para Nochevieja.',
      dayTexts: ['Niebla matinal, Golfo 2–3 m+', 'Más suave (+2 °C), cede el mar', 'Buen tiempo para Nochevieja'],
    },
    bangkok: {
      regionName: 'Área Metropolitana de Bangkok',
      summary:
        'Mañana fresca y seca a 19 °C con bancos de bruma ligera y tarde soleada hasta 31 °C (0 % de lluvia). Al aflojar el viento del NE, las máximas subirán a 32–33 °C en Nochevieja con leves oscilaciones de PM2.5.',
      dayTexts: ['Bruma matinal, sol 31 °C', 'Seco y luminoso, 32 °C', 'Nochevieja cálida y despejada'],
    },
    pattaya: {
      regionName: 'Pattaya y Costa Este',
      summary:
        'Arranque soleado del «Pattaya Countdown 2027» con 31 °C / 20 °C y 0 % de lluvia. Viento del NE de 20–35 km/h y olas costeras de 1–2 m; los ferris grandes a Koh Larn operan con normalidad, mientras las barcas pequeñas mantienen precaución hoy.',
      dayTexts: ['Soleado, NE 20–35 km/h', 'Claro, el viento amaina', 'Tiempo ideal para el 31 dic.'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Ambiente mayormente seco en tierra con 30 °C / 24 °C (15 % de probabilidad de chubasco). Mar adentro en el Golfo, el monzón mantiene hoy olas de 2–3 m (>3 m en chubascos) y resaca costera antes de calmarse desde el miércoles.',
      dayTexts: ['Seco en tierra, Golfo 2–3 m+', 'Baja el oleaje, más claros', 'Mar más calmo en Nochevieja'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Tiempo insular seco (0 % lluvia, 30 °C / 21 °C) en plena avalancha festiva en los muelles de Trat. La brisa del NE (20–35 km/h) mantiene protegidas y claras las playas occidentales de White Sand Beach y Kai Bae.',
      dayTexts: ['Seco, NE 20–35 km/h', 'Soleado, brisa más suave', 'Cielo despejado en Nochevieja'],
    },
    phuket: {
      regionName: 'Phuket y Costa de Andamán',
      summary:
        'Tiempo cálido de temporada alta en Andamán con 33 °C / 25 °C, nubes dispersas y solo 15 % de riesgo de chubasco aislado (más hacia Krabi/Trang). Oleaje manejable de 1–2 m.',
      dayTexts: ['Cálido, intervalos, 1–2 m', 'Buen tiempo, leve riesgo lluvia', 'Nochevieja soleada, mar calmo'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai y Chiang Rai',
      summary:
        'Mañana fresca con bruma ligera en el valle (15 °C en Chiang Mai, 13 °C en Chiang Rai, 4–12 °C en las cumbres) y tarde soleada más templada de 31 °C (+1–3 °C). Aire limpio sin smog para el «Glow Countdown».',
      dayTexts: ['Bruma matinal, claro 31 °C', 'Alba fresca, mucho sol', 'Nochevieja seca y despejada'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Tras noches heladas, TMD prevé +1–3 °C de subida: amaneceres aún fríos (11 °C en Khon Kaen, 13 °C en Korat, 5–14 °C en sierras) y tardes secas sin nubes de 28–31 °C. Sigue el aviso por aire seco.',
      dayTexts: ['Mañana fría, seco y claro', 'Más suave (+2 °C), sin nubes', 'Nochevieja fresca y despejada'],
    },
  },
  it: {
    ueberregional: {
      regionName: 'Tendenza nazionale (TMD)',
      summary:
        'Bollettino TMD del 29 dic.: l’anticiclone freddo dalla Cina si attenua (+1–3 °C con foschia mattutina nel Nord e nel Centro; vette ancora tra 4–14 °C). Nel Golfo di Thailandia il monsone di NE mantiene oggi onde di 2–3 m (oltre 3 m nei temporali) e piccole imbarcazioni in porto; mare più calmo da mercoledì per Capodanno.',
      dayTexts: ['Foschia al mattino, Golfo 2–3 m+', 'Più mite (+2 °C), mare in calo', 'Bel tempo per San Silvestro'],
    },
    bangkok: {
      regionName: 'Area metropolitana di Bangkok',
      summary:
        'Mattina fresca e asciutta a 19 °C con foschia leggera a tratti, pomeriggio soleggiato fino a 31 °C (0 % pioggia). Con l’indebolirsi del vento di NE, le massime saliranno a 32–33 °C entro Capodanno con lievi oscillazioni locali di PM2.5.',
      dayTexts: ['Foschia mattutina, sole 31 °C', 'Asciutto e luminoso, 32 °C', 'San Silvestro caldo e sereno'],
    },
    pattaya: {
      regionName: 'Pattaya e Costa Orientale',
      summary:
        'Avvio soleggiato per il «Pattaya Countdown 2027» con 31 °C / 20 °C e 0 % di pioggia. Vento di NE a 20–35 km/h e onde costiere di 1–2 m: i grandi traghetti per Koh Larn operano regolarmente, prudenza oggi per le barche piccole.',
      dayTexts: ['Soleggiato, NE 20–35 km/h', 'Sereno, vento in attenuazione', 'Clima ideale in spiaggia il 31'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Tempo perlopiù asciutto a terra con 30 °C / 24 °C (15 % rischio di brevi rovesci). Al largo nel Golfo, tuttavia, il monsone mantiene oggi onde di 2–3 m (oltre 3 m nei rovesci) e risacca costiera prima di un netto miglioramento da mercoledì.',
      dayTexts: ['Asciutto a terra, Golfo 2–3 m+', 'Moto ondoso in calo, schiarite', 'Mare più calmo per Capodanno'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Tempo insulare asciutto (0 % pioggia, 30 °C / 21 °C) durante il picco di Capodanno ai moli di Trat. La brezza di NE (20–35 km/h) lascia riparate e limpide le spiagge occidentali come White Sand Beach e Kai Bae.',
      dayTexts: ['Asciutto, NE 20–35 km/h', 'Soleggiato, brezza più dolce', 'Cielo limpido a San Silvestro'],
    },
    phuket: {
      regionName: 'Phuket e Costa delle Andamane',
      summary:
        'Clima caldo di alta stagione sul Mare delle Andamane con 33 °C / 25 °C, nubi sparse e solo il 15 % di probabilità di un breve rovescio isolato (più verso Krabi/Trang). Onde contenute su 1–2 m.',
      dayTexts: ['Caldo, schiarite, onde 1–2 m', 'Bel tempo, basso rischio pioggia', 'Capodanno soleggiato, mare calmo'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai e Chiang Rai',
      summary:
        'Mattina fresca con leggera foschia nelle valli (15 °C a Chiang Mai, 13 °C a Chiang Rai, 4–12 °C sulle cime), pomeriggio soleggiato e più mite a 31 °C (+1–3 °C). Aria limpida e priva di smog per il «Glow Countdown».',
      dayTexts: ['Foschia al mattino, sereno 31 °C', 'Alba fresca, tanto sole', 'San Silvestro sereno e asciutto'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Dopo notti pungenti, il TMD prevede +1–3 °C: mattine ancora fredde (11 °C a Khon Kaen, 13 °C a Korat, 5–14 °C sui rilievi), seguite da pomeriggi tersi e asciutti tra 28 e 31 °C. Resta alta l’attenzione al rischio incendi per aria secca.',
      dayTexts: ['Mattino freddo, asciutto e terso', 'Più mite (+2 °C), cielo puro', 'San Silvestro fresco e limpido'],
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
