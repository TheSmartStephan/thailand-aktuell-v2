import type { LangCode } from '../data/types';

export type HourlyPreviewCityId = 'bangkok' | 'pattaya';

export type HourlyMetricView = 'combined' | 'rain' | 'wind';

export type RainRadarTier = 'dry' | 'light' | 'moderate' | 'heavy';

export type WindSpeedTier = 'calm' | 'breezy' | 'gusty' | 'strong';

export interface HourlyForecastSlot {
  timeIso: string;
  hourLabel: string;
  tempC: number;
  rainPct: number;
  rainMm: number;
  windKmh: number;
  gustKmh: number;
  windDirDeg: number;
}

export interface HourlySummaryMetrics {
  maxRainPct: number;
  totalRainMm: number;
  maxWindKmh: number;
  maxGustKmh: number;
  minTempC: number;
  maxTempC: number;
  peakWindHour: string;
  peakRainHour: string;
}

export interface HourlyChartPoint {
  x: number;
  windY: number;
  gustY: number;
  rainBarY: number;
  rainBarH: number;
}

export interface HourlyChartGeometry {
  width: number;
  height: number;
  maxWindScale: number;
  points: HourlyChartPoint[];
  windPath: string;
  gustPath: string;
}

export interface HourlyPreviewUiLabels {
  kicker: string;
  title: string;
  windowEditorialBadge: string;
  windowLiveBadge: string;
  viewCombined: string;
  viewRain: string;
  viewWind: string;
  cityNames: Record<HourlyPreviewCityId, string>;
  kpiMaxRain: string;
  kpiRainSum: string;
  kpiPeakWind: string;
  kpiTempRange: string;
  selectedHourPrefix: string;
  labelRainRadar: string;
  labelWindGust: string;
  labelDirection: string;
  legendRainBar: string;
  legendWindLine: string;
  legendGustLine: string;
  chartAriaLabel: (cityName: string) => string;
  rainTiers: Record<RainRadarTier, string>;
  windTiers: Record<WindSpeedTier, string>;
}

export const HOURLY_PREVIEW_CITIES: readonly HourlyPreviewCityId[] = ['bangkok', 'pattaya'] as const;

export const HOURLY_METRIC_VIEWS: readonly HourlyMetricView[] = ['combined', 'rain', 'wind'] as const;

/**
 * Verified 12-hour forecast (2026-12-31 16:00 → 2027-01-01 03:00 ICT)
 * for Bangkok & Pattaya matching TMD 31 Dec 2026 New Year's Eve dry conditions.
 * Upgrades automatically on click when the reader activates live weather data.
 */
