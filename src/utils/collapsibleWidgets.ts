import type { LangCode } from '../data/types';

export type CollapsibleWidgetId =
  | 'front-weather'
  | 'air-uv'
  | 'markets-charts'
  | 'servicebox'
  | 'daily-quiz'
  | 'archive';

export type CollapsibleWidgetState = Record<CollapsibleWidgetId, boolean>;

export const COLLAPSIBLE_WIDGET_STORAGE_KEY = 'thailand_aktuell_widgets_v1';

/**
 * Default open/collapsed state designed to streamline the broadsheet scroll:
 * - Front-Page Weather remains open for instant orientation (collapsible in 1 click).
 * - Secondary deep modules (8-region PM2.5/UV matrix, 7-day market charts, Service Desk,
 *   Daily Quiz, and 16-issue Archive) start compact with live 1-line broadsheet summary bars
 *   and expand smoothly on demand or when navigated to via anchor links.
 */
export const DEFAULT_COLLAPSIBLE_STATE: CollapsibleWidgetState = {
  'front-weather': true,
  'air-uv': false,
  'markets-charts': false,
  servicebox: false,
  'daily-quiz': false,
  archive: false,
};

export const COLLAPSIBLE_WIDGET_IDS: readonly CollapsibleWidgetId[] = [
  'front-weather',
  'air-uv',
  'markets-charts',
  'servicebox',
  'daily-quiz',
  'archive',
] as const;

export interface CollapsibleWidgetUiLabels {
  expandLabel: string;
  collapseLabel: string;
  weatherCitiesCountLabel: (count: number) => string;
  marketsChartsSummaryLabel: string;
  serviceSummaryLabel: string;
  quizSummaryLabel: (correct: number, answered: number, total: number) => string;
  archiveSummaryLabel: (count: number) => string;
}

export const COLLAPSIBLE_WIDGET_LABELS: Record<LangCode, CollapsibleWidgetUiLabels> = {
  de: {
    expandLabel: 'Aufklappen',
    collapseLabel: 'Einklappen',
    weatherCitiesCountLabel: (n) => `${n} Regionen`,
    marketsChartsSummaryLabel: '7-Tage-Verlaufscharts (SET & 6 Währungen)',
    serviceSummaryLabel: 'Feiertage · Einreise & TDAC · Visa-Rechner · Budget · Sprachkarte · Botschaften · Wetter-Studio · Horoskop',
    quizSummaryLabel: (c, a, t) => (a > 0 ? `Stand: ${c}/${t} richtig (${a}/${t} beantwortet)` : `${t} Fragen zur heutigen Ausgabe`),
    archiveSummaryLabel: (n) => `${n} Ausgaben durchsuchen & filtern`,
  },
  th: {
    expandLabel: 'ขยายดู',
    collapseLabel: 'ย่อเก็บ',
    weatherCitiesCountLabel: (n) => `${n} พื้นที่`,
    marketsChartsSummaryLabel: 'กราฟย้อนหลัง 7 วัน (SET และ 6 สกุลเงิน)',
    serviceSummaryLabel: 'วันหยุด · เข้าประเทศ & TDAC · คำนวณวีซ่า · งบเดินทาง · วลีไทย · สถานทูต · เรดาร์ฝน · ดวงรายวัน',
    quizSummaryLabel: (c, a, t) => (a > 0 ? `คะแนน: ${c}/${t} (ตอบแล้ว ${a}/${t})` : `${t} คำถามประจำฉบับวันนี้`),
    archiveSummaryLabel: (n) => `ค้นหาและกรอง ${n} ฉบับย้อนหลัง`,
  },
  en: {
    expandLabel: 'Expand',
    collapseLabel: 'Collapse',
    weatherCitiesCountLabel: (n) => `${n} regions`,
    marketsChartsSummaryLabel: '7-Day Historical Charts (SET & 6 Currencies)',
    serviceSummaryLabel: 'Holidays · Entry & TDAC · Visa Calc · Budget · Thai Phrases · Embassies · Weather Studio · Horoscope',
    quizSummaryLabel: (c, a, t) => (a > 0 ? `Score: ${c}/${t} (${a}/${t} answered)` : `${t} questions on today’s edition`),
    archiveSummaryLabel: (n) => `Search & filter ${n} archived issues`,
  },
  ru: {
    expandLabel: 'Развернуть',
    collapseLabel: 'Свернуть',
    weatherCitiesCountLabel: (n) => `${n} рег.`,
    marketsChartsSummaryLabel: '7-дневные графики (SET и 6 валют)',
    serviceSummaryLabel: 'Праздники · Въезд и TDAC · Виза · Бюджет · Разговорник · Посольства · Радар · Гороскоп',
    quizSummaryLabel: (c, a, t) => (a > 0 ? `Счёт: ${c}/${t} (отвечено ${a}/${t})` : `${t} вопросов по сегодняшнему выпуску`),
    archiveSummaryLabel: (n) => `Поиск по ${n} архивным выпускам`,
  },
  zh: {
    expandLabel: '展开',
    collapseLabel: '收起',
    weatherCitiesCountLabel: (n) => `${n} 个地区`,
    marketsChartsSummaryLabel: '7 日历史走势图 (SET 与 6 种货币)',
    serviceSummaryLabel: '节假日 · 入境与TDAC · 签证计算 · 预算 · 泰语短语 · 使领馆 · 气象雷达 · 运势',
    quizSummaryLabel: (c, a, t) => (a > 0 ? `得分：${c}/${t}（已答 ${a}/${t}）` : `本期 ${t} 道新闻问答`),
    archiveSummaryLabel: (n) => `检索与筛选全部 ${n} 期往期归档`,
  },
  fr: {
    expandLabel: 'Déplier',
    collapseLabel: 'Réduire',
    weatherCitiesCountLabel: (n) => `${n} régions`,
    marketsChartsSummaryLabel: 'Graphiques 7 jours (SET & 6 devises)',
    serviceSummaryLabel: 'Jours fériés · Entrée & TDAC · Visa · Budget · Lexique · Ambassades · Studio météo · Horoscope',
    quizSummaryLabel: (c, a, t) => (a > 0 ? `Score : ${c}/${t} (${a}/${t} répondues)` : `${t} questions sur l’édition du jour`),
    archiveSummaryLabel: (n) => `Rechercher parmi ${n} éditions archivées`,
  },
  es: {
    expandLabel: 'Expandir',
    collapseLabel: 'Contraer',
    weatherCitiesCountLabel: (n) => `${n} regiones`,
    marketsChartsSummaryLabel: 'Gráficos de 7 días (SET y 6 divisas)',
    serviceSummaryLabel: 'Festivos · Entrada y TDAC · Visado · Presupuesto · Frases · Embajadas · Estudio meteo · Horóscopo',
    quizSummaryLabel: (c, a, t) => (a > 0 ? `Resultado: ${c}/${t} (${a}/${t} respondidas)` : `${t} preguntas sobre la edición de hoy`),
    archiveSummaryLabel: (n) => `Buscar y filtrar ${n} ediciones archivadas`,
  },
  it: {
    expandLabel: 'Espandi',
    collapseLabel: 'Comprimi',
    weatherCitiesCountLabel: (n) => `${n} regioni`,
    marketsChartsSummaryLabel: 'Grafici a 7 giorni (SET e 6 valute)',
    serviceSummaryLabel: 'Festività · Ingresso e TDAC · Visto · Budget · Frasi · Ambasciate · Studio meteo · Oroscopo',
    quizSummaryLabel: (c, a, t) => (a > 0 ? `Punteggio: ${c}/${t} (${a}/${t} risposte)` : `${t} domande sull’edizione di oggi`),
    archiveSummaryLabel: (n) => `Cerca e filtra ${n} edizioni in archivio`,
  },
};

