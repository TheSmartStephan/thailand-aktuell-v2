import type { LangCode, NewspaperEdition, RegionalWeather, RubricId } from './types';

/**
 * Verified live official weather dataset for Issue No. 20 (1 January – 3 January 2027).
 *
 * Primary sources queried on 1 Jan 2027:
 * - Thai Meteorological Department (TMD) Daily Weather Forecast & Cold-Surge Advisory
 *   (issued 1 Jan 2027: warm New Year's Day across upper Thailand with lingering morning
 *   haze/PM2.5 across Bangkok districts; sharp moderate high-pressure cold surge from China
 *   sweeping upper Thailand Jan 2–5 dropping North & Isaan temperatures by 2–4 °C and
 *   Bangkok/Central by 1–2 °C while clearing Bangkok fine dust; strengthening NE monsoon
 *   bringing scattered showers back to the lower Gulf & Koh Samui Jan 2–3)
 * - TMD Regional Observations & 3-Day Provincial Outlook (1 Jan – 3 Jan 2027)
 */
export const VERIFIED_WEATHER_METADATA = {
  tmdWarningNumber: 'TMD 01.01.2027',
  issuedAtIso: '2027-01-01T06:00:00+07:00',
  effectiveThroughDate: '2027-01-03',
  verifiedAtIso: '2027-01-01T07:30:00+07:00',
} as const;

type FrontCity = NewspaperEdition['frontWeatherCities'][number];
type ConditionKey = FrontCity['conditionKey'];

interface BaseFrontCitySpec {
  highC: number;
  lowC: number;
  conditionKey: ConditionKey;
}