export const DEFAULT_HOURLY_FORECASTS: Record<HourlyPreviewCityId, readonly HourlyForecastSlot[]> = {
  bangkok: [
    { timeIso: '2026-12-31T16:00', hourLabel: '16:00', tempC: 33, rainPct: 0, rainMm: 0, windKmh: 7, gustKmh: 13, windDirDeg: 45 },
    { timeIso: '2026-12-31T17:00', hourLabel: '17:00', tempC: 32, rainPct: 0, rainMm: 0, windKmh: 6, gustKmh: 12, windDirDeg: 42 },
    { timeIso: '2026-12-31T18:00', hourLabel: '18:00', tempC: 30, rainPct: 0, rainMm: 0, windKmh: 6, gustKmh: 11, windDirDeg: 38 },
    { timeIso: '2026-12-31T19:00', hourLabel: '19:00', tempC: 29, rainPct: 0, rainMm: 0, windKmh: 6, gustKmh: 11, windDirDeg: 35 },
    { timeIso: '2026-12-31T20:00', hourLabel: '20:00', tempC: 28, rainPct: 0, rainMm: 0, windKmh: 5, gustKmh: 10, windDirDeg: 32 },
    { timeIso: '2026-12-31T21:00', hourLabel: '21:00', tempC: 27, rainPct: 0, rainMm: 0, windKmh: 5, gustKmh: 10, windDirDeg: 30 },
    { timeIso: '2026-12-31T22:00', hourLabel: '22:00', tempC: 26, rainPct: 0, rainMm: 0, windKmh: 5, gustKmh: 10, windDirDeg: 28 },
    { timeIso: '2026-12-31T23:00', hourLabel: '23:00', tempC: 25, rainPct: 0, rainMm: 0, windKmh: 5, gustKmh: 9, windDirDeg: 25 },
    { timeIso: '2027-01-01T00:00', hourLabel: '00:00', tempC: 24, rainPct: 0, rainMm: 0, windKmh: 5, gustKmh: 9, windDirDeg: 22 },
    { timeIso: '2027-01-01T01:00', hourLabel: '01:00', tempC: 23, rainPct: 0, rainMm: 0, windKmh: 5, gustKmh: 9, windDirDeg: 20 },
    { timeIso: '2027-01-01T02:00', hourLabel: '02:00', tempC: 23, rainPct: 0, rainMm: 0, windKmh: 4, gustKmh: 9, windDirDeg: 18 },
    { timeIso: '2027-01-01T03:00', hourLabel: '03:00', tempC: 22, rainPct: 0, rainMm: 0, windKmh: 4, gustKmh: 9, windDirDeg: 18 },
  ],
  pattaya: [
    { timeIso: '2026-12-31T16:00', hourLabel: '16:00', tempC: 32, rainPct: 5, rainMm: 0, windKmh: 13, gustKmh: 21, windDirDeg: 50 },
    { timeIso: '2026-12-31T17:00', hourLabel: '17:00', tempC: 31, rainPct: 5, rainMm: 0, windKmh: 12, gustKmh: 20, windDirDeg: 48 },
    { timeIso: '2026-12-31T18:00', hourLabel: '18:00', tempC: 29, rainPct: 0, rainMm: 0, windKmh: 12, gustKmh: 19, windDirDeg: 45 },
    { timeIso: '2026-12-31T19:00', hourLabel: '19:00', tempC: 28, rainPct: 0, rainMm: 0, windKmh: 11, gustKmh: 18, windDirDeg: 44 },
    { timeIso: '2026-12-31T20:00', hourLabel: '20:00', tempC: 27, rainPct: 0, rainMm: 0, windKmh: 11, gustKmh: 18, windDirDeg: 42 },
    { timeIso: '2026-12-31T21:00', hourLabel: '21:00', tempC: 26, rainPct: 0, rainMm: 0, windKmh: 10, gustKmh: 17, windDirDeg: 40 },
    { timeIso: '2026-12-31T22:00', hourLabel: '22:00', tempC: 26, rainPct: 0, rainMm: 0, windKmh: 10, gustKmh: 17, windDirDeg: 40 },
    { timeIso: '2026-12-31T23:00', hourLabel: '23:00', tempC: 25, rainPct: 0, rainMm: 0, windKmh: 10, gustKmh: 16, windDirDeg: 42 },
    { timeIso: '2027-01-01T00:00', hourLabel: '00:00', tempC: 25, rainPct: 0, rainMm: 0, windKmh: 9, gustKmh: 16, windDirDeg: 44 },
    { timeIso: '2027-01-01T01:00', hourLabel: '01:00', tempC: 24, rainPct: 0, rainMm: 0, windKmh: 9, gustKmh: 15, windDirDeg: 45 },
    { timeIso: '2027-01-01T02:00', hourLabel: '02:00', tempC: 24, rainPct: 0, rainMm: 0, windKmh: 9, gustKmh: 15, windDirDeg: 45 },
    { timeIso: '2027-01-01T03:00', hourLabel: '03:00', tempC: 23, rainPct: 0, rainMm: 0, windKmh: 9, gustKmh: 15, windDirDeg: 46 },
  ],
};

const COMPASS_POINTS: Record<LangCode, readonly [string, string, string, string, string, string, string, string]> = {
  de: ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'],
  th: ['เหนือ', 'ตอ.เฉียงเหนือ', 'ตะวันออก', 'ตอ.เฉียงใต้', 'ใต้', 'ตต.เฉียงใต้', 'ตะวันตก', 'ตต.เฉียงเหนือ'],
  en: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
  ru: ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'],
  zh: ['北', '东北', '东', '东南', '南', '西南', '西', '西北'],
  fr: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'],
  es: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'],
  it: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'],
};

