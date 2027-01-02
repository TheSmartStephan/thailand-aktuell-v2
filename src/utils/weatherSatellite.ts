import type { LangCode, RubricId } from '../data/types';
import {
  THAILAND_ISLAND_PATHS,
  THAILAND_MAINLAND_PATH,
  THAILAND_MAP_VIEWBOX,
} from './thailandMap';

export type WeatherRadarHubId =
  | 'bangkok'
  | 'pattaya'
  | 'koh-samui'
  | 'koh-chang'
  | 'phuket'
  | 'chiang-mai'
  | 'isaan';

export type WeatherAlertSeverity = 'normal' | 'advisory' | 'warning' | 'severe';

export type SatelliteLayerId = 'clouds' | 'precip' | 'wind';

export interface WeatherRadarHub {
  id: WeatherRadarHubId;
  rubricId: Extract<RubricId, WeatherRadarHubId>;
  lat: number;
  lon: number;
  /** Coordinates in THAILAND_MAP_VIEWBOX (0 0 380 560) */
  mapX: number;
  mapY: number;
  labelAnchor: 'start' | 'middle' | 'end';
  labelDx: number;
  labelDy: number;
  names: Record<LangCode, string>;
  defaultSeverity: WeatherAlertSeverity;
  defaultTempC: number;
  defaultCloudPct: number;
  defaultRainPct: number;
  defaultRainMm: number;
  defaultWindKmh: number;
  defaultGustKmh: number;
  defaultWaveM: number | null;
  defaultAlertTitle: Record<LangCode, string>;
  defaultAlertDetail: Record<LangCode, string>;
  defaultSafetyTip: Record<LangCode, string>;
}

export interface LiveHubObservation {
  hubId: WeatherRadarHubId;
  tempC: number;
  cloudPct: number;
  rainMm: number;
  rainPct: number;
  windKmh: number;
  gustKmh: number;
  waveM: number | null;
  weatherCode: number;
  severity: WeatherAlertSeverity;
  alertTitle: string;
  alertDetail: string;
  safetyTip: string;
  observedAtIso: string;
}

export interface SatelliteCloudCell {
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotation: number;
  opacity: number;
  kind: 'thin' | 'dense' | 'storm';
  rainIntensity?: 'light' | 'moderate' | 'heavy';
}

export interface SatelliteTimeFrame {
  index: number;
  offsetHours: number;
  labels: Record<LangCode, string>;
}

export interface WeatherSatelliteUiLabels {
  sectionKicker: string;
  sectionTitle: string;
  sourceEditorialLabel: string;
  sourceLiveLabel: string;
  collapseLabel: string;
  expandLabel: string;
  layerCloudsLabel: string;
  layerPrecipLabel: string;
  layerWindLabel: string;
  playLabel: string;
  pauseLabel: string;
  timelineLabel: string;
  liveRefreshLabel: string;
  liveLoadingLabel: string;
  liveConsentHint: string;
  liveErrorLabel: string;
  liveTileBadge: string;
  severityLabels: Record<WeatherAlertSeverity, string>;
  alertsHeading: string;
  allHubsSummaryLabel: (warnings: number, advisories: number, calm: number) => string;
  metricCloud: string;
  metricWind: string;
  metricRain: string;
  metricWaves: string;
  metricNoWaves: string;
  safetyHeading: string;
  jumpToRubricLabel: (hubName: string) => string;
  tmdHotlineLabel: string;
  mapAriaLabel: string;
  legendThinCloud: string;
  legendDenseCloud: string;
  legendStormCore: string;
  legendMonsoonFlow: string;
}

export const SATELLITE_MAP_VIEWBOX = THAILAND_MAP_VIEWBOX;
export const SATELLITE_MAINLAND_PATH = THAILAND_MAINLAND_PATH;
export const SATELLITE_ISLAND_PATHS = THAILAND_ISLAND_PATHS;

export const SATELLITE_LAYERS: readonly SatelliteLayerId[] = ['clouds', 'precip', 'wind'] as const;

export const SATELLITE_TIME_FRAMES: readonly SatelliteTimeFrame[] = [
  {
    index: 0,
    offsetHours: -3,
    labels: {
      de: '−3 Std.',
      th: '−3 ชม.',
      en: '−3h',
      ru: '−3 ч',
      zh: '−3小时',
      fr: '−3 h',
      es: '−3 h',
      it: '−3 h',
    },
  },
  {
    index: 1,
    offsetHours: -2,
    labels: {
      de: '−2 Std.',
      th: '−2 ชม.',
      en: '−2h',
      ru: '−2 ч',
      zh: '−2小时',
      fr: '−2 h',
      es: '−2 h',
      it: '−2 h',
    },
  },
  {
    index: 2,
    offsetHours: -1,
    labels: {
      de: '−1 Std.',
      th: '−1 ชม.',
      en: '−1h',
      ru: '−1 ч',
      zh: '−1小时',
      fr: '−1 h',
      es: '−1 h',
      it: '−1 h',
    },
  },
  {
    index: 3,
    offsetHours: 0,
    labels: {
      de: 'Jetzt',
      th: 'ล่าสุด',
      en: 'Now',
      ru: 'Сейчас',
      zh: '当前',
      fr: 'Maint.',
      es: 'Ahora',
      it: 'Ora',
    },
  },
  {
    index: 4,
    offsetHours: 1,
    labels: {
      de: '+1 Std.',
      th: '+1 ชม.',
      en: '+1h',
      ru: '+1 ч',
      zh: '+1小时',
      fr: '+1 h',
      es: '+1 h',
      it: '+1 h',
    },
  },
  {
    index: 5,
    offsetHours: 3,
    labels: {
      de: '+3 Std.',
      th: '+3 ชม.',
      en: '+3h',
      ru: '+3 ч',
      zh: '+3小时',
      fr: '+3 h',
      es: '+3 h',
      it: '+3 h',
    },
  },
];

/**
 * All 7 regional Thailand hubs (Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai, Isaan).
 * Default readings and advisories match official Thai Meteorological Department (TMD)
 * daily bulletin & cold-surge / Gulf marine outlook for 2 January 2027, and upgrade live on click.
 */
