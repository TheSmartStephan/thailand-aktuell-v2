import type { LangCode, RubricId } from '../data/types';

export type AirQualityRegionId =
  | 'bangkok'
  | 'pattaya'
  | 'koh-samui'
  | 'koh-chang'
  | 'phuket'
  | 'chiang-mai'
  | 'isaan'
  | 'hua-hin';

export type Pm25Tier = 'good' | 'moderate' | 'sensitive' | 'unhealthy' | 'very-unhealthy';

export type UvTier = 'low' | 'moderate' | 'high' | 'very-high' | 'extreme';

export interface AirQualityRegionReading {
  id: AirQualityRegionId;
  rubricId: RubricId | null;
  lat: number;
  lon: number;
  pm25: number;
  pm10: number;
  usAqi: number;
  uvIndex: number;
}

export interface AirQualityNationalSummary {
  hotspotRegion: AirQualityRegionReading;
  cleanestRegion: AirQualityRegionReading;
  peakUvRegion: AirQualityRegionReading;
  elevatedCount: number;
  totalRegions: number;
}

export interface AirQualityUiLabels {
  kicker: string;
  heading: string;
  subtitle: string;
  sourceEditorialBadge: string;
  sourceLiveBadge: string;
  refreshButtonLabel: string;
  refreshingLabel: string;
  refreshErrorLabel: string;
  hotspotLabel: string;
  cleanestLabel: string;
  peakUvLabel: string;
  elevatedSummaryLabel: (elevated: number, total: number) => string;
  pm25Label: string;
  aqiLabel: string;
  uvLabel: string;
  pm25Unit: string;
  jumpToRubricLabel: string;
  advisoryPrefix: string;
  advisoryGood: string;
  advisoryModerate: string;
  advisorySensitive: string;
  advisoryUnhealthy: string;
  uvAdvisoryHigh: string;
  uvAdvisoryExtreme: string;
  expandAllLabel: string;
  collapseLabel: string;
  regionNames: Record<AirQualityRegionId, string>;
  pm25Tiers: Record<Pm25Tier, string>;
  uvTiers: Record<UvTier, string>;
}

export const AIR_QUALITY_REGION_ORDER: readonly AirQualityRegionId[] = [
  'bangkok',
  'pattaya',
  'koh-samui',
  'koh-chang',
  'phuket',
  'chiang-mai',
  'isaan',
  'hua-hin',
] as const;

/**
 * Verified baseline PM2.5, PM10, US AQI, and midday UV Index for Issue Nr. 21 (2 Jan 2027),
 * reflecting brisk northeast cold-front winds clearing urban haze across Upper Thailand while
 * keeping Koh Samui rain-washed and clean. Upgrades on demand via Open-Meteo Air Quality API.
 */
export const DEFAULT_AIR_QUALITY_READINGS: readonly AirQualityRegionReading[] = [
  { id: 'bangkok', rubricId: 'bangkok', lat: 13.7563, lon: 100.5018, pm25: 34, pm10: 51, usAqi: 97, uvIndex: 8 },
  { id: 'chiang-mai', rubricId: 'chiang-mai', lat: 18.7883, lon: 98.9853, pm25: 29, pm10: 43, usAqi: 87, uvIndex: 6 },
  { id: 'isaan', rubricId: 'isaan', lat: 14.9799, lon: 102.0978, pm25: 26, pm10: 39, usAqi: 80, uvIndex: 7 },
  { id: 'pattaya', rubricId: 'pattaya', lat: 12.9236, lon: 100.8825, pm25: 24, pm10: 36, usAqi: 76, uvIndex: 8 },
  { id: 'hua-hin', rubricId: null, lat: 12.5684, lon: 99.9577, pm25: 22, pm10: 33, usAqi: 72, uvIndex: 8 },
  { id: 'koh-chang', rubricId: 'koh-chang', lat: 12.0469, lon: 102.3338, pm25: 19, pm10: 29, usAqi: 66, uvIndex: 9 },
  { id: 'phuket', rubricId: 'phuket', lat: 7.8804, lon: 98.3923, pm25: 15, pm10: 23, usAqi: 57, uvIndex: 9 },
  { id: 'koh-samui', rubricId: 'koh-samui', lat: 9.512, lon: 99.9985, pm25: 12, pm10: 19, usAqi: 50, uvIndex: 5 },
] as const;

