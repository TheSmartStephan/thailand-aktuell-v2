import { THAI_MARKET_DATA, type ThaiMarketSnapshot } from '../data/marketWeather';
import type { LangCode } from '../data/types';

export type MarketTrendMetricId = 'SET' | 'EUR/THB' | 'USD/THB';

export interface ArchivedMarketPoint {
  issueNumber: number;
  shortDate: string;
  setIndex: number;
  eurThb: number;
  usdThb: number;
}

export interface MarketTrendSeries {
  id: MarketTrendMetricId;
  unit: string;
  decimals: number;
  points: { issueNumber: number; shortDate: string; value: number }[];
  latestValue: number;
  firstValue: number;
  minValue: number;
  maxValue: number;
  absChange: number;
  pctChange: number;
  direction: 'up' | 'down' | 'flat';
}

export interface SparklineGeometry {
  polylinePoints: string;
  areaPoints: string;
  lastX: number;
  lastY: number;
  firstX: number;
  firstY: number;
}

export interface MarketTrendUiCopy {
  heading: string;
  subtitle: string;
  issuePrefix: string;
  rangeLabel: string;
  metricLabels: Record<MarketTrendMetricId, string>;
}

/**
 * Authentische Schluss- und Referenzwerte aus den bisher veröffentlichten Ausgaben
 * von THAILAND AKTUELL (Ausgaben Nr. 5 bis Nr. 21, ausgaben/ausgabe-5..21).
 */
export const ARCHIVED_MARKET_HISTORY: readonly ArchivedMarketPoint[] = [
  { issueNumber: 5, shortDate: '16.12.', setIndex: 1441.49, eurThb: 36.45, usdThb: 34.01 },
  { issueNumber: 6, shortDate: '17.12.', setIndex: 1441.49, eurThb: 36.38, usdThb: 33.94 },
  { issueNumber: 7, shortDate: '19.12.', setIndex: 1441.21, eurThb: 36.52, usdThb: 34.18 },
  { issueNumber: 8, shortDate: '20.12.', setIndex: 1441.21, eurThb: 36.58, usdThb: 34.24 },
  { issueNumber: 9, shortDate: '21.12.', setIndex: 1448.62, eurThb: 36.61, usdThb: 34.20 },
  { issueNumber: 10, shortDate: '22.12.', setIndex: 1452.85, eurThb: 36.51, usdThb: 34.14 },
  { issueNumber: 11, shortDate: '23.12.', setIndex: 1454.66, eurThb: 36.44, usdThb: 34.08 },
  { issueNumber: 12, shortDate: '24.12.', setIndex: 1459.25, eurThb: 36.35, usdThb: 34.01 },
  { issueNumber: 13, shortDate: '25.12.', setIndex: 1464.37, eurThb: 36.41, usdThb: 33.96 },
  { issueNumber: 14, shortDate: '26.12.', setIndex: 1467.69, eurThb: 36.44, usdThb: 34.08 },
  { issueNumber: 15, shortDate: '27.12.', setIndex: 1467.69, eurThb: 36.40, usdThb: 33.97 },
  { issueNumber: 16, shortDate: '28.12.', setIndex: 1466.25, eurThb: 36.34, usdThb: 34.08 },
  { issueNumber: 17, shortDate: '29.12.', setIndex: 1484.52, eurThb: 36.69, usdThb: 34.19 },
  { issueNumber: 18, shortDate: '30.12.', setIndex: 1487.15, eurThb: 36.05, usdThb: 33.93 },
  { issueNumber: 19, shortDate: '31.12.', setIndex: 1487.13, eurThb: 35.98, usdThb: 34.01 },
  { issueNumber: 20, shortDate: '01.01.', setIndex: 1487.13, eurThb: 36.02, usdThb: 34.10 },
  { issueNumber: 21, shortDate: '02.01.', setIndex: 1487.13, eurThb: 35.96, usdThb: 34.11 },
];

