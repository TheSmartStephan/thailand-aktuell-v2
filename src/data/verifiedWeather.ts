import type { LangCode, NewspaperEdition, RegionalWeather, RubricId } from './types';

/**
 * Verified live official weather dataset for Issue No. 21 (2 January – 4 January 2027).
 *
 * Primary sources queried on 2 Jan 2027:
 * - Thai Meteorological Department (TMD) Daily Weather Forecast & Cold-Surge / Lower Gulf Advisory
 *   (issued 2 Jan 2027: moderate high-pressure cold surge from China arrives across upper Thailand
 *   Jan 2–5 dropping Isaan temperatures by 2–4 °C and North/Central by 1–2 °C with brisk NE winds
 *   clearing Bangkok PM2.5 smog below threshold; strengthening NE monsoon triggers heavy rain &
 *   2.3 m waves across Koh Samui and the lower Gulf; dry breezy 39 km/h gusts & red flags in Pattaya)
 * - TMD Regional Observations & 3-Day Provincial Outlook (2 Jan – 4 Jan 2027)
 */
export const VERIFIED_WEATHER_METADATA = {
  tmdWarningNumber: 'TMD 02.01.2027',
  issuedAtIso: '2027-01-02T06:00:00+07:00',
  effectiveThroughDate: '2027-01-04',
  verifiedAtIso: '2027-01-02T07:30:00+07:00',
} as const;

type FrontCity = NewspaperEdition['frontWeatherCities'][number];
type ConditionKey = FrontCity['conditionKey'];

interface BaseFrontCitySpec {
  highC: number;
  lowC: number;
  conditionKey: ConditionKey;
}