export const WEATHER_RADAR_HUBS: readonly WeatherRadarHub[] = [
  {
    id: 'bangkok',
    rubricId: 'bangkok',
    lat: 13.7563,
    lon: 100.5018,
    mapX: 167,
    mapY: 255,
    labelAnchor: 'end',
    labelDx: -11,
    labelDy: 4,
    names: {
      de: 'Bangkok',
      th: 'กรุงเทพฯ',
      en: 'Bangkok',
      ru: 'Бангкок',
      zh: '曼谷',
      fr: 'Bangkok',
      es: 'Bangkok',
      it: 'Bangkok',
    },
    defaultSeverity: 'normal',
    defaultTempC: 35,
    defaultCloudPct: 28,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 16,
    defaultGustKmh: 29,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'Frischer Nordostwind räumt PM2.5 frei · trocken & luftig (35°/22°C)',
      th: 'ลมหนาวพัดแรงช่วยระบายฝุ่น PM2.5 · อากาศโปร่งไร้ฝน (35°/22°C)',
      en: 'Brisk NE Winds Clear Bangkok PM2.5 Haze · Dry & Breezy (35°/22°C)',
      ru: 'Свежий СВ ветер очистил воздух от PM2.5 · сухо и ветрено (35°/22°C)',
      zh: '东北清风吹散曼谷PM2.5轻霾 · 晴朗少云无雨（35°/22°C）',
      fr: 'Vent de NE purificateur sur les PM2.5 · sec et ventilé (35°/22°C)',
      es: 'Viento fresco del NE despeja el PM2.5 · seco y ventoso (35°/22°C)',
      it: 'Vento di NE spazza la foschia PM2.5 · asciutto e ventilato (35°/22°C)',
    },
    defaultAlertDetail: {
      de: 'BMA & TMD (02.01.2027): Ein kräftiger Nordostwind drückt die Feinstaubwerte in fast ganz Bangkok unter den Grenzwert (nur Nong Khaem noch leicht erhöht). Heiter bis wolkig bei 35 °C / 22 °C, 0 % Regen.',
      th: 'กทม. และกรมอุตุฯ (2 ม.ค. 2027): ลมตะวันออกเฉียงเหนือพัดแรงขึ้นช่วยระบายฝุ่น PM2.5 ลดลงเกือบทั่วกรุง (เหลือเขตหนองแขมที่ยังทรงตัวสูงเล็กน้อย) อากาศโปร่ง 35/22 °C ไร้ฝน 0%',
      en: 'BMA & TMD (2 Jan 2027): brisk northeast monsoon winds push fine dust below hazard limits across nearly all Bangkok districts (only Nong Khaem lingers slightly elevated). Partly cloudy 35 °C / 22 °C, 0% rain.',
      ru: 'BMA и TMD (02.01.2027): свежий северо-восточный ветер снизил PM2.5 почти по всему Бангкоку (небольшое превышение остаётся лишь в Нонг Кхэме); сухо, 35/22 °C.',
      zh: '曼谷市政与气象局（2027年1月2日）：较强东北风吹散全城大部PM2.5（仅廊曼/农แขม局部略偏高），多云间晴35/22 °C、无降雨。',
      fr: 'BMA & TMD (2 janv. 2027) : le vent de nord-est abaisse les PM2.5 sous le seuil dans presque tout Bangkok (seul Nong Khaem reste légèrement élevé). Sec, 35/22 °C.',
      es: 'BMA y TMD (2 ene. 2027): las ráfagas del noreste reducen el PM2.5 bajo el umbral en casi todo Bangkok (solo Nong Khaem sigue algo elevado). Seco, 35/22 °C.',
      it: 'BMA e TMD (2 gen. 2027): il vento di nord-est riporta il PM2.5 sotto soglia in quasi tutta Bangkok (solo Nong Khaem leggermente sopra). Asciutto, 35/22 °C.',
    },
    defaultSafetyTip: {
      de: 'Für die starke Rückreisewelle auf Expressways und an Busbahnhöfen zusätzliche Fahrzeit einplanen; am Abend wird es spürbar frischer.',
      th: 'เผื่อเวลาเดินทางรับคลื่นรถกลับเข้ากรุงตามทางด่วนและสถานีขนส่ง ช่วงค่ำอากาศจะเริ่มเย็นลง',
      en: 'Allow extra transit time on inbound Bangkok highways and bus terminals during the Jan 2 return surge; evenings turn pleasantly cooler.',
      ru: 'Закладывайте запас времени на въездных трассах и автовокзалах Бангкока из-за волны возвращений; к вечеру станет заметно свежее.',
      zh: '1月2日返京高峰高速及客运站车流密集请提前出行，傍晚体感明显转凉。',
      fr: 'Prévoyez une marge sur les axes entrants et gares routières de Bangkok en ce pic de retours ; soirée plus fraîche.',
      es: 'Prevea tiempo extra en autopistas de entrada y terminales de autobús por el retorno; la noche refrescará.',
      it: 'Prevedete tempo extra su autostrade d’ingresso e terminal bus per il controesodo; serata più fresca.',
    },
  },
  {
    id: 'pattaya',
    rubricId: 'pattaya',
    lat: 12.9236,
    lon: 100.8825,
    mapX: 179,
    mapY: 282,
    labelAnchor: 'end',
    labelDx: -11,
    labelDy: 6,
    names: {
      de: 'Pattaya',
      th: 'พัทยา',
      en: 'Pattaya',
      ru: 'Паттайя',
      zh: '芭堤雅',
      fr: 'Pattaya',
      es: 'Pattaya',
      it: 'Pattaya',
    },
    defaultSeverity: 'warning',
    defaultTempC: 32,
    defaultCloudPct: 22,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 24,
    defaultGustKmh: 39,
    defaultWaveM: 1.9,
    defaultAlertTitle: {
      de: 'Rote Flaggen am Bali Hai Pier · starker Wind & rauer Wellengang Richtung Koh Larn',
      th: 'ธงแดงเตือนคลื่นลมแรงแหลมบาลีฮาย · กระทบเรือเล็กและรอบเรือเกาะล้าน',
      en: 'Red Marine Warning Flags at Bali Hai Pier · Choppy Seas Disrupt Koh Larn Boats',
      ru: 'Красные флаги на пирсе Бали Хай · ветер и волнение на пути к Ко Лану',
      zh: '巴厘海码头挂起海况红旗 · 强风巨浪影响格兰岛船班',
      fr: 'Drapeaux rouges à Bali Hai Pier · mer formée vers Koh Larn',
      es: 'Banderas rojas en Bali Hai Pier · mar agitada rumbo a Koh Larn',
      it: 'Bandiere rosse al Bali Hai Pier · mare mosso verso Koh Larn',
    },
    defaultAlertDetail: {
      de: 'Hafenamt Pattaya & TMD (02.01.2027): An Land trocken und sonnig bei 32 °C / 24 °C (0 % Regen), doch kräftige Nordostböen bis 39 km/h und hohe Tiden sorgen für rote Warnflaggen, Kleinboot-Stopp und angepasste Koh-Larn-Fährzeiten.',
      th: 'เจ้าท่าพัทยาและกรมอุตุฯ (2 ม.ค. 2027): บนฝั่งแดดดีไร้ฝน 32/24 °C แต่ลมตะวันออกเฉียงเหนือพัดแรงสูงสุด 39 กม./ชม. และน้ำขึ้นสูง ทำให้ต้องปักธงแดง งดเรือเล็ก และปรับรอบเรือเกาะล้าน',
      en: 'Pattaya Marine Dept & TMD (2 Jan 2027): dry, sunny 32 °C / 24 °C ashore (0% rain), but stiff 39 km/h NE gusts and high tides force red warning flags, small-craft suspension, and adjusted Koh Larn ferry schedules.',
      ru: 'Порт Паттайи и TMD (02.01.2027): на суше сухо 32/24 °C, но порывы СВ ветра до 39 км/ч и прилив заставили поднять красные флаги и скорректировать рейсы на Ко Лан.',
      zh: '芭堤雅港务与气象局（2027年1月2日）：陆地晴干32/24 °C，但39公里/小时东北阵风叠加高潮，码头挂红旗暂停小艇并调整格兰岛渡轮班次。',
      fr: 'Port de Pattaya & TMD (2 janv. 2027) : soleil sec à 32/24 °C à terre, mais rafales de NE à 39 km/h et forte houle : drapeaux rouges et horaires ajustés vers Koh Larn.',
      es: 'Capitanía de Pattaya y TMD (2 ene. 2027): sol seco de 32/24 °C en tierra, pero rachas de 39 km/h obligan a bandera roja, freno a botes pequeños y cambios hacia Koh Larn.',
      it: 'Capitaneria di Pattaya e TMD (2 gen. 2027): sole asciutto a 32/24 °C a terra, ma raffiche NE a 39 km/h impongono bandiere rosse e orari rivisti per Koh Larn.',
    },
    defaultSafetyTip: {
      de: 'Keine Speedboote bei roter Flagge betreten, auf großen Fähren Schwimmweste anlegen und auf M7/Sukhumvit Rückreise-Staus einplanen.',
      th: 'งดลงเรือสปีดโบ๊ตเมื่อมีธงแดง สวมเสื้อชูชีพทุกครั้งบนเรือใหญ่ และเผื่อเวลารถติดขาออกบนมอเตอร์เวย์ M7',
      en: 'Avoid small speedboats under red flags, wear life jackets on large ferries, and expect outbound congestion on Motorway 7.',
      ru: 'Не выходите на катерах при красном флаге, надевайте спасжилеты на паромах и учитывайте пробки на трассе M7.',
      zh: '红旗警示期间切勿搭乘小型快艇，乘大型渡轮务必穿妥救生衣，M7高速返程车多注意安全。',
      fr: 'Évitez les vedettes sous drapeau rouge, portez le gilet sur les grands ferries et anticipez les bouchons sur la M7.',
      es: 'Evite lanchas rápidas con bandera roja, use chaleco en ferris grandes y prevea retenciones en la autopista M7.',
      it: 'Evitate motoscafi con bandiera rossa, indossate il giubbotto sui grandi traghetti e calcolate code sulla M7.',
    },
  },
  {
    id: 'koh-samui',
    rubricId: 'koh-samui',
    lat: 9.512,
    lon: 100.0136,
    mapX: 154,
    mapY: 397,
    labelAnchor: 'start',
    labelDx: 11,
    labelDy: 4,
    names: {
      de: 'Koh Samui',
      th: 'เกาะสมุย',
      en: 'Koh Samui',
      ru: 'Ко Самуи',
      zh: '苏梅岛',
      fr: 'Koh Samui',
      es: 'Koh Samui',
      it: 'Koh Samui',
    },
    defaultSeverity: 'warning',
    defaultTempC: 26,
    defaultCloudPct: 88,
    defaultRainPct: 95,
    defaultRainMm: 14.5,
    defaultWindKmh: 25,
    defaultGustKmh: 42,
    defaultWaveM: 2.3,
    defaultAlertTitle: {
      de: 'TMD-Monsunwarnung unterer Golf · 95 % Regen, Böen & bis 2,3 m Wellen (26°/23°C)',
      th: 'กรมอุตุฯ เตือนมรสุมอ่าวไทยตอนล่าง · ฝน 95% ลมแรง คลื่นสูง 2.3 ม. (26°/23°C)',
      en: 'TMD Lower Gulf Monsoon Warning · 95% Rain, Gusty Winds & 2.3 m Waves (26°/23°C)',
      ru: 'Предупреждение TMD по заливу · дождь 95 %, порывы и волны до 2,3 м (26°/23°C)',
      zh: '气象局泰国湾南部季风预警 · 95%强降雨与2.3米大浪（26°/23°C）',
      fr: 'Alerte mousson TMD Bas-Golfe · pluie 95 %, rafales et houle de 2,3 m (26°/23°C)',
      es: 'Alerta monzónica TMD Golfo Sur · 95 % lluvia, rachas y olas de 2,3 m (26°/23°C)',
      it: 'Allerta monsone TMD Basso Golfo · pioggia 95 %, raffiche e onde di 2,3 m (26°/23°C)',
    },
    defaultAlertDetail: {
      de: 'TMD Südostküste (02.01.2027): Verstärkter Nordostmonsun bringt dichte Wolken, kräftige Schauer (95 % Regenwahrscheinlichkeit) und unruhige See um 2–2,3 m bei kühlen 26 °C / 23 °C. Erst ab 4. Januar freundlicher.',
      th: 'กรมอุตุฯ ภาคใต้ฝั่งตะวันออก (2 ม.ค. 2027): มรสุมตะวันออกเฉียงเหนือมีกำลังแรงขึ้น ทำให้เกาะสมุยมีเมฆมากและฝนตกชุก (โอกาสฝน 95%) อุณหภูมิเย็นลง 26/23 °C คลื่นสูง 2–2.3 ม. ก่อนเริ่มดีขึ้น 4 ม.ค.',
      en: 'TMD Lower Gulf (2 Jan 2027): strengthening northeast monsoon drives overcast skies, persistent heavy showers (95% chance), and choppy 2–2.3 m Gulf seas at a cool 26 °C / 23 °C; easing gradually by Jan 4.',
      ru: 'TMD Южный залив (02.01.2027): усиление СВ муссона принесло сплошную облачность, ливни (95 %) и волны 2–2,3 м при прохладных 26/23 °C; прояснение к 4 января.',
      zh: '泰国湾气象局（2027年1月2日）：加强的东北季风带来阴雨及雷阵雨（降雨概率95%），气温转凉至26/23 °C，海浪2–2.3米，预计1月4日起逐步好转。',
      fr: 'TMD Bas-Golfe (2 janv. 2027) : la mousson de NE renforcée apporte pluies soutenues (95 %), fraîcheur (26/23 °C) et houle de 2 à 2,3 m ; accalmie attendue vers le 4 janv.',
      es: 'TMD Golfo Sur (2 ene. 2027): el monzón del NE intensifica nubes, lluvias frecuentes (95 %) y oleaje de 2–2,3 m con frescos 26/23 °C; mejora gradual hacia el 4 ene.',
      it: 'TMD Basso Golfo (2 gen. 2027): il monsone di NE porta nubi compatte, rovesci diffusi (95 %) e mare di 2–2,3 m con freschi 26/23 °C; miglioramento atteso dal 4 gen.',
    },
    defaultSafetyTip: {
      de: 'Kleinboote und Schnorchel-Ausflüge meiden, nur große Autofähren nutzen und auf regennassen Insel- und Festlandstraßen vorsichtig fahren.',
      th: 'งดออกเรือเล็กและทริปดำน้ำ ใช้เรือเฟอร์รี่ขนาดใหญ่ และขับขี่ด้วยความระมัดระวังบนถนนเปียกลื่นทั้งบนเกาะและสุราษฎร์ธานี',
      en: 'Postpone small-boat snorkeling trips, stick to large vehicle ferries, and ride cautiously on slick island and Surat Thani approach roads.',
      ru: 'Отложите прогулки на малых лодках, пользуйтесь крупными паромами и будьте осторожны на мокрых дорогах Самуи и Сураттхани.',
      zh: '暂停小艇浮潜出海，优先搭乘大型车渡，并在苏梅及素叻他尼湿滑公路谨慎慢行。',
      fr: 'Reportez les sorties en petit bateau, privilégiez les grands ferries et redoublez de prudence sur les routes mouillées.',
      es: 'Posponga excursiones en botes pequeños, use ferris grandes y extreme la precaución en carreteras mojadas.',
      it: 'Rimandate le uscite in barca piccola, usate grandi traghetti e guidate con massima cautela sull’asfalto bagnato.',
    },
  },
  {
    id: 'koh-chang',
    rubricId: 'koh-chang',
    lat: 12.0613,
    lon: 102.3333,
    mapX: 224,
    mapY: 311,
    labelAnchor: 'start',
    labelDx: 11,
    labelDy: 4,
    names: {
      de: 'Koh Chang',
      th: 'เกาะช้าง',
      en: 'Koh Chang',
      ru: 'Ко Чанг',
      zh: '象岛',
      fr: 'Koh Chang',
      es: 'Koh Chang',
      it: 'Koh Chang',
    },
    defaultSeverity: 'advisory',
    defaultTempC: 31,
    defaultCloudPct: 18,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 16,
    defaultGustKmh: 26,
    defaultWaveM: 1.0,
    defaultAlertTitle: {
      de: 'Sonnige 31°/23°C & klares Wasser · kilometerlange Fährschlangen in Trat',
      th: 'แดดสวยน้ำใส (31°/23°C) · คิวรถรอเฟอร์รี่อ่าวธรรมชาติ–แหลมศอกยาวกว่ากิโลเมตร',
      en: 'Sunny 31°/23°C & Clear Bays · Kilometer-Long Return Ferry Queues in Trat',
      ru: 'Солнечно 31°/23°C и чистая вода · километровые очереди на паромы в Трате',
      zh: '晴朗31°/23°C海清浪平 · 达叻府象岛渡轮排队超一公里',
      fr: 'Soleil 31°/23°C et eaux claires · files kilométriques aux ferries de Trat',
      es: 'Sol de 31°/23°C y aguas claras · colas kilométricas en los ferris de Trat',
      it: 'Sole 31°/23°C e acque limpide · code chilometriche ai traghetti di Trat',
    },
    defaultAlertDetail: {
      de: 'TMD & Hafenamt Trat (02.01.2027): Traumhafte trockene Hochsaison-Bedingungen (31 °C / 23 °C, 5 % Regen, klares Wasser um Koh Kood & Koh Mak), aber starke Rückreise-Staus vor den Piers Ao Thammachat und Laem Sok.',
      th: 'กรมอุตุฯ และเจ้าท่าตราด (2 ม.ค. 2027): อากาศแห้งแดดดี 31/23 °C ฝน 5% น้ำทะเลรอบเกาะกูด–เกาะหมากใสสงบ แต่การจราจรหน้าท่าเรืออ่าวธรรมชาติและแหลมศอกหนาแน่นยาวกว่า 1 กม.',
      en: 'TMD & Trat Marine Office (2 Jan 2027): dry sunny high-season skies (31 °C / 23 °C, 5% rain) and clear snorkeling waters around Koh Kood & Koh Mak, paired with 1+ km holiday queues at Ao Thammachat and Laem Sok.',
      ru: 'TMD и порт Трата (02.01.2027): сухая солнечная погода 31/23 °C и прозрачная вода у Ко Куда и Ко Мака, но перед пирсами Ао Тхаммачат и Лаем Сок скопились километровые очереди.',
      zh: '达叻气象与港务局（2027年1月2日）：晴干旺季天气31/23 °C、狗骨岛与玛岛海水清澈，但奥探玛差与廉索码头排队车龙超过1公里。',
      fr: 'TMD & Port de Trat (2 janv. 2027) : ciel sec et ensoleillé (31/23 °C) et eaux limpides à Koh Kood/Koh Mak, mais files dépassant 1 km aux embarcadères d’Ao Thammachat et Laem Sok.',
      es: 'TMD y Capitanía de Trat (2 ene. 2027): sol seco de 31/23 °C y aguas cristalinas en Koh Kood/Koh Mak, con colas de más de 1 km en Ao Thammachat y Laem Sok.',
      it: 'TMD e Capitaneria di Trat (2 gen. 2027): sole asciutto a 31/23 °C e acque limpide a Koh Kood/Koh Mak, ma code oltre 1 km ai moli di Ao Thammachat e Laem Sok.',
    },
    defaultSafetyTip: {
      de: 'Für die Rückfahrt zum Festland mindestens 90 Minuten Fährpuffer einplanen und den Spur-Anweisungen der Verkehrspolizei folgen.',
      th: 'เผื่อเวลารอเรือเฟอร์รี่ขากลับขึ้นฝั่งอย่างน้อย 90 นาที และปฏิบัติตามช่องจราจรของตำรวจทางหลวงตราด',
      en: 'Build in at least 90 minutes of buffer time for mainland return ferries and obey highway-police lane discipline.',
      ru: 'Закладывайте минимум 90 минут запаса на обратный паром к материку и соблюдайте рядность у пирсов.',
      zh: '返程离岛请至少预留90分钟候船缓冲时间，并严格服从码头交警分道指挥。',
      fr: 'Prévoyez au moins 90 minutes de marge pour les ferries retour et suivez le filtrage de la police routière.',
      es: 'Calcule al menos 90 minutos de margen para el ferri de vuelta y respete los carriles regulados por la policía.',
      it: 'Calcolate almeno 90 minuti di margine per il traghetto di rientro e seguite le corsie indicate dalla polizia.',
    },
  },
  {
    id: 'phuket',
    rubricId: 'phuket',
    lat: 7.8804,
    lon: 98.3923,
    mapX: 101,
    mapY: 451,
    labelAnchor: 'end',
    labelDx: -11,
    labelDy: 4,
    names: {
      de: 'Phuket',
      th: 'ภูเก็ต',
      en: 'Phuket',
      ru: 'Пхукет',
      zh: '普吉岛',
      fr: 'Phuket',
      es: 'Phuket',
      it: 'Phuket',
    },
    defaultSeverity: 'normal',
    defaultTempC: 33,
    defaultCloudPct: 48,
    defaultRainPct: 25,
    defaultRainMm: 0.4,
    defaultWindKmh: 13,
    defaultGustKmh: 22,
    defaultWaveM: 1.0,
    defaultAlertTitle: {
      de: 'Warm & wechselhaft (33°/27°C) · ab Sonntag zunehmende Schauerneigung',
      th: 'อบอุ่นแดดสลับเมฆ (33°/27°C) · วันอาทิตย์โอกาสฝนเพิ่มขึ้น',
      en: 'Warm & Breezy (33°/27°C) Today · Higher Scattered Shower Chance Sunday',
      ru: 'Тепло и переменно (33°/27°C) · с воскресенья рост вероятности дождей',
      zh: '今日暖湿多云（33°/27°C）· 周日起阵雨概率上升',
      fr: 'Chaud et ventilé (33°/27°C) aujourd’hui · averses plus probables dimanche',
      es: 'Cálido y con brisa (33°/27°C) hoy · mayor probabilidad de chubascos el domingo',
      it: 'Caldo e ventilato (33°/27°C) oggi · rovesci più probabili domenica',
    },
    defaultAlertDetail: {
      de: 'TMD Phuket (02.01.2027): Warme 33 °C / 27 °C mit Sonne-Wolken-Mix und sanfter Andamanenbrise (25 % Regen, Wellen um 1 m). Am 3.–4. Januar greifen aus dem Osten zeitweise stärkere Schauer (55–65 %) über.',
      th: 'กรมอุตุฯ ภูเก็ต (2 ม.ค. 2027): อากาศอบอุ่น 33/27 °C แดดสลับเมฆ ลมทะเลพัดสบาย (ฝน 25% คลื่นราว 1 ม.) ส่วนวันที่ 3–4 ม.ค. โอกาสฝนฟ้าคะนองจะขยับขึ้นเป็น 55–65%',
      en: 'TMD Phuket (2 Jan 2027): warm 33 °C / 27 °C with bright intervals and gentle Andaman breezes (25% rain, ~1 m seas), before scattered tropical showers build to 55–65% on Jan 3–4.',
      ru: 'TMD Пхукет (02.01.2027): тёплые 33/27 °C с облачностью и лёгким бризом (дождь 25 %, волна ~1 м); 3–4 января вероятность ливней вырастет до 55–65 %.',
      zh: '普吉气象局（2027年1月2日）：暖湿多云间晴33/27 °C、微风（降雨25%、浪约1米）；1月3–4日阵雨概率升至55–65%。',
      fr: 'TMD Phuket (2 janv. 2027) : chaud 33/27 °C entre nuages et éclaircies (25 % pluie, houle ~1 m), puis averses plus fréquentes (55–65 %) les 3–4 janvier.',
      es: 'TMD Phuket (2 ene. 2027): cálido 33/27 °C con nubes y claros (25 % lluvia, olas ~1 m), antes de chubascos más frecuentes (55–65 %) el 3–4 ene.',
      it: 'TMD Phuket (2 gen. 2027): caldo 33/27 °C con nubi e schiarite (25 % pioggia, onde ~1 m), poi rovesci più frequenti (55–65 %) il 3–4 gennaio.',
    },
    defaultSafetyTip: {
      de: 'Strand-Feuerwerk und Himmelslaternen bleiben nach den Karon-Kontrollen strikt verboten; bei Flügen über Nahost-Drehkreuze Flugstatus prüfen.',
      th: 'งดจุดพลุและปล่อยโคมบนชายหาดตามมาตรการคุมเข้มหลังเหตุหาดกะรน และตรวจสอบสถานะเที่ยวบินที่ต่อเครื่องตะวันออกกลาง',
      en: 'Beach fireworks and sky lanterns face strict enforcement following Karon inspections; check flight status if connecting via Middle East hubs.',
      ru: 'На пляжах действует жёсткий запрет на фейерверки после инцидента на Кароне; проверяйте статус рейсов со стыковками на Ближнем Востоке.',
      zh: '卡伦海滩整顿后海滩严禁燃放烟花与孔明灯；经中东转机的旅客请提前核实航班动态。',
      fr: 'Feux d’artifice et lanternes restent strictement interdits sur les plages ; vérifiez vos correspondances via le Moyen-Orient.',
      es: 'Pirotecnia y linternas prohibidas en playas tras los controles en Karon; revise vuelos con escala en Oriente Medio.',
      it: 'Fuochi e lanterne vietati sulle spiagge dopo i controlli a Karon; verificate gli scali via Medio Oriente.',
    },
  },
  {
    id: 'chiang-mai',
    rubricId: 'chiang-mai',
    lat: 18.7883,
    lon: 98.9853,
    mapX: 120,
    mapY: 87,
    labelAnchor: 'start',
    labelDx: 11,
    labelDy: 4,
    names: {
      de: 'Chiang Mai',
      th: 'เชียงใหม่',
      en: 'Chiang Mai',
      ru: 'Чиангмай',
      zh: '清迈',
      fr: 'Chiang Mai',
      es: 'Chiang Mai',
      it: 'Chiang Mai',
    },
    defaultSeverity: 'advisory',
    defaultTempC: 28,
    defaultCloudPct: 54,
    defaultRainPct: 15,
    defaultRainMm: 0.2,
    defaultWindKmh: 13,
    defaultGustKmh: 23,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'Kaltfront erreicht den Norden · 28°/20°C im Tal, 6–14°C auf Gipfeln, frische Luft',
      th: 'ลมหนาวระลอกใหม่ถึงภาคเหนือแล้ว · ในเมือง 28°/20°C ยอดดอย 6–14°C อากาศโปร่ง',
      en: 'Cold Surge Hits the North · 28°/20°C in Valley, 6–14°C on Peaks, Clearer Air',
      ru: 'Холодный фронт пришёл на север · 28°/20°C в долине, 6–14°C в горах',
      zh: '冷锋抵达泰北 · 谷地28°/20°C、高山6–14°C，空气清新',
      fr: 'Front frais sur le Nord · 28°/20°C en vallée, 6–14°C sur les sommets',
      es: 'Frente frío en el Norte · 28°/20°C en valle, 6–14°C en cumbres y aire limpio',
      it: 'Fronte fresco sul Nord · 28°/20°C a valle, 6–14°C sulle vette e aria pulita',
    },
    defaultAlertDetail: {
      de: 'TMD Nordthailand (02.01.2027): Die angekündigte Kaltfront drückt die Tageswerte auf angenehme 28 °C (früh neblig-frisch um 16–20 °C, Doi Inthanon 6–14 °C) und pustet den Feinstaub klar aus dem Becken.',
      th: 'กรมอุตุฯ ภาคเหนือ (2 ม.ค. 2027): มวลอากาศเย็นแผ่ปกคลุมทำให้อุณหภูมิกลางวันลดเหลือ 28 °C เช้ามีหมอกและลมเย็น (ยอดดอยอินทนนท์ 6–14 °C) พร้อมพัดระบายฝุ่นในแอ่งเชียงใหม่',
      en: 'TMD North (2 Jan 2027): arriving high-pressure chill caps valley highs near 28 °C with misty mornings (6–14 °C on Doi Inthanon peaks) while brisk winds flush out fine dust.',
      ru: 'TMD Север (02.01.2027): пришедший холодный фронт снизил дневную температуру до 28 °C (на Дой Интаноне 6–14 °C) и очистил долину от дымки.',
      zh: '泰北气象局（2027年1月2日）：冷高压南下令清迈白天气温降至28 °C，晨雾清凉（因他农山顶6–14 °C），同时有效吹散谷地微尘。',
      fr: 'TMD Nord (2 janv. 2027) : la descente fraîche limite les maximales à 28 °C avec brume matinale (6–14 °C au Doi Inthanon) et dissipe les particules fines.',
      es: 'TMD Norte (2 ene. 2027): el frente frío modera las máximas a 28 °C con neblina matinal (6–14 °C en Doi Inthanon) y despeja el valle de calima.',
      it: 'TMD Nord (2 gen. 2027): il fronte fresco limita le massime a 28 °C con foschia mattutina (6–14 °C sul Doi Inthanon) e pulisce l’aria in valle.',
    },
    defaultSafetyTip: {
      de: 'Auf dem Highway 11 und Bergstrecken Richtung Chiang Rai auf Nebel und strikte Polizei-Kontrollen ohne Vorwarnung achten.',
      th: 'ขับขี่ระวังหมอกบนทางหลวงสาย 11 และเส้นทางเชียงใหม่–เชียงราย พร้อมปฏิบัติตามด่านตรวจจับความเร็วอย่างเคร่งครัด',
      en: 'Watch for morning mist and strict zero-warning speed checkpoints on Highway 11 and Chiang Rai mountain corridors.',
      ru: 'Учитывайте утренний туман и жёсткие посты ГИБДД без предупреждений на трассе 11 и дорогах в Чианграй.',
      zh: '11号公路及清迈—清莱山区注意晨雾，警方零容忍测速酒驾检查全线开启。',
      fr: 'Attention au brouillard matinal et aux contrôles stricts sur l’autoroute 11 et les routes vers Chiang Rai.',
      es: 'Precaución por niebla matinal y controles estrictos sin aviso en la carretera 11 rumbo a Chiang Rai.',
      it: 'Attenzione alla foschia mattutina e ai controlli severi sulla Highway 11 verso Chiang Rai.',
    },
  },
  {
    id: 'isaan',
    rubricId: 'isaan',
    lat: 16.4322,
    lon: 102.8236,
    mapX: 247,
    mapY: 172,
    labelAnchor: 'middle',
    labelDx: 0,
    labelDy: -11,
    names: {
      de: 'Isaan',
      th: 'อีสาน',
      en: 'Isaan',
      ru: 'Исан',
      zh: '伊桑地区',
      fr: 'Isaan',
      es: 'Isaan',
      it: 'Isaan',
    },
    defaultSeverity: 'warning',
    defaultTempC: 29,
    defaultCloudPct: 14,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 22,
    defaultGustKmh: 36,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'Kälteschub (−2 bis −4 °C) & Rückreise-Stau auf M6 / Mittraphap · Korat 29°/14°C',
      th: 'อีสานหนาววูบลด 2–4 °C ลมแรง · รถขากลับแน่นมอเตอร์เวย์ M6 และมิตรภาพ (29°/14°C)',
      en: 'Sharp Cold Snap (−2 to −4 °C) & Heavy M6 / Mittraphap Return Gridlock (29°/14°C)',
      ru: 'Резкое похолодание (−2…−4 °C) и пробки на M6 / Миттрапхап (29°/14°C)',
      zh: '伊桑骤降2–4 °C大风降温 · M6高速与友谊公路返程拥堵（29°/14°C）',
      fr: 'Coup de froid (−2 à −4 °C) et bouchons retours sur M6 / Mittraphap (29°/14°C)',
      es: 'Brusco descenso (−2 a −4 °C) y atascos de retorno en M6 / Mittraphap (29°/14°C)',
      it: 'Brusco calo (−2/-4 °C) e code di rientro su M6 / Mittraphap (29°/14°C)',
    },
    defaultAlertDetail: {
      de: 'TMD Nordosten (02.01.2027): Das Hoch aus China trifft den Isaan am stärksten — minus 2 bis 4 °C mit frischen Nordostböen bis 36 km/h (Korat 29/14 °C, Khon Kaen 28/13 °C, Loei/Phu Kradueng einstellig) und glasklarer Luft.',
      th: 'กรมอุตุฯ ภาคอีสาน (2 ม.ค. 2027): มวลอากาศเย็นกำลังค่อนข้างแรงจากจีนแผ่ถึงอีสานเต็มที่ อุณหภูมิลดฮวบ 2–4 °C พร้อมลมแรง 36 กม./ชม. (โคราช 29/14 °C ขอนแก่น 28/13 °C ยอดภูเลยเลขตัวเดียว)',
      en: 'TMD Northeast (2 Jan 2027): China’s high-pressure ridge hits Isaan hardest with a 2–4 °C drop and brisk 36 km/h winds (Korat 29/14 °C, Khon Kaen 28/13 °C, Loei peaks in single digits) under crystal-clear skies.',
      ru: 'TMD Северо-Восток (02.01.2027): антициклон из Китая сильнее всего ударил по Исану — похолодание на 2–4 °C и ветер до 36 км/ч (Корат 29/14 °C, Кхонкэн 28/13 °C).',
      zh: '东北部气象局（2027年1月2日）：强冷空气率先重袭伊桑，降温2–4 °C伴36公里/小时东北阵风（呵叻29/14 °C、孔敬28/13 °C、黎府山区个位数），视野通透。',
      fr: 'TMD Nord-Est (2 janv. 2027) : l’anticyclone venu de Chine frappe durement l’Isaan (−2 à −4 °C, rafales 36 km/h, Korat 29/14 °C, Khon Kaen 28/13 °C) sous un ciel cristallin.',
      es: 'TMD Noreste (2 ene. 2027): la alta presión desde China golpea con fuerza a Isaan (−2 a −4 °C, rachas de 36 km/h, Korat 29/14 °C, Khon Kaen 28/13 °C) con cielo despejado.',
      it: 'TMD Nord-Est (2 gen. 2027): l’alta pressione dalla Cina colpisce l’Isaan con −2/-4 °C e raffiche a 36 km/h (Korat 29/14 °C, Khon Kaen 28/13 °C) sotto cieli limpidi.',
    },
    defaultSafetyTip: {
      de: 'Warme Jacken für den Abend einpacken, E-Autos rechtzeitig an den mobilen Schnellladern laden und auf M6/Mittraphap bei Lam Takhong Geduld bewahren.',
      th: 'สวมเสื้อกันหนาวรับลมแรง วางแผนชาร์จรถ EV ตามจุดชาร์จฉุกเฉิน และเผื่อเวลารถติดสะสมช่วงลำตะคองบน M6 และถนนมิตรภาพ',
      en: 'Bundle up against crisp evening winds, use emergency highway EV chargers early, and allow extra time around Lam Takhong on the M6 and Mittraphap Road.',
      ru: 'Одевайтесь теплее к вечеру, заранее заряжайте электромобили на трассовых станциях и учитывайте пробки у Лам Такхонга на M6.',
      zh: '夜间风寒请备足保暖外套，新能源车请提前在高速应急快充站补电，M6及兰达空段拥堵请耐心驾驶。',
      fr: 'Prévoyez une veste chaude le soir, anticipez la recharge électrique et restez patient près de Lam Takhong sur la M6.',
      es: 'Abríguese al anochecer, use los cargadores rápidos de emergencia en ruta y tenga paciencia cerca de Lam Takhong en la M6.',
      it: 'Portate giacche calde per la sera, sfruttate le colonnine EV d’emergenza e mettete in conto code presso Lam Takhong sulla M6.',
    },
  },
];