export const MARKET_TREND_LABELS: Record<LangCode, MarketTrendUiCopy> = {
  de: {
    heading: 'Archiv-Verlauf',
    subtitle: 'Ausgaben Nr. 5–21 · SET-Index & Baht-Kurse im Zeitverlauf',
    issuePrefix: 'Nr.',
    rangeLabel: 'Spanne',
    metricLabels: {
      SET: 'SET-Index',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'US-Dollar / Baht',
    },
  },
  th: {
    heading: 'แนวโน้มจากคลังฉบับย้อนหลัง',
    subtitle: 'ฉบับที่ 5–21 · ดัชนี SET และอัตราแลกเปลี่ยนเงินบาท',
    issuePrefix: 'ฉบับ',
    rangeLabel: 'ช่วงค่า',
    metricLabels: {
      SET: 'ดัชนี SET',
      'EUR/THB': 'ยูโร / บาท',
      'USD/THB': 'ดอลลาร์ / บาท',
    },
  },
  en: {
    heading: 'Archive Trend',
    subtitle: 'Issues No. 5–21 · SET Index & Baht exchange trajectory',
    issuePrefix: 'No.',
    rangeLabel: 'Range',
    metricLabels: {
      SET: 'SET Index',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'US Dollar / Baht',
    },
  },
  ru: {
    heading: 'Динамика по архиву',
    subtitle: 'Выпуски № 5–21 · Индекс SET и курсы бата',
    issuePrefix: '№',
    rangeLabel: 'Диапазон',
    metricLabels: {
      SET: 'Индекс SET',
      'EUR/THB': 'Евро / бат',
      'USD/THB': 'Доллар / бат',
    },
  },
  zh: {
    heading: '往期走势',
    subtitle: '第 5–21 期 · SET 指数与泰铢汇率走势',
    issuePrefix: '第',
    rangeLabel: '区间',
    metricLabels: {
      SET: 'SET 综合指数',
      'EUR/THB': '欧元 / 泰铢',
      'USD/THB': '美元 / 泰铢',
    },
  },
  fr: {
    heading: 'Tendance des archives',
    subtitle: 'Numéros 5–21 · Indice SET et cours du baht',
    issuePrefix: 'N°',
    rangeLabel: 'Écart',
    metricLabels: {
      SET: 'Indice SET',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'Dollar / Baht',
    },
  },
  es: {
    heading: 'Tendencia del archivo',
    subtitle: 'Ediciones n.º 5–21 · Índice SET y evolución del baht',
    issuePrefix: 'N.º',
    rangeLabel: 'Rango',
    metricLabels: {
      SET: 'Índice SET',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'Dólar / Baht',
    },
  },
  it: {
    heading: 'Andamento archivio',
    subtitle: 'Edizioni n. 5–21 · Indice SET e cambio del baht',
    issuePrefix: 'N.',
    rangeLabel: 'Fascia',
    metricLabels: {
      SET: 'Indice SET',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'Dollaro / Baht',
    },
  },
};

export function parseMarketNumeric(raw: string): number | null {
  const cleaned = raw.replace(/[^\d.,-]/g, '').trim();
  if (!cleaned) return null;
  let normalized = cleaned;
  if (cleaned.includes('.') && cleaned.includes(',')) {
    // e.g. "1.467,69" -> "1467.69"
    normalized = cleaned.replace(/\./g, '').replace(',', '.');
  } else if (cleaned.includes(',')) {
    normalized = cleaned.replace(',', '.');
  }
  const n = Number(normalized);
  return Number.isFinite(n) ? n : null;
}