export const AIR_QUALITY_UI_LABELS: Record<LangCode, AirQualityUiLabels> = {
  de: {
    kicker: 'Luftqualität & UV-Index',
    heading: 'PM2.5-Feinstaub, AQI & UV-Belastung',
    subtitle: 'Alle 8 Regionen im Überblick — Redaktionsstand mit optionalem Live-Abruf (Open-Meteo)',
    sourceEditorialBadge: 'Redaktionsstand · 02.01.2027',
    sourceLiveBadge: 'Live · Open-Meteo',
    refreshButtonLabel: 'Live-Werte laden',
    refreshingLabel: 'Lade Live-Werte…',
    refreshErrorLabel: 'Live-Abruf nicht erreichbar — Redaktionsstand aktiv.',
    hotspotLabel: 'Spitzenwert',
    cleanestLabel: 'Sauberste Luft',
    peakUvLabel: 'Max. UV',
    elevatedSummaryLabel: (elevated, total) => `${elevated}/${total} Regionen erhöht`,
    pm25Label: 'PM2.5',
    aqiLabel: 'US AQI',
    uvLabel: 'UV-Index',
    pm25Unit: 'µg/m³',
    jumpToRubricLabel: 'Zur Rubrik',
    advisoryPrefix: 'Tageshinweis',
    advisoryGood: 'Gute Luftqualität landesweit — ideal für Sport und Aktivitäten im Freien.',
    advisoryModerate: 'Überwiegend moderate Werte — empfindliche Personen sollten längere Belastungen an Hauptstraßen meiden.',
    advisorySensitive: 'Erhöhter PM2.5-Feinstaub in Ballungsräumen — empfindlichen Gruppen wird im Freien eine N95/FFP2-Maske empfohlen.',
    advisoryUnhealthy: 'Hohe Feinstaubbelastung — Outdoor-Sport reduzieren, Fenster schließen und Luftreiniger nutzen.',
    uvAdvisoryHigh: 'Mittags (11–15 Uhr) LSF 30+ und Kopfbedeckung einplanen.',
    uvAdvisoryExtreme: 'Starke tropische UV-Strahlung: LSF 50+, Sonnenbrille und Schatten zwischen 11 und 15 Uhr.',
    expandAllLabel: 'Alle 8 Regionen',
    collapseLabel: 'Einklappen',
    regionNames: {
      bangkok: 'Bangkok',
      pattaya: 'Pattaya',
      'koh-samui': 'Koh Samui',
      'koh-chang': 'Koh Chang',
      phuket: 'Phuket',
      'chiang-mai': 'Chiang Mai',
      isaan: 'Isaan (Korat)',
      'hua-hin': 'Hua Hin',
    },
    pm25Tiers: {
      good: 'Gut',
      moderate: 'Moderat',
      sensitive: 'Erhöht',
      unhealthy: 'Ungesund',
      'very-unhealthy': 'Sehr ungesund',
    },
    uvTiers: {
      low: 'Niedrig',
      moderate: 'Mäßig',
      high: 'Hoch',
      'very-high': 'Sehr hoch',
      extreme: 'Extrem',
    },
  },
  th: {
    kicker: 'คุณภาพอากาศและดัชนี UV',
    heading: 'ค่าฝุ่น PM2.5, AQI และรังสี UV',
    subtitle: 'ครบทั้ง 8 ภูมิภาค — ข้อมูลประจำฉบับพร้อมปุ่มอัปเดตสด (Open-Meteo)',
    sourceEditorialBadge: 'ข้อมูลฉบับนี้ · 2 ม.ค. 2570',
    sourceLiveBadge: 'สด · Open-Meteo',
    refreshButtonLabel: 'อัปเดตค่าสด',
    refreshingLabel: 'กำลังโหลดค่าสด…',
    refreshErrorLabel: 'เชื่อมต่อข้อมูลสดไม่ได้ — แสดงค่าประจำฉบับ',
    hotspotLabel: 'สูงสุด',
    cleanestLabel: 'อากาศดีที่สุด',
    peakUvLabel: 'UV สูงสุด',
    elevatedSummaryLabel: (elevated, total) => `${elevated}/${total} พื้นที่ค่าฝุ่นเริ่มสูง`,
    pm25Label: 'PM2.5',
    aqiLabel: 'US AQI',
    uvLabel: 'ดัชนี UV',
    pm25Unit: 'µg/m³',
    jumpToRubricLabel: 'ไปที่หมวดข่าว',
    advisoryPrefix: 'คำแนะนำวันนี้',
    advisoryGood: 'คุณภาพอากาศดีทั่วประเทศ เหมาะแก่การออกกำลังกายกลางแจ้ง',
    advisoryModerate: 'คุณภาพอากาศปานกลาง กลุ่มเสี่ยงควรเลี่ยงพื้นที่จราจรหนาแน่น',
    advisorySensitive: 'ค่าฝุ่น PM2.5 เริ่มกระทบสุขภาพในเมืองใหญ่ แนะนำหน้ากาก N95 เมื่ออยู่กลางแจ้ง',
    advisoryUnhealthy: 'ค่าฝุ่นสูง ลดกิจกรรมกลางแจ้ง ปิดหน้าต่างและเปิดเครื่องฟอกอากาศ',
    uvAdvisoryHigh: 'ช่วง 11:00–15:00 น. ควรทาครีมกันแดด SPF 30+ และสวมหมวก',
    uvAdvisoryExtreme: 'รังสี UV สูงมาก ควรใช้ SPF 50+ แว่นกันแดด และหลบแดดช่วงเที่ยง',
    expandAllLabel: 'ดูทั้ง 8 ภูมิภาค',
    collapseLabel: 'ย่อเก็บ',
    regionNames: {
      bangkok: 'กรุงเทพฯ',
      pattaya: 'พัทยา',
      'koh-samui': 'เกาะสมุย',
      'koh-chang': 'เกาะช้าง',
      phuket: 'ภูเก็ต',
      'chiang-mai': 'เชียงใหม่',
      isaan: 'อีสาน (โคราช)',
      'hua-hin': 'หัวหิน',
    },
    pm25Tiers: {
      good: 'ดีมาก',
      moderate: 'ปานกลาง',
      sensitive: 'เริ่มสูง',
      unhealthy: 'มีผลกระทบ',
      'very-unhealthy': 'อันตรายสูง',
    },
    uvTiers: {
      low: 'ต่ำ',
      moderate: 'ปานกลาง',
      high: 'สูง',
      'very-high': 'สูงมาก',
      extreme: 'จัดมาก',
    },
  },
  en: {
    kicker: 'Air Quality & UV Index',
    heading: 'PM2.5 Fine Dust, US AQI & UV Load',
    subtitle: 'All 8 Thai regions at a glance — editorial baseline with on-demand live refresh (Open-Meteo)',
    sourceEditorialBadge: 'Editorial · 2 Jan 2027',
    sourceLiveBadge: 'Live · Open-Meteo',
    refreshButtonLabel: 'Fetch live data',
    refreshingLabel: 'Fetching live data…',
    refreshErrorLabel: 'Live feed unreachable — showing editorial baseline.',
    hotspotLabel: 'Peak PM2.5',
    cleanestLabel: 'Cleanest air',
    peakUvLabel: 'Peak UV',
    elevatedSummaryLabel: (elevated, total) => `${elevated}/${total} regions elevated`,
    pm25Label: 'PM2.5',
    aqiLabel: 'US AQI',
    uvLabel: 'UV Index',
    pm25Unit: 'µg/m³',
    jumpToRubricLabel: 'Open section',
    advisoryPrefix: 'Daily guidance',
    advisoryGood: 'Good air quality nationwide — comfortable for outdoor exercise and travel.',
    advisoryModerate: 'Mostly moderate readings — sensitive travelers should limit prolonged roadside exposure.',
    advisorySensitive: 'Elevated PM2.5 in urban basins — sensitive groups should wear an N95/FFP2 mask outdoors.',
    advisoryUnhealthy: 'Unhealthy fine-dust levels — cut strenuous outdoor exercise and run indoor air purifiers.',
    uvAdvisoryHigh: 'Plan SPF 30+ sunscreen and shade during midday (11:00–15:00).',
    uvAdvisoryExtreme: 'Intense tropical UV: use SPF 50+, sunglasses, and shade between 11:00 and 15:00.',
    expandAllLabel: 'All 8 regions',
    collapseLabel: 'Collapse',
    regionNames: {
      bangkok: 'Bangkok',
      pattaya: 'Pattaya',
      'koh-samui': 'Koh Samui',
      'koh-chang': 'Koh Chang',
      phuket: 'Phuket',
      'chiang-mai': 'Chiang Mai',
      isaan: 'Isaan (Korat)',
      'hua-hin': 'Hua Hin',
    },
    pm25Tiers: {
      good: 'Good',
      moderate: 'Moderate',
      sensitive: 'Sensitive',
      unhealthy: 'Unhealthy',
      'very-unhealthy': 'Very Unhealthy',
    },
    uvTiers: {
      low: 'Low',
      moderate: 'Moderate',
      high: 'High',
      'very-high': 'Very High',
      extreme: 'Extreme',
    },
  },
  ru: {
    kicker: 'Качество воздуха и УФ-индекс',
    heading: 'Пыль PM2.5, AQI и УФ-нагрузка',
    subtitle: 'Все 8 регионов Таиланда — данные выпуска с обновлением в реальном времени (Open-Meteo)',
    sourceEditorialBadge: 'Выпуск · 02.01.2027',
    sourceLiveBadge: 'Онлайн · Open-Meteo',
    refreshButtonLabel: 'Обновить онлайн',
    refreshingLabel: 'Загрузка…',
    refreshErrorLabel: 'Онлайн-данные недоступны — показаны данные выпуска.',
    hotspotLabel: 'Максимум PM2.5',
    cleanestLabel: 'Чистейший воздух',
    peakUvLabel: 'Макс. УФ',
    elevatedSummaryLabel: (elevated, total) => `${elevated}/${total} рег. повыш.`,
    pm25Label: 'PM2.5',
    aqiLabel: 'US AQI',
    uvLabel: 'УФ-индекс',
    pm25Unit: 'мкг/м³',
    jumpToRubricLabel: 'К рубрике',
    advisoryPrefix: 'Рекомендация дня',
    advisoryGood: 'Хорошее качество воздуха по всей стране — комфортно для прогулок и спорта.',
    advisoryModerate: 'Преимущественно умеренный уровень — чувствительным людям стоит избегать оживлённых трасс.',
    advisorySensitive: 'Повышенный PM2.5 в мегаполисах — чувствительным группам рекомендуется маска N95/FFP2 на улице.',
    advisoryUnhealthy: 'Высокое загрязнение воздуха — сократите нагрузки на улице и включите очиститель воздуха.',
    uvAdvisoryHigh: 'С 11:00 до 15:00 используйте SPF 30+ и головной убор.',
    uvAdvisoryExtreme: 'Сильный тропический УФ: крем SPF 50+, очки и тень с 11:00 до 15:00.',
    expandAllLabel: 'Все 8 регионов',
    collapseLabel: 'Свернуть',
    regionNames: {
      bangkok: 'Бангкок',
      pattaya: 'Паттайя',
      'koh-samui': 'Самуи',
      'koh-chang': 'Ко Чанг',
      phuket: 'Пхукет',
      'chiang-mai': 'Чиангмай',
      isaan: 'Исан (Корат)',
      'hua-hin': 'Хуахин',
    },
    pm25Tiers: {
      good: 'Хорошо',
      moderate: 'Умеренно',
      sensitive: 'Повышен',
      unhealthy: 'Вредно',
      'very-unhealthy': 'Опасно',
    },
    uvTiers: {
      low: 'Низкий',
      moderate: 'Умеренный',
      high: 'Высокий',
      'very-high': 'Очень выс.',
      extreme: 'Экстрем.',
    },
  },
  zh: {
    kicker: '空气质量与紫外线指数',
    heading: 'PM2.5 细颗粒物、AQI 与紫外线',
    subtitle: '泰国 8 大地区一览 — 本期核实数据，支持按需实时刷新 (Open-Meteo)',
    sourceEditorialBadge: '本期数据 · 2027-01-02',
    sourceLiveBadge: '实时 · Open-Meteo',
    refreshButtonLabel: '刷新实时数据',
    refreshingLabel: '正在获取实时数据…',
    refreshErrorLabel: '实时接口暂不可用，继续显示本期核实数据。',
    hotspotLabel: '最高 PM2.5',
    cleanestLabel: '最佳空气',
    peakUvLabel: '最高 UV',
    elevatedSummaryLabel: (elevated, total) => `${elevated}/${total} 地区偏高`,
    pm25Label: 'PM2.5',
    aqiLabel: 'US AQI',
    uvLabel: '紫外线',
    pm25Unit: 'µg/m³',
    jumpToRubricLabel: '查看板块',
    advisoryPrefix: '今日提示',
    advisoryGood: '全国空气质量良好，适合户外运动与观光。',
    advisoryModerate: '整体空气中等，敏感人群建议减少在主干道长时间停留。',
    advisorySensitive: '部分城市 PM2.5 偏高，敏感人群外出建议佩戴 N95/KN95 口罩。',
    advisoryUnhealthy: '细颗粒物浓度较高，建议减少户外剧烈运动并开启空气净化器。',
    uvAdvisoryHigh: '11:00–15:00 请涂抹 SPF 30+ 防晒霜并佩戴遮阳帽。',
    uvAdvisoryExtreme: '热带紫外线极强：11:00–15:00 务必使用 SPF 50+ 防晒并尽量待在阴凉处。',
    expandAllLabel: '查看全部 8 区',
    collapseLabel: '收起',
    regionNames: {
      bangkok: '曼谷',
      pattaya: '芭堤雅',
      'koh-samui': '苏梅岛',
      'koh-chang': '象岛',
      phuket: '普吉岛',
      'chiang-mai': '清迈',
      isaan: '伊桑 (呵叻)',
      'hua-hin': '华欣',
    },
    pm25Tiers: {
      good: '优良',
      moderate: '中等',
      sensitive: '偏高',
      unhealthy: '不健康',
      'very-unhealthy': '重度污染',
    },
    uvTiers: {
      low: '低',
      moderate: '中等',
      high: '高',
      'very-high': '很高',
      extreme: '极强',
    },
  },
  fr: {
    kicker: 'Qualité de l’air & Indice UV',
    heading: 'PM2.5, AQI et exposition UV',
    subtitle: 'Les 8 régions de Thaïlande — relevé éditorial avec actualisation en direct (Open-Meteo)',
    sourceEditorialBadge: 'Édition · 02/01/2027',
    sourceLiveBadge: 'En direct · Open-Meteo',
    refreshButtonLabel: 'Actualiser en direct',
    refreshingLabel: 'Actualisation…',
    refreshErrorLabel: 'Flux en direct indisponible — données de l’édition affichées.',
    hotspotLabel: 'Pic PM2.5',
    cleanestLabel: 'Air le plus pur',
    peakUvLabel: 'UV max',
    elevatedSummaryLabel: (elevated, total) => `${elevated}/${total} régions élevées`,
    pm25Label: 'PM2.5',
    aqiLabel: 'US AQI',
    uvLabel: 'Indice UV',
    pm25Unit: 'µg/m³',
    jumpToRubricLabel: 'Voir la rubrique',
    advisoryPrefix: 'Conseil du jour',
    advisoryGood: 'Bonne qualité de l’air sur le royaume — idéale pour les sorties.',
    advisoryModerate: 'Niveaux modérés — les personnes sensibles éviteront les grands axes aux heures de pointe.',
    advisorySensitive: 'PM2.5 élevé en zone urbaine — masque FFP2/N95 conseillé à l’extérieur pour les publics sensibles.',
    advisoryUnhealthy: 'Pic de particules fines — limitez l’effort en extérieur et activez un purificateur.',
    uvAdvisoryHigh: 'Entre 11 h et 15 h, prévoyez une crème SPF 30+ et un chapeau.',
    uvAdvisoryExtreme: 'UV tropical intense : SPF 50+, lunettes et ombre recommandés entre 11 h et 15 h.',
    expandAllLabel: 'Les 8 régions',
    collapseLabel: 'Réduire',
    regionNames: {
      bangkok: 'Bangkok',
      pattaya: 'Pattaya',
      'koh-samui': 'Koh Samui',
      'koh-chang': 'Koh Chang',
      phuket: 'Phuket',
      'chiang-mai': 'Chiang Mai',
      isaan: 'Isaan (Korat)',
      'hua-hin': 'Hua Hin',
    },
    pm25Tiers: {
      good: 'Bon',
      moderate: 'Modéré',
      sensitive: 'Élevé',
      unhealthy: 'Malsain',
      'very-unhealthy': 'Très malsain',
    },
    uvTiers: {
      low: 'Faible',
      moderate: 'Modéré',
      high: 'Élevé',
      'very-high': 'Très élevé',
      extreme: 'Extrême',
    },
  },
  es: {
    kicker: 'Calidad del aire e Índice UV',
    heading: 'PM2.5, AQI y radiación UV',
    subtitle: 'Las 8 regiones de Tailandia — base editorial con actualización en vivo (Open-Meteo)',
    sourceEditorialBadge: 'Edición · 02/01/2027',
    sourceLiveBadge: 'En vivo · Open-Meteo',
    refreshButtonLabel: 'Actualizar en vivo',
    refreshingLabel: 'Cargando datos…',
    refreshErrorLabel: 'Sin conexión en vivo — se muestran los datos de la edición.',
    hotspotLabel: 'Pico PM2.5',
    cleanestLabel: 'Aire más limpio',
    peakUvLabel: 'UV máx.',
    elevatedSummaryLabel: (elevated, total) => `${elevated}/${total} regiones elevadas`,
    pm25Label: 'PM2.5',
    aqiLabel: 'US AQI',
    uvLabel: 'Índice UV',
    pm25Unit: 'µg/m³',
    jumpToRubricLabel: 'Ir a la sección',
    advisoryPrefix: 'Aviso diario',
    advisoryGood: 'Buena calidad del aire en el país — ideal para actividades al aire libre.',
    advisoryModerate: 'Niveles moderados — personas sensibles deben limitar la exposición en avenidas transitadas.',
    advisorySensitive: 'PM2.5 elevado en áreas urbanas — se recomienda mascarilla N95/FFP2 para grupos sensibles.',
    advisoryUnhealthy: 'Alta contaminación por partículas — reduzca el ejercicio exterior y use purificador.',
    uvAdvisoryHigh: 'De 11:00 a 15:00 aplique protector SPF 30+ y lleve sombrero.',
    uvAdvisoryExtreme: 'Radiación UV tropical intensa: SPF 50+, gafas de sol y sombra entre 11:00 y 15:00.',
    expandAllLabel: 'Las 8 regiones',
    collapseLabel: 'Contraer',
    regionNames: {
      bangkok: 'Bangkok',
      pattaya: 'Pattaya',
      'koh-samui': 'Koh Samui',
      'koh-chang': 'Koh Chang',
      phuket: 'Phuket',
      'chiang-mai': 'Chiang Mai',
      isaan: 'Isaan (Korat)',
      'hua-hin': 'Hua Hin',
    },
    pm25Tiers: {
      good: 'Bueno',
      moderate: 'Moderado',
      sensitive: 'Elevado',
      unhealthy: 'Insalubre',
      'very-unhealthy': 'Muy insalubre',
    },
    uvTiers: {
      low: 'Bajo',
      moderate: 'Moderado',
      high: 'Alto',
      'very-high': 'Muy alto',
      extreme: 'Extremo',
    },
  },
  it: {
    kicker: 'Qualità dell’aria e Indice UV',
    heading: 'PM2.5, AQI e radiazione UV',
    subtitle: 'Tutte le 8 regioni thailandesi — dati di edizione con aggiornamento live (Open-Meteo)',
    sourceEditorialBadge: 'Edizione · 02/01/2027',
    sourceLiveBadge: 'Live · Open-Meteo',
    refreshButtonLabel: 'Aggiorna live',
    refreshingLabel: 'Caricamento live…',
    refreshErrorLabel: 'Feed live non raggiungibile — attivi i dati dell’edizione.',
    hotspotLabel: 'Picco PM2.5',
    cleanestLabel: 'Aria più pulita',
    peakUvLabel: 'UV max',
    elevatedSummaryLabel: (elevated, total) => `${elevated}/${total} regioni elevate`,
    pm25Label: 'PM2.5',
    aqiLabel: 'US AQI',
    uvLabel: 'Indice UV',
    pm25Unit: 'µg/m³',
    jumpToRubricLabel: 'Vai alla rubrica',
    advisoryPrefix: 'Avviso del giorno',
    advisoryGood: 'Buona qualità dell’aria nel Paese — ideale per sport e attività all’aperto.',
    advisoryModerate: 'Valori moderati — i soggetti sensibili limitino la permanenza lungo strade trafficate.',
    advisorySensitive: 'PM2.5 elevato nelle aree urbane — consigliata mascherina FFP2/N95 all’aperto per gruppi sensibili.',
    advisoryUnhealthy: 'Alti livelli di polveri sottili — ridurre lo sforzo all’aperto e usare un purificatore.',
    uvAdvisoryHigh: 'Tra le 11:00 e le 15:00 usare crema SPF 30+ e cappello.',
    uvAdvisoryExtreme: 'UV tropicale intenso: SPF 50+, occhiali da sole e ombra tra le 11:00 e le 15:00.',
    expandAllLabel: 'Tutte le 8 regioni',
    collapseLabel: 'Comprimi',
    regionNames: {
      bangkok: 'Bangkok',
      pattaya: 'Pattaya',
      'koh-samui': 'Koh Samui',
      'koh-chang': 'Koh Chang',
      phuket: 'Phuket',
      'chiang-mai': 'Chiang Mai',
      isaan: 'Isaan (Korat)',
      'hua-hin': 'Hua Hin',
    },
    pm25Tiers: {
      good: 'Buona',
      moderate: 'Moderata',
      sensitive: 'Elevata',
      unhealthy: 'Malsana',
      'very-unhealthy': 'Molto malsana',
    },
    uvTiers: {
      low: 'Basso',
      moderate: 'Moderato',
      high: 'Alto',
      'very-high': 'Molto alto',
      extreme: 'Estremo',
    },
  },
};