const BASE_FRONT_CITIES: readonly BaseFrontCitySpec[] = [
  { highC: 35, lowC: 22, conditionKey: 'sun' },           // 0 Bangkok (35/22, brisk NE winds clear PM2.5 smog, 0% rain)
  { highC: 32, lowC: 24, conditionKey: 'sun' },           // 1 Pattaya (32/24, dry & breezy 39 km/h gusts, red beach flags)
  { highC: 31, lowC: 22, conditionKey: 'sun' },           // 2 Hua Hin (31/22, bright & breezy coastal Saturday)
  { highC: 33, lowC: 27, conditionKey: 'partly-cloudy' }, // 3 Phuket (33/27, warm 25% shower today; 55–65% Sun–Mon)
  { highC: 32, lowC: 24, conditionKey: 'partly-cloudy' }, // 4 Krabi (32/24, warm intervals, 25% passing shower)
  { highC: 26, lowC: 23, conditionKey: 'rain' },          // 5 Koh Samui (26/23, 95% monsoon rain, 2.3 m waves, TMD warning)
  { highC: 31, lowC: 23, conditionKey: 'sun' },           // 6 Koh Chang (31/23, sunny & breezy high-season weather)
  { highC: 28, lowC: 23, conditionKey: 'rain' },          // 7 Hat Yai (28/23, 80% lower-Gulf monsoon rain)
  { highC: 28, lowC: 20, conditionKey: 'cool-clear' },    // 8 Chiang Mai (28/20, cold surge, Doi Inthanon 6–14 °C, clean air)
  { highC: 26, lowC: 13, conditionKey: 'cool-clear' },    // 9 Chiang Rai (26/13, crisp winter cold surge, morning mist)
  { highC: 29, lowC: 14, conditionKey: 'cool-clear' },    // 10 Isaan (Korat) (29/14, cold snap −2 to −4 °C, 36 km/h wind)
  { highC: 28, lowC: 13, conditionKey: 'cool-clear' },    // 11 Khon Kaen (28/13, crisp dry cold front, chilly night)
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
    'Wind fegt PM2.5 frei, sonnig & trocken (0 % Regen)',
    'Trocken & windig (39 km/h), rote Flaggen am Strand',
    'Sonnig & luftig, frische Nordostbrise',
    'Warm & heiter (25 %), ab Sonntag mehr Schauer',
    'Sonnige Abschnitte, 25 % kurzer Schauer',
    'Monsunregen (95 %), 2,3 m Wellen — TMD-Warnung',
    'Sonnig & freundlich, ruhige Westbuchten',
    'Starke Monsunschauer im unteren Süden (80 %)',
    'Kältefront, klare Luft, Gipfel 6–14 °C',
    'Knackig kalt am Morgen (13 °C), klarer Himmel',
    'Kälteeinbruch (−2 bis −4 °C), 36 km/h Wind',
    'Kühl & trocken, frischer Nordostwind',
  ],
  th: [
    'ลมหนาวพัดฝุ่น PM2.5 คลี่คลาย ฟ้าโปร่งไร้ฝน (0%)',
    'แดดดีลมแรง (39 กม./ชม.) ธงแดงเตือนคลื่นชายฝั่ง',
    'แดดสดใส ลมตะวันออกเฉียงเหนือพัดเย็นสบาย',
    'อบอุ่นมีเมฆบางส่วน (ฝน 25%) วันอาทิตย์ฝนเพิ่ม',
    'แดดสลับเมฆ โอกาสฝนผ่าน 25%',
    'มรสุมฝนตกชุก 95% คลื่นสูง 2.3 ม. — เตือนภัยอ่าวไทย',
    'แดดสวยลมโชย อ่าวฝั่งตะวันตกน้ำใสสงบ',
    'ฝนมรสุมชุกภาคใต้ตอนล่าง (80%)',
    'ลมหนาวลงอากาศใส ยอดดอยอินทนนท์ 6–14 °C',
    'เช้าหนาวจัด (13 °C) ฟ้าโปร่งใสตลอดวัน',
    'อีสานหนาวลงฮวบ 2–4 °C ลมแรง 36 กม./ชม.',
    'อากาศแห้งและเย็นลงชัดเจน ลมหนาวพัดแรง',
  ],
  en: [
    'Brisk NE wind clears PM2.5 smog, dry & sunny (0%)',
    'Dry & breezy (39 km/h gusts), red beach flags',
    'Sunny & crisp, brisk coastal NE breeze',
    'Warm intervals (25% rain), wetter Sun–Mon',
    'Warm bright spells, 25% passing shower',
    'Monsoon rain (95%), 2.3 m waves — TMD warning',
    'Sunny & breezy, clear high-season bays',
    'Heavy lower-Gulf monsoon showers (80%)',
    'Cold surge clears haze, mountain peaks 6–14 °C',
    'Crisp 13 °C winter morning, bright blue skies',
    'Cold snap (−2 to −4 °C), brisk 36 km/h NE wind',
    'Cool & dry cold surge, crisp winter air',
  ],
  ru: [
    'Ветер очистил воздух от PM2.5, ясно и сухо (0 %)',
    'Сухо и ветрено (39 км/ч), красные флаги на пляжах',
    'Солнечно и свежо, бодрый прибрежный бриз',
    'Тепло, 25 % дождь; в вс–пн осадков больше',
    'Солнечные прояснения, 25 % краткий дождь',
    'Муссонный ливень (95 %), волны 2,3 м — предупреждение',
    'Солнечно и свежо, чистые западные бухты',
    'Сильные муссонные дожди на крайнем юге (80 %)',
    'Холодный фронт, чистый воздух, горы 6–14 °C',
    'Морозное утро (13 °C), ясное зимнее небо',
    'Резкое похолодание (−2…−4 °C), ветер 36 км/ч',
    'Прохладно и сухо, свежий северо-восточный ветер',
  ],
  zh: [
    '强劲东北风吹散PM2.5，晴朗干爽（降雨0%）',
    '晴朗多风（阵风39公里/时），海滩挂红旗',
    '晴朗通透，海岸东北清风阵阵',
    '温暖多云间晴（降雨25%），周日降雨增多',
    '晴间多云，25%短时阵雨',
    '季风强降雨（95%），2.3米大浪——气象局预警',
    '晴朗清风，西岸海湾清澈平静',
    '泰南低纬地区季风强阵雨（80%）',
    '冷空气吹散烟霾，高山顶6–14 °C',
    '清晨寒意13 °C，冬日蓝天通透',
    '降温2–4 °C，东北风36公里/时',
    '干爽转冷，昼夜温差拉大',
  ],
  fr: [
    'Le vent chasse les PM2.5, soleil sec (0 % pluie)',
    'Sec et venteux (39 km/h), drapeaux rouges en mer',
    'Ensoleillé et vivifiant, brise de NE',
    'Chaud et variable (25 %), averses dim.–lun.',
    'Éclaircies chaudes, 25 % risque d’averse',
    'Pluies de mousson (95 %), houle 2,3 m — alerte TMD',
    'Soleil et brise douce, baies limpides',
    'Fortes averses de mousson au Sud (80 %)',
    'Front froid, air pur, sommets à 6–14 °C',
    'Matin vif (13 °C), grand ciel bleu d’hiver',
    'Coup de froid (−2 à −4 °C), vent à 36 km/h',
    'Frais et sec, air hivernal tonique',
  ],
  es: [
    'El viento despeja el PM2.5, sol y seco (0 %)',
    'Seco y ventoso (39 km/h), banderas rojas en playa',
    'Soleado y fresco, brisa viva del NE',
    'Cálido con claros (25 %), más lluvia dom.–lun.',
    'Intervalos soleados, 25 % chubasco breve',
    'Lluvia monzónica (95 %), olas 2,3 m — aviso TMD',
    'Soleado y ventilado, bahías cristalinas',
    'Fuertes lluvias monzónicas en el sur (80 %)',
    'Frente frío limpia el cielo, cumbres 6–14 °C',
    'Mañana fría (13 °C), cielo azul nítido',
    'Desplome térmico (−2 a −4 °C), viento 36 km/h',
    'Fresco y seco, ráfagas del noreste',
  ],
  it: [
    'Il vento spazza via il PM2.5, sole e asciutto (0 %)',
    'Asciutto e ventoso (39 km/h), bandiere rosse',
    'Soleggiato e frizzante, brezza tesa di NE',
    'Caldo variabile (25 %), più rovesci dom.–lun.',
    'Schiarite calde, 25 % breve rovescio',
    'Pioggia monsonica (95 %), onde 2,3 m — allerta TMD',
    'Sole e brezza leggera, baie limpide',
    'Forti piogge monsoniche nell’estremo Sud (80 %)',
    'Fronte freddo, aria tersa, vette 6–14 °C',
    'Mattino rigido (13 °C), cielo azzurro limpido',
    'Crollo termico (−2 / −4 °C), vento 36 km/h',
    'Fresco e asciutto, aria invernale secca',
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
      { conditionKey: 'cool-clear', highC: 35, lowC: 14, rainPct: 15 },
      { conditionKey: 'cool-clear', highC: 32, lowC: 12, rainPct: 20 },
      { conditionKey: 'cool-clear', highC: 31, lowC: 12, rainPct: 15 },
    ],
  },
  bangkok: {
    regionKey: 'bangkok',
    currentC: 33,
    days: [
      { conditionKey: 'sun', highC: 35, lowC: 22, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 32, lowC: 20, rainPct: 5 },
      { conditionKey: 'cool-clear', highC: 31, lowC: 19, rainPct: 5 },
    ],
  },
  pattaya: {
    regionKey: 'pattaya',
    currentC: 31,
    days: [
      { conditionKey: 'sun', highC: 32, lowC: 24, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 31, lowC: 22, rainPct: 5 },
      { conditionKey: 'sun', highC: 31, lowC: 22, rainPct: 5 },
    ],
  },
  'koh-samui': {
    regionKey: 'samui',
    currentC: 26,
    days: [
      { conditionKey: 'rain', highC: 26, lowC: 23, rainPct: 95 },
      { conditionKey: 'rain', highC: 27, lowC: 23, rainPct: 75 },
      { conditionKey: 'partly-cloudy', highC: 29, lowC: 24, rainPct: 40 },
    ],
  },
  'koh-chang': {
    regionKey: 'chang',
    currentC: 30,
    days: [
      { conditionKey: 'sun', highC: 31, lowC: 23, rainPct: 5 },
      { conditionKey: 'sun', highC: 30, lowC: 22, rainPct: 5 },
      { conditionKey: 'sun', highC: 30, lowC: 22, rainPct: 10 },
    ],
  },
  phuket: {
    regionKey: 'phuket',
    currentC: 31,
    days: [
      { conditionKey: 'partly-cloudy', highC: 33, lowC: 27, rainPct: 25 },
      { conditionKey: 'rain', highC: 31, lowC: 26, rainPct: 65 },
      { conditionKey: 'rain', highC: 31, lowC: 26, rainPct: 55 },
    ],
  },
  'chiang-mai': {
    regionKey: 'chiang-mai',
    currentC: 27,
    days: [
      { conditionKey: 'cool-clear', highC: 28, lowC: 20, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 27, lowC: 16, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 27, lowC: 15, rainPct: 0 },
    ],
  },
  isaan: {
    regionKey: 'isaan',
    currentC: 28,
    days: [
      { conditionKey: 'cool-clear', highC: 29, lowC: 14, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 27, lowC: 12, rainPct: 0 },
      { conditionKey: 'cool-clear', highC: 27, lowC: 12, rainPct: 0 },
    ],
  },
};

