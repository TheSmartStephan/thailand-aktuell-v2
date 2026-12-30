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
 * daily bulletin & Gulf marine advisory for 30 December 2026, and upgrade live on click.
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
    defaultSeverity: 'advisory',
    defaultTempC: 32,
    defaultCloudPct: 14,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 7,
    defaultGustKmh: 14,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'TMD-Hinweis: Morgennebel & PM2.5-Anstieg (32°/20°C) bei schwachem Wind',
      th: 'ประกาศกรมอุตุฯ: หมอกบางยามเช้าและฝุ่น PM2.5 เพิ่ม (32°/20°C)',
      en: 'TMD Advisory: Morning Mist & Rising PM2.5 Haze (32°/20°C) on Light Winds',
      ru: 'Сводка TMD: утренний туман и рост PM2.5 (32°/20°C) при слабом ветре',
      zh: '气象局提示：清晨轻雾与弱风致PM2.5回升（32°/20°C）',
      fr: 'Avis TMD : Brume matinale & pic de PM2.5 (32°/20°C) par vent faible',
      es: 'Aviso TMD: Bruma matinal y repunte de PM2.5 (32°/20°C) con viento flojo',
      it: 'Avviso TMD: Foschia mattutina e accumulo PM2.5 (32°/20°C) con vento debole',
    },
    defaultAlertDetail: {
      de: 'TMD-Bericht (30.12.): Milder Morgen (20 °C) mit leichtem Nebel, tagsüber trocken bis 32 °C (0 % Regen). Schwache Winde lassen die PM2.5-Werte u. a. in Nong Khaem und Bang Phlat wieder in den orangen Bereich steigen.',
      th: 'รายงานกรมอุตุฯ (30 ธ.ค.): เช้าเย็นสบาย 20 °C มีหมอกบาง กลางวันแห้งสูงสุด 32 °C ฝน 0% ลมอ่อนทำให้ฝุ่น PM2.5 ย่านหนองแขมและบางพลัดกลับขึ้นสู่ระดับสีส้ม',
      en: 'TMD 30 Dec outlook: mild 20 °C dawn with light mist, warming to a dry 32 °C (0% rain). Slack winds push PM2.5 readings back into orange alert territory across Nong Khaem and Bang Phlat.',
      ru: 'Сводка TMD (30.12): мягкое утро 20 °C с лёгким туманом, днём сухо до 32 °C (0 % дождя). Слабый ветер возвращает уровень PM2.5 в оранжевую зону в Нонгкхэме и Бангпхлате.',
      zh: '泰国气象局12月30日通报：清晨温和20 °C伴轻雾，白天干燥升至32 °C（0%降雨）；风力减弱令农肯与邦帕等区PM2.5再度进入橙色预警。',
      fr: 'Bulletin TMD (30 déc.) : matin doux à 20 °C avec brume légère, après-midi sec à 32 °C (0 % pluie). Le vent faible fait remonter les PM2.5 en zone orange à Nong Khaem et Bang Phlat.',
      es: 'Boletín TMD (30 dic.): mañana templada de 20 °C con bruma ligera y tarde seca de 32 °C (0 % lluvia). El viento flojo eleva de nuevo los niveles de PM2.5 a aviso naranja en Nong Khaem y Bang Phlat.',
      it: 'Bollettino TMD (30 dic.): mattina mite a 20 °C con foschia leggera, pomeriggio asciutto fino a 32 °C (0 % pioggia). Vento debole riporta il PM2.5 in fascia arancione a Nong Khaem e Bang Phlat.',
    },
    defaultSafetyTip: {
      de: 'Sensible Personen sollten im Freien eine PM2.5-Maske mitführen und bei frühem Nebel auf Ausfallstraßen vorsichtig fahren.',
      th: 'กลุ่มเสี่ยงควรพกหน้ากากป้องกันฝุ่น PM2.5 เมื่ออยู่กลางแจ้ง และขับขี่ระวังหมอกบางช่วงเช้า',
      en: 'Sensitive groups should carry a PM2.5 mask outdoors and drive carefully in patchy dawn mist.',
      ru: 'Чувствительным группам рекомендуется маска от PM2.5 на улице; будьте осторожны в утреннем тумане.',
      zh: '敏感人群户外活动建议佩戴PM2.5防护口罩，清晨轻雾路段请谨慎驾驶。',
      fr: 'Les personnes sensibles sont invitées à porter un masque PM2.5 en extérieur ; prudence dans la brume matinale.',
      es: 'Se recomienda mascarilla PM2.5 a personas sensibles en exteriores y precaución con la bruma matinal.',
      it: 'Consigliata mascherina PM2.5 all’aperto per i soggetti sensibili e prudenza nella foschia mattutina.',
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
    defaultSeverity: 'normal',
    defaultTempC: 30,
    defaultCloudPct: 18,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 14,
    defaultGustKmh: 24,
    defaultWaveM: 0.9,
    defaultAlertTitle: {
      de: 'Sonnig & stabil (30°/22°C) · gute Luftqualität zum Countdown',
      th: 'แดดดีอากาศคงที่ (30°/22°C) · อากาศบริสุทธิ์เหมาะงานเคาท์ดาวน์',
      en: 'Sunny & Stable (30°/22°C) · Clean Coastal Air for Countdown',
      ru: 'Солнечно и стабильно (30°/22°C) · чистый воздух к фестивалю',
      zh: '晴朗稳定（30°/22°C）· 空气洁净适宜跨年倒计时',
      fr: 'Soleil et stabilité (30°/22°C) · air côtier pur pour le réveillon',
      es: 'Soleado y estable (30°/22°C) · aire limpio para la cuenta atrás',
      it: 'Soleggiato e stabile (30°/22°C) · aria pulita per il Countdown',
    },
    defaultAlertDetail: {
      de: 'TMD-Bericht (30.12.): Ideales Festwetter an der Ostküste (30 °C / 22 °C, 5 % Regenrisiko) bei guter Luftqualität und abflauender Nordostbrise. Küstenwellen unter 1 m – reibungsloser Betrieb für Koh-Larn-Fähren.',
      th: 'รายงานกรมอุตุฯ (30 ธ.ค.): อากาศดีเยี่ยมฝั่งตะวันออก 30/22 °C โอกาสฝน 5% อากาศสะอาด ลมตะวันออกเฉียงเหนือเบาลง คลื่นต่ำกว่า 1 ม. เรือเกาะล้านวิ่งสะดวก',
      en: 'TMD 30 Dec report: ideal Eastern Seaboard holiday weather (30 °C / 22 °C, 5% rain risk) with good air quality and easing NE breezes. Coastal seas below 1 m keep Koh Larn ferries smooth.',
      ru: 'Сводка TMD (30.12): отличная погода на Восточном побережье (30/22 °C, дождь 5 %), чистый воздух и стихающий бриз. Волны ниже 1 м — паромы на Ко Лан идут без помех.',
      zh: '气象局12月30日通报：东海岸节庆天气极佳（30/22 °C，降雨5%），空气优良且东北风趋缓，近岸浪低于1米，格兰岛渡轮畅通。',
      fr: 'Bulletin TMD (30 déc.) : météo festive idéale sur la côte est (30/22 °C, 5 % pluie), air pur et brise en baisse. Houle sous 1 m pour des traversées fluides vers Koh Larn.',
      es: 'Boletín TMD (30 dic.): clima festivo ideal en la costa este (30/22 °C, 5 % lluvia), aire limpio y brisa suave. Oleaje inferior a 1 m para los ferris a Koh Larn.',
      it: 'Bollettino TMD (30 dic.): meteo festivo ideale sulla costa est (30/22 °C, 5 % pioggia), aria pulita e brezza in calo. Onde sotto 1 m per i traghetti verso Koh Larn.',
    },
    defaultSafetyTip: {
      de: 'Für die Abendkonzerte an der Beach Road früh anreisen und wegen der Straßensperren auf Songthaews oder Fußwege ausweichen.',
      th: 'ควรเผื่อเวลาเดินทางช่วงเย็นริมหาดพัทยา และใช้รถสองแถวหรือเดินเท้าเพื่อเลี่ยงการปิดจราจร',
      en: 'Arrive early for Beach Road evening concerts and use songthaews or walk around festival road closures.',
      ru: 'Приезжайте заранее на вечерние концерты на Бич-роуд и пользуйтесь сонгтэо из-за перекрытий.',
      zh: '前往海滩路晚间演唱会请提早出发，避开交通管制路段优先步行或乘双条车。',
      fr: 'Arrivez tôt pour les concerts de Beach Road et privilégiez la marche ou les songthaews.',
      es: 'Llegue con antelación a los conciertos de Beach Road y utilice songthaews ante los cortes de tráfico.',
      it: 'Arrivate in anticipo ai concerti di Beach Road e muovetevi a piedi o in songthaew per le chiusure stradali.',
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
    defaultTempC: 27,
    defaultCloudPct: 48,
    defaultRainPct: 15,
    defaultRainMm: 0,
    defaultWindKmh: 18,
    defaultGustKmh: 32,
    defaultWaveM: 2.0,
    defaultAlertTitle: {
      de: 'TMD-Golfwarnung: Abflauende Restdünung (1,5–2 m) · Kleinboot-Vorsicht',
      th: 'เตือนภัยกรมอุตุฯ: คลื่นตกค้างอ่าวไทย (1.5–2 ม.) · เรือเล็กเดินเรือระมัดระวัง',
      en: 'TMD Gulf Warning: Subsiding 1.5–2 m Swell · Small-Craft Caution',
      ru: 'Предупреждение TMD: остаточная зыбь 1,5–2 м · осторожность малым судам',
      zh: '泰国气象局提示：泰国湾残留涌浪1.5–2米 · 小船谨慎航行',
      fr: 'Alerte TMD Golfe : Houle résiduelle 1,5–2 m · prudence petits bateaux',
      es: 'Alerta TMD Golfo: Oleaje residual de 1,5–2 m · precaución barcas',
      it: 'Allerta TMD Golfo: Onda residua 1,5–2 m · prudenza piccole barche',
    },
    defaultAlertDetail: {
      de: 'TMD-Bericht (30.12.): An Land trocken und angenehm (27 °C / 23 °C, 15 % Schauer), aber im offenen unteren Golf laufen heute noch 1,5–2 m Restwellen aus; erst zu Silvester beruhigt sich die See spürbar.',
      th: 'รายงานกรมอุตุฯ (30 ธ.ค.): บนเกาะเย็นสบายและแห้ง 27/23 °C (ฝน 15%) แต่อ่าวไทยตอนล่างยังมีคลื่นตกค้าง 1.5–2 ม. ก่อนทะเลจะสงบชัดเจนในคืนส่งท้ายปี',
      en: 'TMD 30 Dec report: pleasant and mostly dry ashore (27 °C / 23 °C, 15% shower), while lingering 1.5–2 m swells persist across the open lower Gulf before calming for New Year’s Eve.',
      ru: 'Сводка TMD (30.12): на суше комфортно и сухо (27/23 °C, дождь 15 %), но в открытом заливе сохраняется зыбь 1,5–2 м; море успокоится к 31 декабря.',
      zh: '气象局12月30日通报：岛上凉爽干燥（27/23 °C，降雨15%），外海仍有1.5–2米残留涌浪，预计跨年夜明显转稳。',
      fr: 'Bulletin TMD (30 déc.) : agréable et sec à terre (27/23 °C, 15 % averse), mais houle résiduelle de 1,5–2 m au large avant l’accalmie du 31 déc.',
      es: 'Boletín TMD (30 dic.): agradable y seco en tierra (27/23 °C, 15 % chubasco), con mar de fondo residual de 1,5–2 m mar adentro hasta la calma de Nochevieja.',
      it: 'Bollettino TMD (30 dic.): gradevole e asciutto a terra (27/23 °C, 15 % rovesci), ma con onda residua di 1,5–2 m al largo prima della calma di San Silvestro.',
    },
    defaultSafetyTip: {
      de: 'Für Überfahrten nach Koh Phangan und Koh Tao größere Katamarane oder Autofähren bevorzugen und Strandflaggen beachten.',
      th: 'เลือกโดยสารเรือคาตามารันขนาดใหญ่หรือเรือเฟอร์รี่ระหว่างสมุย–พะงัน–เกาะเต่า และสังเกตธงเตือนริมหาด',
      en: 'Prefer large catamarans or car ferries between Samui, Phangan, and Koh Tao and heed beach warning flags.',
      ru: 'Выбирайте крупные катамараны или паромы на маршрутах Самуи–Пханган–Ко Тао и следите за флагами на пляжах.',
      zh: '往返苏梅、帕岸与涛岛请优先选乘大型双体船或汽车渡轮，并留意海滩旗帜警示。',
      fr: 'Privilégiez les grands catamarans ou ferries entre Samui, Phangan et Koh Tao et suivez les drapeaux de plage.',
      es: 'Elija catamaranes grandes o ferris entre Samui, Phangan y Koh Tao y respete las banderas de playa.',
      it: 'Preferite grandi catamarani o traghetti tra Samui, Phangan e Koh Tao e rispettate le bandiere sulle spiagge.',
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
    defaultTempC: 30,
    defaultCloudPct: 22,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 15,
    defaultGustKmh: 26,
    defaultWaveM: 0.8,
    defaultAlertTitle: {
      de: 'Trocken & sonnig (30°/22°C) · 1,5-km-Fährstau am Pier Ao Thammachat',
      th: 'แดดสวยไร้ฝน (30°/22°C) · คิวเฟอร์รี่ท่าอ่าวธรรมชาติยาว 1.5 กม.',
      en: 'Dry & Sunny (30°/22°C) · 1.5 km New Year Ferry Queue at Ao Thammachat',
      ru: 'Солнечно и сухо (30°/22°C) · очередь 1,5 км к парому Ао Тхаммачат',
      zh: '晴朗干燥（30°/22°C）· 奥塔玛查码头新年渡轮排队1.5公里',
      fr: 'Sec et ensoleillé (30°/22°C) · 1,5 km d’attente au ferry d’Ao Thammachat',
      es: 'Seco y soleado (30°/22°C) · cola de 1,5 km en el ferri de Ao Thammachat',
      it: 'Asciutto e soleggiato (30°/22°C) · coda di 1,5 km al traghetto di Ao Thammachat',
    },
    defaultAlertDetail: {
      de: 'TMD Trat (30.12.): Trockenes, sonniges Inselwetter (30 °C / 22 °C, 0 % Regen) bei abflauender Nordostbrise und ruhiger Westküste. Hauptengpass bleibt die 1,5 km lange Pkw-Schlange an den Fährpiers.',
      th: 'กรมอุตุฯ ตราด (30 ธ.ค.): อากาศแห้งแดดสวย 30/22 °C ฝน 0% ลมเริ่มเบาและชายหาดฝั่งตะวันตกสงบ แต่คิวรถรอลงเรือเฟอร์รี่ยังยาวกว่า 1.5 กม.',
      en: 'TMD Trat (30 Dec): dry sunny island skies (30 °C / 22 °C, 0% rain) with easing NE breezes and calm western beaches. Main travel advisory is the 1.5 km car queue at mainland ferry piers.',
      ru: 'TMD Трат (30.12): сухо и солнечно (30/22 °C, 0 % дождя), бриз стихает, западные пляжи спокойны. Главная сложность — 1,5-километровая очередь машин на паром.',
      zh: '达叻气象局12月30日：晴朗干燥（30/22 °C，0%降雨），风势渐缓、西岸海面平静；出行主要瓶颈为码头1.5公里汽车长龙。',
      fr: 'TMD Trat (30 déc.) : temps sec et ensoleillé (30/22 °C, 0 % pluie), brise calme et plages ouest paisibles. Principale alerte : files de 1,5 km aux ferries.',
      es: 'TMD Trat (30 dic.): tiempo seco y soleado (30/22 °C, 0 % lluvia), brisa suave y playas calmas. El mayor reto son las colas de 1,5 km en los muelles.',
      it: 'TMD Trat (30 dic.): tempo asciutto e soleggiato (30/22 °C, 0 % pioggia), brezza mite e spiagge calme. Principale criticità: code di 1,5 km ai traghetti.',
    },
    defaultSafetyTip: {
      de: 'Frühmorgens vor 07:30 Uhr zum Pier Ao Thammachat anreisen und Trinkwasser sowie Geduld für die Überfahrt einplanen.',
      th: 'ควรถึงท่าเรืออ่าวธรรมชาติก่อน 07:30 น. และเตรียมน้ำดื่มรวมถึงเผื่อเวลารอลงเรือ',
      en: 'Arrive at Ao Thammachat Pier before 07:30 and pack drinking water for holiday ferry wait times.',
      ru: 'Приезжайте на причал Ао Тхаммачат до 07:30 и берите с собой запас воды на время ожидания парома.',
      zh: '建议早上07:30前抵达奥塔玛查码头，并备好饮用水应对节假日候船时间。',
      fr: 'Arrivez au quai d’Ao Thammachat avant 7h30 avec de l’eau pour patienter dans la file.',
      es: 'Llegue al muelle de Ao Thammachat antes de las 07:30 y lleve agua para la espera del ferri.',
      it: 'Arrivate al molo di Ao Thammachat prima delle 07:30 portando acqua per l’attesa del traghetto.',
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
    defaultTempC: 31,
    defaultCloudPct: 52,
    defaultRainPct: 35,
    defaultRainMm: 0.6,
    defaultWindKmh: 14,
    defaultGustKmh: 26,
    defaultWaveM: 1.1,
    defaultAlertTitle: {
      de: 'Warm (31°/26°C) · sonnige Abschnitte & 35 % kurzer Küstenschauer',
      th: 'อากาศอบอุ่น (31°/26°C) · แดดสลับเมฆ โอกาสฝนสั้นริมฝั่ง 35%',
      en: 'Warm (31°/26°C) · Sunny Intervals & 35% Passing Coastal Shower',
      ru: 'Тепло (31°/26°C) · солнце и 35 % шанс краткого прибрежного дождя',
      zh: '温暖（31°/26°C）· 晴间多云，沿海短时阵雨概率35%',
      fr: 'Chaud (31°/26°C) · éclaircies et 35 % de brève averse côtière',
      es: 'Cálido (31°/26°C) · claros y 35 % de breve chubasco costero',
      it: 'Caldo (31°/26°C) · schiarite e 35 % di breve rovescio costiero',
    },
    defaultAlertDetail: {
      de: 'TMD Phuket (30.12.): Warmes Hochsaison-Wetter bei 31 °C / 26 °C, locker bewölkt mit 35 % Risiko für kurze, rasch abziehende Tropenschauer. Andamanensee ruhig bei 1–1,5 m.',
      th: 'กรมอุตุฯ ภูเก็ต (30 ธ.ค.): อากาศอบอุ่น 31/26 °C มีเมฆบางส่วน โอกาสฝนผ่านระยะสั้น 35% คลื่นอันดามันสงบ 1–1.5 ม.',
      en: 'TMD Phuket (30 Dec): warm 31 °C / 26 °C peak-season conditions with sunny breaks and a 35% chance of brief passing showers. Andaman seas hold calm at 1–1.5 m.',
      ru: 'TMD Пхукет (30.12): тёплая погода 31/26 °C, прояснения и 35 % вероятность короткого тропического дождя. Андаманское море спокойное — 1–1,5 м.',
      zh: '普吉气象局12月30日：旺季暖和31/26 °C，晴间多云，短时阵雨概率35%，安达曼海浪平稳1–1.5米。',
      fr: 'TMD Phuket (30 déc.) : 31/26 °C, belles éclaircies et 35 % de risque de brève averse. Mer d’Andaman calme à 1–1,5 m.',
      es: 'TMD Phuket (30 dic.): 31/26 °C, ratos de sol y 35 % de probabilidad de chubasco pasajero. Mar de Andamán tranquilo con olas de 1–1,5 m.',
      it: 'TMD Phuket (30 dic.): 31/26 °C, ampie schiarite e 35 % di probabilità di breve rovescio. Mare delle Andamane calmo su 1–1,5 m.',
    },
    defaultSafetyTip: {
      de: 'Am Patong Hill bei kurzen Regenschauern besonders vorsichtig fahren und Rettungsschwimmer-Flaggen beachten.',
      th: 'ขับขี่ระวังถนนลื่นช่วงฝนโปรยบนเขาป่าตอง และปฏิบัติตามธงเตือนไลฟ์การ์ดริมชายหาด',
      en: 'Watch for slick tarmac on Patong Hill after brief showers and obey lifeguard beach flags.',
      ru: 'Будьте осторожны на мокром асфальте перевала Патонг после дождя и следите за флагами на пляжах.',
      zh: '短阵雨后经过芭东山坡路面湿滑请慢行，下海游泳留意救生员旗帜。',
      fr: 'Prudence sur la chaussée humide de Patong Hill après une averse et respectez les drapeaux de baignade.',
      es: 'Extreme la precaución en Patong Hill tras chubascos breves y siga las banderas de socorristas.',
      it: 'Prudenza sull’asfalto umido di Patong Hill dopo eventuali rovesci e rispettate le bandiere dei bagnini.',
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
    defaultCloudPct: 16,
    defaultRainPct: 10,
    defaultRainMm: 0,
    defaultWindKmh: 6,
    defaultGustKmh: 13,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'TMD-Hinweis: Frischer Morgen (28°/18°C), dichter Bergnebel & Gipfel 4–10 °C',
      th: 'ประกาศกรมอุตุฯ: เช้าเย็นสบาย (28°/18°C) หมอกหนาบนดอย ยอดดอย 4–10 °C',
      en: 'TMD Advisory: Crisp Dawn (28°/18°C), Dense Hill Fog & Peaks 4–10 °C',
      ru: 'Сводка TMD: свежее утро (28°/18°C), горный туман и вершины 4–10 °C',
      zh: '气象局提示：清晨清凉（28°/18°C）、山路浓雾及山顶4–10 °C',
      fr: 'Avis TMD : Aube fraîche (28°/18°C), brouillard en montagne & pics 4–10 °C',
      es: 'Aviso TMD: Alba fresca (28°/18°C), niebla en sierra y cumbres 4–10 °C',
      it: 'Avviso TMD: Alba fresca (28°/18°C), nebbia in montagna e vette 4–10 °C',
    },
    defaultAlertDetail: {
      de: 'TMD Nordthailand (30.12.): Frischer Morgen mit dichtem Berg- und Talnebel (18 °C in Chiang Mai, 15 °C in Chiang Rai, 4–10 °C auf dem Doi Inthanon), tagsüber angenehm bei 28 °C und vereinzelt isolierter Bergschauer (10 %).',
      th: 'กรมอุตุฯ ภาคเหนือ (30 ธ.ค.): เช้าเย็นและมีหมอกหนาตามแนวเขา (เชียงใหม่ 18 °C เชียงราย 15 °C ยอดดอยอินทนนท์ 4–10 °C) กลางวัน 28 °C และมีฝนเล็กน้อยบางแห่งตามภูเขา',
      en: 'TMD North (30 Dec): crisp morning with dense hill fog (18 °C Chiang Mai, 15 °C Chiang Rai, 4–10 °C on Doi Inthanon), pleasant 28 °C afternoon with a 10% isolated mountain shower chance.',
      ru: 'TMD Север (30.12): свежее утро с плотным горным туманом (18 °C в Чиангмае, 15 °C в Чианграе, 4–10 °C на Дой Интанон), днём 28 °C и 10 % шанс краткого дождя в горах.',
      zh: '泰北气象局12月30日：清晨清凉伴山地浓雾（清迈18 °C、清莱15 °C、因他农山顶4–10 °C），白天舒适28 °C，高海拔偶有10%零星短雨。',
      fr: 'TMD Nord (30 déc.) : matin frais et brouillard dense en montagne (18 °C à Chiang Mai, 15 °C à Chiang Rai, 4–10 °C au Doi Inthanon), 28 °C l’après-midi et 10 % d’averse isolée.',
      es: 'TMD Norte (30 dic.): mañana fresca con niebla densa en sierra (18 °C en Chiang Mai, 15 °C en Chiang Rai, 4–10 °C en Doi Inthanon), tarde de 28 °C y 10 % de chubasco montañoso.',
      it: 'TMD Nord (30 dic.): mattina fresca con nebbia fitta sui rilievi (18 °C a Chiang Mai, 15 °C a Chiang Rai, 4–10 °C sul Doi Inthanon), pomeriggio a 28 °C e 10 % di isolato rovescio.',
    },
    defaultSafetyTip: {
      de: 'Auf den Serpentinen zum Doi Suthep und Doi Inthanon morgens Abblendlicht einschalten und Sicherheitsabstand halten.',
      th: 'เปิดไฟหน้าและเว้นระยะห่างเมื่อขับผ่านหมอกหนาบนเส้นทางดอยสุเทพและดอยอินทนนท์ช่วงเช้า',
      en: 'Switch on low-beam headlights and keep extra distance in morning fog on Doi Suthep and Doi Inthanon roads.',
      ru: 'Включайте ближний свет и держите дистанцию в утреннем тумане на дорогах Дой Сутеп и Дой Интанон.',
      zh: '清晨驾车行驶素贴山与因他农山浓雾路段请开启近光灯并保持安全车距。',
      fr: 'Allumez vos feux de croisement et gardez vos distances dans le brouillard sur les routes du Doi Suthep et Doi Inthanon.',
      es: 'Encienda las luces de cruce y aumente la distancia en la niebla matinal hacia Doi Suthep y Doi Inthanon.',
      it: 'Accendete gli anabbaglianti e mantenete distanza di sicurezza nella nebbia su Doi Suthep e Doi Inthanon.',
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
    defaultSeverity: 'normal',
    defaultTempC: 29,
    defaultCloudPct: 6,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 8,
    defaultGustKmh: 16,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'Klar & milder (+1–3 °C): Frischer Morgen (14–15 °C), sonniger Tag (29 °C)',
      th: 'ฟ้าโปร่งอุ่นขึ้น (+1–3 °C): เช้าเย็น (14–15 °C) กลางวันแดดดี (29 °C)',
      en: 'Clear & Warming (+1–3 °C): Crisp Dawn (14–15 °C), Bright 29 °C Day',
      ru: 'Ясно и теплее (+1–3 °C): свежее утро (14–15 °C), днём солнце (29 °C)',
      zh: '晴朗回暖（+1–3 °C）：清晨清凉（14–15 °C），白天晴好（29 °C）',
      fr: 'Clair et plus doux (+1–3 °C) : aube fraîche (14–15 °C), soleil (29 °C)',
      es: 'Despejado y más suave (+1–3 °C): mañana fresca (14–15 °C), sol (29 °C)',
      it: 'Limpido e più mite (+1–3 °C): mattino fresco (14–15 °C), sole (29 °C)',
    },
    defaultAlertDetail: {
      de: 'TMD Nordosten (30.12.): Die Kältewelle flaut um +1–3 °C ab (Khon Kaen 29/14 °C, Korat 29/15 °C, 0 % Regen). Beste Sicht und trockene Fahrbahnen für die Neujahrs-Heimreise über die Mittraphap Road.',
      th: 'กรมอุตุฯ ภาคอีสาน (30 ธ.ค.): อากาศหนาวคลายตัวลง 1–3 °C (ขอนแก่น 29/14 °C โคราช 29/15 °C ฝน 0%) ทัศนวิสัยดีเหมาะแก่การเดินทางกลับบ้านบนถนนมิตรภาพ',
      en: 'TMD Northeast (30 Dec): the sharp cold snap eases by +1–3 °C (Khon Kaen 29/14 °C, Korat 29/15 °C, 0% rain), offering bright dry conditions for New Year homecoming traffic on Mittraphap Road.',
      ru: 'TMD Северо-Восток (30.12): волна холода ослабевает на +1–3 °C (Кхонкэн 29/14 °C, Корат 29/15 °C, 0 % дождя) — отличные сухие условия для поездок по трассе Миттрапхап.',
      zh: '东北部气象局12月30日：寒潮回暖1–3 °C（孔敬29/14 °C、呵叻29/15 °C，0%降雨），友谊公路返乡车流享有清晰干燥的出行天气。',
      fr: 'TMD Nord-Est (30 déc.) : le froid recule de +1–3 °C (Khon Kaen 29/14 °C, Korat 29/15 °C, 0 % pluie), conditions sèches et lumineuses sur la route Mittraphap.',
      es: 'TMD Noreste (30 dic.): cede la ola fría en +1–3 °C (Khon Kaen 29/14 °C, Korat 29/15 °C, 0 % lluvia) con excelente visibilidad seca en la carretera Mittraphap.',
      it: 'TMD Nord-Est (30 dic.): il freddo si attenua di +1–3 °C (Khon Kaen 29/14 °C, Korat 29/15 °C, 0 % pioggia), condizioni asciutte e limpide sulla Mittraphap Road.',
    },
    defaultSafetyTip: {
      de: 'Auf der Mittraphap Road auf wechselnde Gegenfahrspuren (Reversible Lanes) achten und alle zwei Stunden eine Fahrpause einlegen.',
      th: 'ติดตามป้ายเปิดช่องทางพิเศษบนถนนมิตรภาพ และหยุดพักทุก 2 ชั่วโมงเพื่อความปลอดภัยช่วง 7 วันอันตราย',
      en: 'Watch for Highway Police reversible-lane signage on Mittraphap Road and take a rest break every two hours.',
      ru: 'Следите за знаками реверсивных полос на трассе Миттрапхап и отдыхайте каждые два часа в пути.',
      zh: '行驶友谊公路请留意交警潮汐车道指示，每驾驶两小时务必停车休整。',
      fr: 'Suivez la signalisation des voies réversibles sur la Mittraphap Road et faites une pause toutes les deux heures.',
      es: 'Respete los carriles reversibles en la carretera Mittraphap y descanse cada dos horas al volante.',
      it: 'Seguite la segnaletica delle corsie reversibili sulla Mittraphap Road e fate una pausa ogni due ore.',
    },
  },
];

export const WEATHER_SATELLITE_LABELS: Record<LangCode, WeatherSatelliteUiLabels> = {
  de: {
    sectionKicker: 'Satellit & Unwetterwarnungen',
    sectionTitle: 'Interaktives Wolkenbild & Warnlage (7 Regionen)',
    sourceEditorialLabel: 'TMD-Wetterbericht · Stand 30.12.2026',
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
    sourceEditorialLabel: 'รายงานกรมอุตุฯ · 30 ธ.ค. 2569',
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
    sourceEditorialLabel: 'TMD Weather Bulletin · 30 Dec 2026',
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
    sourceEditorialLabel: 'Сводка TMD · 30.12.2026',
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
    sourceEditorialLabel: '泰国气象局通报 · 2026年12月30日',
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
    sourceEditorialLabel: 'Bulletin météo TMD · 30 déc. 2026',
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
    sourceEditorialLabel: 'Boletín TMD · 30 dic. 2026',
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
    sourceEditorialLabel: 'Bollettino TMD · 30 dic. 2026',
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