/**
 * Classifies PM2.5 (µg/m³) into US-EPA / WHO health categories.
 */
export function classifyPm25Tier(pm25: number): Pm25Tier {
  const safe = Number.isFinite(pm25) ? Math.max(0, pm25) : 0;
  if (safe <= 12) return 'good';
  if (safe <= 35.4) return 'moderate';
  if (safe <= 55.4) return 'sensitive';
  if (safe <= 150.4) return 'unhealthy';
  return 'very-unhealthy';
}

/**
 * Classifies UV index into WHO standard categories.
 */
export function classifyUvTier(uvIndex: number): UvTier {
  const safe = Number.isFinite(uvIndex) ? Math.max(0, uvIndex) : 0;
  if (safe < 3) return 'low';
  if (safe < 6) return 'moderate';
  if (safe < 8) return 'high';
  if (safe < 11) return 'very-high';
  return 'extreme';
}

/**
 * Computes US-EPA AQI from 24-hour PM2.5 concentration (µg/m³) using official linear breakpoints.
 */
export function computeUsAqiFromPm25(pm25: number): number {
  const c = Math.max(0, Math.floor((Number.isFinite(pm25) ? pm25 : 0) * 10) / 10);
  const breakpoints: readonly [number, number, number, number][] = [
    [0.0, 12.0, 0, 50],
    [12.1, 35.4, 51, 100],
    [35.5, 55.4, 101, 150],
    [55.5, 150.4, 151, 200],
    [150.5, 250.4, 201, 300],
    [250.5, 500.4, 301, 500],
  ];
  for (const [cLow, cHigh, iLow, iHigh] of breakpoints) {
    if (c <= cHigh) {
      const span = cHigh - cLow || 1;
      return Math.round(((iHigh - iLow) / span) * (c - cLow) + iLow);
    }
  }
  return 500;
}

