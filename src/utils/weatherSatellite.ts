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
    },
  },
];

/**
 * All 7 regional Thailand hubs (Bangkok, Pattaya, Koh Samui, Koh Chang, Phuket, Chiang Mai, Isaan).
 * Default readings and advisories match official Thai Meteorological Department (TMD)
 * Warning No. 10 (371/2569, issued 28 Dec 2026 16:28 ICT) + TMD station observations
 * & Open-Meteo readings for 28 December 2026, and upgrade live when the reader opts in.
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
    },
    defaultSeverity: 'normal',
    defaultTempC: 30,
    defaultCloudPct: 6,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 11,
    defaultGustKmh: 22,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'Klar & trocken (30°/20°C) · keine Unwetterwarnung',
      th: 'ท้องฟ้าโปร่ง อากาศเย็นตอนเช้า (30°/20°C) · ไม่มีเตือนภัยพายุ',
      en: 'Clear & Dry (30°/20°C) · No Severe Weather Warning',
      ru: 'Ясно и сухо (30°/20°C) · штормовых угроз нет',
      zh: '晴朗干燥（30°/20°C）· 无强天气预警',
      fr: 'Ciel clair et sec (30°/20°C) · aucune alerte',
      es: 'Despejado y seco (30°/20°C) · sin alertas',
    },
    defaultAlertDetail: {
      de: 'TMD-Messung (28.12.): 30,6 °C Höchst- und 21,3 °C Tiefstwert, 0,0 mm Regen, nahezu wolkenfrei. Laut TMD-Warnung Nr. 10 bleibt es morgens angenehm kühl (18–20 °C) bei trockener Luft.',
      th: 'กรมอุตุฯ วัดอุณหภูมิ 28 ธ.ค. สูงสุด 30.6 °C ต่ำสุด 21.3 °C ฝน 0.0 มม. ท้องฟ้าโปร่ง ตามประกาศฉบับที่ 10 อากาศเย็นช่วงเช้า (18–20 °C) และอากาศแห้ง',
      en: 'TMD 28 Dec station reading: 30.6 °C high / 21.3 °C low, 0.0 mm rain, clear skies. Per TMD Warning No. 10, mornings stay pleasantly cool (18–20 °C) with dry air.',
      ru: 'Данные TMD за 28.12: днём 30,6 °C, утром 21,3 °C, осадков 0,0 мм, ясно. По сводке TMD № 10 ожидаются прохладные утра (18–20 °C) и сухой воздух.',
      zh: '泰国气象局12月28日实测：最高30.6 °C、最低21.3 °C，降水0.0毫米，天空晴朗。据第10号通告，清晨凉爽（18–20 °C）且空气干燥。',
      fr: 'Relevé TMD (28 déc.) : 30,6 °C max / 21,3 °C min, 0,0 mm de pluie, ciel dégagé. Selon le bulletin TMD n° 10, matinées fraîches (18–20 °C) et air sec.',
      es: 'Medición TMD (28 dic.): máxima 30,6 °C, mínima 21,3 °C, 0,0 mm de lluvia y cielo despejado. Según el aviso TMD n.º 10, mañanas frescas (18–20 °C) y aire seco.',
    },
    defaultSafetyTip: {
      de: 'Morgens leichte Schicht einplanen; wegen sehr trockener Luft (45 % Feuchte) auf offenes Feuer und trockenes Laub achten.',
      th: 'ดูแลสุขภาพจากอากาศเย็นช่วงเช้า และระมัดระวังอัคคีภัยเนื่องจากสภาพอากาศแห้ง',
      en: 'Bring a light layer for cool mornings and exercise fire caution in dry air (45% humidity).',
      ru: 'Учитывайте прохладное утро и соблюдайте пожарную осторожность при сухом воздухе (влажность 45 %).',
      zh: '早晚清凉宜添薄衣；空气干燥（湿度约45%），注意防火安全。',
      fr: 'Prévoyez une couche légère le matin et restez prudent face aux risques d’incendie par air sec.',
      es: 'Lleve una prenda ligera por la mañana y extreme la precaución frente al fuego por el aire seco.',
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
    },
    defaultSeverity: 'advisory',
    defaultTempC: 29,
    defaultCloudPct: 27,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 13,
    defaultGustKmh: 35,
    defaultWaveM: 0.6,
    defaultAlertTitle: {
      de: 'TMD-Hinweis Nr. 10: Trocken & klar · Kleinboot-Vorsicht im Golf',
      th: 'ประกาศกรมอุตุฯ ฉบับที่ 10: อากาศโปร่งไร้ฝน · เรือเล็กในอ่าวไทยงดออกจากฝั่ง',
      en: 'TMD Advisory No. 10: Clear & Dry · Gulf Small-Boat Caution',
      ru: 'Сводка TMD № 10: сухо и ясно · осторожность для малых судов в заливе',
      zh: '气象局第10号提示：晴朗无雨 · 泰国湾小船谨慎出海',
      fr: 'Avis TMD n° 10 : Sec et clair · prudence petits bateaux (Golfe)',
      es: 'Aviso TMD n.º 10: Seco y despejado · precaución embarcaciones en el Golfo',
    },
    defaultAlertDetail: {
      de: 'TMD-Station Pattaya (28.12.): 29,5 °C / 20,8 °C, 0,0 mm Regen, leichter Nordostwind. In der geschützten Bucht nur ca. 0,5–0,6 m Dünung, draußen im offenen Golf gelten laut TMD-Warnung Nr. 10 bis 29.12. 2–4 m Wellen und Kleinboot-Stopp.',
      th: 'สถานีตรวจอากาศพัทยา (28 ธ.ค.) 29.5/20.8 °C ฝน 0.0 มม. ในอ่าวพัทยาคลื่นราว 0.5–0.6 ม. แต่นอกฝั่งอ่าวไทยมีคลื่นแรง 2–4 ม. ตามประกาศฉบับที่ 10 ถึง 29 ธ.ค.',
      en: 'TMD Pattaya station (28 Dec): 29.5 °C / 20.8 °C, 0.0 mm rain. Sheltered bay swell is ~0.5–0.6 m, but TMD Warning No. 10 keeps small boats ashore across the open Gulf (2–4 m offshore) through 29 Dec.',
      ru: 'Станция TMD Паттайя (28.12): 29,5/20,8 °C, осадков 0,0 мм. В защищённой бухте волны 0,5–0,6 м, но в открытом заливе по сводке TMD № 10 до 29.12 волны 2–4 м.',
      zh: '芭堤雅气象站12月28日实测：29.5/20.8 °C，降水0.0毫米。近岸海湾浪高约0.5–0.6米，但第10号预警提示泰国湾外海浪高2–4米至29日。',
      fr: 'Station TMD Pattaya (28 déc.) : 29,5/20,8 °C, 0,0 mm de pluie. Houle de 0,5–0,6 m en baie abritée, mais avis TMD n° 10 actif au large du Golfe (2–4 m) jusqu’au 29 déc.',
      es: 'Estación TMD Pattaya (28 dic.): 29,5/20,8 °C, 0,0 mm de lluvia. Oleaje moderado de 0,5–0,6 m en bahía, pero el aviso TMD n.º 10 mantiene alerta en el Golfo abierto (2–4 m) hasta el 29 dic.',
    },
    defaultSafetyTip: {
      de: 'Für Koh-Larn-Überfahrten große Personenfähren bevorzugen; Kleinboote bleiben laut TMD bis 29.12. im geschützten Hafen.',
      th: 'เดินทางไปเกาะล้านควรเลือกเรือเฟอร์รี่ขนาดใหญ่ เรือเล็กงดออกสู่ทะเลเปิดถึงวันที่ 29 ธ.ค.',
      en: 'Use large passenger ferries for Koh Larn crossings; small boats should remain ashore in open Gulf waters through 29 Dec.',
      ru: 'Для поездок на Ко Лан выбирайте крупные паромы; малым судам в открытом заливе рекомендовано оставаться у берега до 29.12.',
      zh: '前往格兰岛建议搭乘大型客运渡轮，小型船只至12月29日切勿驶入外海。',
      fr: 'Privilégiez les grands ferries pour Koh Larn ; petits bateaux tenus à quai au large jusqu’au 29 déc.',
      es: 'Use ferris grandes para cruzar a Koh Larn; las embarcaciones pequeñas deben permanecer en puerto hasta el 29 dic.',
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
    },
    defaultSeverity: 'warning',
    defaultTempC: 29,
    defaultCloudPct: 58,
    defaultRainPct: 10,
    defaultRainMm: 0,
    defaultWindKmh: 14,
    defaultGustKmh: 38,
    defaultWaveM: 2.0,
    defaultAlertTitle: {
      de: 'TMD-Warnung Nr. 10: Starker Golf-Seegang (2–4 m) · Kleinboote an Land',
      th: 'เตือนภัยกรมอุตุฯ ฉบับที่ 10: คลื่นลมแรงอ่าวไทย (2–4 ม.) · เรือเล็กงดออกจากฝั่ง',
      en: 'TMD Warning No. 10: Strong Gulf Waves (2–4 m) · Small Boats Ashore',
      ru: 'Предупреждение TMD № 10: волны 2–4 м в заливе · малые суда на берегу',
      zh: '泰国气象局第10号预警：泰国湾2–4米大浪 · 小船禁止出海',
      fr: 'Alerte TMD n° 10 : Fortes vagues dans le Golfe (2–4 m) · petits bateaux à quai',
      es: 'Alerta TMD n.º 10: Fuerte oleaje en el Golfo (2–4 m) · barcas a puerto',
    },
    defaultAlertDetail: {
      de: 'An Land auf Samui blieb es heute trocken (TMD-Station: 30,3 °C / 26,6 °C, 0,0 mm Regen, nur 10 % Schauerrisiko). Aktiv ist jedoch TMD-Warnung Nr. 10 (bis 29.12.): kräftiger Nordostmonsun mit 2–4 m Wellen im offenen Golf und auflandiger Brandung.',
      th: 'สถานีเกาะสมุย 28 ธ.ค. ฝน 0.0 มม. อุณหภูมิ 30.3/26.6 °C อากาศส่วนใหญ่แห้ง แต่ประกาศกรมอุตุฯ ฉบับที่ 10 ยังเตือนคลื่นสูง 2–4 ม. ในอ่าวไทยถึงวันที่ 29 ธ.ค. เรือเล็กควรงดออกจากฝั่ง',
      en: 'Ashore on Samui it stayed dry today (TMD station: 30.3 °C / 26.6 °C, 0.0 mm rain, 10% shower risk). However, TMD Warning No. 10 remains active through 29 Dec for 2–4 m open-Gulf waves and inshore surges.',
      ru: 'На самом Самуи сегодня сухо (станция TMD: 30,3/26,6 °C, 0,0 мм осадков, риск дождя 10 %). Однако до 29.12 действует предупреждение TMD № 10: волны 2–4 м в открытом заливе и прибрежный накат.',
      zh: '苏梅岛陆地今日基本无雨（气象站实测30.3/26.6 °C，降水0.0毫米，阵雨概率10%）。但气象局第10号预警持续至12月29日：外海浪高2–4米，需防范近岸涌浪。',
      fr: 'À terre sur Samui, temps sec aujourd’hui (station TMD : 30,3/26,6 °C, 0,0 mm de pluie). L’alerte TMD n° 10 reste toutefois en vigueur jusqu’au 29 déc. pour des vagues de 2 à 4 m au large du Golfe.',
      es: 'En tierra en Samui el día se mantuvo seco (estación TMD: 30,3/26,6 °C, 0,0 mm de lluvia). No obstante, sigue activa hasta el 29 dic. la alerta TMD n.º 10 por olas de 2–4 m en el Golfo abierto.',
    },
    defaultSafetyTip: {
      de: 'Keine Kleinboot- oder Speedboot-Touren (Koh Tao / Ang Thong) bis 29.12.; auflandige Brandung an Ostküstenstränden (Chaweng/Lamai) beachten.',
      th: 'เรือเล็กงดออกจากฝั่งถึง 29 ธ.ค. ระวังคลื่นซัดฝั่งบริเวณชายหาดฝั่งตะวันออก (เฉวง/ละไม)',
      en: 'Keep small boats ashore through 29 Dec; use large car ferries only and watch for inshore surges along eastern beaches (Chaweng/Lamai).',
      ru: 'Воздержитесь от выходов на малых катерах до 29.12; остерегайтесь сильного прибоя на восточном побережье (Чавенг/Ламай).',
      zh: '12月29日前避免小型快艇出海，东海岸海滩（查汶/拉迈）注意防范涌浪。',
      fr: 'Évitez les petits bateaux jusqu’au 29 déc. et surveillez les vagues déferlantes sur les plages orientales (Chaweng/Lamai).',
      es: 'Evite excursiones en embarcaciones pequeñas hasta el 29 dic. y vigile la resaca en playas orientales (Chaweng/Lamai).',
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
    },
    defaultSeverity: 'advisory',
    defaultTempC: 29,
    defaultCloudPct: 45,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 19,
    defaultGustKmh: 43,
    defaultWaveM: 0.8,
    defaultAlertTitle: {
      de: 'Trocken (0 % Regen) · frische Nordostböen bis 43 km/h & Golf-Hinweis',
      th: 'แห้งไร้ฝน (0%) · ลมตะวันออกเฉียงเหนือกระโชก 43 กม./ชม. และเฝ้าระวังคลื่นอ่าวไทย',
      en: 'Dry (0% Rain) · Brisk NE Gusts to 43 km/h & Gulf Boat Caution',
      ru: 'Сухо (0 % осадков) · порывы СВ ветра до 43 км/ч и осторожность на море',
      zh: '干燥无雨（0%）· 东北阵风43公里/小时及海况提示',
      fr: 'Sec (0 % pluie) · rafales NE jusqu’à 43 km/h et vigilance Golfe',
      es: 'Seco (0 % lluvia) · rachas NE de 43 km/h y precaución marítima',
    },
    defaultAlertDetail: {
      de: 'TMD Trat (28.12.): 30,5 °C / 21,4 °C, 0,0 mm Regen (0 % Regenrisiko). Auf Koh Chang wehen jedoch frische Nordostböen bis 43 km/h; küstennah 0,5–1,0 m Dünung, im offenen Golf gilt TMD-Kleinboot-Hinweis bis 29.12.',
      th: 'สถานีตรวจอากาศตราด (28 ธ.ค.) 30.5/21.4 °C ฝน 0.0 มม. (โอกาสฝน 0%) แต่บนเกาะช้างมีลมกระโชกแรงถึง 43 กม./ชม. คลื่นชายฝั่ง 0.5–1.0 ม. ควรระวังเรือเล็กนอกฝั่งถึง 29 ธ.ค.',
      en: 'TMD Trat station (28 Dec): 30.5 °C / 21.4 °C, 0.0 mm rain (0% chance). Brisk NE gusts reach 43 km/h across Koh Chang with 0.5–1.0 m coastal swell and TMD open-Gulf small-boat caution through 29 Dec.',
      ru: 'Станция TMD Трат (28.12): 30,5/21,4 °C, осадков 0,0 мм. На Ко Чанге порывы ветра до 43 км/ч, у берега волны 0,5–1,0 м; в открытом заливе действует рекомендация TMD для малых судов до 29.12.',
      zh: '达叻气象站12月28日实测：30.5/21.4 °C，降水0.0毫米（降雨概率0%）。象岛阵风可达43公里/小时，近岸浪高0.5–1.0米，外海小船需注意安全至29日。',
      fr: 'Station TMD Trat (28 déc.) : 30,5/21,4 °C, 0,0 mm de pluie. Rafales de nord-est à 43 km/h sur Koh Chang, houle côtière de 0,5–1,0 m et vigilance TMD pour petits bateaux au large jusqu’au 29 déc.',
      es: 'Estación TMD Trat (28 dic.): 30,5/21,4 °C, 0,0 mm de lluvia. Rachas del noreste hasta 43 km/h en Koh Chang con oleaje costero de 0,5–1,0 m y aviso TMD mar adentro hasta el 29 dic.',
    },
    defaultSafetyTip: {
      de: 'Große Autofähren nach Ao Thammachat fahren planmäßig; kleine Speedboote Richtung äußerer Inseln bei Böen abstimmen.',
      th: 'เรือเฟอร์รี่รถยนต์อ่าวธรรมชาติเดินเรือปกติ ส่วนเรือเร็วไปเกาะรอบนอกควรตรวจสอบสภาพคลื่นลมก่อนออกเดินทาง',
      en: 'Large Ao Thammachat car ferries operate normally; check wind conditions before small-boat trips to outer islands.',
      ru: 'Крупные автопаромы ходят по расписанию; поездки на малых катерах к дальним островам уточняйте по погоде.',
      zh: '大型汽车渡轮正常运营，乘小型快艇前往外岛请提前确认风浪。',
      fr: 'Les grands bacs d’Ao Thammachat circulent normalement ; vérifiez les rafales avant toute sortie en petit bateau.',
      es: 'Los grandes ferris de Ao Thammachat operan con normalidad; confirme el viento antes de salidas en lancha.',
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
    },
    defaultSeverity: 'normal',
    defaultTempC: 32,
    defaultCloudPct: 75,
    defaultRainPct: 20,
    defaultRainMm: 0,
    defaultWindKmh: 17,
    defaultGustKmh: 36,
    defaultWaveM: 0.8,
    defaultAlertTitle: {
      de: 'Warm (33°/25°C) · wechselnd bewölkt, ruhigere Andamanensee',
      th: 'อากาศอบอุ่น (33°/25°C) · เมฆมากบางช่วง อันดามันคลื่นสงบกว่าอ่าวไทย',
      en: 'Warm (33°/25°C) · Partly Cloudy, Calmer Andaman Sea',
      ru: 'Тепло (33°/25°C) · переменная облачность, спокойное Андаманское море',
      zh: '温暖（33°/25°C）· 多云为主，安达曼海较平稳',
      fr: 'Chaud (33°/25°C) · passages nuageux, mer d’Andaman calme',
      es: 'Cálido (33°/25°C) · intervalos nubosos, mar de Andamán estable',
    },
    defaultAlertDetail: {
      de: 'TMD Phuket Stadt (28.12.): 32,9 °C / 25,7 °C (0,0 mm; Flughafen morgens 3,6 mm Schauer). Wechselnd bewölkt mit 10–25 % Chance auf kurze Schauer; Seegang vor der Westküste bei moderaten 0,8 m.',
      th: 'สถานีภูเก็ต (28 ธ.ค.) 32.9/25.7 °C (สนามบินมีฝนช่วงเช้า 3.6 มม.) มีเมฆเป็นส่วนมาก โอกาสฝน 10–25% คลื่นฝั่งอันดามันราว 0.8 ม.',
      en: 'TMD Phuket Town (28 Dec): 32.9 °C / 25.7 °C (0.0 mm; 3.6 mm morning shower at airport). Variable clouds with 10–25% isolated shower risk and moderate 0.8 m Andaman waves.',
      ru: 'Станция TMD Пхукет (28.12): 32,9/25,7 °C (утром у аэропорта 3,6 мм). Облачно с прояснениями, шанс кратковременного дождя 10–25 %, волны около 0,8 м.',
      zh: '普吉气象站12月28日实测：32.9/25.7 °C（机场晨间零星阵雨3.6毫米）。多云间晴，局部短时阵雨概率10–25%，外海浪高约0.8米。',
      fr: 'Station TMD Phuket (28 déc.) : 32,9/25,7 °C (3,6 mm d’averse matinale à l’aéroport). Passages nuageux, risque d’averse isolée 10–25 %, houle modérée de 0,8 m.',
      es: 'Estación TMD Phuket (28 dic.): 32,9/25,7 °C (chubasco matinal de 3,6 mm en el aeropuerto). Nubes variables, 10–25 % de lluvia aislada y oleaje moderado de 0,8 m.',
    },
    defaultSafetyTip: {
      de: 'Gute Bade- und Ausflugsbedingungen; Boote sollen laut TMD-Hinweis einzelne Schauerzellen auf der Andamanensee umfahren.',
      th: 'เหมาะแก่การท่องเที่ยวชายหาด เรือท่องเที่ยวควรเดินเรือด้วยความระมัดระวังและหลีกเลี่ยงบริเวณที่มีฝนฟ้าคะนอง',
      en: 'Good beach and island-hopping conditions; TMD advises boats in the Andaman Sea to proceed with caution and avoid isolated squalls.',
      ru: 'Хорошие условия для пляжного отдыха; катерам рекомендуется обходить локальные дождевые очаги.',
      zh: '海滩与跳岛游条件良好，游船请留意避开海上局部阵雨云团。',
      fr: 'Bonnes conditions de baignade et d’excursion ; les bateaux doivent contourner d’éventuels grains isolés.',
      es: 'Buenas condiciones de playa y navegación; las embarcaciones deben evitar posibles chubascos aislados.',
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
    },
    defaultSeverity: 'advisory',
    defaultTempC: 29,
    defaultCloudPct: 5,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 4,
    defaultGustKmh: 14,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'TMD-Kältehinweis Nr. 10: Tal 29°/16°C klar · Gipfel 4–12 °C (Frost)',
      th: 'ประกาศกรมอุตุฯ ฉบับที่ 10: พื้นราบ 29°/16°C โปร่ง · ยอดดอย 4–12 °C (น้ำค้างแข็ง)',
      en: 'TMD Cold Advisory No. 10: Valley 29°/16°C Clear · Peaks 4–12 °C',
      ru: 'Сводка TMD № 10: долина 29°/16°C ясно · вершины 4–12 °C (иней)',
      zh: '气象局第10号提示：谷地29°/16°C晴朗 · 山顶4–12 °C（局部结霜）',
      fr: 'Avis TMD n° 10 : Vallée 29°/16°C clair · sommets 4–12 °C (givre)',
      es: 'Aviso TMD n.º 10: Valle 29°/16°C claro · cumbres 4–12 °C (escarcha)',
    },
    defaultAlertDetail: {
      de: 'TMD Chiang Mai (28.12.): 30,9 °C / 16,5 °C, 0,0 mm Regen, windschwach und wolkenfrei. Laut TMD-Warnung Nr. 10 (bis 29.12.) fallen die Werte auf Nord-Gipfeln (z. B. Doi Inthanon) auf 4–12 °C mit vereinzeltem Reif.',
      th: 'สถานีเชียงใหม่ (28 ธ.ค.) 30.9/16.5 °C ฝน 0.0 มม. ท้องฟ้าโปร่ง ลมอ่อน ตามประกาศฉบับที่ 10 ยอดดอยภาคเหนือหนาวถึงหนาวจัด 4–12 °C และมีน้ำค้างแข็งบางแห่งถึง 29 ธ.ค.',
      en: 'TMD Chiang Mai station (28 Dec): 30.9 °C / 16.5 °C, 0.0 mm rain, clear and calm. Per TMD Warning No. 10 (through 29 Dec), northern mountaintops dip to 4–12 °C with isolated frost.',
      ru: 'Станция TMD Чиангмай (28.12): 30,9/16,5 °C, осадков 0,0 мм, ясно и тихо. По сводке TMD № 10 до 29.12 на горных вершинах севера 4–12 °C, местами иней.',
      zh: '清迈气象站12月28日实测：30.9/16.5 °C，降水0.0毫米，晴朗微风。据第10号通告（至29日），北部山顶最低4–12 °C并有局部霜冻。',
      fr: 'Station TMD Chiang Mai (28 déc.) : 30,9/16,5 °C, 0,0 mm de pluie, ciel dégagé. Selon le bulletin TMD n° 10 (jusqu’au 29 déc.), 4–12 °C sur les sommets du Nord avec givre local.',
      es: 'Estación TMD Chiang Mai (28 dic.): 30,9/16,5 °C, 0,0 mm de lluvia, cielo despejado. Según el aviso TMD n.º 10 (hasta el 29 dic.), 4–12 °C en cumbres del norte con escarcha aislada.',
    },
    defaultSafetyTip: {
      de: 'Für frühe Fahrten auf Doi Inthanon oder Doi Suthep warme Kleidung mitnehmen; im Tal tagsüber angenehm warm und trocken.',
      th: 'เตรียมเสื้อกันหนาวเมื่อขึ้นยอดดอยช่วงเช้า และระวังอัคคีภัยจากสภาพอากาศแห้ง',
      en: 'Pack warm layers for sunrise trips to Doi Inthanon or Doi Suthep; valley afternoons stay mild, sunny, and dry.',
      ru: 'Для утренних поездок на Дой Интанон берите тёплую одежду; в долине днём солнечно и комфортно.',
      zh: '清晨登因他农山或素贴山请备好保暖衣物；谷地午后晴暖干爽。',
      fr: 'Prévoyez des vêtements chauds pour les sommets à l’aube ; après-midi doux et sec en vallée.',
      es: 'Lleve abrigo para subir a las cumbres al amanecer; las tardes en el valle son secas y agradables.',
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
    },
    defaultSeverity: 'advisory',
    defaultTempC: 26,
    defaultCloudPct: 5,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 6,
    defaultGustKmh: 18,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'TMD-Kältehinweis Nr. 10: Kalte klare Nächte (10–13 °C) & trockene Luft',
      th: 'ประกาศกรมอุตุฯ ฉบับที่ 10: อีสานหนาว 10–13 °C ท้องฟ้าโปร่ง · ระวังไฟไหม้',
      en: 'TMD Cold Advisory No. 10: Cold Clear Nights (10–13 °C) & Dry Air',
      ru: 'Сводка TMD № 10: холодные ясные ночи (10–13 °C) и сухой воздух',
      zh: '气象局第10号提示：夜间寒冷（10–13 °C）晴朗干燥',
      fr: 'Avis TMD n° 10 : Nuits froides et claires (10–13 °C) et air sec',
      es: 'Aviso TMD n.º 10: Noches frías y claras (10–13 °C) y aire seco',
    },
    defaultAlertDetail: {
      de: 'TMD-Messung & Prognose (28.12.): Khon Kaen 26–27 °C / 10–13 °C, Korat 25–27 °C / 13–15 °C, 0,0 mm Regen, wolkenlos. Laut TMD-Warnung Nr. 10 (bis 29.12.) auf Höhenzügen 4–12 °C und erhöhte Brandgefahr durch trockene Luft.',
      th: 'ข้อมูลกรมอุตุฯ 28 ธ.ค.: ขอนแก่น 26–27 °C / 10–13 °C โคราช 25–27 °C / 13–15 °C ฝน 0.0 มม. ท้องฟ้าโปร่ง ยอดภู 4–12 °C เตือนดูแลสุขภาพและระวังอัคคีภัยจากอากาศแห้งถึง 29 ธ.ค.',
      en: 'TMD 28 Dec reading & forecast: Khon Kaen 26–27 °C / 10–13 °C, Korat 25–27 °C / 13–15 °C, 0.0 mm rain, clear skies. TMD Warning No. 10 (through 29 Dec) notes 4–12 °C on peaks and dry-air fire risk.',
      ru: 'Данные TMD за 28.12: Кхонкэн 26–27 / 10–13 °C, Корат 25–27 / 13–15 °C, осадков 0,0 мм, безоблачно. По сводке TMD № 10 до 29.12 в горах 4–12 °C, повышенная пожароопасность из-за сухости.',
      zh: '泰国气象局12月28日数据：孔敬26–27 / 10–13 °C，呵叻25–27 / 13–15 °C，降水0.0毫米，万里无云。第10号通告（至29日）提示山地4–12 °C且空气干燥易引发火灾。',
      fr: 'Données TMD (28 déc.) : Khon Kaen 26–27 / 10–13 °C, Korat 25–27 / 13–15 °C, 0,0 mm de pluie, ciel dégagé. Bulletin TMD n° 10 (jusqu’au 29 déc.) : 4–12 °C sur les sommets et risque d’incendie par air sec.',
      es: 'Datos TMD (28 dic.): Khon Kaen 26–27 / 10–13 °C, Korat 25–27 / 13–15 °C, 0,0 mm de lluvia, cielo despejado. Aviso TMD n.º 10 (hasta el 29 dic.): 4–12 °C en sierras y riesgo de incendios por aire seco.',
    },
    defaultSafetyTip: {
      de: 'Nachts warm kleiden (besonders Ältere und Kinder) und wegen extremer Lufttrockenheit keinerlei offenes Feld- oder Abfallfeuer entzünden.',
      th: 'ดูแลสุขภาพในช่วงอากาศหนาวเย็น และงดจุดไฟหรือเผาหญ้าในที่โล่งเนื่องจากอากาศแห้ง',
      en: 'Dress warmly overnight, protect crops where sensitive, and avoid open burning in very dry air.',
      ru: 'Одевайтесь тепло на ночь и избегайте открытого огня из-за очень сухого воздуха.',
      zh: '夜间注意添衣防寒，空气十分干燥，切勿露天用火或焚烧秸秆。',
      fr: 'Couvrez-vous bien la nuit et évitez tout feu à l’air libre en raison de l’air très sec.',
      es: 'Abríguese bien por la noche y evite cualquier fuego al aire libre por la sequedad del aire.',
    },
  },
];

export const WEATHER_SATELLITE_LABELS: Record<LangCode, WeatherSatelliteUiLabels> = {
  de: {
    sectionKicker: 'Satellit & Unwetterwarnungen',
    sectionTitle: 'Interaktives Wolkenbild & Warnlage (7 Regionen)',
    sourceEditorialLabel: 'TMD-Warnung Nr. 10 (371/2569) · Stand 28.12.2026',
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
    sourceEditorialLabel: 'ประกาศกรมอุตุฯ ฉบับที่ 10 (371/2569) · 28 ธ.ค. 2569',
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
    sourceEditorialLabel: 'TMD Warning No. 10 (371/2569) · 28 Dec 2026',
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
    sourceEditorialLabel: 'Сводка TMD № 10 (371/2569) · 28.12.2026',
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
    sourceEditorialLabel: '泰国气象局第10号预警 (371/2569) · 2026年12月28日',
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
    sourceEditorialLabel: 'Bulletin TMD n° 10 (371/2569) · 28 déc. 2026',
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
    sourceEditorialLabel: 'Aviso TMD n.º 10 (371/2569) · 28 dic. 2026',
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