export const WEATHER_SATELLITE_LABELS: Record<LangCode, WeatherSatelliteUiLabels> = {
  de: {
    sectionKicker: 'Satellit & Unwetterwarnungen',
    sectionTitle: 'Interaktives Wolkenbild & Warnlage (7 Regionen)',
    sourceEditorialLabel: 'TMD-Wetterbericht · Stand 02.01.2027',
    sourceLiveLabel: 'Live-Daten aktiv (Open-Meteo / RainViewer)',
    collapseLabel: 'Ausblenden',
    expandLabel: 'Satellit & Warnungen öffnen',
    layerCloudsLabel: 'Wolken (IR)',
    layerPrecipLabel: 'Niederschlag',
    layerWindLabel: 'Wind & Wellen',
    playLabel: 'Film starten',
    pauseLabel: 'Pause',
    timelineLabel: 'Satelliten-Zeitraffer',
    liveRefreshLabel: 'Live-Satellit & Warnungen laden',
    liveLoadingLabel: 'Lade Live-Daten…',
    liveConsentHint: 'Erst auf Klick werden externe Live-Wetterdaten (Open-Meteo & RainViewer) geladen.',
    liveErrorLabel: 'Live-Abruf gerade nicht erreichbar – aktuelle Redaktions-Warnlage bleibt aktiv.',
    liveTileBadge: 'Live-IR-Kachel aktiv',
    severityLabels: {
      normal: 'Stabil',
      advisory: 'Hinweis',
      warning: 'Warnung',
      severe: 'Unwetter',
    },
    alertsHeading: 'Warnstatus der 7 Regionen',
    allHubsSummaryLabel: (w, a, c) =>
      `${w} Warnung${w === 1 ? '' : 'en'} · ${a} Hinweis${a === 1 ? '' : 'e'} · ${c} Stabil`,
    metricCloud: 'Bewölkung',
    metricWind: 'Wind / Böen',
    metricRain: 'Regen',
    metricWaves: 'Wellenhöhe',
    metricNoWaves: 'Binnenland',
    safetyHeading: 'Handlungsempfehlung',
    jumpToRubricLabel: (hub) => `Zur Rubrik ${hub} ↓`,
    tmdHotlineLabel: 'TMD-Wetter-Hotline: 1182',
    mapAriaLabel: 'Interaktives Satelliten-Wolkenbild für Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai und Isaan',
    legendThinCloud: 'Hohe Schleierwolken',
    legendDenseCloud: 'Dichte Monsunbewölkung',
    legendStormCore: 'Starkregen / Gewitterzelle',
    legendMonsoonFlow: 'Nordostmonsun-Strömung',
  },
  th: {
    sectionKicker: 'ภาพถ่ายดาวเทียมและเตือนภัยสภาพอากาศ',
    sectionTitle: 'เรดาร์เมฆดาวเทียมและประกาศเตือนภัย 7 ภูมิภาคหลัก',
    sourceEditorialLabel: 'รายงานกรมอุตุฯ · 2 ม.ค. 2570',
    sourceLiveLabel: 'เชื่อมต่อข้อมูลสด (Open-Meteo / RainViewer)',
    collapseLabel: 'ซ่อนแผง',
    expandLabel: 'เปิดภาพดาวเทียมและเตือนภัย',
    layerCloudsLabel: 'เมฆ (IR)',
    layerPrecipLabel: 'ฝน / เรดาร์',
    layerWindLabel: 'ลมและคลื่น',
    playLabel: 'เล่นภาพเคลื่อนไหว',
    pauseLabel: 'หยุดชั่วคราว',
    timelineLabel: 'ช่วงเวลาภาพดาวเทียม',
    liveRefreshLabel: 'โหลดภาพดาวเทียมและเตือนภัยสด',
    liveLoadingLabel: 'กำลังโหลดข้อมูลสด…',
    liveConsentHint: 'ระบบจะเชื่อมต่อบริการภายนอก (Open-Meteo และ RainViewer) เฉพาะเมื่อท่านกดปุ่มนี้',
    liveErrorLabel: 'ไม่สามารถดึงข้อมูลสดได้ในขณะนี้ — แสดงข้อมูลเตือนภัยล่าสุดจากกองบรรณาธิการ',
    liveTileBadge: 'ภาพดาวเทียมสดเปิดอยู่',
    severityLabels: {
      normal: 'ปกติ',
      advisory: 'เฝ้าระวัง',
      warning: 'เตือนภัย',
      severe: 'อันตรายสูง',
    },
    alertsHeading: 'สถานะเตือนภัย 7 ภูมิภาคหลัก',
    allHubsSummaryLabel: (w, a, c) => `เตือนภัย ${w} · เฝ้าระวัง ${a} · ปกติ ${c}`,
    metricCloud: 'เมฆปกคลุม',
    metricWind: 'ลม / กระโชก',
    metricRain: 'ฝน',
    metricWaves: 'ความสูงคลื่น',
    metricNoWaves: 'พื้นที่แผ่นดิน',
    safetyHeading: 'คำแนะนำความปลอดภัย',
    jumpToRubricLabel: (hub) => `ไปหมวดข่าว ${hub} ↓`,
    tmdHotlineLabel: 'สายด่วนกรมอุตุฯ 1182',
    mapAriaLabel: 'แผนที่เมฆดาวเทียมแบบโต้ตอบสำหรับกรุงเทพฯ พัทยา เกาะสมุย เกาะช้าง ภูเก็ต เชียงใหม่ และอีสาน',
    legendThinCloud: 'เมฆชั้นสูงบางเบา',
    legendDenseCloud: 'กลุ่มเมฆมรสุมหนาแน่น',
    legendStormCore: 'ฝนตกหนัก / พายุฝนฟ้าคะนอง',
    legendMonsoonFlow: 'ทิศทางมรสุมตะวันออกเฉียงเหนือ',
  },
  en: {
    sectionKicker: 'Satellite & Severe Weather Alerts',
    sectionTitle: 'Interactive Cloud Imagery & Live Warnings (7 Regions)',
    sourceEditorialLabel: 'TMD Weather Bulletin · 2 Jan 2027',
    sourceLiveLabel: 'Live Feed Active (Open-Meteo / RainViewer)',
    collapseLabel: 'Hide panel',
    expandLabel: 'Open satellite & alerts',
    layerCloudsLabel: 'Clouds (IR)',
    layerPrecipLabel: 'Precipitation',
    layerWindLabel: 'Wind & Waves',
    playLabel: 'Play loop',
    pauseLabel: 'Pause',
    timelineLabel: 'Satellite time-lapse',
    liveRefreshLabel: 'Load live satellite & warnings',
    liveLoadingLabel: 'Fetching live feed…',
    liveConsentHint: 'External live weather feeds (Open-Meteo & RainViewer) load only when you click.',
    liveErrorLabel: 'Live feed temporarily unavailable — showing latest editorial TMD advisory.',
    liveTileBadge: 'Live IR overlay active',
    severityLabels: {
      normal: 'Stable',
      advisory: 'Advisory',
      warning: 'Warning',
      severe: 'Severe',
    },
    alertsHeading: 'Warning Status Across 7 Key Regions',
    allHubsSummaryLabel: (w, a, c) =>
      `${w} Warning${w === 1 ? '' : 's'} · ${a} Advisor${a === 1 ? 'y' : 'ies'} · ${c} Stable`,
    metricCloud: 'Cloud cover',
    metricWind: 'Wind / Gusts',
    metricRain: 'Rain',
    metricWaves: 'Wave height',
    metricNoWaves: 'Inland',
    safetyHeading: 'Safety Guidance',
    jumpToRubricLabel: (hub) => `Jump to ${hub} section ↓`,
    tmdHotlineLabel: 'TMD Weather Hotline: 1182',
    mapAriaLabel: 'Interactive satellite cloud map for Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai, and Isaan',
    legendThinCloud: 'High cirrus cover',
    legendDenseCloud: 'Dense monsoon cloud deck',
    legendStormCore: 'Heavy rain / storm cell',
    legendMonsoonFlow: 'Northeast monsoon flow',
  },
  ru: {
    sectionKicker: 'Спутник и штормовые предупреждения',
    sectionTitle: 'Интерактивная облачность и оповещения (7 регионов)',
    sourceEditorialLabel: 'Сводка TMD · 02.01.2027',
    sourceLiveLabel: 'Онлайн-данные активны (Open-Meteo / RainViewer)',
    collapseLabel: 'Свернуть',
    expandLabel: 'Открыть спутник и сводку',
    layerCloudsLabel: 'Облака (ИК)',
    layerPrecipLabel: 'Осадки',
    layerWindLabel: 'Ветер и волны',
    playLabel: 'Анимация',
    pauseLabel: 'Пауза',
    timelineLabel: 'Таймлапс спутника',
    liveRefreshLabel: 'Загрузить живой спутник и сводку',
    liveLoadingLabel: 'Загрузка данных…',
    liveConsentHint: 'Внешние живые данные (Open-Meteo и RainViewer) загружаются только по вашему клику.',
    liveErrorLabel: 'Внешний источник временно недоступен — показана актуальная сводка редакции.',
    liveTileBadge: 'Живой ИК-слой активен',
    severityLabels: {
      normal: 'Спокойно',
      advisory: 'Внимание',
      warning: 'Шторм',
      severe: 'Опасно',
    },
    alertsHeading: 'Статус предупреждений (7 регионов)',
    allHubsSummaryLabel: (w, a, c) => `Шторм: ${w} · Внимание: ${a} · Спокойно: ${c}`,
    metricCloud: 'Облачность',
    metricWind: 'Ветер / порывы',
    metricRain: 'Осадки',
    metricWaves: 'Волны',
    metricNoWaves: 'Суша',
    safetyHeading: 'Рекомендации',
    jumpToRubricLabel: (hub) => `К рубрике «${hub}» ↓`,
    tmdHotlineLabel: 'Горячая линия TMD: 1182',
    mapAriaLabel: 'Интерактивная спутниковая карта облачности для Бангкока, Паттайи, Самуи, Ко Чанга, Пхукета, Чиангмая и Исана',
    legendThinCloud: 'Перистые облака',
    legendDenseCloud: 'Плотная муссонная облачность',
    legendStormCore: 'Ливень / грозовой очаг',
    legendMonsoonFlow: 'Поток СВ муссона',
  },
  zh: {
    sectionKicker: '卫星云图与实时强天气预警',
    sectionTitle: '互动卫星云图及七大重点区域预警',
    sourceEditorialLabel: '泰国气象局通报 · 2027年1月2日',
    sourceLiveLabel: '已接入实时数据（Open-Meteo / RainViewer）',
    collapseLabel: '收起',
    expandLabel: '展开卫星云图与预警',
    layerCloudsLabel: '红外云图',
    layerPrecipLabel: '降水雷达',
    layerWindLabel: '风浪流场',
    playLabel: '播放动态',
    pauseLabel: '暂停',
    timelineLabel: '卫星云图时序',
    liveRefreshLabel: '加载实时卫星与预警',
    liveLoadingLabel: '正在获取实时数据…',
    liveConsentHint: '仅在您主动点击后才会连接外部实时气象接口（Open-Meteo 与 RainViewer）。',
    liveErrorLabel: '实时接口暂不可用，当前显示编辑部最新气象局预警。',
    liveTileBadge: '实时红外图层已启用',
    severityLabels: {
      normal: '稳定',
      advisory: '提示',
      warning: '预警',
      severe: '强警报',
    },
    alertsHeading: '七大重点区域预警状态',
    allHubsSummaryLabel: (w, a, c) => `${w} 项预警 · ${a} 项提示 · ${c} 处稳定`,
    metricCloud: '云量',
    metricWind: '风速 / 阵风',
    metricRain: '降水',
    metricWaves: '浪高',
    metricNoWaves: '内陆',
    safetyHeading: '防灾出行建议',
    jumpToRubricLabel: (hub) => `前往${hub}版块 ↓`,
    tmdHotlineLabel: '泰国气象局热线：1182',
    mapAriaLabel: '曼谷、芭堤雅、苏梅岛、象岛、普吉岛、清迈与伊桑地区互动卫星云图',
    legendThinCloud: '高空薄云',
    legendDenseCloud: '致密季风云系',
    legendStormCore: '强降雨 / 雷暴核心',
    legendMonsoonFlow: '东北季风气流',
  },
  fr: {
    sectionKicker: 'Satellite & Alertes Météo',
    sectionTitle: 'Imagerie nuageuse interactive & vigilances (7 régions)',
    sourceEditorialLabel: 'Bulletin météo TMD · 2 janv. 2027',
    sourceLiveLabel: 'Flux en direct actif (Open-Meteo / RainViewer)',
    collapseLabel: 'Masquer',
    expandLabel: 'Ouvrir satellite & alertes',
    layerCloudsLabel: 'Nuages (IR)',
    layerPrecipLabel: 'Précipitations',
    layerWindLabel: 'Vent & Houle',
    playLabel: 'Animer',
    pauseLabel: 'Pause',
    timelineLabel: 'Animation satellite',
    liveRefreshLabel: 'Charger satellite & alertes en direct',
    liveLoadingLabel: 'Chargement en direct…',
    liveConsentHint: 'Les flux météo externes (Open-Meteo & RainViewer) ne se chargent qu’après votre clic.',
    liveErrorLabel: 'Flux en direct indisponible — affichage de la vigilance éditoriale TMD.',
    liveTileBadge: 'Couche IR directe active',
    severityLabels: {
      normal: 'Stable',
      advisory: 'Vigilance',
      warning: 'Alerte',
      severe: 'Critique',
    },
    alertsHeading: 'Vigilances sur les 7 régions majeures',
    allHubsSummaryLabel: (w, a, c) => `${w} alerte${w > 1 ? 's' : ''} · ${a} vigilance${a > 1 ? 's' : ''} · ${c} stable`,
    metricCloud: 'Nébulosité',
    metricWind: 'Vent / Rafales',
    metricRain: 'Pluie',
    metricWaves: 'Hauteur de houle',
    metricNoWaves: 'Intérieur',
    safetyHeading: 'Consignes de sécurité',
    jumpToRubricLabel: (hub) => `Vers la rubrique ${hub} ↓`,
    tmdHotlineLabel: 'Ligne météo TMD : 1182',
    mapAriaLabel: 'Carte satellite interactive pour Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai et Isaan',
    legendThinCloud: 'Voile nuageux élevé',
    legendDenseCloud: 'Couverture de mousson dense',
    legendStormCore: 'Forte pluie / cellule orageuse',
    legendMonsoonFlow: 'Flux de mousson NE',
  },
  es: {
    sectionKicker: 'Satélite y Alertas Meteorológicas',
    sectionTitle: 'Imagen satelital interactiva y avisos (7 regiones)',
    sourceEditorialLabel: 'Boletín TMD · 2 ene. 2027',
    sourceLiveLabel: 'Datos en vivo activos (Open-Meteo / RainViewer)',
    collapseLabel: 'Ocultar',
    expandLabel: 'Abrir satélite y alertas',
    layerCloudsLabel: 'Nubes (IR)',
    layerPrecipLabel: 'Precipitación',
    layerWindLabel: 'Viento y Oleaje',
    playLabel: 'Reproducir',
    pauseLabel: 'Pausa',
    timelineLabel: 'Secuencia satelital',
    liveRefreshLabel: 'Cargar satélite y alertas en vivo',
    liveLoadingLabel: 'Cargando datos en vivo…',
    liveConsentHint: 'Los datos externos en vivo (Open-Meteo y RainViewer) solo se cargan tras su clic.',
    liveErrorLabel: 'Servicio en vivo no disponible — se mantiene el aviso oficial de la redacción.',
    liveTileBadge: 'Capa IR en vivo activa',
    severityLabels: {
      normal: 'Estable',
      advisory: 'Aviso',
      warning: 'Alerta',
      severe: 'Grave',
    },
    alertsHeading: 'Estado de alertas en 7 regiones clave',
    allHubsSummaryLabel: (w, a, c) => `${w} alerta${w === 1 ? '' : 's'} · ${a} aviso${a === 1 ? '' : 's'} · ${c} estable`,
    metricCloud: 'Nubosidad',
    metricWind: 'Viento / Rachas',
    metricRain: 'Lluvia',
    metricWaves: 'Oleaje',
    metricNoWaves: 'Interior',
    safetyHeading: 'Recomendación',
    jumpToRubricLabel: (hub) => `Ir a la sección ${hub} ↓`,
    tmdHotlineLabel: 'Línea meteorológica TMD: 1182',
    mapAriaLabel: 'Mapa satelital interactivo de nubes para Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai e Isaan',
    legendThinCloud: 'Nubes altas tenues',
    legendDenseCloud: 'Nubosidad densa del monzón',
    legendStormCore: 'Lluvia intensa / tormenta',
    legendMonsoonFlow: 'Flujo del monzón NE',
  },
  it: {
    sectionKicker: 'Satellite e Allerte Meteo',
    sectionTitle: 'Immagini satellitari interattive e avvisi (7 regioni)',
    sourceEditorialLabel: 'Bollettino TMD · 2 gen. 2027',
    sourceLiveLabel: 'Dati in diretta attivi (Open-Meteo / RainViewer)',
    collapseLabel: 'Nascondi',
    expandLabel: 'Apri satellite e allerte',
    layerCloudsLabel: 'Nuvole (IR)',
    layerPrecipLabel: 'Precipitazioni',
    layerWindLabel: 'Vento e Onde',
    playLabel: 'Avvia loop',
    pauseLabel: 'Pausa',
    timelineLabel: 'Sequenza satellitare',
    liveRefreshLabel: 'Carica satellite e allerte in diretta',
    liveLoadingLabel: 'Caricamento dati in diretta…',
    liveConsentHint: 'I flussi meteo esterni (Open-Meteo e RainViewer) si caricano solo dopo il tuo clic.',
    liveErrorLabel: 'Servizio in diretta non disponibile — resta attivo il bollettino TMD della redazione.',
    liveTileBadge: 'Livello IR in diretta attivo',
    severityLabels: {
      normal: 'Stabile',
      advisory: 'Avviso',
      warning: 'Allerta',
      severe: 'Critico',
    },
    alertsHeading: 'Stato allerte nelle 7 regioni chiave',
    allHubsSummaryLabel: (w, a, c) =>
      `${w} allert${w === 1 ? 'a' : 'e'} · ${a} avvis${a === 1 ? 'o' : 'i'} · ${c} stabil${c === 1 ? 'e' : 'i'}`,
    metricCloud: 'Nuvolosità',
    metricWind: 'Vento / Raffiche',
    metricRain: 'Pioggia',
    metricWaves: 'Moto ondoso',
    metricNoWaves: 'Entroterra',
    safetyHeading: 'Raccomandazione',
    jumpToRubricLabel: (hub) => `Vai alla sezione ${hub} ↓`,
    tmdHotlineLabel: 'Linea meteo TMD: 1182',
    mapAriaLabel: 'Mappa satellitare interattiva per Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai e Isaan',
    legendThinCloud: 'Nubi alte sottili',
    legendDenseCloud: 'Copertura monsonica densa',
    legendStormCore: 'Pioggia intensa / temporale',
    legendMonsoonFlow: 'Flusso del monsone NE',
  },
};