export function formatWindCompass(deg: number, lang: LangCode): string {
  const normalized = ((deg % 360) + 360) % 360;
  const idx = Math.round(normalized / 45) % 8;
  return COMPASS_POINTS[lang][idx];
}

export function classifyRainRadarTier(rainPct: number, rainMm: number): RainRadarTier {
  if (rainMm >= 8 || rainPct >= 75) return 'heavy';
  if (rainMm >= 2 || rainPct >= 45) return 'moderate';
  if (rainMm >= 0.2 || rainPct >= 15) return 'light';
  return 'dry';
}

export function classifyWindTier(windKmh: number, gustKmh: number): WindSpeedTier {
  if (windKmh >= 35 || gustKmh >= 50) return 'strong';
  if (windKmh >= 20 || gustKmh >= 32) return 'gusty';
  if (windKmh >= 10 || gustKmh >= 18) return 'breezy';
  return 'calm';
}

export function summarizeHourlySeries(slots: readonly HourlyForecastSlot[]): HourlySummaryMetrics {
  if (slots.length === 0) {
    return {
      maxRainPct: 0,
      totalRainMm: 0,
      maxWindKmh: 0,
      maxGustKmh: 0,
      minTempC: 0,
      maxTempC: 0,
      peakWindHour: '--:--',
      peakRainHour: '--:--',
    };
  }
  let maxRainPct = slots[0].rainPct;
  let totalRainMm = 0;
  let maxWindKmh = slots[0].windKmh;
  let maxGustKmh = slots[0].gustKmh;
  let minTempC = slots[0].tempC;
  let maxTempC = slots[0].tempC;
  let peakWindHour = slots[0].hourLabel;
  let peakRainHour = slots[0].hourLabel;

  for (const s of slots) {
    totalRainMm += s.rainMm;
    if (s.rainPct > maxRainPct || (s.rainPct === maxRainPct && s.rainMm > 0)) {
      maxRainPct = s.rainPct;
      peakRainHour = s.hourLabel;
    }
    if (s.windKmh > maxWindKmh) {
      maxWindKmh = s.windKmh;
    }
    if (s.gustKmh > maxGustKmh) {
      maxGustKmh = s.gustKmh;
      peakWindHour = s.hourLabel;
    }
    if (s.tempC < minTempC) minTempC = s.tempC;
    if (s.tempC > maxTempC) maxTempC = s.tempC;
  }

  return {
    maxRainPct,
    totalRainMm: Math.round(totalRainMm * 10) / 10,
    maxWindKmh,
    maxGustKmh,
    minTempC,
    maxTempC,
    peakWindHour,
    peakRainHour,
  };
}

/**
 * Extracts the next N hours (default 12) starting from the current Asia/Bangkok hour
 * in an Open-Meteo hourly response object.
 */