const DAY_LABELS: Record<LangCode, readonly [string, string, string]> = {
  de: ['Sa 02.01.', 'So 03.01.', 'Mo 04.01.'],
  th: ['ส 02.01.', 'อา 03.01.', 'จ 04.01.'],
  en: ['Sat 02.01.', 'Sun 03.01.', 'Mon 04.01.'],
  ru: ['Сб 02.01.', 'Вс 03.01.', 'Пн 04.01.'],
  zh: ['周六 02.01.', '周日 03.01.', '周一 04.01.'],
  fr: ['Sam 02.01.', 'Dim 03.01.', 'Lun 04.01.'],
  es: ['Sáb 02.01.', 'Dom 03.01.', 'Lun 04.01.'],
  it: ['Sab 02.01.', 'Dom 03.01.', 'Lun 04.01.'],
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
        'TMD-Bericht vom 02.01.2027: Das angekündigte chinesische Kältehoch ist eingetroffen! Im Isaan fallen die Werte um 2–4 °C, im Norden und Zentrum um 1–2 °C, während lebhafter Nordostwind den PM2.5-Smog aus Bangkok vertreibt. Gleichzeitig verstärkt sich der Monsun im unteren Golf von Thailand mit Starkregen und 2,3 m Wellen.',
      dayTexts: ['Kältefront & sauberere Luft', 'Kühler Morgen (12 °C), Golf nass', 'Trockener Norden, freundlich'],
    },
    bangkok: {
      regionName: 'Großraum Bangkok',
      summary:
        'Aufatmen in der Hauptstadt: Lebhafter Nordostwind bläst den Feinstaub heute stadtweit unter den Grenzwert (Schnitt 34 µg/m³) bei sonnig-trockenen 35 °C / 22 °C (0 % Regen). Am Sonntag und Montag sinken die Temperaturen weiter auf angenehme 31–32 °C.',
      dayTexts: ['Sonnig, Wind fegt PM2.5 weg', 'Kühler & klar (32 °C)', 'Angenehmer Wochenstart (31 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Ostküste',
      summary:
        'Trockenes, sonniges 32 °C / 24 °C Wetter an Land (0 % Regen), doch draußen auf der Bucht pfeifen 39-km/h-Nordostböen! Die Marinebehörde hat rote Strandflaggen gehisst und Kleinboote nach Koh Larn ausgesetzt; erst am Montag beruhigt sich die See.',
      dayTexts: ['Sonnig, 39 km/h Böen, rote Flaggen', 'Frisch & trocken (31 °C)', 'Freundlich, See beruhigt sich'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'TMD-Monsunwarnung für den unteren Golf: Auf Koh Samui regnet es heute mit 95 % Wahrscheinlichkeit kräftig bei kühlen 26 °C / 23 °C und 2,3 m hohen Wellen. Auch der Sonntag bleibt nass (75 %), bevor der Montag erste hellere Lücken (40 %) bringt.',
      dayTexts: ['Starkregen (95 %), 2,3 m Wellen', 'Weiterhin nass & windig (75 %)', 'Allmählich freundlichere Pausen'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Kontrastprogramm zum stürmischen unteren Golf: Rund um Koh Chang, Koh Kood und Koh Mak hält das sonnig-freundliche Hochsaisonwetter bei 31 °C / 23 °C (5 % Regen) und klarem Schnorchelwasser durchgehend bis Montag an.',
      dayTexts: ['Sonnig & klar (31 °C)', 'Freundliches Inselwetter (30 °C)', 'Trocken & beste Sicht im Meer'],
    },
    phuket: {
      regionName: 'Phuket & Andamanenküste',
      summary:
        'Heute noch warm und überwiegend freundlich bei 33 °C / 27 °C und nur 25 % Schauerrisiko an den Stränden von Patong bis Kata. Am Sonntag (65 %) und Montag (55 %) ziehen jedoch vermehrt tropische Regenschauer über die Andamanenküste.',
      dayTexts: ['Warm & meist freundlich (25 %)', 'Tropische Schauer (65 % Regen)', 'Wechselhaft mit Schauern (55 %)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Frischer Nordostwind spült Dunst aus dem Tal und drückt Chiang Mais Tageshöchstwerte auf angenehme 28 °C / 20 °C (0 % Regen), während es auf dem Doi Inthanon auf winterliche 6–14 °C abkühlt. Am Sonntag und Montag morgens noch frischer (15–16 °C).',
      dayTexts: ['Klar & kühl, Gipfel 6–14 °C', 'Knackig frisch (16 °C), sonnig', 'Kühler Morgen (15 °C), wolkenlos'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Der Nordosten spürt die Kaltfront am stärksten: 2–4 °C Temperatursturz auf 29 °C / 14 °C in Korat (28 °C / 13 °C in Khon Kaen) bei böigen 36 km/h Winden und 0 % Regen. Auf dem Rückreise-Korridor M6/Mittraphap bleiben die Straßen trocken, aber morgens eisig frisch.',
      dayTexts: ['Kälteschub (−4 °C), 36 km/h Wind', 'Winterlich kühl am Morgen (12 °C)', 'Trocken, klar & frisch (27 °C)'],
    },
  },
  th: {
    ueberregional: {
      regionName: 'แนวโน้มทั่วประเทศ (กรมอุตุฯ)',
      summary:
        'ประกาศกรมอุตุฯ 2 ม.ค. 2027: มวลอากาศเย็นกำลังปานกลางจากจีนแผ่ลงปกคลุมไทยตอนบนแล้ว อีสานอุณหภูมิลดฮวบ 2–4 °C เหนือ-กลางลด 1–2 °C ลมแรงช่วยพัดฝุ่น PM2.5 กรุงเทพฯ ลดต่ำกว่าเกณฑ์ ขณะที่อ่าวไทยตอนล่างมีฝนชุกและคลื่นสูง 2.3 เมตร',
      dayTexts: ['ลมหนาวมาเยือน อากาศโปร่งใส', 'เช้าเย็นจัด (12 °C) อ่าวไทยมีฝน', 'ตอนบนแห้งเย็น ฟ้าเปิดสวยงาม'],
    },
    bangkok: {
      regionName: 'กรุงเทพฯ และปริมณฑล',
      summary:
        'ชาวกรุงหายใจโล่งขึ้น: ลมตะวันออกเฉียงเหนือพัดแรงช่วยระบายฝุ่น PM2.5 ลงต่ำกว่ามาตรฐาน (เฉลี่ย 34 µg/m³) แดดดีไร้ฝน 35 / 22 °C (ฝน 0%) วันอาทิตย์และจันทร์อากาศจะเย็นสบายลงเหลือ 31–32 °C',
      dayTexts: ['แดดดี ลมพัดฝุ่น PM2.5 ลดลง', 'อากาศเย็นลงและฟ้าใส (32 °C)', 'เริ่มต้นสัปดาห์สบาย (31 °C)'],
    },
    pattaya: {
      regionName: 'พัทยาและฝั่งตะวันออก',
      summary:
        'บนฝั่งแดดดีแห้งสบาย 32 / 24 °C (ฝน 0%) แต่ในทะเลลมกระโชกแรงถึง 39 กม./ชม. เจ้าท่าพัทยาปักธงแดงเตือนและงดเรือเล็กไปเกาะล้าน ช่วงวันจันทร์คลื่นลมจึงเริ่มเบาลง',
      dayTexts: ['แดดดี ลม 39 กม./ชม. ปักธงแดง', 'ลมเย็นสบาย ฟ้าโปร่ง (31 °C)', 'ทะเลเริ่มสงบ แดดสดใส'],
    },
    'koh-samui': {
      regionName: 'เกาะสมุย · พะงัน · เกาะเต่า',
      summary:
        'กรมอุตุฯ เตือนมรสุมอ่าวไทยตอนล่าง: เกาะสมุยวันนี้โอกาสฝนตกหนักสูงถึง 95% อุณหภูมิเย็นลงเหลือ 26 / 23 °C และคลื่นสูงราว 2.3 เมตร วันอาทิตย์ยังมีฝนชุก (75%) ก่อนเริ่มคลี่คลายในวันจันทร์ (40%)',
      dayTexts: ['ฝนตกชุก 95% คลื่นสูง 2.3 ม.', 'ยังมีฝนและลมแรงต่อเนื่อง (75%)', 'ฝนเริ่มซา มีช่วงแดดสลับ'],
    },
    'koh-chang': {
      regionName: 'เกาะช้าง · เกาะกูด · ตราด',
      summary:
        'ตรงข้ามกับอ่าวไทยตอนล่างอย่างสิ้นเชิง: หมู่เกาะตราดยังคงสดใสรับไฮซีซัน 31 / 23 °C (ฝน 5%) น้ำทะเลฝั่งเกาะกูดและเกาะหมากใสกริ๊บตลอดช่วงวันที่ 2–4 มกราคม',
      dayTexts: ['แดดสวยไร้ฝน (31 °C)', 'อากาศเกาะแจ่มใสต่อเนื่อง (30 °C)', 'ฟ้าเปิด น้ำทะเลใสเหมาะดำน้ำ'],
    },
    phuket: {
      regionName: 'ภูเก็ตและฝั่งอันดามัน',
      summary:
        'วันเสาร์ยังอบอุ่นและแดดดีเป็นส่วนใหญ่ 33 / 27 °C โอกาสฝนวันนี้เพียง 25% แต่ช่วงวันอาทิตย์ (65%) และวันจันทร์ (55%) จะมีกลุ่มเมฆฝนกระจายเข้ามาทางฝั่งอันดามันมากขึ้น',
      dayTexts: ['อบอุ่นแดดสลับเมฆ (ฝน 25%)', 'มีฝนฟ้าคะนองกระจาย (65%)', 'เมฆมากพร้อมฝนเป็นช่วงๆ (55%)'],
    },
    'chiang-mai': {
      regionName: 'เชียงใหม่และเชียงราย',
      summary:
        'ลมหนาวพัดหมอกควันจางลง เชียงใหม่กลางวันเย็นสบาย 28 / 20 °C (ฝน 0%) ส่วนยอดดอยอินทนนท์หนาวจัด 6–14 °C วันอาทิตย์และจันทร์ตอนเช้าจะยิ่งเย็นลงเหลือ 15–16 °C ในตัวเมือง',
      dayTexts: ['ฟ้าใสเย็นสบาย ยอดดอย 6–14 °C', 'เช้าหนาวสดชื่น (16 °C)', 'เช้าเย็นจัด (15 °C) ฟ้าโปร่ง'],
    },
    isaan: {
      regionName: 'อีสาน (โคราช · ขอนแก่น · อุดรธานี)',
      summary:
        'ภาคอีสานรับลมหนาวเต็มแรงที่สุด: อุณหภูมิลดฮวบ 2–4 °C โคราช 29 / 14 °C และขอนแก่น 28 / 13 °C พร้อมลมแรง 36 กม./ชม. และไร้ฝน ถนนมิตรภาพและมอเตอร์เวย์ M6 แห้งแต่เช้าหนาวเย็นจัด',
      dayTexts: ['หนาวลงฮวบ (−4 °C) ลม 36 กม./ชม.', 'เช้าหนาวจัด (12 °C) ฟ้าใส', 'แห้งเย็นสบายตลอดวัน (27 °C)'],
    },
  },
  en: {
    ueberregional: {
      regionName: 'National Trend (TMD)',
      summary:
        'TMD 2 Jan 2027 report: the Chinese cold surge has arrived! Isaan drops 2–4 °C and North/Central 1–2 °C as brisk NE winds sweep PM2.5 smog out of Bangkok. Meanwhile, a stronger NE monsoon drives heavy rain and 2.3 m waves across Koh Samui and the lower Gulf.',
      dayTexts: ['Cold surge & cleaner air', 'Crisp dawn (12 °C), wet Gulf', 'Dry sunny North, calmer South'],
    },
    bangkok: {
      regionName: 'Greater Bangkok',
      summary:
        'Clean-air relief for the capital: brisk NE winds push PM2.5 below safe limits citywide (34 µg/m³ avg) under sunny, dry 35 °C / 22 °C skies (0% rain). Sunday and Monday cool further to a pleasant 31–32 °C.',
      dayTexts: ['Sunny, winds clear PM2.5', 'Cooler & clear (32 °C)', 'Pleasant workweek start (31 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Eastern Seaboard',
      summary:
        'Dry and bright ashore at 32 °C / 24 °C (0% rain), but offshore 39 km/h NE gusts triggered red beach flags and small-craft suspensions for Koh Larn crossings. Seas ease noticeably by Monday.',
      dayTexts: ['Sunny, 39 km/h gusts, red flags', 'Crisp & dry breeze (31 °C)', 'Bright, calmer bay waters'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'TMD Lower Gulf monsoon warning: Koh Samui faces a 95% chance of heavy rain today at a cool 26 °C / 23 °C with 2.3 m waves. Sunday stays wet and windy (75%) before brighter breaks arrive Monday (40%).',
      dayTexts: ['Heavy rain (95%), 2.3 m waves', 'Wet & breezy monsoon (75%)', 'Gradual brighter breaks (40%)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'A world apart from the stormy lower Gulf: Trat’s archipelago enjoys classic dry high-season sunshine at 31 °C / 23 °C (5% rain) and crystal-clear snorkeling bays right through Monday.',
      dayTexts: ['Sunny & breezy (31 °C)', 'Bright island skies (30 °C)', 'Dry & crystal-clear waters'],
    },
    phuket: {
      regionName: 'Phuket & Andaman Coast',
      summary:
        'Warm and mostly bright today at 33 °C / 27 °C with just a 25% passing shower chance from Patong to Kata. Scattered tropical showers build across Sunday (65%) and Monday (55%).',
      dayTexts: ['Warm & mostly bright (25%)', 'Scattered showers (65% rain)', 'Unsettled spells (55% rain)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'Crisp NE winds scrub valley haze and trim Chiang Mai highs to a comfortable 28 °C / 20 °C (0% rain), while Doi Inthanon summits chill to 6–14 °C. Mornings turn even brisker Sun–Mon (15–16 °C).',
      dayTexts: ['Clear & cool, peaks 6–14 °C', 'Crisp morning (16 °C), sunny', 'Chilly dawn (15 °C), blue skies'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Isaan bears the brunt of the cold snap: temperatures plunge 2–4 °C to 29 °C / 14 °C in Korat (28 °C / 13 °C Khon Kaen) with gusty 36 km/h winds and 0% rain. Return highways M6 and Mittraphap stay dry but chilly at dawn.',
      dayTexts: ['Cold snap (−4 °C), 36 km/h wind', 'Winter chill at dawn (12 °C)', 'Dry, bright & crisp (27 °C)'],
    },
  },
  ru: {
    ueberregional: {
      regionName: 'Сводка по стране (TMD)',
      summary:
        'Сводка TMD от 02.01.2027: холодный антициклон из Китая уже в Таиланде! В Исане −2…−4 °C, на севере и в центре −1…−2 °C, свежий ветер очистил воздух Бангкока от PM2.5, а в нижнем Сиамском заливе усилились ливни и волны до 2,3 м.',
      dayTexts: ['Волна холода и чистый воздух', 'Морозное утро (12 °C), юг сырой', 'Сухой север, юг успокаивается'],
    },
    bangkok: {
      regionName: 'Большой Бангкок',
      summary:
        'Столица вздохнула свободно: порывистый северо-восточный ветер снизил PM2.5 ниже нормы (в среднем 34 µg/m³) при сухих и солнечных 35 °C / 22 °C (дождь 0 %). В вс–пн станет прохладнее: 31–32 °C.',
      dayTexts: ['Солнечно, ветер унёс PM2.5', 'Прохладнее и ясно (32 °C)', 'Комфортный старт недели (31 °C)'],
    },
    pattaya: {
      regionName: 'Паттайя и Восточное побережье',
      summary:
        'На суше сухо и солнечно (32 °C / 24 °C, дождь 0 %), но в бухте дуют порывы до 39 км/ч: вывешены красные флаги, малые катера на Ко Лан остановлены. К понедельнику море успокоится.',
      dayTexts: ['Солнце, ветер 39 км/ч, красные флаги', 'Свежо и сухо (31 °C)', 'Ясно, море становится тише'],
    },
    'koh-samui': {
      regionName: 'Самуи · Пханган · Ко Тао',
      summary:
        'Штормовое предупреждение TMD: на Самуи сегодня 95 % вероятности сильных дождей при 26 °C / 23 °C и волнах 2,3 м. Воскресенье останется дождливым (75 %), прояснения начнутся в понедельник (40 %).',
      dayTexts: ['Ливни (95 %), волны 2,3 м', 'Ветрено и дождливо (75 %)', 'Постепенные прояснения (40 %)'],
    },
    'koh-chang': {
      regionName: 'Ко Чанг · Ко Куд · Трат',
      summary:
        'Полный контраст со штормовым югом: архипелаг Трата радует сухим солнцем (31 °C / 23 °C, дождь 5 %) и кристально чистой водой у Ко Куда и Ко Мака все выходные.',
      dayTexts: ['Солнечно и свежо (31 °C)', 'Ясный островной день (30 °C)', 'Сухо, отличная видимость в море'],
    },
    phuket: {
      regionName: 'Пхукет и Андаманское побережье',
      summary:
        'Сегодня ещё тепло и преимущественно ясно (33 °C / 27 °C, риск дождя 25 %), но в воскресенье (65 %) и понедельник (55 %) над Андаманским побережьем пройдут тропические ливни.',
      dayTexts: ['Тепло, мало осадков (25 %)', 'Тропические ливни (65 %)', 'Переменно с дождями (55 %)'],
    },
    'chiang-mai': {
      regionName: 'Чиангмай и Чианграй',
      summary:
        'Северо-восточный ветер развеял дымку и охладил долину до приятных 28 °C / 20 °C (0 % дождя), а на Дой Интаноне по-зимнему холодно: 6–14 °C. К понедельнику утра станут ещё бодрее (15 °C).',
      dayTexts: ['Ясно и свежо, горы 6–14 °C', 'Бодрое утро (16 °C), солнце', 'Прохладный рассвет (15 °C)'],
    },
    isaan: {
      regionName: 'Исан (Корат · Кхонкэн · Удонтхани)',
      summary:
        'Сильнее всех холод ощутил Исан: падение на 2–4 °C до 29 °C / 14 °C в Корате (28 °C / 13 °C в Кхонкэне) при ветре 36 км/ч и сухом небе (0 %). На загруженных трассах M6 и Миттрапхап сухо, но утром морозно.',
      dayTexts: ['Похолодание (−4 °C), ветер 36 км/ч', 'Зимнее утро (12 °C), ясно', 'Сухо, свежо и солнечно (27 °C)'],
    },
  },
  zh: {
    ueberregional: {
      regionName: '全国趋势（TMD）',
      summary:
        '泰国气象局2027年1月2日快报：中国冷高压正式南下！东北部骤降2–4 °C，北部与中部降1–2 °C，强劲东北风吹散曼谷PM2.5雾霾；同时泰国湾南部季风增强，苏梅岛迎来强降雨与2.3米大浪。',
      dayTexts: ['冷锋抵泰，空气转清', '清晨12 °C偏冷，南部多雨', '北部干爽晴朗，南部转缓'],
    },
    bangkok: {
      regionName: '大曼谷地区',
      summary:
        '首都空气全面改善：强劲东北风将全市PM2.5吹降至安全线以下（均值34 µg/m³），今天晴朗干爽35 / 22 °C（降雨0%）。周日与周一气温将进一步降至宜人的31–32 °C。',
      dayTexts: ['晴朗，大风吹散PM2.5', '降温且天空清澈（32 °C）', '舒适开启新一周（31 °C）'],
    },
    pattaya: {
      regionName: '芭堤雅与东海岸',
      summary:
        '陆地晴朗干爽32 / 24 °C（降雨0%），但海面东北阵风高达39公里/时，海事局已挂出红旗并暂停格兰岛小型船只出海；预计周一风浪趋缓。',
      dayTexts: ['晴朗，阵风39公里/时挂红旗', '清风干爽（31 °C）', '晴好，海湾风浪渐平'],
    },
    'koh-samui': {
      regionName: '苏梅岛 · 帕岸岛 · 涛岛',
      summary:
        '气象局泰国湾南部季风预警：苏梅岛今日强降雨概率高达95%，气温凉爽26 / 23 °C，海浪高约2.3米。周日仍多雨（75%），周一降雨放缓并现短暂晴朗（40%）。',
      dayTexts: ['强降雨95%，浪高2.3米', '持续多雨大风（75%）', '雨势渐缓、偶见阳光（40%）'],
    },
    'koh-chang': {
      regionName: '象岛 · 狗骨岛 · 达叻府',
      summary:
        '与狂风暴雨的泰国湾南部形成鲜明对比：象岛、狗骨岛与麦岛继续保持31 / 23 °C（降雨5%）的旺季晴好天气与清澈浮潜海水，直通周一。',
      dayTexts: ['晴朗清风（31 °C）', '明媚海岛晴天（30 °C）', '干爽、海水能见度极佳'],
    },
    phuket: {
      regionName: '普吉岛与安达曼海岸',
      summary:
        '今日依旧温暖晴好33 / 27 °C，芭东至卡塔海滩降雨概率仅25%。不过周日（65%）与周一（55%）安达曼海岸分散热带阵雨将明显增多。',
      dayTexts: ['温暖多云间晴（雨25%）', '分散热带阵雨（65%）', '阵雨间歇多云（55%）'],
    },
    'chiang-mai': {
      regionName: '清迈与清莱',
      summary:
        '冷空气吹散山谷轻霾，清迈白天转为舒适的28 / 20 °C（降雨0%），因他农山顶低至6–14 °C。周日与周一清晨市区更降至15–16 °C。',
      dayTexts: ['清澈微凉，山顶6–14 °C', '清晨凉爽16 °C、晴朗', '晨间寒意15 °C、晴空'],
    },
    isaan: {
      regionName: '依善（呵叻 · 孔敬 · 乌隆他尼）',
      summary:
        '东北部降温最剧烈：骤降2–4 °C，呵叻29 / 14 °C、孔敬28 / 13 °C，伴有36公里/时大风且无雨（0%）。M6与友谊公路返程路段干燥但清晨寒意逼人。',
      dayTexts: ['骤降4 °C，阵风36公里/时', '冬日清晨12 °C、晴好', '干爽晴冷舒适（27 °C）'],
    },
  },
  fr: {
    ueberregional: {
      regionName: 'Tendance nationale (TMD)',
      summary:
        'Bulletin TMD du 2 janv. 2027 : le front froid venu de Chine est arrivé ! L’Isaan perd 2–4 °C et le Nord/Centre 1–2 °C tandis que le vent de NE chasse enfin les PM2.5 de Bangkok. En parallèle, la mousson s’intensifie dans le bas Golfe avec pluies fortes et vagues de 2,3 m.',
      dayTexts: ['Front froid & air assaini', 'Aube fraîche (12 °C), Golfe arrosé', 'Nord sec, accalmie au Sud'],
    },
    bangkok: {
      regionName: 'Grand Bangkok',
      summary:
        'Bol d’air bienvenu dans la capitale : le vent vif de NE ramène les PM2.5 sous le seuil sanitaire (34 µg/m³ en moyenne) sous un soleil sec de 35 °C / 22 °C (0 % pluie). Dimanche et lundi rafraîchissent à 31–32 °C.',
      dayTexts: ['Soleil, vent chasse les PM2.5', 'Plus frais & clair (32 °C)', 'Début de semaine agréable (31 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya & Côte Est',
      summary:
        'Temps sec et lumineux sur terre (32 °C / 24 °C, 0 % pluie), mais rafales de NE à 39 km/h en baie : drapeaux rouges hissés et suspension des petits bateaux vers Koh Larn. Accalmie prévue lundi.',
      dayTexts: ['Soleil, 39 km/h, drapeaux rouges', 'Air sec & tonique (31 °C)', 'Beau temps, mer plus calme'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Alerte mousson TMD sur le bas Golfe : 95 % de risque de fortes pluies aujourd’hui à Koh Samui (26 °C / 23 °C) et creux de 2,3 m. Dimanche reste pluvieux (75 %) avant des éclaircies lundi (40 %).',
      dayTexts: ['Fortes pluies (95 %), houle 2,3 m', 'Humide & venteux (75 %)', 'Éclaircies progressives (40 %)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Contraste saisissant avec le sud agité : l’archipel de Trat conserve un soleil sec de haute saison à 31 °C / 23 °C (5 % pluie) et des eaux cristallines autour de Koh Kood et Koh Mak jusqu’à lundi.',
      dayTexts: ['Soleil & brise (31 °C)', 'Beau temps insulaire (30 °C)', 'Sec et mer cristalline'],
    },
    phuket: {
      regionName: 'Phuket & Côte d’Andaman',
      summary:
        'Encore chaud et globalement lumineux ce samedi (33 °C / 27 °C, 25 % risque d’averse), mais des averses tropicales plus fréquentes gagnent la côte d’Andaman dimanche (65 %) et lundi (55 %).',
      dayTexts: ['Chaud & lumineux (25 %)', 'Averses tropicales (65 %)', 'Variable à averses (55 %)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai & Chiang Rai',
      summary:
        'La brise fraîche de NE balaye la brume et ramène Chiang Mai à 28 °C / 20 °C (0 % pluie), avec 6–14 °C sur les sommets du Doi Inthanon. Matinées encore plus vives dimanche et lundi (15–16 °C).',
      dayTexts: ['Clair & frais, sommets 6–14 °C', 'Matin vif (16 °C), soleil', 'Aube fraîche (15 °C), ciel pur'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Le Nord-Est encaisse le plus fort refroidissement : chute de 2–4 °C à 29 °C / 14 °C à Korat (28 °C / 13 °C à Khon Kaen) avec rafales à 36 km/h et 0 % pluie. Routes M6 et Mittraphap sèches mais glaciales à l’aube.',
      dayTexts: ['Coup de froid (−4 °C), vent 36 km/h', 'Matin hivernal (12 °C)', 'Sec, lumineux & frais (27 °C)'],
    },
  },
  es: {
    ueberregional: {
      regionName: 'Tendencia nacional (TMD)',
      summary:
        'Boletín TMD del 2 ene. 2027: llegó el frente frío desde China. Isaan baja 2–4 °C y el Norte/Centro 1–2 °C mientras el viento del NE limpia el smog PM2.5 de Bangkok. Al mismo tiempo, el monzón se refuerza en el golfo sur con lluvias intensas y olas de 2,3 m.',
      dayTexts: ['Frente frío y aire limpio', 'Alba fría (12 °C), sur lluvioso', 'Norte seco, tregua al sur'],
    },
    bangkok: {
      regionName: 'Área Metropolitana de Bangkok',
      summary:
        'Respiro en la capital: las rachas del NE reducen el PM2.5 por debajo del límite seguro en toda la ciudad (34 µg/m³ de media) con sol seco de 35 °C / 22 °C (0 % lluvia). Domingo y lunes bajan a unos gratos 31–32 °C.',
      dayTexts: ['Sol, viento limpia el PM2.5', 'Más fresco y claro (32 °C)', 'Inicio de semana grato (31 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya y Costa Este',
      summary:
        'Tiempo seco y soleado en tierra (32 °C / 24 °C, 0 % lluvia), pero rachas del NE de 39 km/h en la bahía motivaron banderas rojas y suspensión de embarcaciones menores hacia Koh Larn. El lunes amaina el oleaje.',
      dayTexts: ['Sol, rachas 39 km/h, bandera roja', 'Fresco y seco (31 °C)', 'Claro, mar más tranquilo'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Alerta monzónica del TMD en el golfo sur: Koh Samui afronta hoy un 95 % de lluvias fuertes con 26 °C / 23 °C y olas de 2,3 m. El domingo sigue pasado por agua (75 %) antes de abrir claros el lunes (40 %).',
      dayTexts: ['Lluvias fuertes (95 %), olas 2,3 m', 'Húmedo y ventoso (75 %)', 'Claros graduales (40 %)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Cara opuesta al golfo sur: el archipiélago de Trat disfruta de sol seco de temporada alta con 31 °C / 23 °C (5 % lluvia) y aguas cristalinas en Koh Kood y Koh Mak durante todo el fin de semana.',
      dayTexts: ['Soleado y con brisa (31 °C)', 'Buen tiempo isleño (30 °C)', 'Seco y mar transparente'],
    },
    phuket: {
      regionName: 'Phuket y Costa de Andamán',
      summary:
        'Sábado cálido y mayormente luminoso con 33 °C / 27 °C y solo 25 % de chubasco aislado. Sin embargo, el domingo (65 %) y el lunes (55 %) aumentan los aguaceros tropicales en el mar de Andamán.',
      dayTexts: ['Cálido y con claros (25 %)', 'Aguaceros tropicales (65 %)', 'Intervalos de lluvia (55 %)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai y Chiang Rai',
      summary:
        'El viento fresco del NE disipa la calima y deja máximas agradables de 28 °C / 20 °C en Chiang Mai (0 % lluvia), con cumbres del Doi Inthanon a 6–14 °C. Mañanas aún más frías domingo y lunes (15–16 °C).',
      dayTexts: ['Nítido y fresco, cumbres 6–14 °C', 'Alba fresca (16 °C), sol', 'Mañana fría (15 °C), cielo azul'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'El noreste acusa con más fuerza el frente frío: caída de 2–4 °C hasta 29 °C / 14 °C en Korat (28 °C / 13 °C en Khon Kaen) con viento de 36 km/h y 0 % lluvia. Las autopistas de retorno M6 y Mittraphap siguen secas pero gélidas al alba.',
      dayTexts: ['Desplome (−4 °C), viento 36 km/h', 'Mañana invernal (12 °C)', 'Seco, claro y fresco (27 °C)'],
    },
  },
  it: {
    ueberregional: {
      regionName: 'Tendenza nazionale (TMD)',
      summary:
        'Bollettino TMD del 2 gen. 2027: il fronte freddo dalla Cina è arrivato! L’Isaan perde 2–4 °C e Nord/Centro 1–2 °C mentre i venti tesi di NE spazzano il PM2.5 da Bangkok. Nel basso Golfo il monsone porta forti piogge e onde di 2,3 m.',
      dayTexts: ['Fronte freddo e aria pulita', 'Alba fredda (12 °C), Golfo umido', 'Nord asciutto, tregua al Sud'],
    },
    bangkok: {
      regionName: 'Area metropolitana di Bangkok',
      summary:
        'Sollievo nella capitale: il vento teso di NE riporta il PM2.5 sotto soglia in tutta la città (media 34 µg/m³) con sole asciutto a 35 °C / 22 °C (0 % pioggia). Domenica e lunedì cala ancora a 31–32 °C.',
      dayTexts: ['Sole, vento spazza via PM2.5', 'Più fresco e terso (32 °C)', 'Inizio settimana mite (31 °C)'],
    },
    pattaya: {
      regionName: 'Pattaya e Costa Orientale',
      summary:
        'Asciutto e soleggiato sulla terraferma (32 °C / 24 °C, 0 % pioggia), ma raffiche di NE a 39 km/h nella baia hanno imposto bandiere rosse e stop alle piccole barche per Koh Larn. Moto ondoso in calo lunedì.',
      dayTexts: ['Sole, 39 km/h, bandiere rosse', 'Fresco e asciutto (31 °C)', 'Sereno, mare in attenuazione'],
    },
    'koh-samui': {
      regionName: 'Koh Samui · Phangan · Koh Tao',
      summary:
        'Allerta monsone TMD nel basso Golfo: 95 % di probabilità di forti piogge oggi su Koh Samui (26 °C / 23 °C) con onde di 2,3 m. Domenica ancora bagnata (75 %) prima di schiarite lunedì (40 %).',
      dayTexts: ['Piogge forti (95 %), onde 2,3 m', 'Umido e ventoso (75 %)', 'Graduali schiarite (40 %)'],
    },
    'koh-chang': {
      regionName: 'Koh Chang · Koh Kood · Trat',
      summary:
        'Tutt’altro scenario rispetto al Golfo meridionale: l’arcipelago di Trat mantiene sole asciutto da alta stagione a 31 °C / 23 °C (5 % pioggia) e acque limpide a Koh Kood e Koh Mak fino a lunedì.',
      dayTexts: ['Sole e brezza (31 °C)', 'Bel tempo isolano (30 °C)', 'Asciutto e mare cristallino'],
    },
    phuket: {
      regionName: 'Phuket e Costa delle Andamane',
      summary:
        'Sabato ancora caldo e in prevalenza luminoso (33 °C / 27 °C, 25 % breve rovescio), ma domenica (65 %) e lunedì (55 %) torneranno rovesci tropicali sparsi sulla costa delle Andamane.',
      dayTexts: ['Caldo e luminoso (25 %)', 'Rovesci tropicali (65 %)', 'Instabile con piogge (55 %)'],
    },
    'chiang-mai': {
      regionName: 'Chiang Mai e Chiang Rai',
      summary:
        'Il vento fresco di NE ripulisce la valle e porta Chiang Mai a 28 °C / 20 °C (0 % pioggia), mentre sul Doi Inthanon si scende a 6–14 °C. Mattine ancora più frizzanti domenica e lunedì (15–16 °C).',
      dayTexts: ['Terso e fresco, vette 6–14 °C', 'Alba frizzante (16 °C), sole', 'Mattino freddo (15 °C), sereno'],
    },
    isaan: {
      regionName: 'Isaan (Korat · Khon Kaen · Udon Thani)',
      summary:
        'Il Nord-Est avverte più di tutti il fronte freddo: crollo di 2–4 °C fino a 29 °C / 14 °C a Korat (28 °C / 13 °C a Khon Kaen) con vento a 36 km/h e 0 % pioggia. Le arterie di rientro M6 e Mittraphap restano asciutte ma fredde all’alba.',
      dayTexts: ['Crollo (−4 °C), vento 36 km/h', 'Mattino invernale (12 °C)', 'Asciutto, limpido e fresco (27 °C)'],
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