/**
 * Base cloud & monsoon cells positioned in Thailand's SVG viewBox (0 0 380 560).
 * As time advances across the 6 frames (-3h to +3h), the Northeast Monsoon pushes
 * cloud decks and rain cores steadily southwestward across the Gulf of Thailand.
 */
const BASE_CLOUD_SYSTEMS: readonly {
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotation: number;
  opacity: number;
  kind: 'thin' | 'dense' | 'storm';
  rainIntensity?: 'light' | 'moderate' | 'heavy';
  driftX: number;
  driftY: number;
}[] = [
  // Active Lower-Gulf monsoon cloud band & Songkhla/Hat Yai shower cells (actual 28 Dec rain)
  {
    id: 'gulf-monsoon-main',
    cx: 198,
    cy: 446,
    rx: 74,
    ry: 38,
    rotation: -18,
    opacity: 0.78,
    kind: 'dense',
    rainIntensity: 'moderate',
    driftX: -9,
    driftY: 4,
  },
  {
    id: 'lower-south-shower-core',
    cx: 186,
    cy: 492,
    rx: 32,
    ry: 22,
    rotation: -12,
    opacity: 0.85,
    kind: 'storm',
    rainIntensity: 'moderate',
    driftX: -7,
    driftY: 3.5,
  },
  // Broken clouds over Koh Samui & central Gulf (mostly dry ashore, windy offshore)
  {
    id: 'samui-broken-deck',
    cx: 170,
    cy: 396,
    rx: 52,
    ry: 28,
    rotation: -20,
    opacity: 0.56,
    kind: 'dense',
    driftX: -8,
    driftY: 3,
  },
  // Dry overcast cloud deck around Koh Chang / Trat (0% rain)
  {
    id: 'koh-chang-band',
    cx: 232,
    cy: 312,
    rx: 46,
    ry: 24,
    rotation: -22,
    opacity: 0.62,
    kind: 'dense',
    driftX: -7,
    driftY: 3,
  },
  // High/mid cloud deck over Phuket & Andaman coast (91% clouds, isolated light shower)
  {
    id: 'andaman-cell-1',
    cx: 98,
    cy: 448,
    rx: 46,
    ry: 26,
    rotation: -10,
    opacity: 0.68,
    kind: 'dense',
    rainIntensity: 'light',
    driftX: -6,
    driftY: 2.5,
  },
  {
    id: 'andaman-cirrus',
    cx: 74,
    cy: 392,
    rx: 48,
    ry: 24,
    rotation: -26,
    opacity: 0.44,
    kind: 'thin',
    driftX: -5,
    driftY: 2,
  },
  // Scattered light clouds near Pattaya / Eastern Seaboard (27% clouds; Bangkok/North/Isaan clear!)
  {
    id: 'pattaya-scattered-veil',
    cx: 188,
    cy: 284,
    rx: 34,
    ry: 15,
    rotation: -16,
    opacity: 0.28,
    kind: 'thin',
    driftX: -5,
    driftY: 2,
  },
];