export function extractHourlySlotsFromOpenMeteo(
  entry: unknown,
  maxHours = 12
): HourlyForecastSlot[] {
  if (!entry || typeof entry !== 'object') return [];
  const obj = entry as {
    current?: { time?: unknown };
    hourly?: {
      time?: unknown;
      temperature_2m?: unknown;
      precipitation_probability?: unknown;
      precipitation?: unknown;
      wind_speed_10m?: unknown;
      wind_gusts_10m?: unknown;
      wind_direction_10m?: unknown;
    };
  };
  const h = obj.hourly;
  if (!h || !Array.isArray(h.time) || h.time.length === 0) return [];

  const curTime = typeof obj.current?.time === 'string' ? obj.current.time : '';
  let startIdx = 0;
  if (curTime.length >= 13) {
    const prefix = curTime.slice(0, 13);
    const found = h.time.findIndex((t) => typeof t === 'string' && t.startsWith(prefix));
    if (found >= 0) startIdx = found;
  }

  const temps = Array.isArray(h.temperature_2m) ? h.temperature_2m : [];
  const rainProbs = Array.isArray(h.precipitation_probability) ? h.precipitation_probability : [];
  const rainMms = Array.isArray(h.precipitation) ? h.precipitation : [];
  const winds = Array.isArray(h.wind_speed_10m) ? h.wind_speed_10m : [];
  const gusts = Array.isArray(h.wind_gusts_10m) ? h.wind_gusts_10m : [];
  const dirs = Array.isArray(h.wind_direction_10m) ? h.wind_direction_10m : [];

  const result: HourlyForecastSlot[] = [];
  const endIdx = Math.min(h.time.length, startIdx + Math.max(1, maxHours));
  for (let i = startIdx; i < endIdx; i++) {
    const rawTime = typeof h.time[i] === 'string' ? h.time[i] : '';
    const hourLabel = rawTime.length >= 16 ? rawTime.slice(11, 16) : `${String(i % 24).padStart(2, '0')}:00`;
    const windKmh = Math.max(0, Math.round(Number(winds[i] ?? 0)));
    const gustKmh = Math.max(windKmh, Math.round(Number(gusts[i] ?? windKmh)));
    result.push({
      timeIso: rawTime,
      hourLabel,
      tempC: Math.round(Number(temps[i] ?? 25)),
      rainPct: Math.max(0, Math.min(100, Math.round(Number(rainProbs[i] ?? 0)))),
      rainMm: Math.max(0, Math.round(Number(rainMms[i] ?? 0) * 10) / 10),
      windKmh,
      gustKmh,
      windDirDeg: ((Math.round(Number(dirs[i] ?? 0)) % 360) + 360) % 360,
    });
  }
  return result;
}

/**
 * Deterministic SVG geometry for the 12-hour rain-radar bars + wind & gust sparklines.
 */
export function buildHourlyChartGeometry(slots: readonly HourlyForecastSlot[]): HourlyChartGeometry {
  const width = 960;
  const height = 142;
  const padLeft = 36;
  const padRight = 40;
  const padTop = 16;
  const padBottom = 26;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const peakGust = slots.reduce((acc, s) => Math.max(acc, s.gustKmh, s.windKmh), 0);
  const maxWindScale = Math.max(30, Math.ceil((peakGust + 5) / 10) * 10);

  const count = Math.max(1, slots.length);
  const points: HourlyChartPoint[] = slots.map((s, idx) => {
    const x =
      count === 1
        ? padLeft + plotW / 2
        : Math.round((padLeft + (idx / (count - 1)) * plotW) * 10) / 10;
    const windY = Math.round((padTop + plotH - (s.windKmh / maxWindScale) * plotH) * 10) / 10;
    const gustY = Math.round((padTop + plotH - (s.gustKmh / maxWindScale) * plotH) * 10) / 10;
    const rainRatio = Math.max(s.rainPct / 100, Math.min(1, s.rainMm / 12));
    const rainBarH = Math.round((rainRatio > 0 ? Math.max(4, rainRatio * plotH) : 2) * 10) / 10;
    const rainBarY = Math.round((padTop + plotH - rainBarH) * 10) / 10;
    return { x, windY, gustY, rainBarY, rainBarH };
  });

  const windPath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.windY}`)
    .join(' ');
  const gustPath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.gustY}`)
    .join(' ');

  return { width, height, maxWindScale, points, windPath, gustPath };
}