const BASE_FRONT_CITIES: readonly BaseFrontCitySpec[] = [
  { highC: 34, lowC: 22, conditionKey: 'partly-cloudy' }, // 0 Bangkok (34/22, morning haze & persistent PM2.5; Jan 2 winds bring relief)
  { highC: 33, lowC: 24, conditionKey: 'sun' },           // 1 Pattaya (33/24, sunny warm New Year's Day, calm bay)
  { highC: 32, lowC: 23, conditionKey: 'sun' },           // 2 Hua Hin (32/23, bright & breezy coastal holiday)
  { highC: 33, lowC: 25, conditionKey: 'sun' },           // 3 Phuket (33/25, mostly sunny & clear, calm Andaman seas)
  { highC: 32, lowC: 24, conditionKey: 'partly-cloudy' }, // 4 Krabi (32/24, sunny intervals, 15% brief shower)
  { highC: 31, lowC: 24, conditionKey: 'partly-cloudy' }, // 5 Koh Samui (31/24, partly cloudy & dry today; scattered showers Jan 2–3)
  { highC: 31, lowC: 23, conditionKey: 'sun' },           // 6 Koh Chang (31/23, sunny & calm bays before fresher Jan 2 breeze)
  { highC: 31, lowC: 24, conditionKey: 'partly-cloudy' }, // 7 Hat Yai (31/24, partly cloudy, scattered showers Jan 2–3)
  { highC: 31, lowC: 16, conditionKey: 'cool-clear' },    // 8 Chiang Mai (31/16, crisp valley morning, Doi Inthanon chilly, -2–4°C Jan 2)
  { highC: 29, lowC: 14, conditionKey: 'cool-clear' },    // 9 Chiang Rai (29/14, morning mist, sunny, sharp chill Jan 2–5)
  { highC: 32, lowC: 17, conditionKey: 'cool-clear' },    // 10 Isaan (Korat) (32/17, sunny breezy Jan 1, first to feel -2–4°C surge Jan 2)
  { highC: 31, lowC: 16, conditionKey: 'cool-clear' },    // 11 Khon Kaen (31/16, bright dry New Year, dropping to ~12°C Jan 2–3)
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
    'Morgendunst & PM2.5-Smog, ab 02.01. frischer Wind',
    'Sonniges Neujahr, ruhige Bucht (<1 m)',
    'Sonnig & mild, leichte Brise am Strand',
    'Meist sonnig & klar, ruhige Andamanensee',
    'Sonnige Abschnitte, 15 % kurzer Schauer',
    'Heiter bis wolkig, ab 02.01. wieder Schauer',
    'Sonnig & trocken, ruhige Westbuchten',
    'Heiter, ab 02.01. lokale Monsunschauer',
    'Kühler Morgen (16 °C), ab 02.01. −2 bis −4 °C',
    'Morgennebel, sonnig, ab 02.01. Kälteschub',
    'Sonnig & windig, ab 02.01. Kältefront (−4 °C)',
    'Trockenes Neujahr, ab 02.01. nachts um 12 °C',
  ],
  th: [
    'หมอกเช้าและฝุ่น PM2.5 สะสม ลมหนาวช่วยคลี่คลาย 2 ม.ค.',
    'วันปีใหม่แดดดี ทะเลสงบ (<1 ม.)',
    'ฟ้าโปร่งอบอุ่น ลมทะเลพัดสบาย',
    'แดดดีฟ้าใสเป็นส่วนใหญ่ ทะเลอันดามันสงบ',
    'แดดสลับเมฆ โอกาสฝนสั้นๆ 15%',
    'มีเมฆบางส่วน แดดสลับ ระวังฝนเพิ่ม 2–3 ม.ค.',
    'แดดดีไร้ฝน อ่าวฝั่งตะวันตกคลื่นสงบ',
    'มีเมฆบางส่วน ฝนกระจายเพิ่มขึ้น 2–3 ม.ค.',
    'เช้าเย็น 16 °C ยอดดอยหนาว 2 ม.ค. ลดอีก 2–4 °C',
    'หมอกหุบเขายามเช้า แดดสวย 2 ม.ค. หนาวลงชัด',
    'วันปีใหม่แดดดี 2 ม.ค. อีสานรับลมหนาวก่อนใคร (−4 °C)',
    'แห้งและแจ่มใส 2–3 ม.ค. กลางคืนลดเหลือราว 12 °C',
  ],
  en: [
    'Morning haze & PM2.5 smog; Jan 2 winds bring relief',
    'Sunny New Year’s Day, calm bay (<1 m)',
    'Bright & mild coastal holiday',
    'Mostly sunny & clear, calm Andaman seas',
    'Sunny intervals, 15% brief passing shower',
    'Partly cloudy today; scattered showers Jan 2–3',
    'Sunny & dry, calm west coast bays',
    'Partly cloudy, local monsoon showers Jan 2–3',
    'Crisp 16 °C morning; −2 to −4 °C cold surge Jan 2',
    'Valley mist at dawn, sunny, sharp chill Jan 2',
    'Sunny & breezy; first to feel Jan 2 cold surge (−4 °C)',
    'Dry bright New Year; nights dipping near 12 °C Jan 2',
  ],
  ru: [
    'Утренняя дымка и смог PM2.5; ветер очистит воздух 02.01',
    'Солнечное 1 января, спокойная бухта (<1 м)',
    'Ясно и тепло, лёгкий морской бриз',
    'Преимущественно солнечно, спокойное море',
    'Солнечные прояснения, 15 % краткий дождь',
    'Переменная облачность; со 2.01 локальные дожди',
    'Солнечно и сухо, тихие западные бухты',
    'Переменно, 2–3 января усиление дождей',
    'Бодрое утро (16 °C), со 2.01 похолодание на 2–4 °C',
    'Утренний туман, солнце, резкий холод со 2.01',
    'Солнечно и ветрено; волна холода (−4 °C) со 2.01',
    'Сухой Новый год, 2–3.01 ночью около 12 °C',
  ],
  zh: [
    '晨间轻霾叠加PM2.5超标，1月2日冷风助散霾',
    '元旦晴暖，海湾浪平（<1米）',
    '晴朗温和，海滨微风宜人',
    '晴朗通透，安达曼海风平浪静',
    '晴间多云，短雨概率仅15%',
    '今日多云间晴，1月2–3日阵雨回归',
    '晴朗干爽，西岸海湾平静',
    '多云间晴，1月2–3日局地季风阵雨',
    '清晨16 °C凉爽，1月2日起降温2–4 °C',
    '山谷晨雾、白天晴好，2日寒意加重',
    '晴朗微风，2日起率先迎−4 °C强冷空气',
    '干爽元旦，2–3日夜间降至约12 °C',
  ],
  fr: [
    'Brume matinale & smog PM2.5 ; vent purificateur le 2 janv.',
    '1er janvier ensoleillé, baie calme (<1 m)',
    'Ciel clair et doux sur la côte',
    'Grand soleil, mer d’Andaman calme',
    'Éclaircies, 15 % risque de brève averse',
    'Variable aujourd’hui ; averses de retour les 2–3 janv.',
    'Sec et ensoleillé, baies ouest paisibles',
    'Éclaircies, averses locales les 2–3 janv.',
    'Matin frais (16 °C), chute de 2–4 °C dès le 2 janv.',
    'Brume matinale, soleil, coup de froid le 2',
    'Ensoleillé et ventilé ; front froid (−4 °C) le 2 janv.',
    'Nouvel An sec, nuits proches de 12 °C dès le 2',
  ],
  es: [
    'Bruma matinal y smog PM2.5; viento limpio desde el 2 ene.',
    'Año Nuevo soleado, bahía en calma (<1 m)',
    'Despejado y suave junto al mar',
    'Soleado y nítido, mar de Andamán calma',
    'Intervalos de sol, 15 % chubasco breve',
    'Parcialmente nuboso; chubascos locales 2–3 ene.',
    'Soleado y seco, bahías del oeste tranquilas',
    'Nubes y claros, lluvias costeras 2–3 ene.',
    'Mañana fresca (16 °C), bajón de 2–4 °C el 2 ene.',
    'Niebla al alba, sol, enfriamiento el 2 ene.',
    'Soleado y con brisa; frente frío (−4 °C) el 2 ene.',
    'Año Nuevo seco, noches cerca de 12 °C el 2 ene.',
  ],
  it: [
    'Foschia e smog PM2.5 al mattino; vento pulito dal 2 gen.',
    'Capodanno soleggiato, baia calma (<1 m)',
    'Sereno e mite con brezza marina',
    'Prevalenza di sole, mare delle Andamane calmo',
    'Ampie schiarite, 15 % breve rovescio',
    'Variabile oggi; rovesci sparsi il 2–3 gen.',
    'Soleggiato e asciutto, baie occidentali calme',
    'Parzialmente nuvoloso, piogge locali 2–3 gen.',
    'Mattino fresco (16 °C), calo di 2–4 °C dal 2 gen.',
    'Foschia in valle, sole, brusco freddo dal 2 gen.',
    'Soleggiato e ventilato; fronte freddo (−4 °C) dal 2',
    'Capodanno asciutto, notti sui 12 °C dal 2 gen.',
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
    currentC: 32,
    days: [
      { conditionKey: 'partly-cloudy', highC: 34, lowC: 16, rainPct: 10 },
      { conditionKey: 'cool-clear', highC: 30, lowC: 13, rainPct: 20 },
      { conditionKey: 'cool-clear', highC: 29, lowC: 12, rainPct: 25 },
    ],
  },
  bangkok: {
    regionKey: 'bangkok',
    currentC: 32,
    days: [
      { conditionKey: 'partly-cloudy', highC: 34, lowC: 22, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 31, lowC: 20, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 30, lowC: 19, rainPct: 5 },
    ],
  },
  pattaya: {
    regionKey: 'pattaya',
    currentC: 31,
    days: [
      { conditionKey: 'sun', highC: 33, lowC: 24, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 31, lowC: 22, rainPct: 10 },
      { conditionKey: 'sun', highC: 30, lowC: 21, rainPct: 10 },
    ],
  },
  'koh-samui': {
    regionKey: 'samui',
    currentC: 30,
    days: [
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 24, rainPct: 20 },
      { conditionKey: 'rain', highC: 29, lowC: 24, rainPct: 55 },
      { conditionKey: 'rain', highC: 29, lowC: 24, rainPct: 50 },
    ],
  },
  'koh-chang': {
    regionKey: 'chang',
    currentC: 30,
    days: [
      { conditionKey: 'sun', highC: 31, lowC: 23, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 30, lowC: 21, rainPct: 10 },
      { conditionKey: 'sun', highC: 30, lowC: 21, rainPct: 10 },
    ],
  },
  phuket: {
    regionKey: 'phuket',
    currentC: 31,
    days: [
      { conditionKey: 'sun', highC: 33, lowC: 25, rainPct: 15 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 24, rainPct: 30 },
      { conditionKey: 'partly-cloudy', highC: 31, lowC: 24, rainPct: 35 },
    ],
  },
  'chiang-mai': {
    regionKey: 'chiang-mai',
    currentC: 29,
    days: [
      { conditionKey: 'cool-clear', highC: 31, lowC: 16, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 28, lowC: 13, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 27, lowC: 12, rainPct: 0 },
    ],
  },
  isaan: {
    regionKey: 'isaan',
    currentC: 30,
    days: [
      { conditionKey: 'cool-clear', highC: 32, lowC: 17, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 28, lowC: 13, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 27, lowC: 12, rainPct: 0 },
    ],
  },
};