/**
 * Computes deterministic satellite cloud and precipitation cells for any frame index (0..5).
 */
export function computeCloudCellsForFrame(
  frameIndex: number,
  layer: SatelliteLayerId
): SatelliteCloudCell[] {
  const safeIdx = Math.max(0, Math.min(SATELLITE_TIME_FRAMES.length - 1, Math.round(frameIndex)));
  const deltaStep = safeIdx - 3; // 0 at "Now" (index 3)

  return BASE_CLOUD_SYSTEMS.filter((cell) => {
    if (layer === 'precip') {
      return Boolean(cell.rainIntensity);
    }
    return true;
  }).map((cell) => {
    const pulse = 1 + Math.sin((safeIdx + 1) * 0.9) * 0.05;
    return {
      id: cell.id,
      cx: Math.round((cell.cx + cell.driftX * deltaStep) * 10) / 10,
      cy: Math.round((cell.cy + cell.driftY * deltaStep) * 10) / 10,
      rx: Math.round(cell.rx * pulse * 10) / 10,
      ry: Math.round(cell.ry * pulse * 10) / 10,
      rotation: cell.rotation,
      opacity:
        layer === 'wind'
          ? Math.round(cell.opacity * 0.45 * 100) / 100
          : cell.opacity,
      kind: cell.kind,
      rainIntensity: cell.rainIntensity,
    };
  });
}