export function sanitizeCollapsibleWidgetState(input: unknown): CollapsibleWidgetState {
  const out: CollapsibleWidgetState = { ...DEFAULT_COLLAPSIBLE_STATE };
  if (!input || typeof input !== 'object') return out;
  const obj = input as Record<string, unknown>;
  for (const id of COLLAPSIBLE_WIDGET_IDS) {
    if (typeof obj[id] === 'boolean') {
      out[id] = obj[id] as boolean;
    }
  }
  return out;
}

export function loadCollapsibleWidgetState(
  storage?: Pick<Storage, 'getItem'> | null
): CollapsibleWidgetState {
  const target =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;
  if (!target) {
    return { ...DEFAULT_COLLAPSIBLE_STATE };
  }
  try {
    const raw = target.getItem(COLLAPSIBLE_WIDGET_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_COLLAPSIBLE_STATE };
    return sanitizeCollapsibleWidgetState(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_COLLAPSIBLE_STATE };
  }
}

export function saveCollapsibleWidgetState(
  state: CollapsibleWidgetState,
  storage?: Pick<Storage, 'setItem'> | null
): CollapsibleWidgetState {
  const safe = sanitizeCollapsibleWidgetState(state);
  const target =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;
  if (target) {
    try {
      target.setItem(COLLAPSIBLE_WIDGET_STORAGE_KEY, JSON.stringify(safe));
    } catch {
      // Ignore private-mode storage errors
    }
  }
  return safe;
}

export function toggleCollapsibleWidget(
  state: CollapsibleWidgetState,
  id: CollapsibleWidgetId
): CollapsibleWidgetState {
  return {
    ...state,
    [id]: !state[id],
  };
}

export function setCollapsibleWidgetOpen(
  state: CollapsibleWidgetState,
  id: CollapsibleWidgetId,
  open: boolean
): CollapsibleWidgetState {
  if (state[id] === open) return state;
  return {
    ...state,
    [id]: open,
  };
}