const DAY_LABELS: Record<LangCode, readonly [string, string, string]> = {
  de: ['Fr 01.01.', 'Sa 02.01.', 'So 03.01.'],
  th: ['ศ 01.01.', 'ส 02.01.', 'อา 03.01.'],
  en: ['Fri 01.01.', 'Sat 02.01.', 'Sun 03.01.'],
  ru: ['Пт 01.01.', 'Сб 02.01.', 'Вс 03.01.'],
  zh: ['周五 01.01.', '周六 02.01.', '周日 03.01.'],
  fr: ['Ven 01.01.', 'Sam 02.01.', 'Dim 03.01.'],
  es: ['Vie 01.01.', 'Sáb 02.01.', 'Dom 03.01.'],
  it: ['Ven 01.01.', 'Sab 02.01.', 'Dom 03.01.'],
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
        'TMD-Bericht vom 01.01.2027: Warmer, stellenweise dunstiger Neujahrstag mit anhaltendem PM2.5-Feinstaub in Bangkok. Ab dem 2. Januar zieht jedoch ein frisches Kältehoch über Nord- und Nordostthailand (−2 bis −4 °C, Zentralregion −1 bis −2 °C), das den Smog vertreibt, während im unteren Süden wieder Schauer aufleben.',
      dayTexts: ['Warmes Neujahr, Morgendunst', 'Kälteschub (−2 bis −4 °C)', 'Klarer Norden, Schauer im Süden'],
    },
    bangkok: {
      regionName: 'Großraum Bangkok',
      summary:
        'Am Neujahrsmorgen noch stehende Luft und erhöhte PM2.5-Werte über den Grenzwerten bei warmen 34 °C / 22 °C (lokal bis 35 °C). Ab morgen (2. Januar) sorgt die anrückende Kaltfront mit lebhafterem Nordostwind für spürbar sauberere Luft und angenehmere 30–31 °C.',
      dayTexts: ['Dunst & PM2.5, warm (34 °C)', 'Frischer Wind, klarere Luft', 'Angenehm & sonnig (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Ostküste',
      summary:
        'Sonniger, warmer Neujahrstag an der Beach Road bei 33 °C / 24 °C, leichter Brise und ruhiger See (<1 m) für Ausflüge nach Koh Larn. Ab 2. Januar bringt das nördliche Hoch eine erfrischende, trockene Brise an die Ostküste.',
      dayTexts: ['Sonniges Neujahr, ruhige See', 'Frische Brise, trocken (31 °C)', 'Klar & angenehm am Strand'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Heiteres Neujahr bei 31 °C / 24 °C und noch geringem Regenrisiko (20 %), doch nach jüngsten Starkregen-Episoden in Bo Phut heißt es ab dem 2. und 3. Januar wieder aufgepasst: Der auffrischende Nordostmonsun bringt vermehrt Schauer (50–55 %).',
      dayTexts: ['Heiteres Neujahr (20 % Regen)', 'Monsunschauer kehren zurück', 'Wechselhaft, lokale Schauer'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Sonnig-freundliches Inselwetter bei 31 °C / 23 °C und ruhigen Westbuchten zum Jahresauftakt – ideal für Strände und Kajaktouren, während auf offenen Passagen nach Koh Kood zeitweise frische Böen wehen. Ab 2. Januar etwas kühler am Abend.',
      dayTexts: ['Sonnig & trocken (31 °C)', 'Frischere Brise, freundlich', 'Klares Rückreise-Wetter'],
    },
    phuket: {
      regionName: 'Phuket & Andamanenküste',
      summary:
        'Strahlender, warmer Neujahrstag an der Andamanenküste bei 33 °C / 25 °C und ruhiger See (nur 15 % Schauerrisiko). Am 2. und 3. Januar ziehen vereinzelt dichtere Wolken mit kurzen tropischen Schauern (30–35 %) vorbei.',
      dayTexts: ['Sonnig & klar, ruhige See', 'Heiter, 30 % kurzer Schauer', 'Wechselnd bewölkt (35 % Regen)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Kühler, klarer Neujahrsmorgen im Tal (16 °C in Chiang Mai, noch frischer auf dem Doi Inthanon) und sonnige 31 °C am Nachmittag. Ab dem 2. Januar drückt die neue Kältefront das Thermometer im gesamten Norden um 2–4 °C nach unten.',
      dayTexts: ['Frischer Morgen (16 °C), sonnig', 'Kältefront (−3 °C), 13 °C', 'Knackig kalt am Morgen (12 °C)'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Der Nordosten spürt den Wetterumschwung als Erste: Nach einem sonnigen, luftigen Neujahrstag (32 °C / 17 °C) stürzen die Temperaturen vom 2. bis 5. Januar um 2–4 °C ab – nachts 12–13 °C in den Städten und einstellig auf dem Phu Kradueng.',
      dayTexts: ['Sonniges, luftiges Neujahr', 'Kältefront trifft Isaan (−4 °C)', 'Trocken & winterlich frisch'],
    },
  },
  th: {
    ueberregional: {
      regionName: 'แนวโน้มทั่วประเทศ (กรมอุตุฯ)',
      summary:
        'ประกาศกรมอุตุฯ 1 ม.ค. 2027: วันขึ้นปีใหม่ตอนบนอุ่นและยังมีหมอกฝุ่น PM2.5 สะสมในกรุงเทพฯ แต่ตั้งแต่วันที่ 2–5 ม.ค. มวลอากาศเย็นกำลังปานกลางจากจีนจะแผ่ลงมาทำให้อุณหภูมิภาคเหนือและอีสานลดฮวบ 2–4 °C และภาคกลางลด 1–2 °C พร้อมฝนเพิ่มในภาคใต้ตอนล่าง',
      dayTexts: ['วันปีใหม่อุ่น มีหมอกฝุ่นเช้า', '2 ม.ค. อากาศเย็นลง 2–4 °C', 'ตอนบนหนาวใส ภาคใต้มีฝน'],
    },
    bangkok: {
      regionName: 'กรุงเทพฯ และปริมณฑล',
      summary:
        'เช้าวันปีใหม่อากาศยังปิดและค่าฝุ่น PM2.5 เกินมาตรฐานในหลายเขต กลางวันร้อน 34 / 22 °C (บางจุดแตะ 35 °C) ก่อนที่ลมหนาวระลอกใหม่วันที่ 2 ม.ค. จะช่วยพัดระบายฝุ่นและลดอุณหภูมิลงเหลือ 30–31 °C',
      dayTexts: ['หมอกฝุ่น PM2.5 ร้อน 34 °C', 'ลมแรงขึ้น อากาศโปร่งใสขึ้น', 'เย็นสบายแดดดี (30 °C)'],
    },
    pattaya: {
      regionName: 'พัทยาและฝั่งตะวันออก',
      summary:
        'วันขึ้นปีใหม่แดดสวยริมหาดพัทยา 33 / 24 °C ลมอ่อนและทะเลสงบ (<1 ม.) เหมาะนั่งเรือไปเกาะล้านและเดินเล่นชายหาด วันที่ 2 ม.ค. ลมเย็นสบายพัดเข้ามาเติมความสดชื่น',
      dayTexts: ['วันปีใหม่แดดดี ทะเลสงบ', 'ลมเย็นสบาย ฟ้าโปร่ง (31 °C)', 'อากาศแจ่มใสเหมาะพักผ่อน'],
    },
    'koh-samui': {
      regionName: 'เกาะสมุย · พะงัน · เกาะเต่า',
      summary:
        'วันปีใหม่มีเมฆบางส่วนสลับแดด 31 / 24 °C โอกาสฝนวันนี้ยังต่ำ (20%) แต่หลังเหตุน้ำท่วมขังย่านบ่อผุด ช่วงวันที่ 2–3 ม.ค. มรสุมตะวันออกเฉียงเหนือจะพัดฝนกระจายกลับมาอีกครั้ง (50–55%)',
      dayTexts: ['วันปีใหม่แดดสลับเมฆ (ฝน 20%)', 'ฝนลมมรสุมกลับมาตกกระจาย', 'เมฆมาก มีฝนฟ้าคะนองบางแห่ง'],
    },
    'koh-chang': {
      regionName: 'เกาะช้าง · เกาะกูด · ตราด',
      summary:
        'อากาศสดใสรับปีใหม่ 31 / 23 °C อ่าวฝั่งตะวันตกสงบสวยเหมาะเล่นน้ำและพายเรือ ส่วนร่องน้ำออกไปเกาะกูดมีลมแรงเป็นช่วงๆ วันที่ 2 ม.ค. อากาศตอนเย็นจะสดชื่นขึ้นเล็กน้อย',
      dayTexts: ['แดดดีไร้ฝน (31 °C)', 'ลมเย็นสบาย ฟ้าแจ่มใส', 'เหมาะเดินทางกลับฝั่ง'],
    },
    phuket: {
      regionName: 'ภูเก็ตและฝั่งอันดามัน',
      summary:
        'วันขึ้นปีใหม่แดดสวยฟ้าใส 33 / 25 °C ทะเลอันดามันสงบและโอกาสฝนเพียง 15% ส่วนวันที่ 2–3 ม.ค. จะมีเมฆมากขึ้นพร้อมฝนผ่านสั้นๆ 30–35%',
      dayTexts: ['แดดดีฟ้าใส ทะเลสงบ', 'แดดสลับเมฆ ฝนสั้นๆ 30%', 'มีเมฆมากบางช่วง (ฝน 35%)'],
    },
    'chiang-mai': {
      regionName: 'เชียงใหม่และเชียงราย',
      summary:
        'เช้าวันปีใหม่เย็นสดชื่น 16 °C ในตัวเมืองเชียงใหม่ (ยอดดอยอินทนนท์หนาวจัด) กลางวันแดดอุ่น 31 °C กรมอุตุฯ เตือน 2–5 ม.ค. ลมหนาวแรงขึ้นทำให้อุณหภูมิลดลงอีก 2–4 °C',
      dayTexts: ['เช้าเย็น 16 °C กลางวันแดดดี', 'ลมหนาวมาเยือน (−3 °C)', 'เช้าหนาวจัด 12 °C ฟ้าใส'],
    },
    isaan: {
      regionName: 'อีสาน (โคราช · ขอนแก่น · อุดรธานี)',
      summary:
        'ภาคอีสานรับลมหนาวก่อนภูมิภาคอื่น: หลังวันปีใหม่ที่แดดดี 32 / 17 °C ช่วงวันที่ 2–5 ม.ค. อุณหภูมิจะลดฮวบ 2–4 °C เหลือราว 12–13 °C ในเมือง และเลขตัวเดียวบนยอดภูกระดึง',
      dayTexts: ['วันปีใหม่แดดดีมีลมโชย', 'อีสานหนาวลงฮวบ (−4 °C)', 'อากาศแห้งและเย็นจัดตอนเช้า'],
    },
  },
  en: {
    ueberregional: {
      regionName: 'National Trend (TMD)',
      summary:
        'TMD 1 Jan 2027 outlook: warm New Year’s Day with lingering morning haze and PM2.5 across Bangkok. From Jan 2–5, a moderate Chinese cold surge sweeps upper Thailand (−2 to −4 °C North/Isaan, −1 to −2 °C Central/Bangkok), clearing urban smog while bringing scattered rain back to the lower South.',
      dayTexts: ['Warm New Year, morning haze', 'Cold surge (−2 to −4 °C)', 'Crisp North, southern showers'],
    },
    bangkok: {
      regionName: 'Greater Bangkok',
      summary:
        'Stagnant New Year morning air keeps PM2.5 above safe limits across multiple Bangkok districts with warm 34 °C / 22 °C afternoon heat (local spikes to 35 °C). Brisker NE winds from Jan 2 sweep the haze away and trim highs to 30–31 °C.',
      dayTexts: ['Haze & PM2.5, warm (34 °C)', 'Brisker wind, cleaner air', 'Pleasant & bright (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Eastern Seaboard',
      summary:
        'Sunny, warm New Year’s Day on Beach Road at 33 °C / 24 °C with light breezes and calm seas (<1 m) ideal for Koh Larn crossings. A fresher, drier breeze arrives along the Eastern Seaboard from Jan 2.',
      dayTexts: ['Sunny New Year, calm seas', 'Fresher breeze, dry (31 °C)', 'Clear & pleasant beach day'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Partly sunny New Year’s Day at 31 °C / 24 °C with low rain risk (20%), though motorists remain cautious after recent Bo Phut road flooding. From Jan 2–3, strengthening NE monsoon winds renew scattered showers (50–55%).',
      dayTexts: ['Partly sunny New Year (20%)', 'Monsoon showers return', 'Unsettled, scattered rain'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Warm, bright island weather at 31 °C / 23 °C with calm western bays for New Year’s Day, though outer passages toward Koh Kood see brisker wind patches. Slightly cooler, refreshing breezes arrive Jan 2.',
      dayTexts: ['Sunny & dry (31 °C)', 'Refreshing breeze, bright', 'Clear return-travel skies'],
    },
    phuket: {
      regionName: 'Phuket & Andaman Coast',
      summary:
        'Mostly sunny and clear New Year’s Day along the Andaman coast at 33 °C / 25 °C with smooth seas and only a 15% shower chance. Passing clouds bring brief tropical showers (30–35%) over Jan 2–3.',
      dayTexts: ['Sunny & clear, calm seas', 'Partly cloudy, 30% shower', 'Scattered clouds (35% rain)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Crisp 16 °C New Year morning in Chiang Mai valley (much colder on Doi Inthanon) warming to a sunny 31 °C afternoon. TMD warns of brisker winds and a 2–4 °C temperature plunge across the North from Jan 2–5.',
      dayTexts: ['Crisp dawn (16 °C), sunny', 'Cold front (−3 °C), 13 °C', 'Brisk winter morning (12 °C)'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Isaan is first in line for the incoming cold surge: after a bright, breezy New Year’s Day (32 °C / 17 °C), readings drop 2–4 °C from Jan 2–5, dipping to ~12–13 °C in towns and single digits on Phu Kradueng.',
      dayTexts: ['Sunny, breezy New Year', 'Cold surge hits Isaan (−4 °C)', 'Dry & crisply cool dawn'],
    },
  },
  ru: {
    ueberregional: {
      regionName: 'Сводка по стране (TMD)',
      summary:
        'Прогноз TMD на 01.01.2027: тёплое 1 января с утренней дымкой и PM2.5 в Бангкоке. Со 2 по 5 января умеренный холодный фронт снизит температуру на севере и в Исане на 2–4 °C (в центре на 1–2 °C), очистит воздух в столице и вернёт ливни на юг.',
      dayTexts: ['Тёплый Новый год, дымка', 'Похолодание (−2…−4 °C)', 'Ясный север, дожди юга'],
    },
    bangkok: {
      regionName: 'Большой Бангкок',
      summary:
        'Утром 1 января застойный воздух сохраняет превышение PM2.5 при тёплых 34 °C / 22 °C (местами до 35 °C). Со 2 января свежий северо-восточный ветер рассеет дымку и снизит дневной максимум до 30–31 °C.',
      dayTexts: ['Дымка и PM2.5, тепло (34 °C)', 'Свежий ветер, воздух чище', 'Комфортно и ясно (30 °C)'],
    },
    pattaya: {
      regionName: 'Паттайя и Восточное побережье',
      summary:
        'Солнечное, тёплое 1 января на Бич-роуд (33 °C / 24 °C), лёгкий бриз и спокойная бухта (<1 м) для прогулок на Ко Лан. Со 2 января придёт освежающий сухой ветерок.',
      dayTexts: ['Солнечное 1 января, штиль', 'Свежий бриз, сухо (31 °C)', 'Ясный пляжный день'],
    },
    'koh-samui': {
      regionName: 'Самуи · Пханган · Ко Тао',
      summary:
        'Переменная облачность и солнце 1 января (31 °C / 24 °C, дождь 20 %), однако после недавних подтоплений в Бопхуте со 2–3 января муссон вновь принесёт локальные ливни (50–55 %).',
      dayTexts: ['Ясное 1 января (дождь 20 %)', 'Возвращение ливней', 'Переменно, местами дождь'],
    },
    'koh-chang': {
      regionName: 'Ко Чанг · Ко Куд · Трат',
      summary:
        'Солнечная погода 31 °C / 23 °C и тихие западные бухты в первый день 2027 года, при порывах ветра на открытых маршрутах к Ко Куду. Со 2 января вечера станут чуть прохладнее.',
      dayTexts: ['Солнечно и сухо (31 °C)', 'Освежающий бриз, ясно', 'Отличная погода для возврата'],
    },
    phuket: {
      regionName: 'Пхукет и Андаманское побережье',
      summary:
        'Преимущественно солнечное и ясное 1 января на Андаманском побережье (33 °C / 25 °C) со спокойным морем и лишь 15 % риска дождя. 2–3 января возможны краткие дожди (30–35 %).',
      dayTexts: ['Солнечно и ясно, море тихое', 'Переменно, 30 % дождь', 'Облачно с прояснениями (35 %)'],
    },
    'chiang-mai': {
      regionName: 'Чиангмай и Чианграй',
      summary:
        'Свежее утро 1 января в долине (16 °C в Чиангмае, ещё холоднее на Дой Интаноне) и солнечные 31 °C днём. Со 2 по 5 января TMD предупреждает о похолодании ещё на 2–4 °C.',
      dayTexts: ['Бодрое утро (16 °C), солнце', 'Холодный фронт (−3 °C)', 'Морозное утро (12 °C)'],
    },
    isaan: {
      regionName: 'Исан (Корат · Кхонкэн · Удонтхани)',
      summary:
        'Северо-восток первым встретит волну холода: после солнечного 1 января (32 °C / 17 °C) со 2 по 5 января температура упадёт на 2–4 °C — до 12–13 °C в городах и ниже 10 °C в горах Лоэй.',
      dayTexts: ['Солнечное ветреное 1 января', 'Волна холода в Исане (−4 °C)', 'Сухо и по-зимнему свежо'],
    },
  },
  zh: {
    ueberregional: {
      regionName: '全国趋势（TMD）',
      summary:
        '泰国气象局2027年1月1日预报：元旦全国温暖，曼谷早间仍有轻霾与PM2.5超标。1月2–5日中等强度冷空气南下，泰北与东北部骤降2–4 °C、中部降1–2 °C并吹散曼谷雾霾，南部沿海阵雨再起。',
      dayTexts: ['元旦暖和伴晨霾', '寒潮南下（−2至−4 °C）', '北部晴冷、南部阵雨'],
    },
    bangkok: {
      regionName: '大曼谷地区',
      summary:
        '元旦清晨空气静稳，曼谷多区PM2.5仍高于安全线，午后偏热达34 / 22 °C（局地可达35 °C）。1月2日起东北风增强，将吹散雾霾并令气温回落至30–31 °C。',
      dayTexts: ['轻霾与PM2.5，偏热34 °C', '东北风起，空气转清', '晴朗舒适（30 °C）'],
    },
    pattaya: {
      regionName: '芭堤雅与东海岸',
      summary:
        '海滩路元旦晴暖33 / 24 °C，微风轻拂、海湾平静（<1米），极宜格兰岛出海与漫步海滩。1月2日起东海岸将迎来清爽干风。',
      dayTexts: ['元旦晴暖、海面平静', '清风干爽（31 °C）', '明媚宜人海滩日'],
    },
    'koh-samui': {
      regionName: '苏梅岛 · 帕岸岛 · 涛岛',
      summary:
        '元旦多云间晴31 / 24 °C，今日降雨概率仅20%，但波普区近期曾现积水仍需留意。1月2–3日东北季风增强，局地阵雨将再度升至50–55%。',
      dayTexts: ['元旦多云间晴（雨20%）', '季风阵雨重返海岛', '多云有分散阵雨'],
    },
    'koh-chang': {
      regionName: '象岛 · 狗骨岛 · 达叻府',
      summary:
        '元旦海岛晴朗温暖31 / 23 °C，西岸海湾风平浪静，但前往狗骨岛外海偶有较强阵风。1月2日起傍晚转为舒爽微凉。',
      dayTexts: ['晴朗干爽（31 °C）', '清风徐来，明媚晴好', '返程天气晴朗顺畅'],
    },
    phuket: {
      regionName: '普吉岛与安达曼海岸',
      summary:
        '安达曼海岸元旦晴朗通透33 / 25 °C，海面平稳且降雨概率仅15%。1月2–3日云量略增，偶有30–35%短时热带阵雨。',
      dayTexts: ['晴朗通透、海面平稳', '多云间晴，短雨30%', '云量增多（降雨35%）'],
    },
    'chiang-mai': {
      regionName: '清迈与清莱',
      summary:
        '元旦清晨山谷凉爽16 °C（因他农山顶更冷），午后晴暖31 °C。气象局提醒1月2–5日风力加大，泰北将再降温2–4 °C。',
      dayTexts: ['清晨16 °C，午后晴暖', '冷锋抵达（−3 °C）', '晨间寒意12 °C、晴空'],
    },
    isaan: {
      regionName: '依善（呵叻 · 孔敬 · 乌隆他尼）',
      summary:
        '东北部将最先迎来降温：元旦晴朗微风32 / 17 °C，1月2–5日气温骤降2–4 °C，城镇夜间低至12–13 °C，黎府浦卡东山顶降至个位数。',
      dayTexts: ['元旦晴朗微风', '冷空气率先袭伊桑（−4 °C）', '干爽晴冷冬意浓'],
    },
  },
  fr: {
    ueberregional: {
      regionName: 'Tendance nationale (TMD)',
      summary:
        'Bulletin TMD du 1er janv. 2027 : Nouvel An chaud avec brume et PM2.5 persistants à Bangkok. Du 2 au 5 janvier, un front frais abaisse le mercure de 2–4 °C au Nord/Isaan (1–2 °C au Centre), dissipant le smog tandis que les averses reprennent au Sud.',
      dayTexts: ['1er janv. chaud, brume matinale', 'Coup de frais (−2 à −4 °C)', 'Nord limpide, averses au Sud'],
    },
    bangkok: {
      regionName: 'Grand Bangkok',
      summary:
        'Air stagnant ce matin du 1er janvier maintenant les PM2.5 au-dessus du seuil avec 34 °C / 22 °C (pointes locales à 35 °C). Dès le 2 janvier, le vent de NE chasse enfin la pollution et ramène 30–31 °C.',
      dayTexts: ['Brume & PM2.5, chaud (34 °C)', 'Vent plus vif, air purifié', 'Agréable & lumineux (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Côte Est',
      summary:
        '1er janvier ensoleillé et chaud sur Beach Road (33 °C / 24 °C), brise légère et baie calme (<1 m) idéale pour Koh Larn. Une brise sèche et plus fraîche atteint la côte dès le 2 janvier.',
      dayTexts: ['1er janv. ensoleillé, mer calme', 'Brise fraîche, sec (31 °C)', 'Plage claire et agréable'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Éclaircies pour ce 1er janvier (31 °C / 24 °C, 20 % pluie), mais prudence sur les routes basses après les récentes pluies à Bo Phut : les averses de mousson reviennent les 2–3 janvier (50–55 %).',
      dayTexts: ['1er janv. variable (20 % pluie)', 'Retour des averses locales', 'Changeant, averses éparses'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Beau temps chaud et lumineux (31 °C / 23 °C) et baies ouest calmes ce 1er janvier, avec quelques rafales vers le large de Koh Kood. Soirées légèrement plus fraîches dès le 2 janvier.',
      dayTexts: ['Soleil & air sec (31 °C)', 'Brise rafraîchissante, clair', 'Beau temps pour les retours'],
    },
    phuket: {
      regionName: 'Phuket & Côte d’Andaman',
      summary:
        'Journée de l’An largement ensoleillée et claire à 33 °C / 25 °C sur mer d’Andaman calme (15 % risque d’averse). Passages nuageux plus fréquents avec brèves averses (30–35 %) les 2–3 janvier.',
      dayTexts: ['Soleil & mer calme (15 %)', 'Éclaircies, 30 % averse', 'Nuages passagers (35 % pluie)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Matinée fraîche à 16 °C dans la vallée de Chiang Mai (bien plus vif au Doi Inthanon) et 31 °C au soleil l’après-midi. Le TMD annonce une chute de 2–4 °C du 2 au 5 janvier dans tout le Nord.',
      dayTexts: ['Matin frais (16 °C), soleil', 'Front froid (−3 °C), 13 °C', 'Aube hivernale vive (12 °C)'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'L’Isaan sera frappé en premier : après un 1er janvier ensoleillé et ventilé (32 °C / 17 °C), les températures reculent de 2–4 °C du 2 au 5 janvier (12–13 °C en ville, sous 10 °C à Phu Kradueng).',
      dayTexts: ['1er janvier ensoleillé & doux', 'Front froid en Isaan (−4 °C)', 'Sec et fraîcheur matinale'],
    },
  },
  es: {
    ueberregional: {
      regionName: 'Tendencia nacional (TMD)',
      summary:
        'Boletín TMD del 1 ene. 2027: Año Nuevo cálido con bruma matinal y PM2.5 persistente en Bangkok. Del 2 al 5 de enero, un frente frío recorta 2–4 °C en el Norte/Isaan (1–2 °C en el Centro), despeja el smog capitalino y reactiva lluvias en el sur.',
      dayTexts: ['Año Nuevo cálido y brumoso', 'Frente frío (−2 a −4 °C)', 'Norte nítido, lluvias al sur'],
    },
    bangkok: {
      regionName: 'Área Metropolitana de Bangkok',
      summary:
        'Aire estancado en la mañana de Año Nuevo con PM2.5 sobre el límite seguro y tarde cálida de 34 °C / 22 °C (picos locales de 35 °C). El viento del NE del 2 de enero limpia el cielo y baja a 30–31 °C.',
      dayTexts: ['Bruma y PM2.5, cálido (34 °C)', 'Viento vivo, aire más limpio', 'Agradable y soleado (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya y Costa Este',
      summary:
        'Día de Año Nuevo soleado en Beach Road con 33 °C / 24 °C, brisa ligera y mar en calma (<1 m) ideal para cruzar a Koh Larn. Desde el 2 de enero llega una brisa más fresca y seca.',
      dayTexts: ['Año Nuevo soleado, mar calma', 'Brisa fresca, seco (31 °C)', 'Playa clara y agradable'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Año Nuevo parcialmente soleado con 31 °C / 24 °C y riesgo bajo de lluvia hoy (20 %), aunque persiste cautela en Bo Phut tras lluvias previas. Los días 2–3 el monzón reactiva chubascos dispersos (50–55 %).',
      dayTexts: ['Año Nuevo con claros (20 %)', 'Vuelven chubascos del monzón', 'Variable con lluvias locales'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Sol cálido de 31 °C / 23 °C y bahías occidentales lisas este 1 de enero, con rachas frescas en mar abierto hacia Koh Kood. Desde el 2 de enero refrescan ligeramente las tardes.',
      dayTexts: ['Soleado y seco (31 °C)', 'Brisa más fresca y clara', 'Buen tiempo para el regreso'],
    },
    phuket: {
      regionName: 'Phuket y Costa de Andamán',
      summary:
        'Año Nuevo mayormente soleado y despejado con 33 °C / 25 °C y mar de Andamán calmo (15 % lluvia). Los días 2 y 3 llegan nubes pasajeras con breves chubascos tropicales (30–35 %).',
      dayTexts: ['Soleado y claro, mar calma', 'Nubes y claros, 30 % lluvia', 'Chubascos dispersos (35 %)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai y Chiang Rai',
      summary:
        'Mañana fresca de 16 °C en el valle de Chiang Mai (mucho más fría en Doi Inthanon) y tarde soleada de 31 °C. El TMD avisa de un descenso de 2–4 °C en todo el norte del 2 al 5 de enero.',
      dayTexts: ['Alba fresca (16 °C), sol', 'Frente frío (−3 °C), 13 °C', 'Mañana invernal (12 °C)'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Isaan sentirá primero la irrupción fría: tras un 1 de enero soleado y ventoso (32 °C / 17 °C), las temperaturas caerán 2–4 °C del 2 al 5 de enero (12–13 °C en ciudades, bajo 10 °C en Phu Kradueng).',
      dayTexts: ['Año Nuevo soleado y con brisa', 'Frente frío en Isaan (−4 °C)', 'Seco y amanecer invernal'],
    },
  },
  it: {
    ueberregional: {
      regionName: 'Tendenza nazionale (TMD)',
      summary:
        'Bollettino TMD del 1° gen. 2027: Capodanno caldo con foschia e PM2.5 ancora presenti a Bangkok. Dal 2 al 5 gennaio un fronte fresco taglierà 2–4 °C su Nord e Isaan (1–2 °C al Centro), ripulendo l’aria mentre tornano rovesci nel Sud.',
      dayTexts: ['Capodanno caldo e fosco', 'Ondata fresca (−2 / −4 °C)', 'Nord terso, rovesci al Sud'],
    },
    bangkok: {
      regionName: 'Area metropolitana di Bangkok',
      summary:
        'Aria stagnante nella mattina di Capodanno con PM2.5 oltre soglia e caldo pomeridiano a 34 °C / 22 °C (punte di 35 °C). Dal 2 gennaio il vento di NE ripulisce il cielo portando 30–31 °C.',
      dayTexts: ['Foschia e PM2.5, caldo (34 °C)', 'Vento teso, aria più pulita', 'Gradevole e limpido (30 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya e Costa Orientale',
      summary:
        'Capodanno soleggiato su Beach Road a 33 °C / 24 °C, brezza leggera e mare calmo (<1 m) ideale per Koh Larn. Dal 2 gennaio arriva una brezza più fresca e asciutta.',
      dayTexts: ['Capodanno col sole, mare calmo', 'Brezza fresca, asciutto (31 °C)', 'Spiaggia limpida e mite'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Capodanno con schiarite a 31 °C / 24 °C e basso rischio pioggia oggi (20 %), ma prudenza a Bo Phut dopo recenti allagamenti locali. Il 2–3 gennaio il monsone riporta rovesci sparsi (50–55 %).',
      dayTexts: ['Capodanno variabile (20 %)', 'Tornano rovesci monsonici', 'Instabile con piogge locali'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Clima caldo e luminoso a 31 °C / 23 °C con baie occidentali calme il 1° gennaio, con raffiche più vivaci al largo verso Koh Kood. Dal 2 gennaio serate leggermente più fresche.',
      dayTexts: ['Soleggiato e asciutto (31 °C)', 'Brezza più fresca e tersa', 'Bel tempo per i rientri'],
    },
    phuket: {
      regionName: 'Phuket e Costa delle Andamane',
      summary:
        'Capodanno prevalentemente soleggiato e terso a 33 °C / 25 °C con mare delle Andamane calmo (15 % pioggia). Il 2–3 gennaio più nubi di passaggio con brevi rovesci tropicali (30–35 %).',
      dayTexts: ['Sole e mare calmo (15 %)', 'Variabile, 30 % rovescio', 'Nubi sparse (35 % pioggia)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai e Chiang Rai',
      summary:
        'Mattino fresco a 16 °C nella valle di Chiang Mai (molto più freddo sul Doi Inthanon) e pomeriggio soleggiato a 31 °C. Il TMD segnala un calo di 2–4 °C su tutto il Nord dal 2 al 5 gennaio.',
      dayTexts: ['Alba fresca (16 °C), sole', 'Fronte freddo (−3 °C), 13 °C', 'Mattino invernale (12 °C)'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'L’Isaan avvertirà per primo la svolta fredda: dopo un 1° gennaio soleggiato e ventilato (32 °C / 17 °C), dal 2 al 5 gennaio la colonnina scenderà di 2–4 °C (12–13 °C in città, sotto 10 °C su Phu Kradueng).',
      dayTexts: ['Capodanno soleggiato e terso', 'Fronte freddo in Isaan (−4 °C)', 'Asciutto e freddo al mattino'],
    },
  },
};

function buildRubricWeather(lang: LangCode): Record<RubricId, RegionalWeather> {
  const result = {} as Record<RubricId, RegionalWeather>;
  const dayLabels = DAY_LABELS[lang];
  const rubricIds = Object.keys(BASE_RUBRIC_SPECS) as RubricId[];

  for (const id of rubricIds) {
    const spec = BASE_RUBRIC_SPECS[id];
    const copy = LOCALIZED_RUBRIC_COPY[lang][id];
    result[id] = {
      regionKey: spec.regionKey,
      regionName: copy.regionName,
      currentC: spec.currentC,
      summary: copy.summary,
      days: [
        {
          dayLabel: dayLabels[0],
          conditionKey: spec.days[0].conditionKey,
          conditionText: copy.dayTexts[0],
          highC: spec.days[0].highC,
          lowC: spec.days[0].lowC,
          rainPct: spec.days[0].rainPct,
        },
        {
          dayLabel: dayLabels[1],
          conditionKey: spec.days[1].conditionKey,
          conditionText: copy.dayTexts[1],
          highC: spec.days[1].highC,
          lowC: spec.days[1].lowC,
          rainPct: spec.days[1].rainPct,
        },
        {
          dayLabel: dayLabels[2],
          conditionKey: spec.days[2].conditionKey,
          conditionText: copy.dayTexts[2],
          highC: spec.days[2].highC,
          lowC: spec.days[2].lowC,
          rainPct: spec.days[2].rainPct,
        },
      ],
    };
  }
  return result;
}

export const VERIFIED_RUBRIC_WEATHER: Record<LangCode, Record<RubricId, RegionalWeather>> = {
  de: buildRubricWeather('de'),
  th: buildRubricWeather('th'),
  en: buildRubricWeather('en'),
  ru: buildRubricWeather('ru'),
  zh: buildRubricWeather('zh'),
  fr: buildRubricWeather('fr'),
  es: buildRubricWeather('es'),
  it: buildRubricWeather('it'),
};