export interface LiveWeatherMetricInput {
  rainMm: number;
  windKmh: number;
  gustKmh: number;
  waveM: number | null;
  weatherCode: number;
}

/**
 * Deterministic meteorological alert classifier based on WMO weather codes,
 * rainfall rate (mm/h), wind gusts (km/h), and marine wave height (m).
 */
export function classifyWeatherSeverity(input: LiveWeatherMetricInput): WeatherAlertSeverity {
  const { rainMm, windKmh, gustKmh, waveM, weatherCode } = input;
  const isThunderstorm = weatherCode >= 95;
  const isHeavyRainCode = weatherCode === 65 || weatherCode === 82;
  const isModerateRainCode =
    weatherCode === 63 || weatherCode === 81 || weatherCode === 61 || weatherCode === 80;

  if (
    weatherCode >= 96 ||
    rainMm >= 25 ||
    gustKmh >= 75 ||
    (waveM !== null && waveM >= 3.5)
  ) {
    return 'severe';
  }
  if (
    isThunderstorm ||
    isHeavyRainCode ||
    rainMm >= 10 ||
    gustKmh >= 55 ||
    windKmh >= 40 ||
    (waveM !== null && waveM >= 2.2)
  ) {
    return 'warning';
  }
  if (
    isModerateRainCode ||
    rainMm >= 2.5 ||
    gustKmh >= 38 ||
    windKmh >= 28 ||
    (waveM !== null && waveM >= 1.6)
  ) {
    return 'advisory';
  }
  return 'normal';
}

