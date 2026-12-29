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
 * daily bulletin & Gulf marine advisory for 29 December 2026, and upgrade live on click.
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
    defaultTempC: 31,
    defaultCloudPct: 12,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 9,
    defaultGustKmh: 18,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'Morgennebel & sonnig (31°/19°C) · keine Unwetterwarnung',
      th: 'หมอกบางยามเช้า แดดดี (31°/19°C) · ไม่มีเตือนภัยพายุ',
      en: 'Light Morning Fog & Sunny (31°/19°C) · No Severe Alert',
      ru: 'Утренний туман и солнце (31°/19°C) · штормовых угроз нет',
      zh: '清晨轻雾转晴（31°/19°C）· 无强天气预警',
      fr: 'Brume matinale et soleil (31°/19°C) · aucune alerte',
      es: 'Niebla matinal y sol (31°/19°C) · sin alertas',
      it: 'Foschia mattutina e sole (31°/19°C) · nessuna allerta',
    },
    defaultAlertDetail: {
      de: 'TMD-Bericht (29.12.): Kühler Morgen (19 °C) mit leichtem Morgennebel, tagsüber trocken und mild bis 31 °C (0 % Regen). Schwacher Nordostwind lässt PM2.5-Werte lokal leicht schwanken.',
      th: 'รายงานกรมอุตุฯ (29 ธ.ค.): เช้าเย็นสบาย 19 °C มีหมอกบาง กลางวันแดดดีถึง 31 °C ฝน 0% ลมอ่อนอาจทำให้ค่าฝุ่น PM2.5 สะสมบางจุด',
      en: 'TMD 29 Dec outlook: cool 19 °C morning with light mist, warming to a dry sunny 31 °C (0% rain). Lighter NE winds bring minor local PM2.5 fluctuations.',
      ru: 'Сводка TMD (29.12): свежее утро 19 °C с лёгким туманом, днём сухо и солнечно до 31 °C (0 % дождя). Слабый ветер вызывает локальные колебания PM2.5.',
      zh: '泰国气象局12月29日通报：清晨凉爽19 °C伴轻雾，白天干燥晴朗升至31 °C（0%降雨）；微风条件下局部PM2.5略有波动。',
      fr: 'Bulletin TMD (29 déc.) : matin frais à 19 °C avec brume légère, après-midi sec et ensoleillé jusqu’à 31 °C (0 % pluie). Vent faible et légères variations de PM2.5.',
      es: 'Boletín TMD (29 dic.): mañana fresca de 19 °C con niebla ligera, tarde seca y soleada hasta 31 °C (0 % lluvia). Viento flojo con leves oscilaciones de PM2.5.',
      it: 'Bollettino TMD (29 dic.): mattina fresca a 19 °C con foschia leggera, pomeriggio asciutto e soleggiato fino a 31 °C (0 % pioggia). Vento debole con lievi oscillazioni locali di PM2.5.',
    },
    defaultSafetyTip: {
      de: 'Bei frühem Nebel auf Ausfallstraßen vorsichtig fahren; tagsüber gute Sicht, bei trockener Luft auf Brandschutz achten.',
      th: 'ขับขี่ด้วยความระมัดระวังในช่วงที่มีหมอกบางยามเช้า และระวังอัคคีภัยจากอากาศแห้ง',
      en: 'Drive carefully in patchy early-morning mist and observe dry-air fire safety.',
      ru: 'Будьте внимательны в утренней дымке на трассах и соблюдайте пожарную осторожность.',
      zh: '清晨轻雾路段请谨慎驾驶；空气干燥，注意居家与节庆防火。',
      fr: 'Prudence dans les nappes de brume matinale et vigilance incendie par air sec.',
      es: 'Conduzca con precaución en bancos de bruma matinal y extreme la prevención de incendios.',
      it: 'Prudenza alla guida nei banchi di foschia mattutina e massima attenzione al rischio incendi per aria secca.',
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
    defaultSeverity: 'advisory',
    defaultTempC: 31,
    defaultCloudPct: 20,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 20,
    defaultGustKmh: 35,
    defaultWaveM: 1.2,
    defaultAlertTitle: {
      de: 'TMD-Golfhinweis: Sonnig (31°/20°C) · NO 20–35 km/h & Kleinboot-Vorsicht',
      th: 'ประกาศกรมอุตุฯ: แดดดี (31°/20°C) · ลม ตอ.เฉียงเหนือ 20–35 กม./ชม. ระวังคลื่น',
      en: 'TMD Gulf Advisory: Sunny (31°/20°C) · NE 20–35 km/h & Boat Caution',
      ru: 'Сводка TMD: солнечно (31°/20°C) · СВ 20–35 км/ч, осторожность в заливе',
      zh: '气象局提示：晴朗（31°/20°C）· 东北风20–35公里/小时，小船谨慎',
      fr: 'Avis TMD Golfe : Soleil (31°/20°C) · NE 20–35 km/h & prudence bateaux',
      es: 'Aviso TMD Golfo: Sol (31°/20°C) · NE 20–35 km/h y precaución marítima',
      it: 'Avviso TMD Golfo: Sole (31°/20°C) · NE 20–35 km/h e prudenza in mare',
    },
    defaultAlertDetail: {
      de: 'TMD-Bericht (29.12.): Trockener, sonniger Auftakt zum Pattaya Countdown 2027 (31 °C / 20 °C, 0 % Regen). Frischer Nordostwind (20–35 km/h) sorgt küstennah für 1–2 m Wellen; draußen im offenen Golf weiter Seewarnung.',
      th: 'รายงานกรมอุตุฯ (29 ธ.ค.): เปิดฉาก Pattaya Countdown 2027 ฟ้าโปร่ง 31/20 °C ฝน 0% ลม ตอ.เฉียงเหนือ 20–35 กม./ชม. คลื่นชายฝั่ง 1–2 ม. นอกฝั่งอ่าวไทยยังมีคลื่นแรง',
      en: 'TMD 29 Dec report: dry sunny opening for Pattaya Countdown 2027 (31 °C / 20 °C, 0% rain). Brisk NE winds (20–35 km/h) drive 1–2 m coastal waves with open-Gulf small-boat caution.',
      ru: 'Сводка TMD (29.12): солнечный старт Pattaya Countdown 2027 (31/20 °C, 0 % дождя). СВ ветер 20–35 км/ч поднимает волны 1–2 м у берега; в открытом заливе сохраняется предупреждение.',
      zh: '气象局12月29日通报：芭堤雅跨年倒计时在晴空下开启（31/20 °C，0%降雨）。东北风20–35公里/小时伴1–2米近岸浪，外海小船需保持谨慎。',
      fr: 'Bulletin TMD (29 déc.) : début ensoleillé du Pattaya Countdown 2027 (31/20 °C, 0 % pluie). Vent NE de 20–35 km/h, houle de 1–2 m près des côtes et vigilance au large.',
      es: 'Boletín TMD (29 dic.): inicio soleado del Pattaya Countdown 2027 (31/20 °C, 0 % lluvia). Viento NE de 20–35 km/h, olas de 1–2 m en la costa y aviso mar adentro.',
      it: 'Bollettino TMD (29 dic.): avvio soleggiato per il Pattaya Countdown 2027 (31/20 °C, 0 % pioggia). Vento NE di 20–35 km/h con onde costiere di 1–2 m e avviso al largo.',
    },
    defaultSafetyTip: {
      de: 'Nach dem Schnellboot-Stopp am Montag für Koh Larn große Personenfähren nutzen; Seegang beruhigt sich ab 30.12.',
      th: 'หลังงดเรือเร็วเมื่อวันจันทร์ ควรเลือกเรือเฟอร์รี่ใหญ่ไปเกาะล้าน คลื่นลมจะเบาลงตั้งแต่วันที่ 30 ธ.ค.',
      en: 'Following Monday’s speedboat halt, take large passenger ferries to Koh Larn; seas calm from 30 Dec.',
      ru: 'После запрета на спидботы в понедельник выбирайте крупные паромы на Ко Лан; с 30.12 море успокоится.',
      zh: '周一快艇停航后，前往格兰岛请优先搭乘大型客运渡轮；12月30日起风浪转小。',
      fr: 'Après l’arrêt des vedettes lundi, privilégiez les grands ferries pour Koh Larn ; mer plus calme dès le 30 déc.',
      es: 'Tras la suspensión de lanchas del lunes, use ferris grandes hacia Koh Larn; el mar amaina desde el 30 dic.',
      it: 'Dopo lo stop ai motoscafi di lunedì, scegliete i grandi traghetti per Koh Larn; mare in miglioramento dal 30 dic.',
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
    defaultTempC: 30,
    defaultCloudPct: 52,
    defaultRainPct: 15,
    defaultRainMm: 0,
    defaultWindKmh: 22,
    defaultGustKmh: 40,
    defaultWaveM: 2.5,
    defaultAlertTitle: {
      de: 'TMD-Seewarnung: Starker Golf-Seegang (2–3 m+) · Kleinboote an Land',
      th: 'เตือนภัยกรมอุตุฯ: คลื่นลมแรงอ่าวไทย (2–3 ม.+) · เรือเล็กงดออกจากฝั่ง',
      en: 'TMD Marine Warning: 2–3 m+ Gulf Waves · Small Boats Ashore',
      ru: 'Штормовое TMD: волны 2–3 м+ в заливе · малые суда на берегу',
      zh: '泰国气象局海况预警：泰国湾2–3米以上大浪 · 小船留港',
      fr: 'Alerte TMD : Fortes vagues dans le Golfe (2–3 m+) · petits bateaux à quai',
      es: 'Alerta TMD: Fuerte oleaje en el Golfo (2–3 m+) · barcas en puerto',
      it: 'Allerta TMD: Mare agitato nel Golfo (2–3 m+) · piccole barche in porto',
    },
    defaultAlertDetail: {
      de: 'TMD-Bericht (29.12.): An Land überwiegend trocken (30 °C / 24 °C, 15 % Schauer), aber starker Nordostmonsun hält im Golf heute 2–3 m Wellen (über 3 m in Gewitterböen) samt auflandiger Brandung aufrecht; Entspannung ab 30.12.',
      th: 'รายงานกรมอุตุฯ (29 ธ.ค.): บนเกาะส่วนใหญ่แห้ง 30/24 °C (ฝน 15%) แต่มรสุมยังทำให้อ่าวไทยคลื่นสูง 2–3 ม. และมากกว่า 3 ม. บริเวณฝนฟ้าคะนอง คลื่นเริ่มเบาลงวันที่ 30 ธ.ค.',
      en: 'TMD 29 Dec report: mostly dry ashore (30 °C / 24 °C, 15% shower), but strong NE monsoon sustains 2–3 m Gulf waves (>3 m in thundershowers) and inshore surges today; easing from 30 Dec.',
      ru: 'Сводка TMD (29.12): на суше сухо (30/24 °C, дождь 15 %), но сильный муссон удерживает волны 2–3 м (до 3 м+ в грозах) и прибрежный накат; ослабление с 30.12.',
      zh: '气象局12月29日通报：岛上大多干燥（30/24 °C，降雨15%），但强东北季风今日仍令泰国湾外海浪高2–3米（雷雨超3米）并伴近岸涌浪；30日起减弱。',
      fr: 'Bulletin TMD (29 déc.) : plutôt sec à terre (30/24 °C, 15 % averse), mais vagues de 2–3 m (>3 m sous orage) et déferlantes côtières dans le Golfe aujourd’hui ; accalmie dès le 30 déc.',
      es: 'Boletín TMD (29 dic.): mayormente seco en tierra (30/24 °C, 15 % chubasco), pero olas de 2–3 m (>3 m en tormentas) y resaca costera hoy en el Golfo; mejora desde el 30 dic.',
      it: 'Bollettino TMD (29 dic.): perlopiù asciutto a terra (30/24 °C, 15 % rovesci), ma oggi onde di 2–3 m (oltre 3 m nei temporali) e risacca costiera nel Golfo; attenuazione dal 30 dic.',
    },
    defaultSafetyTip: {
      de: 'Kleinboote und Speedboote (Koh Tao / Ang Thong) heute noch an Land lassen; rote Flaggen an Ostküstenstränden strikt beachten.',
      th: 'เรือเล็กและเรือเร็วควรงดออกจากฝั่งตลอดวันอังคาร และปฏิบัติตามธงแดงริมหาดฝั่งตะวันออกอย่างเคร่งครัด',
      en: 'Keep small boats and speedboats ashore through Tuesday; strictly observe red beach flags along eastern shores.',
      ru: 'Откажитесь от малых катеров до вечера вторника и строго соблюдайте красные флаги на восточных пляжах.',
      zh: '周二全天避免小型快艇出海，东海岸海滩请严格遵守红旗禁泳提示。',
      fr: 'Maintenez les petits bateaux à quai mardi et respectez strictement les drapeaux rouges sur la côte est.',
      es: 'Mantenga las embarcaciones pequeñas en puerto hoy martes y respete las banderas rojas en la costa este.',
      it: 'Tenete in porto piccole barche e motoscafi per tutta la giornata di martedì e rispettate rigorosamente le bandiere rosse sulla costa est.',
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
    defaultCloudPct: 35,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 20,
    defaultGustKmh: 35,
    defaultWaveM: 1.0,
    defaultAlertTitle: {
      de: 'Trocken (30°/21°C) · NO-Brise 20–35 km/h & Fähr-Hochbetrieb',
      th: 'แห้งไร้ฝน (30°/21°C) · ลม ตอ.เฉียงเหนือ 20–35 กม./ชม. และท่าเรือหนาแน่น',
      en: 'Dry (30°/21°C) · NE Breeze 20–35 km/h & Heavy Ferry Traffic',
      ru: 'Сухо (30°/21°C) · ветер СВ 20–35 км/ч и высокая загрузка паромов',
      zh: '干燥晴朗（30°/21°C）· 东北风20–35公里/小时及渡轮高峰',
      fr: 'Sec (30°/21°C) · brise NE 20–35 km/h & forte affluence ferries',
      es: 'Seco (30°/21°C) · brisa NE 20–35 km/h y alta demanda de ferris',
      it: 'Asciutto (30°/21°C) · brezza NE 20–35 km/h e traghetti al completo',
    },
    defaultAlertDetail: {
      de: 'TMD Trat (29.12.): Trockenes Wetter (30 °C / 21 °C, 0 % Regen) bei frischer Nordostbrise (20–35 km/h) und rund 1 m Küstendünung. Große Autofähren nach Ao Thammachat fahren im Dauerbetrieb.',
      th: 'กรมอุตุฯ ตราด (29 ธ.ค.): อากาศแห้งไร้ฝน 30/21 °C ลม ตอ.เฉียงเหนือ 20–35 กม./ชม. คลื่นชายฝั่งราว 1 ม. เรือเฟอร์รี่อ่าวธรรมชาติเดินเรือต่อเนื่องรับนักท่องเที่ยว',
      en: 'TMD Trat (29 Dec): dry skies (30 °C / 21 °C, 0% rain) with a 20–35 km/h NE breeze and ~1 m coastal waves. Large Ao Thammachat car ferries run continuously.',
      ru: 'Сводка TMD Трат (29.12): сухо (30/21 °C, 0 % осадков), СВ ветер 20–35 км/ч, волны у берега около 1 м. Крупные автопаромы работают без перебоев.',
      zh: '达叻气象局12月29日：干燥无雨（30/21 °C），东北风20–35公里/小时，近岸浪约1米；奥塔玛查大型汽车渡轮全天候高频运行。',
      fr: 'TMD Trat (29 déc.) : temps sec (30/21 °C, 0 % pluie), brise NE 20–35 km/h et houle côtière ~1 m. Les grands bacs d’Ao Thammachat tournent en continu.',
      es: 'TMD Trat (29 dic.): tiempo seco (30/21 °C, 0 % lluvia), brisa NE de 20–35 km/h y oleaje costero de ~1 m. Los grandes ferris de Ao Thammachat operan sin pausa.',
      it: 'TMD Trat (29 dic.): tempo asciutto (30/21 °C, 0 % pioggia), brezza NE di 20–35 km/h e onda costiera di ~1 m. I grandi traghetti auto di Ao Thammachat operano senza sosta.',
    },
    defaultSafetyTip: {
      de: 'Am Fährpier Ao Thammachat bis 1,5 km Wartezeit einplanen; bei Überfahrten nach Koh Kood / Koh Mak Schwimmweste anlegen.',
      th: 'เผื่อเวลารอคิวที่ท่าเรืออ่าวธรรมชาติ (แถวยาวถึง 1.5 กม.) และสวมเสื้อชูชีพตลอดการเดินทางไปเกาะกูด–เกาะหมาก',
      en: 'Allow extra wait time for up to 1.5 km ferry queues at Ao Thammachat; wear life jackets on Koh Kood/Koh Mak boats.',
      ru: 'Закладывайте запас времени на очереди до 1,5 км у причала Ао Тхаммачат; на катерах к Ко Куд надевайте жилеты.',
      zh: '奥塔玛查码头排队最长可达1.5公里请预留时间；乘船前往狗骨岛/麦岛务必全程穿好救生衣。',
      fr: 'Prévoyez du temps d’attente à Ao Thammachat (files jusqu’à 1,5 km) et portez le gilet vers Koh Kood/Koh Mak.',
      es: 'Prevea espera en Ao Thammachat (colas de hasta 1,5 km) y use chaleco salvavidas rumbo a Koh Kood y Koh Mak.',
      it: 'Considerate attese al molo di Ao Thammachat (code fino a 1,5 km) e indossate il giubbotto salvagente verso Koh Kood e Koh Mak.',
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
    defaultRainPct: 15,
    defaultRainMm: 0,
    defaultWindKmh: 16,
    defaultGustKmh: 30,
    defaultWaveM: 1.2,
    defaultAlertTitle: {
      de: 'Warm (33°/25°C) · locker bewölkt, Andamanensee 1–2 m',
      th: 'อากาศอบอุ่น (33°/25°C) · มีเมฆบางส่วน คลื่นอันดามัน 1–2 ม.',
      en: 'Warm (33°/25°C) · Scattered Clouds, Andaman Sea 1–2 m',
      ru: 'Тепло (33°/25°C) · переменная облачность, Андаман 1–2 м',
      zh: '温暖（33°/25°C）· 多云间晴，安达曼海浪1–2米',
      fr: 'Chaud (33°/25°C) · éclaircies, mer d’Andaman 1–2 m',
      es: 'Cálido (33°/25°C) · intervalos nubosos, mar de Andamán 1–2 m',
      it: 'Caldo (33°/25°C) · nubi sparse, Mare delle Andamane 1–2 m',
    },
    defaultAlertDetail: {
      de: 'TMD Phuket (29.12.): Warmes Bade- und Ausflugswetter bei 33 °C / 25 °C, nur 15 % Risiko für kurze Einzelschauer (eher Richtung Krabi/Trang/Satun). Andamanensee mit 1–2 m Wellen deutlich ruhiger als der Golf.',
      th: 'กรมอุตุฯ ภูเก็ต (29 ธ.ค.): อากาศอบอุ่น 33/25 °C โอกาสฝนเพียง 15% (ส่วนใหญ่แถวกระบี่–ตรัง–สตูล) คลื่นอันดามัน 1–2 ม. สงบกว่าฝั่งอ่าวไทยมาก',
      en: 'TMD Phuket (29 Dec): warm 33 °C / 25 °C peak-season weather with only a 15% chance of brief isolated showers (mainly near Krabi/Trang/Satun) and 1–2 m Andaman waves.',
      ru: 'TMD Пхукет (29.12): тёплая погода 33/25 °C, шанс краткого дождя 15 % (преимущественно у Краби/Транга/Сатуна), волны 1–2 м — спокойнее залива.',
      zh: '普吉气象局12月29日：温暖旺季天气33/25 °C，局部短时阵雨概率15%（偏甲米/董里/沙敦），安达曼海浪1–2米，远较泰国湾平稳。',
      fr: 'TMD Phuket (29 déc.) : 33/25 °C, seulement 15 % de risque d’averse isolée (plutôt vers Krabi/Trang/Satun) et houle de 1–2 m sur l’Andaman.',
      es: 'TMD Phuket (29 dic.): 33/25 °C, solo 15 % de probabilidad de chubasco aislado (más hacia Krabi/Trang/Satun) y olas de 1–2 m en el mar de Andamán.',
      it: 'TMD Phuket (29 dic.): 33/25 °C, solo 15 % di probabilità di breve rovescio isolato (più verso Krabi/Trang/Satun) e onde di 1–2 m sulle Andamane.',
    },
    defaultSafetyTip: {
      de: 'Beim Schwimmen an offenen Weststränden (z. B. Karon/Kata) auf Unterströmungen und Flaggen der Rettungsschwimmer achten.',
      th: 'เล่นน้ำบริเวณชายหาดฝั่งตะวันตก (กะรน/กะตะ) ควรสังเกตธงเตือนและกระแสน้ำย้อนกลับจากเจ้าหน้าที่ไลฟ์การ์ด',
      en: 'Watch lifeguard flags and rip currents along open western beaches such as Karon and Kata.',
      ru: 'При купании на открытых западных пляжах (Карон/Ката) следите за флагами спасателей и обратным течением.',
      zh: '在卡伦、卡塔等西岸开阔海滩下水请留意救生员旗帜与离岸流提示。',
      fr: 'Surveillez les drapeaux des sauveteurs et les courants de baïne sur les plages ouest (Karon/Kata).',
      es: 'Observe las banderas de socorristas y corrientes de resaca en playas abiertas como Karon y Kata.',
      it: 'Prestate attenzione alle bandiere dei bagnini e alle correnti di risacca sulle spiagge aperte come Karon e Kata.',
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
    defaultTempC: 31,
    defaultCloudPct: 8,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 5,
    defaultGustKmh: 12,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'TMD-Hinweis: Morgennebel & Tal 31°/15°C · Gipfel 4–12 °C',
      th: 'ประกาศกรมอุตุฯ: หมอกบางยามเช้า พื้นราบ 31°/15°C · ยอดดอย 4–12 °C',
      en: 'TMD Advisory: Morning Fog & Valley 31°/15°C · Peaks 4–12 °C',
      ru: 'Сводка TMD: утренний туман, долина 31°/15°C · вершины 4–12 °C',
      zh: '气象局提示：清晨轻雾，谷地31°/15°C · 山顶4–12 °C',
      fr: 'Avis TMD : Brume matinale, vallée 31°/15°C · sommets 4–12 °C',
      es: 'Aviso TMD: Niebla matinal, valle 31°/15°C · cumbres 4–12 °C',
      it: 'Avviso TMD: Foschia al mattino, valle 31°/15°C · vette 4–12 °C',
    },
    defaultAlertDetail: {
      de: 'TMD Nordthailand (29.12.): Kühler Morgen mit leichtem Talnebel (15 °C in Chiang Mai, 13 °C in Chiang Rai), tagsüber +1–3 °C milder bis 31 °C. Auf Doi Inthanon und Berggipfeln weiter 4–12 °C.',
      th: 'กรมอุตุฯ ภาคเหนือ (29 ธ.ค.): เช้าเย็นมีหมอกบาง (เชียงใหม่ 15 °C เชียงราย 13 °C) กลางวันอุ่นขึ้น 1–3 °C สูงสุด 31 °C ยอดดอยอินทนนท์และยอดดอยยังหนาว 4–12 °C',
      en: 'TMD North (29 Dec): cool morning with light valley mist (15 °C Chiang Mai, 13 °C Chiang Rai), warming +1–3 °C to 31 °C by afternoon. Northern summits stay cold at 4–12 °C.',
      ru: 'TMD Север (29.12): прохладное утро с лёгким туманом (15 °C в Чиангмае, 13 °C в Чианграе), днём теплее на 1–3 °C до 31 °C. На вершинах 4–12 °C.',
      zh: '泰北气象局12月29日：清晨清凉有轻雾（清迈15 °C、清莱13 °C），午后回暖1–3 °C至31 °C；因他农山等北部山顶仍冷至4–12 °C。',
      fr: 'TMD Nord (29 déc.) : matin frais avec brume en vallée (15 °C à Chiang Mai, 13 °C à Chiang Rai), radoucissement à 31 °C l’après-midi ; sommets encore à 4–12 °C.',
      es: 'TMD Norte (29 dic.): mañana fresca con bruma en valle (15 °C en Chiang Mai, 13 °C en Chiang Rai), tarde más suave de 31 °C; cumbres aún entre 4–12 °C.',
      it: 'TMD Nord (29 dic.): mattina fresca con foschia in valle (15 °C a Chiang Mai, 13 °C a Chiang Rai), pomeriggio più mite fino a 31 °C; vette ancora tra 4 e 12 °C.',
    },
    defaultSafetyTip: {
      de: 'Auf Bergstraßen am Doi Inthanon (KM40) bei Nebel langsam fahren und Bremsen schonen; warme Jacke für den Sonnenaufgang mitnehmen.',
      th: 'ขับขี่ลงดอยอินทนนท์ด้วยเกียร์ต่ำและระวังหมอกบางยามเช้า พร้อมเตรียมเสื้อกันหนาวสำหรับยอดดอย',
      en: 'Use low gear and caution in mist on steep Doi Inthanon descents; pack warm layers for sunrise peaks.',
      ru: 'Соблюдайте осторожность и тормозите двигателем на спусках Дой Интанон в тумане; берите тёплую куртку.',
      zh: '因他农山陡坡晨雾路段请挂低速挡慢行护刹，登顶观日出注意保暖。',
      fr: 'Utilisez le frein moteur sur les descentes du Doi Inthanon par brume matinale et emportez une veste chaude.',
      es: 'Use marchas cortas en los descensos del Doi Inthanon con niebla matinal y lleve abrigo para la cumbre.',
      it: 'Usate le marce basse in discesa sul Doi Inthanon con foschia mattutina e portate una giacca calda per l’alba in vetta.',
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
    defaultSeverity: 'advisory',
    defaultTempC: 28,
    defaultCloudPct: 6,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 8,
    defaultGustKmh: 18,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'TMD-Hinweis: Kalter Morgen (11–13 °C), tagsüber +1–3 °C milder & trocken',
      th: 'ประกาศกรมอุตุฯ: เช้าหนาว (11–13 °C) กลางวันอุ่นขึ้น 1–3 °C · ระวังไฟไหม้',
      en: 'TMD Advisory: Cold Dawn (11–13 °C), +1–3 °C Daytime Warming & Dry Air',
      ru: 'Сводка TMD: холодное утро (11–13 °C), днём теплее на 1–3 °C и сухо',
      zh: '气象局提示：清晨寒冷（11–13 °C），白天升温1–3 °C且干燥',
      fr: 'Avis TMD : Matin froid (11–13 °C), radoucissement +1–3 °C et air sec',
      es: 'Aviso TMD: Mañana fría (11–13 °C), subida +1–3 °C y aire seco',
      it: 'Avviso TMD: Mattino freddo (11–13 °C), rialzo +1–3 °C e aria secca',
    },
    defaultAlertDetail: {
      de: 'TMD Nordosten (29.12.): Nach dem Kälte-Tiefpunkt steigen die Werte um +1–3 °C (Khon Kaen 28/11 °C, Korat 28/13 °C, 0 % Regen, Höhenlagen 5–14 °C). Leichter Morgennebel und weiter erhöhte Brandgefahr durch Trockenheit.',
      th: 'กรมอุตุฯ ภาคอีสาน (29 ธ.ค.): อุณหภูมิเริ่มสูงขึ้น 1–3 °C (ขอนแก่น 28/11 °C โคราช 28/13 °C ยอดภู 5–14 °C) มีหมอกบางยามเช้าและอากาศแห้ง เตือนระวังอัคคีภัย',
      en: 'TMD Northeast (29 Dec): temperatures rise +1–3 °C after the cold peak (Khon Kaen 28/11 °C, Korat 28/13 °C, 0% rain, peaks 5–14 °C), with light dawn mist and dry-air fire risk.',
      ru: 'TMD Северо-Восток (29.12): потепление на 1–3 °C после пика холодов (Кхонкэн 28/11 °C, Корат 28/13 °C, 0 % осадков, горы 5–14 °C), утренняя дымка и пожароопасность.',
      zh: '东北部气象局12月29日：严寒触底后回升1–3 °C（孔敬28/11 °C，呵叻28/13 °C，0%降雨，山地5–14 °C），伴晨雾且空气干燥易起火。',
      fr: 'TMD Nord-Est (29 déc.) : hausse de +1–3 °C après le pic de froid (Khon Kaen 28/11 °C, Korat 28/13 °C, 0 % pluie, sommets 5–14 °C), brume matinale et risque incendie.',
      es: 'TMD Noreste (29 dic.): subida de +1–3 °C tras el pico frío (Khon Kaen 28/11 °C, Korat 28/13 °C, 0 % lluvia, sierras 5–14 °C), bruma matinal y riesgo de incendio.',
      it: 'TMD Nord-Est (29 dic.): rialzo di +1–3 °C dopo il picco freddo (Khon Kaen 28/11 °C, Korat 28/13 °C, 0 % pioggia, rilievi 5–14 °C), foschia mattutina e rischio incendi.',
    },
    defaultSafetyTip: {
      de: 'Auf der M6 bei Pak Chong früh auf Morgennebel und volle Ladestationen achten; Fischzuchten und ältere Menschen vor Kaltluft schützen.',
      th: 'เดินทางบนมอเตอร์เวย์ M6 ช่วงปากช่องระวังหมอกบางและวางแผนจุดชาร์จรถ EV; ดูแลสุขภาพผู้สูงอายุและบ่อเลี้ยงปลา',
      en: 'Watch for morning mist and EV charging queues along the M6 near Pak Chong; avoid open burning in dry air.',
      ru: 'На трассе M6 у Пакчонга учитывайте утренний туман и очереди на зарядках EV; избегайте открытого огня.',
      zh: '行驶M6高速北冲路段注意晨雾与电动车充电排队；严禁露天用火。',
      fr: 'Prudence dans la brume sur la M6 près de Pak Chong (anticipez les bornes EV) et évitez tout feu extérieur.',
      es: 'Precaución con la bruma en la M6 junto a Pak Chong (planifique recargas EV) y evite fuegos al aire libre.',
      it: 'Prudenza nella foschia sulla M6 vicino a Pak Chong (pianificate le ricariche EV) ed evitate fuochi all’aperto.',
    },
  },
];

export const WEATHER_SATELLITE_LABELS: Record<LangCode, WeatherSatelliteUiLabels> = {
  de: {
    sectionKicker: 'Satellit & Unwetterwarnungen',
    sectionTitle: 'Interaktives Wolkenbild & Warnlage (7 Regionen)',
    sourceEditorialLabel: 'TMD-Wetterbericht · Stand 29.12.2026',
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
    sourceEditorialLabel: 'รายงานกรมอุตุฯ · 29 ธ.ค. 2569',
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
    sourceEditorialLabel: 'TMD Weather Bulletin · 29 Dec 2026',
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
    sourceEditorialLabel: 'Сводка TMD · 29.12.2026',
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
    sourceEditorialLabel: '泰国气象局通报 · 2026年12月29日',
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
    sourceEditorialLabel: 'Bulletin météo TMD · 29 déc. 2026',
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
    sourceEditorialLabel: 'Boletín TMD · 29 dic. 2026',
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
    sourceEditorialLabel: 'Bollettino TMD · 29 dic. 2026',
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