/**
 * Computes normalized fill percentage [6, 100] for the PM2.5 gauge bar (scale 0–150 µg/m³).
 */
export function computePm25MeterPct(pm25: number): number {
  const safe = Number.isFinite(pm25) ? Math.max(0, pm25) : 0;
  return Math.round(Math.max(6, Math.min(100, (safe / 150) * 100)));
}

/**
 * Computes normalized fill percentage [8, 100] for the UV index gauge bar (scale 0–12).
 */
export function computeUvMeterPct(uvIndex: number): number {
  const safe = Number.isFinite(uvIndex) ? Math.max(0, uvIndex) : 0;
  return Math.round(Math.max(8, Math.min(100, (safe / 12) * 100)));
}

/**
 * Summarizes national hotspot, cleanest region, peak UV, and elevated region count (> 35.4 µg/m³).
 */
export function summarizeAirQualityNational(
  readings: readonly AirQualityRegionReading[]
): AirQualityNationalSummary {
  const list = readings.length > 0 ? readings : DEFAULT_AIR_QUALITY_READINGS;
  let hotspot = list[0];
  let cleanest = list[0];
  let peakUv = list[0];
  let elevatedCount = 0;

  for (const item of list) {
    if (item.pm25 > hotspot.pm25) hotspot = item;
    if (item.pm25 < cleanest.pm25) cleanest = item;
    if (item.uvIndex > peakUv.uvIndex) peakUv = item;
    if (item.pm25 > 35.4) elevatedCount += 1;
  }

  return {
    hotspotRegion: hotspot,
    cleanestRegion: cleanest,
    peakUvRegion: peakUv,
    elevatedCount,
    totalRegions: list.length,
  };
}

