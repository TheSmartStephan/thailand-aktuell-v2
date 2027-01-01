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
 * daily bulletin & cold-surge outlook for 1 January 2027, and upgrade live on click.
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
    defaultSeverity: 'warning',
    defaultTempC: 34,
    defaultCloudPct: 26,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 7,
    defaultGustKmh: 13,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'PM2.5-Neujahrsdunst über Grenzwert · ab 02.01. bläst frischer Wind die Luft frei',
      th: 'ฝุ่น PM2.5 เช้าวันปีใหม่ยังเกินมาตรฐาน · ลมหนาว 2 ม.ค. ช่วยพัดระบาย',
      en: 'New Year Morning PM2.5 Haze Above Safe Limit · Jan 2 Cold Winds Bring Relief',
      ru: 'Утренний смог PM2.5 1 января выше нормы · ветер очистит воздух со 2.01',
      zh: '元旦清晨PM2.5轻霾仍超标 · 1月2日冷风助散霾',
      fr: 'Brume PM2.5 persistante ce 1er janv. · vent purificateur dès le 2 janv.',
      es: 'Bruma PM2.5 persistente este 1 ene. · el viento del 2 ene. limpia el cielo',
      it: 'Foschia PM2.5 persistente il 1° gen. · vento pulito dal 2 gennaio',
    },
    defaultAlertDetail: {
      de: 'BMA & TMD (01.01.2027): Ruhige Luft hält PM2.5 am Neujahrsmorgen in mehreren Bezirken über dem Grenzwert bei warmen 34 °C / 22 °C. Ab 2. Januar fegt die anrückende Kaltfront den Dunst mit kräftigerem Nordostwind fort.',
      th: 'กทม. และกรมอุตุฯ (1 ม.ค. 2027): อากาศปิดเช้าวันปีใหม่ทำให้ค่า PM2.5 เกินมาตรฐานในหลายเขต กลางวันร้อน 34/22 °C ก่อนที่ลมหนาวระลอกใหม่วันที่ 2 ม.ค. จะพัดระบายฝุ่นให้คลี่คลาย',
      en: 'BMA & TMD (1 Jan 2027): stagnant New Year morning air keeps fine dust above safe limits across multiple districts with warm 34 °C / 22 °C highs until Jan 2 northeast winds clear the basin.',
      ru: 'BMA и TMD (01.01.2027): застойный воздух утром 1 января удерживает PM2.5 выше нормы при 34/22 °C; со 2 января свежий ветер очистит столицу.',
      zh: '曼谷市政与气象局（2027年1月1日）：元旦清晨空气静稳，多区PM2.5超标、白天偏热34/22 °C；1月2日东北风加强后将吹散雾霾。',
      fr: 'BMA & TMD (1er janv. 2027) : l’air calme maintient les PM2.5 au-dessus du seuil par 34/22 °C, avant que le vent de NE du 2 janvier ne purifie l’atmosphère.',
      es: 'BMA y TMD (1 ene. 2027): el aire estancado mantiene el PM2.5 sobre el umbral con 34/22 °C hasta que el viento del NE del 2 de enero despeje la capital.',
      it: 'BMA e TMD (1° gen. 2027): aria stagnante mantiene il PM2.5 oltre soglia con 34/22 °C fino al vento di NE del 2 gennaio.',
    },
    defaultSafetyTip: {
      de: 'Für Neujahrsausflüge im Freien eine PM2.5-/N95-Maske bereithalten und die heute kostenlosen Nationalmuseen genießen.',
      th: 'สวมหน้ากากป้องกัน PM2.5 เมื่อทำกิจกรรมกลางแจ้ง และแวะเที่ยวพิพิธภัณฑสถานแห่งชาติที่เปิดเข้าชมฟรีวันนี้',
      en: 'Wear a PM2.5/N95 mask outdoors today and take advantage of free New Year’s Day entry at Thailand’s national museums.',
      ru: 'Надевайте маску PM2.5/N95 на прогулках и воспользуйтесь бесплатным входом в национальные музеи 1 января.',
      zh: '户外出行建议佩戴PM2.5/N95口罩，也可趁元旦免费开放日游览室内国家博物馆。',
      fr: 'Gardez un masque PM2.5/N95 en extérieur aujourd’hui et profitez des musées nationaux gratuits ce 1er janvier.',
      es: 'Lleve mascarilla PM2.5/N95 al aire libre y aproveche la entrada gratuita a los museos nacionales hoy 1 de enero.',
      it: 'Indossate una mascherina PM2.5/N95 all’aperto e approfittate dell’ingresso gratuito nei musei nazionali oggi.',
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
    defaultTempC: 33,
    defaultCloudPct: 14,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 11,
    defaultGustKmh: 18,
    defaultWaveM: 0.7,
    defaultAlertTitle: {
      de: 'Sonniger Neujahrstag (33°/24°C) · ruhige Bucht (<1 m) nach dem Countdown',
      th: 'วันปีใหม่แดดดี (33°/24°C) · อ่าวพัทยาสงบ (<1 ม.) เหมาะเที่ยวเกาะล้าน',
      en: 'Sunny New Year’s Day (33°/24°C) · Calm Bay (<1 m) Ideal for Koh Larn',
      ru: 'Солнечное 1 января (33°/24°C) · тихая бухта (<1 м) для Ко Лана',
      zh: '晴朗元旦（33°/24°C）· 芭堤雅湾平稳（<1米），宜赴格兰岛',
      fr: '1er janvier ensoleillé (33°/24°C) · baie calme (<1 m) pour Koh Larn',
      es: 'Año Nuevo soleado (33°/24°C) · bahía en calma (<1 m) hacia Koh Larn',
      it: 'Capodanno soleggiato (33°/24°C) · baia calma (<1 m) verso Koh Larn',
    },
    defaultAlertDetail: {
      de: 'TMD Ostküste (01.01.2027): Sonniger, warmer Feiertag bei 33 °C / 24 °C, trocken (5 % Regen) und glatter See unter 1 m am Bali Hai Pier und auf Koh Larn. Ab 2. Januar weht eine frischere Brise.',
      th: 'กรมอุตุฯ ฝั่งตะวันออก (1 ม.ค. 2027): วันขึ้นปีใหม่แดดสวย 33/24 °C ฝนเพียง 5% คลื่นต่ำกว่า 1 ม. เหมาะข้ามเรือแหลมบาลีฮายไปเกาะล้าน ก่อนลมเย็นพัดมาวันที่ 2 ม.ค.',
      en: 'TMD Eastern Seaboard (1 Jan 2027): bright, warm holiday at 33 °C / 24 °C, dry skies (5% rain), and calm sub-1 m seas between Bali Hai Pier and Koh Larn before a fresher breeze arrives Jan 2.',
      ru: 'TMD Восточное побережье (01.01.2027): тёплый солнечный день 33/24 °C, сухо (5 % дождя), волны ниже 1 м у пирса Бали Хай и Ко Лана.',
      zh: '东海岸气象局（2027年1月1日）：晴暖假日33/24 °C、降雨5%，巴厘海码头至格兰岛海浪不足1米，1月2日起微风转凉。',
      fr: 'TMD Côte Est (1er janv. 2027) : journée radieuse à 33/24 °C, air sec (5 % pluie) et mer calme (<1 m) vers Koh Larn avant une brise plus fraîche le 2 janv.',
      es: 'TMD Costa Este (1 ene. 2027): festivo soleado de 33/24 °C, tiempo seco (5 % lluvia) y mar bajo 1 m hacia Koh Larn.',
      it: 'TMD Costa Orientale (1° gen. 2027): Capodanno luminoso a 33/24 °C, asciutto (5 % pioggia) e mare sotto 1 m verso Koh Larn.',
    },
    defaultSafetyTip: {
      de: 'An den Piers nach Koh Larn die Sicherheitskorridore beachten und im Neujahrsverkehr um Beach Road gelassen fahren.',
      th: 'ปฏิบัติตามแนวทางความปลอดภัยที่ท่าเรือเกาะล้านและขับขี่ด้วยความระมัดระวังตลอดเทศกาลปีใหม่',
      en: 'Follow safety marshals at Bali Hai & Koh Larn piers and drive defensively during Seven Dangerous Days checkpoints.',
      ru: 'Соблюдайте правила посадки на пирсе Бали Хай и будьте внимательны на дорогах в праздничные дни.',
      zh: '在巴厘海及格兰岛码头听从安全引导，假期道路严守交规切勿酒驾。',
      fr: 'Suivez les consignes aux embarcadères de Koh Larn et restez vigilant sur la route en ce jour férié.',
      es: 'Siga las indicaciones en los muelles hacia Koh Larn y conduzca con prudencia durante los controles festivos.',
      it: 'Seguite le indicazioni ai moli per Koh Larn e guidate con prudenza durante i controlli di Capodanno.',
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
    defaultSeverity: 'advisory',
    defaultTempC: 31,
    defaultCloudPct: 38,
    defaultRainPct: 20,
    defaultRainMm: 0.4,
    defaultWindKmh: 16,
    defaultGustKmh: 28,
    defaultWaveM: 1.4,
    defaultAlertTitle: {
      de: 'Vorsicht auf tiefen Straßen (Bo Phut) · ab 02.01. wieder Monsunschauer (55 %)',
      th: 'ระวังถนนน้ำขังย่านบ่อผุด · 2–3 ม.ค. ฝนลมมรสุมกลับมาเพิ่ม (55%)',
      en: 'Motorist Caution After Bo Phut Flooding · Scattered Rain Returning Jan 2–3 (55%)',
      ru: 'Осторожность на дорогах Бопхута · 2–3 января возвращение ливней (55 %)',
      zh: '波普区低洼路段防滑提示 · 1月2–3日阵雨回归（55%）',
      fr: 'Prudence sur les routes basses (Bo Phut) · retour des averses les 2–3 janv. (55 %)',
      es: 'Precaución en vías bajas (Bo Phut) · chubascos de vuelta los 2–3 ene. (55 %)',
      it: 'Prudenza sulle strade basse (Bo Phut) · rovesci di ritorno il 2–3 gen. (55 %)',
    },
    defaultAlertDetail: {
      de: 'TMD Südostküste (01.01.2027): Heiteres Neujahr bei 31 °C / 24 °C (20 % Regen), nach jüngster lokaler Überflutung in Bo Phut ist Vorsicht auf tiefen Abschnitten ratsam. Ab 2.–3. Januar bringt der Nordostmonsun neue Schauer (50–55 %).',
      th: 'กรมอุตุฯ ภาคใต้ฝั่งตะวันออก (1 ม.ค. 2027): วันปีใหม่แดดสลับเมฆ 31/24 °C (ฝน 20%) แนะระวังถนนที่ลุ่มย่านบ่อผุด โดยวันที่ 2–3 ม.ค. มรสุมตะวันออกเฉียงเหนือจะพัดฝนกระจายเพิ่มขึ้น (50–55%)',
      en: 'TMD Gulf Coast (1 Jan 2027): partly cloudy New Year at 31 °C / 24 °C (20% rain); motorists stay alert on low-lying Bo Phut stretches as strengthening NE winds bring scattered showers (50–55%) Jan 2–3.',
      ru: 'TMD Юго-Восток (01.01.2027): переменно 31/24 °C (дождь 20 %), осторожность на низинных дорогах Бопхута; 2–3 января усиление ливней (50–55 %).',
      zh: '泰国湾气象局（2027年1月1日）：元旦多云间晴31/24 °C（降雨20%），波普区低洼路段注意防滑；1月2–3日东北季风再迎50–55%阵雨。',
      fr: 'TMD Golfe (1er janv. 2027) : éclaircies par 31/24 °C (20 % pluie), vigilance sur les axes bas de Bo Phut avant le retour d’averses (50–55 %) les 2–3 janvier.',
      es: 'TMD Golfo (1 ene. 2027): claros con 31/24 °C (20 % lluvia) y precaución en tramos bajos de Bo Phut antes de nuevas lluvias (50–55 %) los días 2–3.',
      it: 'TMD Golfo (1° gen. 2027): schiarite a 31/24 °C (20 % pioggia), prudenza nei tratti bassi di Bo Phut prima di nuovi rovesci (50–55 %) il 2–3 gennaio.',
    },
    defaultSafetyTip: {
      de: 'Mit dem Roller tiefe Pfützen in Bo Phut meiden und Fähr-Updates rund um die Januar-Piermodernisierung im Blick behalten.',
      th: 'หลีกเลี่ยงจุดน้ำท่วมขังย่านบ่อผุดและตรวจสอบตารางเรือช่วงเตรียมปรับปรุงท่าเรือเดือนมกราคม',
      en: 'Avoid standing water on low-lying Bo Phut roads and check ferry advisories ahead of January pier upgrades.',
      ru: 'Объезжайте подтопленные участки в Бопхуте и уточняйте расписание паромов перед январским ремонтом пирсов.',
      zh: '骑行避开波普积水路段，并留意一月码头升级改造期间的渡轮时刻通知。',
      fr: 'Évitez les zones inondables à Bo Phut en scooter et vérifiez les horaires de ferries avant les travaux de janvier.',
      es: 'Evite charcos profundos en Bo Phut en moto y revise avisos de ferris ante las mejoras de muelles en enero.',
      it: 'Evitate ristagni d’acqua a Bo Phut in scooter e verificate gli orari dei traghetti per i lavori di gennaio ai moli.',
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
    defaultCloudPct: 16,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 13,
    defaultGustKmh: 22,
    defaultWaveM: 0.8,
    defaultAlertTitle: {
      de: 'Sonniges Neujahr (31°/23°C) · Fähr-Puffer für Rückreisewelle ab 02.01. einplanen',
      th: 'วันปีใหม่แดดสวย (31°/23°C) · เผื่อเวลาคิวเฟอร์รี่รับคลื่นเดินทางกลับ 2–4 ม.ค.',
      en: 'Sunny New Year (31°/23°C) · Allow Ferry Buffer Ahead of Jan 2–4 Return Rush',
      ru: 'Солнечное 1 января (31°/23°C) · закладывайте запас на паромы 2–4 января',
      zh: '晴朗元旦（31°/23°C）· 1月2–4日返程高峰请预留渡轮候船时间',
      fr: '1er janvier ensoleillé (31°/23°C) · prévoyez une marge aux ferries dès le 2 janv.',
      es: 'Año Nuevo soleado (31°/23°C) · prevea margen en ferris para el retorno del 2–4 ene.',
      it: 'Capodanno soleggiato (31°/23°C) · prevedete margine ai traghetti per i rientri 2–4 gen.',
    },
    defaultAlertDetail: {
      de: 'TMD & Hafenamt Trat (01.01.2027): Sonnige 31 °C / 23 °C (5 % Regen) und ruhige Westbuchten; auf offenen Überfahrten nach Koh Kood zeitweise frische Böen. Nach den 1,5-km-Warteschlangen laufen die Fähren im Dauerpendel.',
      th: 'กรมอุตุฯ และเจ้าท่าตราด (1 ม.ค. 2027): แดดดี 31/23 °C ฝน 5% อ่าวฝั่งตะวันตกสงบ ส่วนร่องน้ำไปเกาะกูดมีลมแรงเป็นช่วงๆ เรือเฟอร์รี่ยังเดินเรือต่อเนื่องเพื่อระบายรถ',
      en: 'TMD & Trat Marine Office (1 Jan 2027): sunny 31 °C / 23 °C (5% rain) with calm west bays and brisker outer patches toward Koh Kood; continuous ferry rotations manage heavy holiday queues.',
      ru: 'TMD и порт Трата (01.01.2027): солнечно 31/23 °C, тихие бухты и порывы ветра у Ко Куда; паромы работают в усиленном режиме после 1,5-км пробок.',
      zh: '达叻气象与港务局（2027年1月1日）：晴朗31/23 °C、西岸平静，外海赴狗骨岛偶有阵风；渡轮持续加密班次应对高峰车流。',
      fr: 'TMD & Port de Trat (1er janv. 2027) : soleil 31/23 °C, baies ouest calmes et rafales vers Koh Kood ; rotations continues des ferries après les files de 1,5 km.',
      es: 'TMD y Capitanía de Trat (1 ene. 2027): sol de 31/23 °C, bahías tranquilas y rachas hacia Koh Kood; rotaciones continuas de ferris tras las colas de 1,5 km.',
      it: 'TMD e Capitaneria di Trat (1° gen. 2027): sole 31/23 °C, baie calme e raffiche verso Koh Kood; rotazioni continue dei traghetti dopo le code di 1,5 km.',
    },
    defaultSafetyTip: {
      de: 'Schwimmwestenpflicht auf Katamaranen nach Koh Kood/Koh Mak beachten und am Pier nicht drängeln – die Polizei schickt Drängler ans Ende.',
      th: 'สวมเสื้อชูชีพตลอดการเดินทางไปเกาะกูด–เกาะหมาก และต่อแถวท่าเรืออย่างเคร่งครัด ตำรวจไม่ให้แซงคิว',
      en: 'Keep lifejackets fastened on Koh Kood/Koh Mak catamarans and respect pier lanes — Trat police strictly turn back queue-jumpers.',
      ru: 'Надевайте спасжилеты на катерах к Ко Куду и не объезжайте очередь у пирса — полиция Трата строго возвращает нарушителей.',
      zh: '乘船前往狗骨岛与玛岛务必穿妥救生衣，严禁码头插队以免被警方退回队尾。',
      fr: 'Gardez votre gilet sur les catamarans de Koh Kood et respectez la file aux quais sous contrôle strict de la police.',
      es: 'Lleve puesto el chaleco en los catamaranes a Koh Kood y respete las filas en el muelle bajo estricto control policial.',
      it: 'Indossate il giubbotto sui catamarani per Koh Kood e rispettate le file ai moli sotto rigido controllo della polizia.',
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
    defaultCloudPct: 22,
    defaultRainPct: 15,
    defaultRainMm: 0,
    defaultWindKmh: 11,
    defaultGustKmh: 20,
    defaultWaveM: 0.9,
    defaultAlertTitle: {
      de: 'Sonniges Neujahr (33°/25°C) · ruhige Andamanensee · ab 02.01. mehr Wolken',
      th: 'วันปีใหม่แดดสวย (33°/25°C) · ทะเลอันดามันสงบ · 2 ม.ค. เมฆเพิ่มขึ้น',
      en: 'Sunny New Year’s Day (33°/25°C) · Calm Andaman Seas · Passing Clouds Jan 2',
      ru: 'Солнечное 1 января (33°/25°C) · спокойное море · со 2.01 чуть больше облаков',
      zh: '晴朗元旦（33°/25°C）· 安达曼海平稳 · 1月2日云量略增',
      fr: '1er janvier radieux (33°/25°C) · mer d’Andaman calme · plus nuageux le 2 janv.',
      es: 'Año Nuevo soleado (33°/25°C) · mar de Andamán calma · más nubes el 2 ene.',
      it: 'Capodanno sereno (33°/25°C) · mare delle Andamane calmo · più nubi dal 2 gen.',
    },
    defaultAlertDetail: {
      de: 'TMD Phuket (01.01.2027): Meist sonniger, klarer Feiertag bei 33 °C / 25 °C (15 % Regen) und ruhiger Andamanensee unter 1 m. Am 2. und 3. Januar vereinzelte kurze Schauer (30–35 %).',
      th: 'กรมอุตุฯ ภูเก็ต (1 ม.ค. 2027): แดดสวยฟ้าใสเป็นส่วนใหญ่ 33/25 °C โอกาสฝนเพียง 15% คลื่นอันดามันสงบต่ำกว่า 1 ม. วันที่ 2–3 ม.ค. มีเมฆและฝนสั้นๆ 30–35%',
      en: 'TMD Phuket (1 Jan 2027): mostly sunny, clear New Year’s Day at 33 °C / 25 °C (15% rain) and smooth sub-1 m Andaman seas; brief showers (30–35%) possible Jan 2–3.',
      ru: 'TMD Пхукет (01.01.2027): преимущественно солнечно 33/25 °C (дождь 15 %) и море спокойнее 1 м; 2–3 января возможны краткие дожди (30–35 %).',
      zh: '普吉气象局（2027年1月1日）：元旦晴朗通透33/25 °C（降雨15%）、安达曼海浪不足1米；1月2–3日偶有30–35%短时阵雨。',
      fr: 'TMD Phuket (1er janv. 2027) : beau soleil à 33/25 °C (15 % pluie) et mer calme sous 1 m ; brèves averses (30–35 %) les 2–3 janvier.',
      es: 'TMD Phuket (1 ene. 2027): sol claro de 33/25 °C (15 % lluvia) y mar tranquilo (<1 m); chubascos breves (30–35 %) los días 2–3.',
      it: 'TMD Phuket (1° gen. 2027): sole prevalente a 33/25 °C (15 % pioggia) e mare calmo sotto 1 m; brevi rovesci (30–35 %) il 2–3 gennaio.',
    },
    defaultSafetyTip: {
      de: 'Strikten Abstand zu privater Strand-Pyrotechnik halten und für Transfers zum stark frequentierten Flughafen Phuket frühzeitig aufbrechen.',
      th: 'หลีกเลี่ยงพลุและดอกไม้ไฟส่วนตัวบนชายหาด และเผื่อเวลาเดินทางไปสนามบินภูเก็ตที่ผู้โดยสารหนาแน่น',
      en: 'Steer well clear of unofficial beach fireworks and leave early for busy holiday departures at Phuket International Airport.',
      ru: 'Держитесь подальше от нелегальных фейерверков на пляжах и выезжайте заранее в загруженный аэропорт Пхукета.',
      zh: '远离海滩私放烟花，并提前出发前往客流高峰期的普吉国际机场。',
      fr: 'Restez loin des feux d’artifice privés sur les plages et partez tôt pour l’aéroport très fréquenté de Phuket.',
      es: 'Manténgase lejos de pirotecnia informal en playas y salga con antelación hacia el concurrido aeropuerto de Phuket.',
      it: 'Tenetevi lontani da fuochi d’artificio improvvisati in spiaggia e partite in anticipo per l’aeroporto di Phuket.',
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
    defaultCloudPct: 12,
    defaultRainPct: 5,
    defaultRainMm: 0,
    defaultWindKmh: 8,
    defaultGustKmh: 16,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'TMD-Kältehinweis: Frisches Neujahr (31°/16°C) · ab 02.01. weitere −2 bis −4 °C',
      th: 'ประกาศกรมอุตุฯ: เช้าปีใหม่เย็น 16 °C (กลางวัน 31 °C) · 2–5 ม.ค. ลดอีก 2–4 °C',
      en: 'TMD Cold Advisory: Crisp New Year (31°/16°C) · Dropping Another 2–4 °C Jan 2–5',
      ru: 'Сводка TMD: свежее 1 января (31°/16°C) · 2–5 января похолодание на 2–4 °C',
      zh: '气象局降温提示：元旦清凉（31°/16°C）· 1月2–5日再降2–4 °C',
      fr: 'Avis TMD : 1er janv. frais (31°/16°C) · baisse de 2–4 °C du 2 au 5 janv.',
      es: 'Aviso TMD: Año Nuevo fresco (31°/16°C) · descenso de 2–4 °C del 2 al 5 ene.',
      it: 'Avviso TMD: Capodanno fresco (31°/16°C) · calo di 2–4 °C dal 2 al 5 gen.',
    },
    defaultAlertDetail: {
      de: 'TMD Nordthailand (01.01.2027): Kühler Neujahrsmorgen (16 °C im Tal, winterlich auf dem Doi Inthanon) und sonnige 31 °C. Vom 2. bis 5. Januar drückt ein kräftiger Kälteschub die Temperaturen im Norden um weitere 2–4 °C.',
      th: 'กรมอุตุฯ ภาคเหนือ (1 ม.ค. 2027): เช้าวันปีใหม่เย็นสดชื่น 16 °C (ยอดดอยอินทนนท์หนาวจัด) กลางวัน 31 °C แต่วันที่ 2–5 ม.ค. ลมหนาวระลอกใหม่จะทำให้อุณหภูมิลดลงอีก 2–4 °C',
      en: 'TMD North (1 Jan 2027): crisp 16 °C valley morning (chilly on Doi Inthanon) and sunny 31 °C holiday, followed Jan 2–5 by brisker winds and a 2–4 °C drop.',
      ru: 'TMD Север (01.01.2027): свежее утро 16 °C в долине (холоднее на Дой Интаноне) и 31 °C днём; 2–5 января похолодание ещё на 2–4 °C.',
      zh: '泰北气象局（2027年1月1日）：元旦清晨清迈山谷16 °C（因他农山顶更冷）、午后晴暖31 °C；1月2–5日冷锋过境再降2–4 °C。',
      fr: 'TMD Nord (1er janv. 2027) : matinée fraîche à 16 °C (vive sur Doi Inthanon) et 31 °C au soleil, avant une nouvelle baisse de 2–4 °C du 2 au 5 janvier.',
      es: 'TMD Norte (1 ene. 2027): mañana fresca de 16 °C (fría en Doi Inthanon) y tarde soleada de 31 °C, seguida por una caída de 2–4 °C del 2 al 5 de enero.',
      it: 'TMD Nord (1° gen. 2027): mattino fresco a 16 °C (rigido su Doi Inthanon) e 31 °C al sole, prima di un calo di 2–4 °C dal 2 al 5 gennaio.',
    },
    defaultSafetyTip: {
      de: 'Für Sonnenaufgangs-Touren zum Doi Inthanon warme Winterkleidung einpacken und auf nebligen Bergkurven langsam fahren.',
      th: 'เตรียมเสื้อกันหนาวสำหรับชมพระอาทิตย์ขึ้นบนดอยอินทนนท์และขับขี่ระวังหมอกบนทางขึ้นเขา',
      en: 'Pack genuine winter layers for Doi Inthanon sunrise trips and take extra care on misty mountain bends.',
      ru: 'Берите тёплые куртки на рассвет на Дой Интанон и снижайте скорость на туманных горных серпантинах.',
      zh: '前往因他农山观日出请穿戴厚冬装，山路晨雾路段谨慎慢行。',
      fr: 'Prévoyez des vêtements bien chauds pour le lever du soleil au Doi Inthanon et ralentissez dans le brouillard.',
      es: 'Lleve abrigo de invierno para el amanecer en Doi Inthanon y conduzca despacio en curvas con niebla.',
      it: 'Portate abiti invernali per l’alba sul Doi Inthanon e guidate con cautela nei tornanti con foschia.',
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
    defaultTempC: 32,
    defaultCloudPct: 10,
    defaultRainPct: 0,
    defaultRainMm: 0,
    defaultWindKmh: 12,
    defaultGustKmh: 22,
    defaultWaveM: null,
    defaultAlertTitle: {
      de: 'Isaan zuerst im Kälteschub: Heute 32°/17°C · ab 02.01. Sturz um 2–4 °C (nachts 12 °C)',
      th: 'อีสานรับลมหนาวก่อนใคร: วันนี้ 32°/17°C · 2–5 ม.ค. ลดฮวบ 2–4 °C (กลางคืน 12 °C)',
      en: 'Isaan First to Feel Cold Surge: 32°/17°C Today · Dropping 2–4 °C Jan 2–5 (~12 °C Nights)',
      ru: 'Исан первым примет холод: сегодня 32°/17°C · 2–5 января −2…−4 °C (ночью 12 °C)',
      zh: '伊桑率先迎冷空气：今日32°/17°C · 1月2–5日骤降2–4 °C（夜间12 °C）',
      fr: 'L’Isaan en première ligne : 32°/17°C aujourd’hui · chute de 2–4 °C dès le 2 janv.',
      es: 'Isaan primero en el frente frío: 32°/17°C hoy · bajón de 2–4 °C del 2 al 5 ene.',
      it: 'Isaan in prima linea sul freddo: 32°/17°C oggi · calo di 2–4 °C dal 2 al 5 gen.',
    },
    defaultAlertDetail: {
      de: 'TMD Nordosten (01.01.2027): Luftig-sonniger Neujahrstag (Korat 32/17 °C, Khon Kaen 31/16 °C, 0 % Regen). Ab morgen (2.–5. Januar) fegt ein frisches Hoch mit Wind und −2 bis −4 °C zuerst über den Isaan (nachts 12–13 °C, auf dem Phu Kradueng einstellig).',
      th: 'กรมอุตุฯ ภาคอีสาน (1 ม.ค. 2027): วันปีใหม่แดดดีมีลมโชย (โคราช 32/17 °C ขอนแก่น 31/16 °C) ตั้งแต่วันที่ 2–5 ม.ค. มวลอากาศเย็นแผ่ถึงอีสานก่อนใคร ทำให้อุณหภูมิลด 2–4 °C (กลางคืน 12–13 °C ยอดภูเลขตัวเดียว)',
      en: 'TMD Northeast (1 Jan 2027): breezy sunny New Year (Korat 32/17 °C, Khon Kaen 31/16 °C, 0% rain), then first to feel China’s Jan 2–5 cold surge (−2 to −4 °C, 12–13 °C in towns and single digits on Phu Kradueng).',
      ru: 'TMD Северо-Восток (01.01.2027): солнечное 1 января (Корат 32/17 °C, Кхонкэн 31/16 °C), но уже 2–5 января Исан первым примет похолодание на 2–4 °C (до 12–13 °C в городах).',
      zh: '东北部气象局（2027年1月1日）：元旦晴朗微风（呵叻32/17 °C、孔敬31/16 °C），1月2–5日强冷空气率先席卷伊桑，降温2–4 °C（城镇夜间12–13 °C、浦卡东个位数）。',
      fr: 'TMD Nord-Est (1er janv. 2027) : journée ensoleillée et ventilée (Korat 32/17 °C), puis l’Isaan encaisse le premier la baisse de 2–4 °C du 2 au 5 janvier (12–13 °C la nuit).',
      es: 'TMD Noreste (1 ene. 2027): Año Nuevo soleado y con brisa (Korat 32/17 °C), antes de recibir primero el descenso de 2–4 °C del 2 al 5 de enero (12–13 °C nocturnos).',
      it: 'TMD Nord-Est (1° gen. 2027): Capodanno soleggiato e ventilato (Korat 32/17 °C), poi primo a ricevere il calo di 2–4 °C dal 2 al 5 gennaio (12–13 °C di notte).',
    },
    defaultSafetyTip: {
      de: 'Die mautfreie M6 (24/7) für entspannte Rückreisen Richtung Bangkok nutzen und warme Jacken für den plötzlichen Kälteeinbruch ab 2. Januar bereithalten.',
      th: 'ใช้มอเตอร์เวย์ M6 ฟรีตลอด 24 ชม. เพื่อเลี่ยงรถติดช่วงขากลับ และเตรียมเสื้อกันหนาวรับลมหนาววันที่ 2 ม.ค.',
      en: 'Use the 24/7 toll-free M6 motorway for smoother Bangkok return drives and pack warm jackets for Jan 2’s sudden chill.',
      ru: 'Используйте бесплатную трассу M6 (24/7) для возвращения в Бангкок и держите тёплую куртку наготове ко 2 января.',
      zh: '返程曼谷可善用全天候免费的M6高速，并为1月2日突袭冷空气备好保暖外套。',
      fr: 'Profitez de l’autoroute M6 gratuite 24h/24 pour le retour vers Bangkok et gardez un manteau pour le 2 janvier.',
      es: 'Aproveche la autopista M6 gratuita 24/7 para el regreso a Bangkok y tenga abrigo listo para el frío del 2 de enero.',
      it: 'Sfruttate l’autostrada M6 gratuita 24/7 per i rientri verso Bangkok e tenete capi caldi pronti per il 2 gennaio.',
    },
  },
];

export const WEATHER_SATELLITE_LABELS: Record<LangCode, WeatherSatelliteUiLabels> = {
  de: {
    sectionKicker: 'Satellit & Unwetterwarnungen',
    sectionTitle: 'Interaktives Wolkenbild & Warnlage (7 Regionen)',
    sourceEditorialLabel: 'TMD-Wetterbericht · Stand 01.01.2027',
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
    sourceEditorialLabel: 'รายงานกรมอุตุฯ · 1 ม.ค. 2570',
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
    sourceEditorialLabel: 'TMD Weather Bulletin · 1 Jan 2027',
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
    sourceEditorialLabel: 'Сводка TMD · 01.01.2027',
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
    sourceEditorialLabel: '泰国气象局通报 · 2027年1月1日',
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
    sourceEditorialLabel: 'Bulletin météo TMD · 1er janv. 2027',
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
    sourceEditorialLabel: 'Boletín TMD · 1 ene. 2027',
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
    sourceEditorialLabel: 'Bollettino TMD · 1 gen. 2027',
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