export function formatTrendNumber(value: number, decimals: number, lang: LangCode): string {
  const localeMap: Record<LangCode, string> = {
    de: 'de-DE',
    th: 'th-TH',
    en: 'en-US',
    ru: 'ru-RU',
    zh: 'zh-CN',
    fr: 'fr-FR',
    es: 'es-ES',
    it: 'it-IT',
  };
  return new Intl.NumberFormat(localeMap[lang], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatTrendPct(pct: number, lang: LangCode): string {
  const sign = pct > 0.005 ? '+' : pct < -0.005 ? '−' : '';
  const absFormatted = formatTrendNumber(Math.abs(pct), 2, lang);
  return `${sign}${absFormatted} %`;
}

export function buildMarketTrendSeries(
  snapshot: ThaiMarketSnapshot = THAI_MARKET_DATA,
  history: readonly ArchivedMarketPoint[] = ARCHIVED_MARKET_HISTORY
): MarketTrendSeries[] {
  const liveSet = parseMarketNumeric(snapshot.stocks.find((r) => r.symbol === 'SET')?.value ?? '');
  const liveEur = parseMarketNumeric(snapshot.fx.find((r) => r.symbol === 'EUR/THB')?.value ?? '');
  const liveUsd = parseMarketNumeric(snapshot.fx.find((r) => r.symbol === 'USD/THB')?.value ?? '');

  const normalizedHistory = history.map((pt, idx) => {
    if (idx !== history.length - 1) return pt;
    return {
      ...pt,
      setIndex: liveSet ?? pt.setIndex,
      eurThb: liveEur ?? pt.eurThb,
      usdThb: liveUsd ?? pt.usdThb,
    };
  });

  const makeSeries = (
    id: MarketTrendMetricId,
    unit: string,
    decimals: number,
    pick: (pt: ArchivedMarketPoint) => number
  ): MarketTrendSeries => {
    const points = normalizedHistory.map((pt) => ({
      issueNumber: pt.issueNumber,
      shortDate: pt.shortDate,
      value: pick(pt),
    }));
    const values = points.map((p) => p.value);
    const firstValue = values[0] ?? 0;
    const latestValue = values[values.length - 1] ?? 0;
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const absChange = latestValue - firstValue;
    const pctChange = firstValue !== 0 ? (absChange / firstValue) * 100 : 0;
    const direction: 'up' | 'down' | 'flat' =
      pctChange > 0.01 ? 'up' : pctChange < -0.01 ? 'down' : 'flat';

    return {
      id,
      unit,
      decimals,
      points,
      latestValue,
      firstValue,
      minValue,
      maxValue,
      absChange,
      pctChange,
      direction,
    };
  };

  return [
    makeSeries('SET', '', 2, (p) => p.setIndex),
    makeSeries('EUR/THB', '฿', 2, (p) => p.eurThb),
    makeSeries('USD/THB', '฿', 2, (p) => p.usdThb),
  ];
}

export function buildSparklineGeometry(
  values: readonly number[],
  width: number = 220,
  height: number = 42,
  padX: number = 4,
  padY: number = 5
): SparklineGeometry {
  if (values.length === 0) {
    return { polylinePoints: '', areaPoints: '', lastX: padX, lastY: height / 2, firstX: padX, firstY: height / 2 };
  }
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const usableW = Math.max(1, width - padX * 2);
  const usableH = Math.max(1, height - padY * 2);

  const coords = values.map((v, idx) => {
    const x = values.length === 1 ? padX + usableW / 2 : padX + (idx / (values.length - 1)) * usableW;
    const norm = (v - min) / span;
    const y = padY + (1 - norm) * usableH;
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  });

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const first = coords[0];
  const last = coords[coords.length - 1];
  const baselineY = Number((height - 2).toFixed(1));
  const areaPoints = `${first.x},${baselineY} ${polylinePoints} ${last.x},${baselineY}`;

  return {
    polylinePoints,
    areaPoints,
    firstX: first.x,
    firstY: first.y,
    lastX: last.x,
    lastY: last.y,
  };
}

export function renderStaticSparklineSvg(series: MarketTrendSeries): string {
  const width = 220;
  const height = 42;
  const geom = buildSparklineGeometry(
    series.points.map((p) => p.value),
    width,
    height
  );
  const strokeClass =
    series.direction === 'up'
      ? 'mkt-spark-up'
      : series.direction === 'down'
      ? 'mkt-spark-down'
      : 'mkt-spark-flat';

  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" class="mkt-spark-svg ${strokeClass}" role="img" aria-hidden="true" preserveAspectRatio="none">
    <polygon points="${geom.areaPoints}" class="mkt-spark-area" />
    <polyline points="${geom.polylinePoints}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="${geom.firstX}" cy="${geom.firstY}" r="2.1" fill="currentColor" opacity="0.55" />
    <circle cx="${geom.lastX}" cy="${geom.lastY}" r="3" fill="currentColor" />
  </svg>`;
}

/* ============================================================================
 * 7-TAGE-VERLAUFSCHARTS (SET-INDIZES & HAUPTWÄHRUNGEN)
 * ============================================================================ */

export type SevenDayMarketCategory = 'indices' | 'currencies';

export type SevenDayMarketSymbol =
  | 'SET'
  | 'SET50'
  | 'EUR/THB'
  | 'USD/THB'
  | 'CHF/THB'
  | 'GBP/THB'
  | 'CNY/THB'
  | 'RUB/THB';

export const SEVEN_DAY_INDEX_SYMBOLS: readonly SevenDayMarketSymbol[] = ['SET', 'SET50'] as const;

export const SEVEN_DAY_CURRENCY_SYMBOLS: readonly SevenDayMarketSymbol[] = [
  'EUR/THB',
  'USD/THB',
  'CHF/THB',
  'GBP/THB',
  'CNY/THB',
  'RUB/THB',
] as const;

export const SEVEN_DAY_ALL_SYMBOLS: readonly SevenDayMarketSymbol[] = [
  ...SEVEN_DAY_INDEX_SYMBOLS,
  ...SEVEN_DAY_CURRENCY_SYMBOLS,
] as const;

export interface SevenDayMarketSnapshotRow {
  issueNumber: number;
  shortDate: string;
  isoDate: string;
  values: Record<SevenDayMarketSymbol, number>;
}

export interface SevenDaySeriesPoint {
  issueNumber: number;
  shortDate: string;
  isoDate: string;
  value: number;
  prevDiff: number | null;
  prevPct: number | null;
  dayDirection: 'up' | 'down' | 'flat';
}

export interface SevenDayMarketSeries {
  symbol: SevenDayMarketSymbol;
  category: SevenDayMarketCategory;
  unit: string;
  decimals: number;
  points: SevenDaySeriesPoint[];
  firstValue: number;
  latestValue: number;
  minValue: number;
  maxValue: number;
  avgValue: number;
  absChange: number;
  pctChange: number;
  direction: 'up' | 'down' | 'flat';
}

export interface SevenDayChartPointCoord {
  index: number;
  x: number;
  y: number;
  shortDate: string;
  value: number;
}

export interface SevenDayChartGridLine {
  y: number;
  value: number;
  label: string;
}

export interface SevenDayChartGeometry {
  width: number;
  height: number;
  baselineY: number;
  plotLeft: number;
  plotRight: number;
  polylinePoints: string;
  areaPoints: string;
  points: SevenDayChartPointCoord[];
  gridLines: SevenDayChartGridLine[];
}

export interface SevenDayChartUiCopy {
  heading: string;
  subtitle: string;
  allFilterLabel: string;
  indicesFilterLabel: string;
  currenciesFilterLabel: string;
  indicesGroupLabel: string;
  currenciesGroupLabel: string;
  sevenDayChangeLabel: string;
  dayChangeLabel: string;
  highLabel: string;
  lowLabel: string;
  avgLabel: string;
  dayStartLabel: string;
  symbolLabels: Record<SevenDayMarketSymbol, string>;
}

/**
 * Authentische 7-Tage-Schluss- und Referenzwerte aus den aufeinanderfolgenden
 * Tagesausgaben Nr. 15 bis Nr. 21 (27.12.2026 – 02.01.2027).
 */
export const SEVEN_DAY_MARKET_HISTORY: readonly SevenDayMarketSnapshotRow[] = [
  {
    issueNumber: 15,
    shortDate: '27.12.',
    isoDate: '2026-12-27',
    values: {
      SET: 1467.69,
      SET50: 999.15,
      'EUR/THB': 36.4,
      'USD/THB': 33.97,
      'CHF/THB': 39.35,
      'GBP/THB': 43.55,
      'CNY/THB': 5.07,
      'RUB/THB': 0.41,
    },
  },
  {
    issueNumber: 16,
    shortDate: '28.12.',
    isoDate: '2026-12-28',
    values: {
      SET: 1466.25,
      SET50: 998.04,
      'EUR/THB': 36.34,
      'USD/THB': 34.08,
      'CHF/THB': 39.46,
      'GBP/THB': 43.51,
      'CNY/THB': 5.1,
      'RUB/THB': 0.42,
    },
  },
  {
    issueNumber: 17,
    shortDate: '29.12.',
    isoDate: '2026-12-29',
    values: {
      SET: 1484.52,
      SET50: 1008.42,
      'EUR/THB': 36.69,
      'USD/THB': 34.19,
      'CHF/THB': 39.4,
      'GBP/THB': 43.54,
      'CNY/THB': 5.11,
      'RUB/THB': 0.42,
    },
  },
  {
    issueNumber: 18,
    shortDate: '30.12.',
    isoDate: '2026-12-30',
    values: {
      SET: 1487.15,
      SET50: 1010.2,
      'EUR/THB': 36.05,
      'USD/THB': 33.93,
      'CHF/THB': 39.12,
      'GBP/THB': 43.18,
      'CNY/THB': 5.08,
      'RUB/THB': 0.42,
    },
  },
  {
    issueNumber: 19,
    shortDate: '31.12.',
    isoDate: '2026-12-31',
    values: {
      SET: 1487.13,
      SET50: 1009.0,
      'EUR/THB': 35.98,
      'USD/THB': 34.01,
      'CHF/THB': 39.45,
      'GBP/THB': 43.12,
      'CNY/THB': 5.09,
      'RUB/THB': 0.42,
    },
  },
  {
    issueNumber: 20,
    shortDate: '01.01.',
    isoDate: '2027-01-01',
    values: {
      SET: 1487.13,
      SET50: 1009.0,
      'EUR/THB': 36.02,
      'USD/THB': 34.1,
      'CHF/THB': 39.03,
      'GBP/THB': 43.21,
      'CNY/THB': 5.12,
      'RUB/THB': 0.42,
    },
  },
  {
    issueNumber: 21,
    shortDate: '02.01.',
    isoDate: '2027-01-02',
    values: {
      SET: 1487.13,
      SET50: 1009.0,
      'EUR/THB': 35.96,
      'USD/THB': 34.11,
      'CHF/THB': 39.08,
      'GBP/THB': 43.19,
      'CNY/THB': 5.12,
      'RUB/THB': 0.42,
    },
  },
];

export const SEVEN_DAY_CHART_LABELS: Record<LangCode, SevenDayChartUiCopy> = {
  de: {
    heading: 'Historische 7-Tage-Verlaufscharts',
    subtitle: '27.12.2026–02.01.2027 · SET-Indizes & Hauptwährungen im Tagesvergleich',
    allFilterLabel: 'Alle (8)',
    indicesFilterLabel: 'SET-Indizes',
    currenciesFilterLabel: 'Hauptwährungen',
    indicesGroupLabel: 'SET-Indizes Bangkok',
    currenciesGroupLabel: 'Hauptwährungen gegen Baht',
    sevenDayChangeLabel: '7-Tage-Trend',
    dayChangeLabel: 'Vortag',
    highLabel: '7T Hoch',
    lowLabel: '7T Tief',
    avgLabel: '7T Ø',
    dayStartLabel: 'Startwert',
    symbolLabels: {
      SET: 'SET Index Bangkok',
      SET50: 'SET50 Blue Chips',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'US-Dollar / Baht',
      'CHF/THB': 'Schweizer Franken / Baht',
      'GBP/THB': 'Britisches Pfund / Baht',
      'CNY/THB': 'Chinesischer Yuan / Baht',
      'RUB/THB': 'Russischer Rubel / Baht',
    },
  },
  th: {
    heading: 'กราฟย้อนหลัง 7 วัน',
    subtitle: '27 ธ.ค. 2026 – 2 ม.ค. 2027 · ดัชนี SET และสกุลเงินหลักรายวัน',
    allFilterLabel: 'ทั้งหมด (8)',
    indicesFilterLabel: 'ดัชนี SET',
    currenciesFilterLabel: 'สกุลเงินหลัก',
    indicesGroupLabel: 'ดัชนีตลาดหลักทรัพย์ SET',
    currenciesGroupLabel: 'อัตราแลกเปลี่ยนสกุลเงินหลัก',
    sevenDayChangeLabel: 'แนวโน้ม 7 วัน',
    dayChangeLabel: 'เทียบวันก่อน',
    highLabel: 'สูงสุด 7 วัน',
    lowLabel: 'ต่ำสุด 7 วัน',
    avgLabel: 'เฉลี่ย 7 วัน',
    dayStartLabel: 'วันเริ่มต้น',
    symbolLabels: {
      SET: 'ดัชนี SET กรุงเทพฯ',
      SET50: 'ดัชนี SET50 หุ้นใหญ่',
      'EUR/THB': 'ยูโร / บาท',
      'USD/THB': 'ดอลลาร์สหรัฐ / บาท',
      'CHF/THB': 'ฟรังก์สวิส / บาท',
      'GBP/THB': 'ปอนด์สเตอร์ลิง / บาท',
      'CNY/THB': 'หยวนจีน / บาท',
      'RUB/THB': 'รูเบิลรัสเซีย / บาท',
    },
  },
  en: {
    heading: '7-Day Historical Charts',
    subtitle: '27 Dec 2026 – 2 Jan 2027 · SET indices & major currencies daily trajectory',
    allFilterLabel: 'All (8)',
    indicesFilterLabel: 'SET Indices',
    currenciesFilterLabel: 'Major Currencies',
    indicesGroupLabel: 'SET Bangkok Indices',
    currenciesGroupLabel: 'Major Currencies vs. Baht',
    sevenDayChangeLabel: '7-Day Change',
    dayChangeLabel: 'vs. Prior Day',
    highLabel: '7D High',
    lowLabel: '7D Low',
    avgLabel: '7D Avg',
    dayStartLabel: 'Start',
    symbolLabels: {
      SET: 'SET Index Bangkok',
      SET50: 'SET50 Blue Chips',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'US Dollar / Baht',
      'CHF/THB': 'Swiss Franc / Baht',
      'GBP/THB': 'British Pound / Baht',
      'CNY/THB': 'Chinese Yuan / Baht',
      'RUB/THB': 'Russian Ruble / Baht',
    },
  },
  ru: {
    heading: 'Исторические графики за 7 дней',
    subtitle: '27 дек. 2026 – 2 янв. 2027 · Индексы SET и основные валюты по дням',
    allFilterLabel: 'Все (8)',
    indicesFilterLabel: 'Индексы SET',
    currenciesFilterLabel: 'Основные валюты',
    indicesGroupLabel: 'Индексы SET Бангкок',
    currenciesGroupLabel: 'Основные валюты к бату',
    sevenDayChangeLabel: 'За 7 дней',
    dayChangeLabel: 'К пред. дню',
    highLabel: 'Макс. 7д',
    lowLabel: 'Мин. 7д',
    avgLabel: 'Средн. 7д',
    dayStartLabel: 'Начало',
    symbolLabels: {
      SET: 'Индекс SET Бангкок',
      SET50: 'SET50 Голубые фишки',
      'EUR/THB': 'Евро / бат',
      'USD/THB': 'Доллар США / бат',
      'CHF/THB': 'Швейцарский франк / бат',
      'GBP/THB': 'Британский фунт / бат',
      'CNY/THB': 'Китайский юань / бат',
      'RUB/THB': 'Российский рубль / бат',
    },
  },
  zh: {
    heading: '7日历史走势图',
    subtitle: '2026年12月27日–2027年1月2日 · SET指数与主要货币每日走势',
    allFilterLabel: '全部 (8)',
    indicesFilterLabel: 'SET 指数',
    currenciesFilterLabel: '主要货币',
    indicesGroupLabel: '曼谷 SET 指数',
    currenciesGroupLabel: '主要货币兑泰铢',
    sevenDayChangeLabel: '7日涨跌',
    dayChangeLabel: '较前一日',
    highLabel: '7日最高',
    lowLabel: '7日最低',
    avgLabel: '7日均价',
    dayStartLabel: '起始日',
    symbolLabels: {
      SET: '曼谷 SET 综合指数',
      SET50: 'SET50 蓝筹指数',
      'EUR/THB': '欧元 / 泰铢',
      'USD/THB': '美元 / 泰铢',
      'CHF/THB': '瑞士法郎 / 泰铢',
      'GBP/THB': '英镑 / 泰铢',
      'CNY/THB': '人民币 / 泰铢',
      'RUB/THB': '俄罗斯卢布 / 泰铢',
    },
  },
  fr: {
    heading: 'Graphiques historiques sur 7 jours',
    subtitle: '27 déc. 2026 – 2 janv. 2027 · Indices SET et principales devises au jour le jour',
    allFilterLabel: 'Tous (8)',
    indicesFilterLabel: 'Indices SET',
    currenciesFilterLabel: 'Devises majeures',
    indicesGroupLabel: 'Indices SET Bangkok',
    currenciesGroupLabel: 'Principales devises contre le baht',
    sevenDayChangeLabel: 'Variation 7 j',
    dayChangeLabel: 'vs veille',
    highLabel: 'Haut 7 j',
    lowLabel: 'Bas 7 j',
    avgLabel: 'Moy. 7 j',
    dayStartLabel: 'Début',
    symbolLabels: {
      SET: 'Indice SET Bangkok',
      SET50: 'SET50 Valeurs vedettes',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'Dollar US / Baht',
      'CHF/THB': 'Franc suisse / Baht',
      'GBP/THB': 'Livre sterling / Baht',
      'CNY/THB': 'Yuan chinois / Baht',
      'RUB/THB': 'Rouble russe / Baht',
    },
  },
  es: {
    heading: 'Gráficos históricos de 7 días',
    subtitle: '27 dic. 2026 – 2 ene. 2027 · Índices SET y divisas principales día a día',
    allFilterLabel: 'Todos (8)',
    indicesFilterLabel: 'Índices SET',
    currenciesFilterLabel: 'Divisas principales',
    indicesGroupLabel: 'Índices SET Bangkok',
    currenciesGroupLabel: 'Divisas principales frente al baht',
    sevenDayChangeLabel: 'Tendencia 7 d',
    dayChangeLabel: 'vs día ant.',
    highLabel: 'Máx. 7 d',
    lowLabel: 'Mín. 7 d',
    avgLabel: 'Prom. 7 d',
    dayStartLabel: 'Inicio',
    symbolLabels: {
      SET: 'Índice SET Bangkok',
      SET50: 'SET50 Grandes valores',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'Dólar EE. UU. / Baht',
      'CHF/THB': 'Franco suizo / Baht',
      'GBP/THB': 'Libra esterlina / Baht',
      'CNY/THB': 'Yuan chino / Baht',
      'RUB/THB': 'Rublo ruso / Baht',
    },
  },
  it: {
    heading: 'Grafici storici a 7 giorni',
    subtitle: '27 dic. 2026 – 2 gen. 2027 · Indici SET e principali valute giorno per giorno',
    allFilterLabel: 'Tutti (8)',
    indicesFilterLabel: 'Indici SET',
    currenciesFilterLabel: 'Valute principali',
    indicesGroupLabel: 'Indici SET Bangkok',
    currenciesGroupLabel: 'Principali valute contro il baht',
    sevenDayChangeLabel: 'Trend 7 gg',
    dayChangeLabel: 'vs giorno prec.',
    highLabel: 'Max 7 gg',
    lowLabel: 'Min 7 gg',
    avgLabel: 'Media 7 gg',
    dayStartLabel: 'Inizio',
    symbolLabels: {
      SET: 'Indice SET Bangkok',
      SET50: 'SET50 Blue Chip',
      'EUR/THB': 'Euro / Baht',
      'USD/THB': 'Dollaro USA / Baht',
      'CHF/THB': 'Franco svizzero / Baht',
      'GBP/THB': 'Sterlina britannica / Baht',
      'CNY/THB': 'Yuan cinese / Baht',
      'RUB/THB': 'Rublo russo / Baht',
    },
  },
};

export function formatSignedTrendAbs(
  diff: number,
  decimals: number,
  lang: LangCode,
  unit: string = ''
): string {
  const sign = diff > 0.0005 ? '+' : diff < -0.0005 ? '−' : '';
  const suffix = unit ? ` ${unit}` : '';
  return `${sign}${formatTrendNumber(Math.abs(diff), decimals, lang)}${suffix}`;
}

export function buildSevenDayMarketSeries(
  snapshot: ThaiMarketSnapshot = THAI_MARKET_DATA,
  history: readonly SevenDayMarketSnapshotRow[] = SEVEN_DAY_MARKET_HISTORY
): SevenDayMarketSeries[] {
  const liveMap = new Map<SevenDayMarketSymbol, number>();
  for (const row of [...snapshot.stocks, ...snapshot.fx]) {
    if ((SEVEN_DAY_ALL_SYMBOLS as readonly string[]).includes(row.symbol)) {
      const parsed = parseMarketNumeric(row.value);
      if (parsed !== null) {
        liveMap.set(row.symbol as SevenDayMarketSymbol, parsed);
      }
    }
  }

  const normalizedRows = history.map((row, idx) => {
    if (idx !== history.length - 1) return row;
    const mergedValues = { ...row.values };
    for (const sym of SEVEN_DAY_ALL_SYMBOLS) {
      const liveVal = liveMap.get(sym);
      if (liveVal !== undefined) {
        mergedValues[sym] = liveVal;
      }
    }
    return { ...row, values: mergedValues };
  });

  return SEVEN_DAY_ALL_SYMBOLS.map((symbol) => {
    const category: SevenDayMarketCategory = SEVEN_DAY_INDEX_SYMBOLS.includes(symbol)
      ? 'indices'
      : 'currencies';
    const unit = category === 'currencies' ? '฿' : '';
    const decimals = 2;

    const points: SevenDaySeriesPoint[] = normalizedRows.map((row, idx) => {
      const val = row.values[symbol];
      if (idx === 0) {
        return {
          issueNumber: row.issueNumber,
          shortDate: row.shortDate,
          isoDate: row.isoDate,
          value: val,
          prevDiff: null,
          prevPct: null,
          dayDirection: 'flat',
        };
      }
      const prev = normalizedRows[idx - 1].values[symbol];
      const prevDiff = Number((val - prev).toFixed(4));
      const prevPct = prev !== 0 ? (prevDiff / prev) * 100 : 0;
      const dayDirection: 'up' | 'down' | 'flat' =
        prevPct > 0.01 ? 'up' : prevPct < -0.01 ? 'down' : 'flat';
      return {
        issueNumber: row.issueNumber,
        shortDate: row.shortDate,
        isoDate: row.isoDate,
        value: val,
        prevDiff,
        prevPct,
        dayDirection,
      };
    });

    const values = points.map((p) => p.value);
    const firstValue = values[0] ?? 0;
    const latestValue = values[values.length - 1] ?? 0;
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const avgValue = values.length > 0 ? values.reduce((acc, v) => acc + v, 0) / values.length : 0;
    const absChange = Number((latestValue - firstValue).toFixed(4));
    const pctChange = firstValue !== 0 ? (absChange / firstValue) * 100 : 0;
    const direction: 'up' | 'down' | 'flat' =
      pctChange > 0.01 ? 'up' : pctChange < -0.01 ? 'down' : 'flat';

    return {
      symbol,
      category,
      unit,
      decimals,
      points,
      firstValue,
      latestValue,
      minValue,
      maxValue,
      avgValue,
      absChange,
      pctChange,
      direction,
    };
  });
}

export function buildSevenDayChartGeometry(
  series: SevenDayMarketSeries,
  lang: LangCode,
  width: number = 540,
  height: number = 188
): SevenDayChartGeometry {
  const padLeft = 18;
  const padRight = 72;
  const padTop = 18;
  const padBottom = 30;
  const plotLeft = padLeft;
  const plotRight = width - padRight;
  const usableW = Math.max(1, plotRight - plotLeft);
  const usableH = Math.max(1, height - padTop - padBottom);
  const baselineY = Number((height - padBottom).toFixed(1));

  const values = series.points.map((p) => p.value);
  const rawMin = values.length > 0 ? Math.min(...values) : 0;
  const rawMax = values.length > 0 ? Math.max(...values) : 1;
  const rawSpan = rawMax - rawMin;
  const padDomain = rawSpan > 0 ? rawSpan * 0.14 : Math.max(0.01, Math.abs(rawMax) * 0.01);
  const domainMin = rawMin - padDomain;
  const domainMax = rawMax + padDomain;
  const domainSpan = domainMax - domainMin || 1;

  const points: SevenDayChartPointCoord[] = series.points.map((pt, idx) => {
    const x =
      series.points.length <= 1
        ? plotLeft + usableW / 2
        : plotLeft + (idx / (series.points.length - 1)) * usableW;
    const norm = (pt.value - domainMin) / domainSpan;
    const y = padTop + (1 - norm) * usableH;
    return {
      index: idx,
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      shortDate: pt.shortDate,
      value: pt.value,
    };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const first = points[0];
  const last = points[points.length - 1];
  const areaPoints =
    first && last ? `${first.x},${baselineY} ${polylinePoints} ${last.x},${baselineY}` : '';

  const midValue = (rawMax + rawMin) / 2;
  const tickValues = [rawMax, midValue, rawMin];
  const suffix = series.unit ? ` ${series.unit}` : '';
  const gridLines: SevenDayChartGridLine[] = tickValues.map((val) => {
    const norm = (val - domainMin) / domainSpan;
    const y = Number((padTop + (1 - norm) * usableH).toFixed(1));
    return {
      y,
      value: val,
      label: `${formatTrendNumber(val, series.decimals, lang)}${suffix}`,
    };
  });

  return {
    width,
    height,
    baselineY,
    plotLeft,
    plotRight,
    polylinePoints,
    areaPoints,
    points,
    gridLines,
  };
}

export function renderStaticSevenDayMiniSvg(series: SevenDayMarketSeries): string {
  const width = 72;
  const height = 22;
  const geom = buildSparklineGeometry(
    series.points.map((p) => p.value),
    width,
    height,
    3,
    3
  );
  const strokeClass =
    series.direction === 'up'
      ? 'mkt-spark-up'
      : series.direction === 'down'
      ? 'mkt-spark-down'
      : 'mkt-spark-flat';

  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" class="m7-mini-svg ${strokeClass}" role="img" aria-hidden="true">
    <polygon points="${geom.areaPoints}" class="mkt-spark-area" />
    <polyline points="${geom.polylinePoints}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="${geom.lastX}" cy="${geom.lastY}" r="2.2" fill="currentColor" />
  </svg>`;
}

export function renderStaticSevenDayDetailSvg(
  series: SevenDayMarketSeries,
  lang: LangCode,
  activeDayIndex: number = series.points.length - 1
): string {
  const geom = buildSevenDayChartGeometry(series, lang, 540, 188);
  const safeIdx = Math.max(0, Math.min(series.points.length - 1, activeDayIndex));
  const activePt = geom.points[safeIdx] ?? geom.points[geom.points.length - 1];
  const strokeClass =
    series.direction === 'up'
      ? 'mkt-spark-up'
      : series.direction === 'down'
      ? 'mkt-spark-down'
      : 'mkt-spark-flat';

  const gridMarkup = geom.gridLines
    .map(
      (g) => `
    <line x1="${geom.plotLeft}" y1="${g.y}" x2="${geom.plotRight}" y2="${g.y}" class="m7-grid-line" />
    <text x="${geom.plotRight + 6}" y="${Number((g.y + 3.5).toFixed(1))}" class="m7-axis-y">${g.label}</text>`
    )
    .join('');

  const xLabelsMarkup = geom.points
    .map(
      (p) =>
        `<text x="${p.x}" y="${geom.height - 8}" text-anchor="middle" class="m7-axis-x${
          p.index === safeIdx ? ' is-active' : ''
        }">${p.shortDate}</text>`
    )
    .join('');

  const nodesMarkup = geom.points
    .map((p) => {
      const isAct = p.index === safeIdx;
      return `<g class="m7-day-node${isAct ? ' is-active' : ''}" data-m7-day-node="${p.index}">
      <circle cx="${p.x}" cy="${p.y}" r="11" fill="transparent" />
      ${isAct ? `<circle cx="${p.x}" cy="${p.y}" r="6.5" fill="currentColor" opacity="0.16" />` : ''}
      <circle cx="${p.x}" cy="${p.y}" r="${isAct ? '4.2' : '2.8'}" fill="${isAct ? 'currentColor' : 'var(--paper)'}" stroke="currentColor" stroke-width="${isAct ? '1.6' : '1.8'}" />
    </g>`;
    })
    .join('');

  const guideLine = activePt
    ? `<line x1="${activePt.x}" y1="14" x2="${activePt.x}" y2="${geom.baselineY}" class="m7-guide-line" />`
    : '';

  return `<svg viewBox="0 0 ${geom.width} ${geom.height}" class="m7-detail-svg ${strokeClass}" role="img" aria-label="${series.symbol} 7-day chart">
    ${gridMarkup}
    <line x1="${geom.plotLeft}" y1="${geom.baselineY}" x2="${geom.plotRight}" y2="${geom.baselineY}" class="m7-baseline" />
    ${guideLine}
    <polygon points="${geom.areaPoints}" class="mkt-spark-area" />
    <polyline points="${geom.polylinePoints}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    ${nodesMarkup}
    ${xLabelsMarkup}
  </svg>`;
}
