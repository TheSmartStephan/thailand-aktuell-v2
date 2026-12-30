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
 * von THAILAND AKTUELL (Ausgaben Nr. 5 bis Nr. 18, ausgaben/ausgabe-5..18).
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
];

export const MARKET_TREND_LABELS: Record<LangCode, MarketTrendUiCopy> = {
  de: {
    heading: 'Archiv-Verlauf',
    subtitle: 'Ausgaben Nr. 5–18 · SET-Index & Baht-Kurse im Zeitverlauf',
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
    subtitle: 'ฉบับที่ 5–18 · ดัชนี SET และอัตราแลกเปลี่ยนเงินบาท',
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
    subtitle: 'Issues No. 5–18 · SET Index & Baht exchange trajectory',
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
    subtitle: 'Выпуски № 5–18 · Индекс SET и курсы бата',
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
    subtitle: '第 5–18 期 · SET 指数与泰铢汇率走势',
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
    subtitle: 'Numéros 5–18 · Indice SET et cours du baht',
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
    subtitle: 'Ediciones n.º 5–18 · Índice SET y evolución del baht',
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
    subtitle: 'Edizioni n. 5–18 · Indice SET e cambio del baht',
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