/**
 * Picks contextual localized PM2.5 + UV advisory text for the current national summary.
 */
export function buildAirQualityAdvisory(
  summary: AirQualityNationalSummary,
  lang: LangCode
): string {
  const labels = AIR_QUALITY_UI_LABELS[lang];
  const pmTier = classifyPm25Tier(summary.hotspotRegion.pm25);
  const pmText =
    pmTier === 'good'
      ? labels.advisoryGood
      : pmTier === 'moderate'
        ? labels.advisoryModerate
        : pmTier === 'sensitive'
          ? labels.advisorySensitive
          : labels.advisoryUnhealthy;

  const uvTier = classifyUvTier(summary.peakUvRegion.uvIndex);
  const uvText =
    uvTier === 'very-high' || uvTier === 'extreme' ? labels.uvAdvisoryExtreme : labels.uvAdvisoryHigh;

  return `${pmText} ${uvText}`;
}

/**
 * Builds a single batched Open-Meteo Air Quality API URL covering all 8 Thai regions.
 * Called ONLY upon explicit user interaction (never on initial load).
 */
export function buildOpenMeteoAirQualityUrl(
  regions: readonly AirQualityRegionReading[] = DEFAULT_AIR_QUALITY_READINGS
): string {
  const lats = regions.map((r) => r.lat.toFixed(4)).join(',');
  const lons = regions.map((r) => r.lon.toFixed(4)).join(',');
  return `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lats}&longitude=${lons}&current=pm2_5,pm10,us_aqi,uv_index&timezone=Asia%2FBangkok`;
}