const SEVERITY_RANK: Record<WeatherAlertSeverity, number> = {
  severe: 3,
  warning: 2,
  advisory: 1,
  normal: 0,
};

export function summarizeAlertCounts(
  severities: readonly WeatherAlertSeverity[]
): { warnings: number; advisories: number; calm: number } {
  let warnings = 0;
  let advisories = 0;
  let calm = 0;
  for (const s of severities) {
    if (s === 'severe' || s === 'warning') warnings += 1;
    else if (s === 'advisory') advisories += 1;
    else calm += 1;
  }
  return { warnings, advisories, calm };
}

export function getDefaultSelectedHubId(): WeatherRadarHubId {
  // Default to the highest-severity hub (Koh Samui) so readers immediately see active warnings
  let best = WEATHER_RADAR_HUBS[0];
  for (const hub of WEATHER_RADAR_HUBS) {
    if (SEVERITY_RANK[hub.defaultSeverity] > SEVERITY_RANK[best.defaultSeverity]) {
      best = hub;
    }
  }
  return best.id;
}

export function buildLocalizedLiveAlertCopy(
  severity: WeatherAlertSeverity,
  input: LiveWeatherMetricInput,
  lang: LangCode
): { title: string; detail: string; safetyTip: string } {
  const rainStr = `${input.rainMm.toFixed(1)} mm/h`;
  const gustStr = `${Math.round(input.gustKmh)} km/h`;
  const waveStr = input.waveM !== null ? `${input.waveM.toFixed(1)} m` : '';

  const copyByLang: Record<
    LangCode,
    Record<WeatherAlertSeverity, { title: string; detail: string; safetyTip: string }>
  > = {
    de: {
      severe: {
        title: 'Akute Unwetterwarnung (Live-Messung)',
        detail: `Starke Gewitter-/Starkregenlage (${rainStr}), Sturmböen bis ${gustStr}${waveStr ? `, Wellen bis ${waveStr}` : ''}.`,
        safetyTip: 'Feste Gebäude aufsuchen, Küsten & Kleinstboote strikt meiden und TMD-Hotline 1182 verfolgen.',
      },
      warning: {
        title: 'Wetter- & Seegangwarnung (Live-Messung)',
        detail: `Kräftiger Niederschlag (${rainStr}) oder starke Böen (${gustStr})${waveStr ? `, Seegang ${waveStr}` : ''}.`,
        safetyTip: 'Ausflugsboote vorab prüfen, rote Strandflaggen beachten und lokale Gewitterzellen meiden.',
      },
      advisory: {
        title: 'Wetterhinweis: Böen / lokale Schauer (Live)',
        detail: `Erhöhte Windböen (${gustStr}) bzw. Schauertätigkeit (${rainStr})${waveStr ? `, Wellen ${waveStr}` : ''}.`,
        safetyTip: 'Regenschutz mitführen und bei Bootsüberfahrten auf auffrischenden Wind achten.',
      },
      normal: {
        title: 'Keine aktive Unwetterwarnung (Live)',
        detail: `Ruhige Wetterlage mit ${rainStr} Niederschlag, Böen bis ${gustStr}${waveStr ? ` und ${waveStr} Wellenhöhe` : ''}.`,
        safetyTip: 'Gute Reise- und Ausflugsbedingungen; auf Sonnenschutz und ausreichend Flüssigkeit achten.',
      },
    },
    th: {
      severe: {
        title: 'เตือนภัยพายุรุนแรง (ข้อมูลสด)',
        detail: `ฝนตกหนักมาก (${rainStr}) ลมกระโชก ${gustStr}${waveStr ? ` คลื่นสูง ${waveStr}` : ''}`,
        safetyTip: 'อยู่ในอาคารที่แข็งแรง งดออกเรือทุกชนิด และติดตามสายด่วนกรมอุตุฯ 1182',
      },
      warning: {
        title: 'เตือนภัยฝนฟ้าคะนองและคลื่นลม (ข้อมูลสด)',
        detail: `ปริมาณฝน ${rainStr} ลมกระโชก ${gustStr}${waveStr ? ` คลื่น ${waveStr}` : ''}`,
        safetyTip: 'หลีกเลี่ยงพื้นที่ฝนฟ้าคะนองและปฏิบัติตามธงเตือนภัยชายหาดอย่างเคร่งครัด',
      },
      advisory: {
        title: 'เฝ้าระวังลมแรงหรือฝนบางแห่ง (ข้อมูลสด)',
        detail: `ลมกระโชก ${gustStr} ปริมาณฝน ${rainStr}${waveStr ? ` คลื่น ${waveStr}` : ''}`,
        safetyTip: 'พกร่มหรือเสื้อกันฝนและตรวจสอบตารางเรือก่อนเดินทาง',
      },
      normal: {
        title: 'ไม่มีคำเตือนพายุในขณะนี้ (ข้อมูลสด)',
        detail: `สภาพอากาศปกติ ฝน ${rainStr} ลมกระโชก ${gustStr}${waveStr ? ` คลื่น ${waveStr}` : ''}`,
        safetyTip: 'เหมาะแก่การเดินทางและท่องเที่ยว ควรป้องกันแดดและดื่มน้ำให้เพียงพอ',
      },
    },
    en: {
      severe: {
        title: 'Severe Storm Warning (Live Feed)',
        detail: `Intense rain/storm conditions (${rainStr}), gusts to ${gustStr}${waveStr ? `, seas ${waveStr}` : ''}.`,
        safetyTip: 'Seek sturdy shelter, keep small boats ashore, and monitor TMD hotline 1182.',
      },
      warning: {
        title: 'Weather & Marine Warning (Live Feed)',
        detail: `Heavy rainfall (${rainStr}) or strong gusts (${gustStr})${waveStr ? `, waves ${waveStr}` : ''}.`,
        safetyTip: 'Confirm boat departures, obey red beach flags, and steer clear of storm cells.',
      },
      advisory: {
        title: 'Weather Advisory: Gusts / Showers (Live)',
        detail: `Brisk gusts (${gustStr}) or passing rain (${rainStr})${waveStr ? `, seas ${waveStr}` : ''}.`,
        safetyTip: 'Carry light rain gear and expect choppy spray on coastal crossings.',
      },
      normal: {
        title: 'No Active Severe Alert (Live)',
        detail: `Calm conditions with ${rainStr} rain, gusts to ${gustStr}${waveStr ? `, waves ${waveStr}` : ''}.`,
        safetyTip: 'Good conditions for travel and beach visits; stay hydrated and use sun protection.',
      },
    },
    ru: {
      severe: {
        title: 'Опасное штормовое предупреждение (онлайн)',
        detail: `Сильный ливень/гроза (${rainStr}), порывы до ${gustStr}${waveStr ? `, волны ${waveStr}` : ''}.`,
        safetyTip: 'Оставайтесь в укрытии, не выходите в море и следите за линией TMD 1182.',
      },
      warning: {
        title: 'Штормовое предупреждение (онлайн)',
        detail: `Осадки ${rainStr}, порывы ветра ${gustStr}${waveStr ? `, волны ${waveStr}` : ''}.`,
        safetyTip: 'Проверяйте расписание катеров, соблюдайте красные флаги на пляжах.',
      },
      advisory: {
        title: 'Погодное внимание: порывы / ливни (онлайн)',
        detail: `Порывы до ${gustStr}, осадки ${rainStr}${waveStr ? `, волны ${waveStr}` : ''}.`,
        safetyTip: 'Возьмите дождевик и учитывайте волнение при морских переправах.',
      },
      normal: {
        title: 'Штормовых предупреждений нет (онлайн)',
        detail: `Спокойная обстановка: осадки ${rainStr}, порывы ${gustStr}${waveStr ? `, волны ${waveStr}` : ''}.`,
        safetyTip: 'Комфортные условия для поездок и отдыха; используйте защиту от солнца.',
      },
    },
    zh: {
      severe: {
        title: '强风暴红色警报（实时）',
        detail: `强降雨/雷暴（${rainStr}），阵风 ${gustStr}${waveStr ? `，浪高 ${waveStr}` : ''}。`,
        safetyTip: '请留在室内安全处，严禁小船出海，并关注泰国气象局热线 1182。',
      },
      warning: {
        title: '强降雨与大风预警（实时）',
        detail: `降水 ${rainStr}，阵风 ${gustStr}${waveStr ? `，浪高 ${waveStr}` : ''}。`,
        safetyTip: '出行前确认船班动态，严格遵守海滩红旗警示并远离雷暴区。',
      },
      advisory: {
        title: '阵风与局部降雨提示（实时）',
        detail: `阵风 ${gustStr}，降水 ${rainStr}${waveStr ? `，浪高 ${waveStr}` : ''}。`,
        safetyTip: '随身携带雨具，乘船出海留意海面阵风。',
      },
      normal: {
        title: '暂无强天气预警（实时）',
        detail: `天气平稳，降水 ${rainStr}，阵风 ${gustStr}${waveStr ? `，浪高 ${waveStr}` : ''}。`,
        safetyTip: '适宜出行观光，请注意防晒并及时补水。',
      },
    },
    fr: {
      severe: {
        title: 'Alerte météo sévère (En direct)',
        detail: `Pluies/orages intenses (${rainStr}), rafales à ${gustStr}${waveStr ? `, houle ${waveStr}` : ''}.`,
        safetyTip: 'Mettez-vous à l’abri, évitez toute sortie en mer et suivez la ligne TMD 1182.',
      },
      warning: {
        title: 'Alerte pluie & houle (En direct)',
        detail: `Précipitations (${rainStr}) ou rafales (${gustStr})${waveStr ? `, houle ${waveStr}` : ''}.`,
        safetyTip: 'Vérifiez les traversées maritimes et respectez strictement les drapeaux rouges.',
      },
      advisory: {
        title: 'Vigilance vent / averses (En direct)',
        detail: `Rafales à ${gustStr}, pluie ${rainStr}${waveStr ? `, houle ${waveStr}` : ''}.`,
        safetyTip: 'Prévoyez un vêtement de pluie et anticipez une mer agitée au large.',
      },
      normal: {
        title: 'Aucune alerte active (En direct)',
        detail: `Conditions calmes : pluie ${rainStr}, rafales ${gustStr}${waveStr ? `, houle ${waveStr}` : ''}.`,
        safetyTip: 'Conditions favorables pour voyager ; pensez à la protection solaire et à l’hydratation.',
      },
    },
    es: {
      severe: {
        title: 'Alerta meteorológica grave (En vivo)',
        detail: `Lluvias/tormentas intensas (${rainStr}), rachas de ${gustStr}${waveStr ? `, olas ${waveStr}` : ''}.`,
        safetyTip: 'Permanezca a cubierto, evite salir en barco y siga la línea TMD 1182.',
      },
      warning: {
        title: 'Alerta de lluvia y oleaje (En vivo)',
        detail: `Lluvia (${rainStr}) o rachas fuertes (${gustStr})${waveStr ? `, oleaje ${waveStr}` : ''}.`,
        safetyTip: 'Confirme los trayectos marítimos y respete las banderas rojas en la playa.',
      },
      advisory: {
        title: 'Aviso por viento / chubascos (En vivo)',
        detail: `Rachas de ${gustStr}, lluvia ${rainStr}${waveStr ? `, oleaje ${waveStr}` : ''}.`,
        safetyTip: 'Lleve impermeable ligero y prevea oleaje en trayectos costeros.',
      },
      normal: {
        title: 'Sin alertas activas (En vivo)',
        detail: `Tiempo estable: lluvia ${rainStr}, rachas ${gustStr}${waveStr ? `, olas ${waveStr}` : ''}.`,
        safetyTip: 'Buenas condiciones para viajar; use protección solar e hidrátese.',
      },
    },
    it: {
      severe: {
        title: 'Allerta meteo grave (In diretta)',
        detail: `Piogge/temporali intensi (${rainStr}), raffiche fino a ${gustStr}${waveStr ? `, onde ${waveStr}` : ''}.`,
        safetyTip: 'Riparatevi al chiuso, evitate uscite in barca e seguite la linea TMD 1182.',
      },
      warning: {
        title: 'Allerta pioggia e mare (In diretta)',
        detail: `Pioggia (${rainStr}) o forti raffiche (${gustStr})${waveStr ? `, onde ${waveStr}` : ''}.`,
        safetyTip: 'Verificate le partenze dei traghetti e rispettate le bandiere rosse in spiaggia.',
      },
      advisory: {
        title: 'Avviso vento / rovesci (In diretta)',
        detail: `Raffiche a ${gustStr}, pioggia ${rainStr}${waveStr ? `, onde ${waveStr}` : ''}.`,
        safetyTip: 'Portate un impermeabile leggero e prevedete mare mosso nelle traversate.',
      },
      normal: {
        title: 'Nessuna allerta attiva (In diretta)',
        detail: `Condizioni stabili: pioggia ${rainStr}, raffiche ${gustStr}${waveStr ? `, onde ${waveStr}` : ''}.`,
        safetyTip: 'Ottime condizioni per viaggiare; usate protezione solare e idratatevi.',
      },
    },
  };

  return copyByLang[lang][severity];
}