export const HOURLY_PREVIEW_LABELS: Record<LangCode, HourlyPreviewUiLabels> = {
  de: {
    kicker: '12-Stunden-Vorschau',
    title: 'Stündliches Regenradar & Windgeschwindigkeit (Bangkok · Pattaya)',
    windowEditorialBadge: '31.12.–01.01. · 16:00–03:00 ICT',
    windowLiveBadge: 'Live-Stundendaten (12 Std.)',
    viewCombined: 'Kombi',
    viewRain: 'Regenradar',
    viewWind: 'Wind & Böen',
    cityNames: { bangkok: 'Bangkok', pattaya: 'Pattaya' },
    kpiMaxRain: 'Regen-Spitze',
    kpiRainSum: 'Summe 12 Std.',
    kpiPeakWind: 'Max. Wind / Böen',
    kpiTempRange: 'Temperatur',
    selectedHourPrefix: 'Stunde',
    labelRainRadar: 'Regenradar',
    labelWindGust: 'Wind / Böen',
    labelDirection: 'Richtung',
    legendRainBar: 'Regenwahrscheinlichkeit (%)',
    legendWindLine: 'Mittelwind (km/h)',
    legendGustLine: 'Windböen (km/h)',
    chartAriaLabel: (city) => `Stündliche Regenradar- und Windgeschwindigkeits-Vorschau für ${city}`,
    rainTiers: {
      dry: 'Trocken',
      light: 'Leichter Schauer',
      moderate: 'Mäßiger Regen',
      heavy: 'Starkregen',
    },
    windTiers: {
      calm: 'Schwachwindig',
      breezy: 'Frische Brise',
      gusty: 'Böig',
      strong: 'Starker Wind',
    },
  },
  th: {
    kicker: 'พยากรณ์รายชั่วโมง (12 ชม.)',
    title: 'เรดาร์ฝนและความเร็วลมรายชั่วโมง (กรุงเทพฯ · พัทยา)',
    windowEditorialBadge: '31 ธ.ค.–1 ม.ค. · 16:00–03:00 น.',
    windowLiveBadge: 'ข้อมูลรายชั่วโมงสด (12 ชม.)',
    viewCombined: 'รวมทั้งหมด',
    viewRain: 'เรดาร์ฝน',
    viewWind: 'ลมและกระโชก',
    cityNames: { bangkok: 'กรุงเทพฯ', pattaya: 'พัทยา' },
    kpiMaxRain: 'โอกาสฝนสูงสุด',
    kpiRainSum: 'ฝนสะสม 12 ชม.',
    kpiPeakWind: 'ลม / กระโชกสูงสุด',
    kpiTempRange: 'ช่วงอุณหภูมิ',
    selectedHourPrefix: 'เวลา',
    labelRainRadar: 'เรดาร์ฝน',
    labelWindGust: 'ลม / กระโชก',
    labelDirection: 'ทิศลม',
    legendRainBar: 'โอกาสฝน (%)',
    legendWindLine: 'ความเร็วลม (กม./ชม.)',
    legendGustLine: 'ลมกระโชก (กม./ชม.)',
    chartAriaLabel: (city) => `กราฟเรดาร์ฝนและความเร็วลมรายชั่วโมงสำหรับ${city}`,
    rainTiers: {
      dry: 'ไร้ฝน',
      light: 'ฝนเล็กน้อย',
      moderate: 'ฝนปานกลาง',
      heavy: 'ฝนตกหนัก',
    },
    windTiers: {
      calm: 'ลมอ่อน',
      breezy: 'ลมโชยเย็น',
      gusty: 'ลมกระโชก',
      strong: 'ลมแรง',
    },
  },
  en: {
    kicker: '12-Hour Outlook',
    title: 'Hourly Rain Radar & Wind Speed Preview (Bangkok · Pattaya)',
    windowEditorialBadge: '31 Dec–1 Jan · 16:00–03:00 ICT',
    windowLiveBadge: 'Live Hourly Feed (12h)',
    viewCombined: 'Combined',
    viewRain: 'Rain Radar',
    viewWind: 'Wind & Gusts',
    cityNames: { bangkok: 'Bangkok', pattaya: 'Pattaya' },
    kpiMaxRain: 'Peak Rain Risk',
    kpiRainSum: '12h Rainfall',
    kpiPeakWind: 'Peak Wind / Gusts',
    kpiTempRange: 'Temp Range',
    selectedHourPrefix: 'Hour',
    labelRainRadar: 'Rain Radar',
    labelWindGust: 'Wind / Gusts',
    labelDirection: 'Direction',
    legendRainBar: 'Rain probability (%)',
    legendWindLine: 'Sustained wind (km/h)',
    legendGustLine: 'Wind gusts (km/h)',
    chartAriaLabel: (city) => `Hourly rain radar and wind speed preview for ${city}`,
    rainTiers: {
      dry: 'Dry',
      light: 'Light shower',
      moderate: 'Moderate rain',
      heavy: 'Heavy rain',
    },
    windTiers: {
      calm: 'Light breeze',
      breezy: 'Fresh breeze',
      gusty: 'Gusty',
      strong: 'Strong wind',
    },
  },
  ru: {
    kicker: 'Прогноз на 12 часов',
    title: 'Почасовой радар осадков и скорость ветра (Бангкок · Паттайя)',
    windowEditorialBadge: '31.12–01.01 · 16:00–03:00 ICT',
    windowLiveBadge: 'Живые почасовые данные (12 ч)',
    viewCombined: 'Комби',
    viewRain: 'Радар осадков',
    viewWind: 'Ветер и порывы',
    cityNames: { bangkok: 'Бангкок', pattaya: 'Паттайя' },
    kpiMaxRain: 'Пик осадков',
    kpiRainSum: 'Сумма за 12 ч',
    kpiPeakWind: 'Макс. ветер / порывы',
    kpiTempRange: 'Температура',
    selectedHourPrefix: 'Час',
    labelRainRadar: 'Радар дождя',
    labelWindGust: 'Ветер / порывы',
    labelDirection: 'Направление',
    legendRainBar: 'Вероятность дождя (%)',
    legendWindLine: 'Средний ветер (км/ч)',
    legendGustLine: 'Порывы ветра (км/ч)',
    chartAriaLabel: (city) => `Почасовой прогноз дождя и скорости ветра для города ${city}`,
    rainTiers: {
      dry: 'Сухо',
      light: 'Слабый дождь',
      moderate: 'Умеренный дождь',
      heavy: 'Сильный ливень',
    },
    windTiers: {
      calm: 'Слабый ветер',
      breezy: 'Свежий ветер',
      gusty: 'Порывистый',
      strong: 'Сильный ветер',
    },
  },
  zh: {
    kicker: '12小时逐时预报',
    title: '逐时降雨雷达与风速预览（曼谷 · 芭堤雅）',
    windowEditorialBadge: '12月31日–1月1日 · 16:00–03:00',
    windowLiveBadge: '实时逐时数据（12小时）',
    viewCombined: '综合视图',
    viewRain: '降雨雷达',
    viewWind: '风速与阵风',
    cityNames: { bangkok: '曼谷', pattaya: '芭堤雅' },
    kpiMaxRain: '最高降水概率',
    kpiRainSum: '12小时累计',
    kpiPeakWind: '最大风速 / 阵风',
    kpiTempRange: '气温区间',
    selectedHourPrefix: '时段',
    labelRainRadar: '降雨雷达',
    labelWindGust: '风速 / 阵风',
    labelDirection: '风向',
    legendRainBar: '降水概率 (%)',
    legendWindLine: '持续风速 (km/h)',
    legendGustLine: '阵风风速 (km/h)',
    chartAriaLabel: (city) => `${city}逐时降雨雷达与风速趋势图`,
    rainTiers: {
      dry: '无雨',
      light: '小阵雨',
      moderate: '中雨',
      heavy: '强降雨',
    },
    windTiers: {
      calm: '微风',
      breezy: '清风',
      gusty: '阵风较强',
      strong: '大风',
    },
  },
  fr: {
    kicker: 'Prévision 12 heures',
    title: 'Radar pluie horaire & vitesse du vent (Bangkok · Pattaya)',
    windowEditorialBadge: '31 déc.–1er janv. · 16:00–03:00 ICT',
    windowLiveBadge: 'Données horaires en direct (12 h)',
    viewCombined: 'Combiné',
    viewRain: 'Radar pluie',
    viewWind: 'Vent & Rafales',
    cityNames: { bangkok: 'Bangkok', pattaya: 'Pattaya' },
    kpiMaxRain: 'Risque pluie max',
    kpiRainSum: 'Cumul 12 h',
    kpiPeakWind: 'Vent / Rafales max',
    kpiTempRange: 'Températures',
    selectedHourPrefix: 'Heure',
    labelRainRadar: 'Radar pluie',
    labelWindGust: 'Vent / Rafales',
    labelDirection: 'Direction',
    legendRainBar: 'Probabilité de pluie (%)',
    legendWindLine: 'Vent moyen (km/h)',
    legendGustLine: 'Rafales (km/h)',
    chartAriaLabel: (city) => `Prévision horaire du radar pluie et de la vitesse du vent pour ${city}`,
    rainTiers: {
      dry: 'Sec',
      light: 'Averse légère',
      moderate: 'Pluie modérée',
      heavy: 'Forte pluie',
    },
    windTiers: {
      calm: 'Vent faible',
      breezy: 'Brise fraîche',
      gusty: 'Rafales',
      strong: 'Vent fort',
    },
  },
  es: {
    kicker: 'Previsión 12 horas',
    title: 'Radar de lluvia y velocidad del viento por horas (Bangkok · Pattaya)',
    windowEditorialBadge: '31 dic.–1 ene. · 16:00–03:00 ICT',
    windowLiveBadge: 'Datos horarios en vivo (12 h)',
    viewCombined: 'Combinado',
    viewRain: 'Radar lluvia',
    viewWind: 'Viento y rachas',
    cityNames: { bangkok: 'Bangkok', pattaya: 'Pattaya' },
    kpiMaxRain: 'Riesgo lluvia máx.',
    kpiRainSum: 'Acumulado 12 h',
    kpiPeakWind: 'Viento / Rachas máx.',
    kpiTempRange: 'Temperatura',
    selectedHourPrefix: 'Hora',
    labelRainRadar: 'Radar lluvia',
    labelWindGust: 'Viento / Rachas',
    labelDirection: 'Dirección',
    legendRainBar: 'Probabilidad de lluvia (%)',
    legendWindLine: 'Viento medio (km/h)',
    legendGustLine: 'Rachas de viento (km/h)',
    chartAriaLabel: (city) => `Previsión horaria de radar de lluvia y viento para ${city}`,
    rainTiers: {
      dry: 'Seco',
      light: 'Lluvia ligera',
      moderate: 'Lluvia moderada',
      heavy: 'Lluvia intensa',
    },
    windTiers: {
      calm: 'Viento flojo',
      breezy: 'Brisa fresca',
      gusty: 'Con rachas',
      strong: 'Viento fuerte',
    },
  },
  it: {
    kicker: 'Previsione 12 ore',
    title: 'Radar pioggia orario e velocità del vento (Bangkok · Pattaya)',
    windowEditorialBadge: '31 dic.–1 gen. · 16:00–03:00 ICT',
    windowLiveBadge: 'Dati orari in diretta (12 h)',
    viewCombined: 'Combinata',
    viewRain: 'Radar pioggia',
    viewWind: 'Vento e raffiche',
    cityNames: { bangkok: 'Bangkok', pattaya: 'Pattaya' },
    kpiMaxRain: 'Picco pioggia',
    kpiRainSum: 'Accumulo 12 h',
    kpiPeakWind: 'Vento / Raffiche max',
    kpiTempRange: 'Temperatura',
    selectedHourPrefix: 'Ora',
    labelRainRadar: 'Radar pioggia',
    labelWindGust: 'Vento / Raffiche',
    labelDirection: 'Direzione',
    legendRainBar: 'Probabilità di pioggia (%)',
    legendWindLine: 'Vento medio (km/h)',
    legendGustLine: 'Raffiche di vento (km/h)',
    chartAriaLabel: (city) => `Previsione oraria radar pioggia e vento per ${city}`,
    rainTiers: {
      dry: 'Asciutto',
      light: 'Pioggia debole',
      moderate: 'Pioggia moderata',
      heavy: 'Forte rovescio',
    },
    windTiers: {
      calm: 'Vento debole',
      breezy: 'Brezza fresca',
      gusty: 'A raffiche',
      strong: 'Vento forte',
    },
  },
};