/**
 * Parses Open-Meteo Air Quality multi-location JSON safely, returning updated region readings
 * or null if the payload is malformed.
 */
export function parseOpenMeteoAirQualityResponse(
  payload: unknown,
  fallbackRegions: readonly AirQualityRegionReading[] = DEFAULT_AIR_QUALITY_READINGS
): AirQualityRegionReading[] | null {
  const entries = Array.isArray(payload) ? payload : payload && typeof payload === 'object' ? [payload] : null;
  if (!entries || entries.length === 0) return null;

  let validUpdates = 0;
  const parsed = fallbackRegions.map((base, idx) => {
    const raw = entries[idx] as
      | { current?: { pm2_5?: unknown; pm10?: unknown; us_aqi?: unknown; uv_index?: unknown } }
      | undefined;
    const cur = raw?.current;
    if (!cur || typeof cur !== 'object') return { ...base };

    const rawPm25 = Number(cur.pm2_5);
    const rawPm10 = Number(cur.pm10);
    const rawAqi = Number(cur.us_aqi);
    const rawUv = Number(cur.uv_index);

    const pm25 = Number.isFinite(rawPm25) && rawPm25 >= 0 ? Math.round(rawPm25) : base.pm25;
    const pm10 = Number.isFinite(rawPm10) && rawPm10 >= 0 ? Math.round(rawPm10) : base.pm10;
    const usAqi =
      Number.isFinite(rawAqi) && rawAqi >= 0 ? Math.round(rawAqi) : computeUsAqiFromPm25(pm25);
    const uvIndex =
      Number.isFinite(rawUv) && rawUv >= 0 ? Math.round(rawUv * 10) / 10 : base.uvIndex;

    if (Number.isFinite(rawPm25) || Number.isFinite(rawAqi) || Number.isFinite(rawUv)) {
      validUpdates += 1;
    }

    return {
      ...base,
      pm25,
      pm10,
      usAqi,
      uvIndex,
    };
  });

  return validUpdates > 0 ? parsed : null;
}