/**
 * Builds HTTPS URLs for Open-Meteo Forecast + Marine APIs for all 7 hubs.
 * Includes hourly rain-radar & wind-speed fields (2 days) for the 12-hour Bangkok & Pattaya preview.
 * Invoked strictly after explicit user click / external-media consent.
 */
export function buildOpenMeteoLiveUrls(hubs: readonly WeatherRadarHub[] = WEATHER_RADAR_HUBS): {
  forecastUrl: string;
  marineUrl: string;
  rainViewerApiUrl: string;
} {
  const lats = hubs.map((h) => h.lat.toFixed(4)).join(',');
  const lons = hubs.map((h) => h.lon.toFixed(4)).join(',');
  return {
    forecastUrl: `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,cloud_cover,precipitation,wind_speed_10m,wind_gusts_10m,weather_code&hourly=temperature_2m,precipitation_probability,precipitation,wind_speed_10m,wind_gusts_10m,wind_direction_10m&forecast_days=2&timezone=Asia%2FBangkok`,
    marineUrl: `https://marine-api.open-meteo.com/v1/marine?latitude=${lats}&longitude=${lons}&current=wave_height&timezone=Asia%2FBangkok`,
    rainViewerApiUrl: 'https://api.rainviewer.com/public/weather-maps.json',
  };
}

/**
 * Extracts the precipitation probability for the current Thailand hour from an
 * Open-Meteo response (matching current.time's YYYY-MM-DDTHH prefix instead of midnight index 0).
 */
export function extractCurrentHourRainPct(
  currentTime: string | undefined,
  hourlyTimes: unknown,
  hourlyProbs: unknown,
  fallbackRainMm: number,
  fallbackPct: number
): number {
  if (Array.isArray(hourlyProbs) && hourlyProbs.length > 0) {
    let idx = 0;
    if (typeof currentTime === 'string' && currentTime.length >= 13 && Array.isArray(hourlyTimes)) {
      const hourPrefix = currentTime.slice(0, 13);
      const found = hourlyTimes.findIndex(
        (t) => typeof t === 'string' && t.startsWith(hourPrefix)
      );
      if (found >= 0) idx = found;
    }
    const val = Number(hourlyProbs[idx]);
    if (Number.isFinite(val)) return Math.max(0, Math.min(100, Math.round(val)));
  }
  if (fallbackRainMm > 0.5) {
    return Math.min(95, Math.round(40 + fallbackRainMm * 5));
  }
  return fallbackPct;
}

/**
 * Computes Web-Mercator (z=5) tile URLs covering Thailand from a RainViewer API host + frame path.
 * Thailand (lat 5..21, lon 97..106) falls cleanly inside z=5, x=24..25, y=14..15.
 */
export function buildRainViewerThailandTiles(
  host: string,
  framePath: string,
  kind: 'satellite' | 'radar'
): { key: string; url: string; col: number; row: number }[] {
  const safeHost = host.startsWith('https://') ? host.replace(/\/$/, '') : 'https://tilecache.rainviewer.com';
  const colorScheme = kind === 'radar' ? '2/1_1' : '0/0_0';
  const tiles: { key: string; url: string; col: number; row: number }[] = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const x = 24 + col;
      const y = 14 + row;
      tiles.push({
        key: `${x}-${y}`,
        url: `${safeHost}${framePath}/256/5/${x}/${y}/${colorScheme}.png`,
        col,
        row,
      });
    }
  }
  return tiles;
}
