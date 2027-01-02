import { LANGUAGES, type LangCode } from '../data/types';
import { WEATHER_RADAR_HUBS, type WeatherAlertSeverity } from './weatherSatellite';

export type BreakingItemKind = 'breaking' | 'weather';
export type BreakingItemSeverity = 'urgent' | 'warning' | 'info';

export interface BreakingNewsItem {
  id: string;
  kind: BreakingItemKind;
  severity: BreakingItemSeverity;
  timestamp: string;
  /** Either an article/section anchor like '#nat-1' or 'service:weather' to open the Service Desk Weather Studio */
  targetAnchor: string;
  enabled: boolean;
  texts: Record<LangCode, string>;
}

export interface BreakingTickerConfig {
  enabled: boolean;
  includeWeatherAlerts: boolean;
  speedSeconds: number;
  items: BreakingNewsItem[];
}

export interface ResolvedTickerEntry {
  id: string;
  kind: BreakingItemKind;
  severity: BreakingItemSeverity;
  timestamp: string;
  targetAnchor: string;
  text: string;
  source: 'editorial' | 'weather-auto';
}

export interface NewBreakingItemDraft {
  primaryText: string;
  translations?: Partial<Record<LangCode, string>>;
  kind?: BreakingItemKind;
  severity?: BreakingItemSeverity;
  timestamp?: string;
  targetAnchor?: string;
}

export interface BreakingTickerUiLabels {
  regionAriaLabel: string;
  tickerBadge: string;
  weatherTag: string;
  breakingTag: string;
  infoTag: string;
  pauseLabel: string;
  resumeLabel: string;
  pauseAriaLabel: string;
  resumeAriaLabel: string;
  editButtonLabel: string;
  mastheadButtonLabel: string;
  hiddenBadgeLabel: string;
  jumpArticleHint: string;
  jumpWeatherHint: string;
}

export const BREAKING_TICKER_STORAGE_KEY = 'thailand_aktuell_issue21_breaking_ticker_v1';
export const MAX_BREAKING_ITEMS = 12;
export const DEFAULT_TICKER_SPEED_SECONDS = 44;

const ALL_LANG_CODES: readonly LangCode[] = LANGUAGES.map((l) => l.code);

export const BREAKING_TICKER_LABELS: Record<LangCode, BreakingTickerUiLabels> = {
  de: {
    regionAriaLabel: 'Eilmeldungen und akute Unwetterwarnungen',
    tickerBadge: 'Eilmeldung',
    weatherTag: 'Unwetter',
    breakingTag: 'Eil',
    infoTag: 'Update',
    pauseLabel: 'Pause',
    resumeLabel: 'Weiter',
    pauseAriaLabel: 'Eilmeldungs-Ticker anhalten',
    resumeAriaLabel: 'Eilmeldungs-Ticker fortsetzen',
    editButtonLabel: 'Ticker bearbeiten',
    mastheadButtonLabel: 'Ticker',
    hiddenBadgeLabel: 'Aus',
    jumpArticleHint: 'Direkt zum Artikel springen',
    jumpWeatherHint: 'Wetter-Studio im Service öffnen',
  },
  th: {
    regionAriaLabel: 'ข่าวด่วนและประกาศเตือนภัยสภาพอากาศ',
    tickerBadge: 'ข่าวด่วน',
    weatherTag: 'เตือนอากาศ',
    breakingTag: 'ด่วน',
    infoTag: 'อัปเดต',
    pauseLabel: 'หยุด',
    resumeLabel: 'เล่นต่อ',
    pauseAriaLabel: 'หยุดแถบข่าวด่วนชั่วคราว',
    resumeAriaLabel: 'เล่นแถบข่าวด่วนต่อ',
    editButtonLabel: 'แก้ไขแถบข่าว',
    mastheadButtonLabel: 'ข่าวด่วน',
    hiddenBadgeLabel: 'ปิด',
    jumpArticleHint: 'ข้ามไปยังบทความ',
    jumpWeatherHint: 'เปิดสตูดิโอพยากรณ์อากาศ',
  },
  en: {
    regionAriaLabel: 'Breaking news and urgent weather alerts',
    tickerBadge: 'Breaking',
    weatherTag: 'Weather',
    breakingTag: 'Urgent',
    infoTag: 'Update',
    pauseLabel: 'Pause',
    resumeLabel: 'Resume',
    pauseAriaLabel: 'Pause breaking news ticker',
    resumeAriaLabel: 'Resume breaking news ticker',
    editButtonLabel: 'Edit ticker',
    mastheadButtonLabel: 'Ticker',
    hiddenBadgeLabel: 'Off',
    jumpArticleHint: 'Jump to article',
    jumpWeatherHint: 'Open Weather Studio in Service Desk',
  },
  ru: {
    regionAriaLabel: 'Срочные новости и штормовые предупреждения',
    tickerBadge: 'Срочно',
    weatherTag: 'Погода',
    breakingTag: 'Молния',
    infoTag: 'Обновл.',
    pauseLabel: 'Пауза',
    resumeLabel: 'Далее',
    pauseAriaLabel: 'Приостановить бегущую строку',
    resumeAriaLabel: 'Возобновить бегущую строку',
    editButtonLabel: 'Настроить тикер',
    mastheadButtonLabel: 'Тикер',
    hiddenBadgeLabel: 'Выкл',
    jumpArticleHint: 'Перейти к статье',
    jumpWeatherHint: 'Открыть погодную студию в сервисе',
  },
  zh: {
    regionAriaLabel: '突发快讯与紧急天气预警',
    tickerBadge: '突发快讯',
    weatherTag: '天气预警',
    breakingTag: '快讯',
    infoTag: '更新',
    pauseLabel: '暂停',
    resumeLabel: '继续',
    pauseAriaLabel: '暂停滚动快讯',
    resumeAriaLabel: '继续滚动快讯',
    editButtonLabel: '编辑快讯栏',
    mastheadButtonLabel: '快讯栏',
    hiddenBadgeLabel: '已隐藏',
    jumpArticleHint: '跳转至正文报道',
    jumpWeatherHint: '打开服务台气象中心',
  },
  fr: {
    regionAriaLabel: 'Dernières dépêches et alertes météo urgentes',
    tickerBadge: 'Flash Info',
    weatherTag: 'Météo',
    breakingTag: 'Urgent',
    infoTag: 'Point',
    pauseLabel: 'Pause',
    resumeLabel: 'Lire',
    pauseAriaLabel: 'Mettre le bandeau d’actualités en pause',
    resumeAriaLabel: 'Reprendre le bandeau d’actualités',
    editButtonLabel: 'Modifier le bandeau',
    mastheadButtonLabel: 'Flash',
    hiddenBadgeLabel: 'Masqué',
    jumpArticleHint: 'Aller directement à l’article',
    jumpWeatherHint: 'Ouvrir le Studio Météo dans Services',
  },
  es: {
    regionAriaLabel: 'Última hora y alertas meteorológicas urgentes',
    tickerBadge: 'Última Hora',
    weatherTag: 'Alerta',
    breakingTag: 'Urgente',
    infoTag: 'Aviso',
    pauseLabel: 'Pausa',
    resumeLabel: 'Seguir',
    pauseAriaLabel: 'Pausar teletipo de última hora',
    resumeAriaLabel: 'Reanudar teletipo de última hora',
    editButtonLabel: 'Editar teletipo',
    mastheadButtonLabel: 'Teletipo',
    hiddenBadgeLabel: 'Oculto',
    jumpArticleHint: 'Ir directamente al artículo',
    jumpWeatherHint: 'Abrir Estudio del Tiempo en Servicio',
  },
  it: {
    regionAriaLabel: 'Ultime notizie e allerte meteo urgenti',
    tickerBadge: 'Ultim’ora',
    weatherTag: 'Allerta',
    breakingTag: 'Flash',
    infoTag: 'Aggiorn.',
    pauseLabel: 'Pausa',
    resumeLabel: 'Riprendi',
    pauseAriaLabel: 'Metti in pausa la barra ultim’ora',
    resumeAriaLabel: 'Riprendi la barra ultim’ora',
    editButtonLabel: 'Modifica ticker',
    mastheadButtonLabel: 'Ticker',
    hiddenBadgeLabel: 'Spento',
    jumpArticleHint: 'Vai subito all’articolo',
    jumpWeatherHint: 'Apri Studio Meteo nei Servizi',
  },
};

const DEFAULT_BREAKING_ITEMS: readonly BreakingNewsItem[] = [
  {
    id: 'brk-21-mfa-warroom',
    kind: 'breaking',
    severity: 'urgent',
    timestamp: '08:15 ICT',
    targetAnchor: '#article-nat-1',
    enabled: true,
    texts: {
      de: 'Nahost-Eskalation: Thailands Außenministerium aktiviert „War Room“ für über 76.000 Thais in Israel und Iran – bisher keine thailändischen Opfer, einzelne Flugstreichungen ab Bangkok',
      th: 'ตะวันออกกลางตึงเครียด: กระทรวงการต่างประเทศตั้ง “วอร์รูม” ติดตามคนไทยกว่า 76,000 คนในอิสราเอลและอิหร่าน ยังไม่มีรายงานผู้บาดเจ็บ เที่ยวบินบางสายการบินปรับตาราง',
      en: 'Middle East escalation: Thailand’s Foreign Ministry activates emergency war room for 76,000+ Thais in Israel and Iran — no Thai casualties reported; select flights disrupted',
      ru: 'Эскалация на Ближнем Востоке: МИД Таиланда открыл оперативный штаб для 76 000+ граждан в Израиле и Иране — пострадавших среди тайцев нет, часть рейсов отменена',
      zh: '中东局势升级：泰国外交部启动应急指挥室追踪以色列及伊朗7.6万余名泰籍公民，暂无泰籍伤亡，部分中东航线受影响',
      fr: 'Escalade au Moyen-Orient : Bangkok active une cellule de crise pour plus de 76 000 Thaïlandais en Israël et en Iran — aucune victime thaïlandaise signalée',
      es: 'Escalada en Oriente Medio: Tailandia activa una sala de crisis para más de 76.000 ciudadanos en Israel e Irán — sin víctimas tailandesas, vuelos afectados',
      it: 'Escalation in Medio Oriente: il ministero degli Esteri attiva la sala crisi per oltre 76.000 thailandesi in Israele e Iran — nessuna vittima, alcuni voli cancellati',
    },
  },
  {
    id: 'brk-21-seven-days-day4',
    kind: 'breaking',
    severity: 'warning',
    timestamp: '08:45 ICT',
    targetAnchor: '#article-nat-2',
    enabled: true,
    texts: {
      de: '„Sieben gefährliche Tage“ – Viertagesbilanz (29.12.–01.01.): 762 Unfälle (−23,6 %), 710 Verletzte, 165 Tote – Rückreise-Stau auf M6 und Mittraphap',
      th: 'สรุป 4 วัน “7 วันอันตราย” (29 ธ.ค.–1 ม.ค.): อุบัติเหตุ 762 ครั้ง (−23.6%) บาดเจ็บ 710 เสียชีวิต 165 ราย – รถขากลับแน่น M6 และมิตรภาพ',
      en: '“Seven Dangerous Days” 4-day toll (29 Dec–1 Jan): 762 crashes (−23.6%), 710 injured, 165 deaths — heavy Jan 2 return gridlock on M6 & Mittraphap',
      ru: 'Итоги 4 дней «Семи опасных дней» (29 дек.–1 янв.): 762 ДТП (−23,6 %), 710 раненых, 165 погибших — пробки на M6 и Миттрапхап',
      zh: '“七天危险期”四日统计（12月29日–1月1日）：事故762起（降23.6%）、伤710人、亡165人——M6与友谊公路返程拥堵',
      fr: 'Bilan 4 jours des « Sept Jours Dangereux » (29 déc.–1er janv.) : 762 accidents (−23,6 %), 710 blessés, 165 morts — bouchons sur M6 et Mittraphap',
      es: 'Balance de 4 días de los «Siete Días Peligrosos» (29 dic.–1 ene.): 762 accidentes (−23,6 %), 710 heridos, 165 fallecidos — atascos en M6 y Mittraphap',
      it: 'Bilancio di 4 giorni dei «Sette giorni pericolosi» (29 dic.–1° gen.): 762 incidenti (−23,6 %), 710 feriti, 165 vittime — code su M6 e Mittraphap',
    },
  },
  {
    id: 'brk-21-cold-surge-gulf',
    kind: 'breaking',
    severity: 'info',
    timestamp: '09:10 ICT',
    targetAnchor: '#article-nat-5',
    enabled: true,
    texts: {
      de: 'Kaltfront erreicht Thailand: −2 bis −4 °C im Isaan, frischer Wind klärt Bangkoks Luft, rote Flaggen in Pattaya & 95 % Regenwarnung für Koh Samui',
      th: 'ลมหนาวแผ่ถึงไทยแล้ว: อีสานลดฮวบ 2–4 °C ลมแรงช่วยไล่ฝุ่น กทม. พัทยาปักธงแดงคลื่นแรง และสมุยเตือนฝน 95%',
      en: 'Cold surge arrives: Isaan drops 2–4 °C, brisk winds clear Bangkok smog, Pattaya raises red sea flags, and Koh Samui faces 95% monsoon rain',
      ru: 'Холодный фронт пришёл в Таиланд: в Исане −2…−4 °C, ветер очистил Бангкок, в Паттайе красные флаги, на Самуи ливни (95 %)',
      zh: '冷锋抵达泰国：伊桑骤降2–4 °C、清风吹散曼谷雾霾、芭堤雅挂海况红旗、苏梅岛发布95%降雨预警',
      fr: 'Vague fraîche sur la Thaïlande : −2 à −4 °C en Isaan, air purifié à Bangkok, drapeaux rouges à Pattaya et alerte pluie (95 %) à Koh Samui',
      es: 'Llega el frente frío: Isaan baja 2–4 °C, el viento despeja Bangkok, banderas rojas en Pattaya y alerta de lluvia (95 %) en Koh Samui',
      it: 'Arriva il fronte freddo: Isaan a −2/-4 °C, vento pulisce Bangkok, bandiere rosse a Pattaya e allerta pioggia (95 %) a Koh Samui',
    },
  },
];

function cloneItem(item: BreakingNewsItem): BreakingNewsItem {
  return {
    ...item,
    texts: { ...item.texts },
  };
}

export function getDefaultBreakingTickerConfig(): BreakingTickerConfig {
  return {
    enabled: false,
    includeWeatherAlerts: true,
    speedSeconds: DEFAULT_TICKER_SPEED_SECONDS,
    items: DEFAULT_BREAKING_ITEMS.map(cloneItem),
  };
}

const BARE_ARTICLE_ANCHOR_RE = /^#((?:nat|bkk|pty|pat|samui|chang|phuket|cm|isaan)-\d+)$/i;

export function sanitizeTargetAnchor(raw: unknown): string {
  if (typeof raw !== 'string') return '#article-nat-1';
  const trimmed = raw.trim();
  if (trimmed === 'service:weather') return 'service:weather';
  const bareMatch = trimmed.match(BARE_ARTICLE_ANCHOR_RE);
  if (bareMatch) {
    return `#article-${bareMatch[1].toLowerCase()}`;
  }
  if (/^#[a-zA-Z][a-zA-Z0-9_-]{0,63}$/.test(trimmed)) {
    return trimmed;
  }
  return '#article-nat-1';
}

export function sanitizeTickerText(raw: unknown, maxLen = 190): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function sanitizeTickerTimestamp(raw: unknown): string {
  const cleaned = sanitizeTickerText(raw, 20);
  if (!cleaned) return 'LIVE ICT';
  return cleaned;
}

function buildLocalizedTexts(
  primaryText: string,
  partial?: Partial<Record<LangCode, string>>
): Record<LangCode, string> {
  const fallback = sanitizeTickerText(primaryText);
  const out = {} as Record<LangCode, string>;
  for (const lang of ALL_LANG_CODES) {
    const candidate = partial ? sanitizeTickerText(partial[lang]) : '';
    out[lang] = candidate || fallback;
  }
  return out;
}

export function sanitizeBreakingTickerConfig(raw: unknown): BreakingTickerConfig {
  const defaults = getDefaultBreakingTickerConfig();
  if (!raw || typeof raw !== 'object') return defaults;
  const obj = raw as Record<string, unknown>;

  const enabled = typeof obj.enabled === 'boolean' ? obj.enabled : defaults.enabled;
  const includeWeatherAlerts =
    typeof obj.includeWeatherAlerts === 'boolean'
      ? obj.includeWeatherAlerts
      : defaults.includeWeatherAlerts;
  const rawSpeed = typeof obj.speedSeconds === 'number' && Number.isFinite(obj.speedSeconds)
    ? Math.round(obj.speedSeconds)
    : defaults.speedSeconds;
  const speedSeconds = Math.min(90, Math.max(20, rawSpeed));

  if (!Array.isArray(obj.items)) {
    return { enabled, includeWeatherAlerts, speedSeconds, items: defaults.items };
  }

  const defaultById = new Map(DEFAULT_BREAKING_ITEMS.map((d) => [d.id, d]));
  const seenIds = new Set<string>();
  const sanitizedItems: BreakingNewsItem[] = [];
  for (const entry of obj.items) {
    if (sanitizedItems.length >= MAX_BREAKING_ITEMS) break;
    if (!entry || typeof entry !== 'object') continue;
    const item = entry as Record<string, unknown>;
    const rawId = typeof item.id === 'string' ? item.id.trim().replace(/[^a-zA-Z0-9_-]/g, '') : '';
    const id = rawId && !seenIds.has(rawId) ? rawId.slice(0, 48) : `brk-${sanitizedItems.length + 1}`;
    seenIds.add(id);

    const rawTexts = item.texts && typeof item.texts === 'object' ? { ...(item.texts as Partial<Record<LangCode, string>>) } : {};
    const defaultMatch = defaultById.get(id);
    if (defaultMatch) {
      for (const code of ALL_LANG_CODES) {
        const candidate = sanitizeTickerText(rawTexts[code]);
        if (
          !candidate ||
          (code !== 'de' && candidate === sanitizeTickerText(defaultMatch.texts.de) && defaultMatch.texts[code])
        ) {
          rawTexts[code] = defaultMatch.texts[code];
        }
      }
    }
    const firstValidText =
      sanitizeTickerText(rawTexts.de) ||
      sanitizeTickerText(rawTexts.en) ||
      ALL_LANG_CODES.map((code) => sanitizeTickerText(rawTexts[code])).find(Boolean) ||
      '';
    if (!firstValidText) continue;

    const kind: BreakingItemKind = item.kind === 'weather' ? 'weather' : 'breaking';
    const severity: BreakingItemSeverity =
      item.severity === 'urgent' || item.severity === 'warning' || item.severity === 'info'
        ? item.severity
        : kind === 'weather'
          ? 'warning'
          : 'urgent';

    sanitizedItems.push({
      id,
      kind,
      severity,
      timestamp: sanitizeTickerTimestamp(item.timestamp),
      targetAnchor: sanitizeTargetAnchor(item.targetAnchor),
      enabled: typeof item.enabled === 'boolean' ? item.enabled : true,
      texts: buildLocalizedTexts(firstValidText, rawTexts),
    });
  }

  return {
    enabled,
    includeWeatherAlerts,
    speedSeconds,
    items: sanitizedItems,
  };
}

function severityRank(sev: WeatherAlertSeverity): number {
  switch (sev) {
    case 'severe':
      return 3;
    case 'warning':
      return 2;
    case 'advisory':
      return 1;
    default:
      return 0;
  }
}

/**
 * Extracts active severe/warning (and top coastal advisory) weather alerts directly from
 * WEATHER_RADAR_HUBS so acute TMD weather warnings always surface in the top breaking ticker
 * and link straight into the Service Desk Weather Studio.
 */
export function extractActiveWeatherTickerItems(lang: LangCode): ResolvedTickerEntry[] {
  const acute = WEATHER_RADAR_HUBS.filter(
    (h) => h.defaultSeverity === 'severe' || h.defaultSeverity === 'warning'
  ).sort((a, b) => severityRank(b.defaultSeverity) - severityRank(a.defaultSeverity));

  const advisories = WEATHER_RADAR_HUBS.filter((h) => h.defaultSeverity === 'advisory');
  const selected = [...acute];
  if (selected.length < 2 && advisories.length > 0) {
    // Prioritize coastal wind/wave advisory (Pattaya) when fewer than 2 acute warnings exist
    const pattaya = advisories.find((h) => h.id === 'pattaya') ?? advisories[0];
    if (pattaya && !selected.some((h) => h.id === pattaya.id)) {
      selected.push(pattaya);
    }
  }

  return selected.map((hub) => ({
    id: `wx-auto-${hub.id}`,
    kind: 'weather' as const,
    severity: hub.defaultSeverity === 'severe' || hub.defaultSeverity === 'warning' ? 'urgent' : 'warning',
    timestamp: 'TMD 31.12.',
    targetAnchor: 'service:weather',
    text: `${hub.names[lang]}: ${hub.defaultAlertTitle[lang]}`,
    source: 'weather-auto' as const,
  }));
}

/**
 * Resolves the final ordered list of visible ticker entries for the active language,
 * interleaving enabled editorial breaking items with acute TMD weather alerts when enabled.
 */
export function resolveBreakingTickerEntries(
  config: BreakingTickerConfig,
  lang: LangCode
): ResolvedTickerEntry[] {
  if (!config.enabled) return [];

  const editorialEntries: ResolvedTickerEntry[] = config.items
    .filter((item) => item.enabled)
    .map((item) => {
      const text =
        sanitizeTickerText(item.texts[lang]) ||
        sanitizeTickerText(item.texts.de) ||
        sanitizeTickerText(item.texts.en);
      return {
        id: item.id,
        kind: item.kind,
        severity: item.severity,
        timestamp: item.timestamp,
        targetAnchor: item.targetAnchor,
        text,
        source: 'editorial' as const,
      };
    })
    .filter((entry) => entry.text.length > 0);

  const weatherEntries = config.includeWeatherAlerts ? extractActiveWeatherTickerItems(lang) : [];

  if (editorialEntries.length === 0) return weatherEntries;
  if (weatherEntries.length === 0) return editorialEntries;

  // Interleave acute weather alerts cleanly right after the lead editorial breaking item
  return [editorialEntries[0], ...weatherEntries, ...editorialEntries.slice(1)];
}

export function addBreakingNewsItem(
  config: BreakingTickerConfig,
  draft: NewBreakingItemDraft
): BreakingTickerConfig {
  const cleanPrimary = sanitizeTickerText(draft.primaryText);
  if (!cleanPrimary) {
    return config;
  }
  const kind: BreakingItemKind = draft.kind === 'weather' ? 'weather' : 'breaking';
  const severity: BreakingItemSeverity =
    draft.severity ?? (kind === 'weather' ? 'warning' : 'urgent');
  const nextId = `brk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  const newItem: BreakingNewsItem = {
    id: nextId,
    kind,
    severity,
    timestamp: sanitizeTickerTimestamp(draft.timestamp),
    targetAnchor: sanitizeTargetAnchor(draft.targetAnchor),
    enabled: true,
    texts: buildLocalizedTexts(cleanPrimary, draft.translations),
  };

  return {
    ...config,
    enabled: true,
    items: [newItem, ...config.items].slice(0, MAX_BREAKING_ITEMS),
  };
}

export function removeBreakingNewsItem(
  config: BreakingTickerConfig,
  id: string
): BreakingTickerConfig {
  return {
    ...config,
    items: config.items.filter((item) => item.id !== id),
  };
}

export function toggleBreakingNewsItem(
  config: BreakingTickerConfig,
  id: string
): BreakingTickerConfig {
  return {
    ...config,
    items: config.items.map((item) =>
      item.id === id ? { ...item, enabled: !item.enabled } : item
    ),
  };
}

export function moveBreakingNewsItem(
  config: BreakingTickerConfig,
  id: string,
  direction: -1 | 1
): BreakingTickerConfig {
  const idx = config.items.findIndex((item) => item.id === id);
  if (idx < 0) return config;
  const targetIdx = idx + direction;
  if (targetIdx < 0 || targetIdx >= config.items.length) return config;
  const next = [...config.items];
  const [moved] = next.splice(idx, 1);
  next.splice(targetIdx, 0, moved);
  return { ...config, items: next };
}

export function toggleTickerEnabled(config: BreakingTickerConfig): BreakingTickerConfig {
  return { ...config, enabled: !config.enabled };
}

export function toggleTickerWeatherAlerts(config: BreakingTickerConfig): BreakingTickerConfig {
  return { ...config, includeWeatherAlerts: !config.includeWeatherAlerts };
}

export function loadBreakingTickerFromStorage(
  storage?: Pick<Storage, 'getItem'>
): BreakingTickerConfig {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return getDefaultBreakingTickerConfig();
  try {
    const raw = store.getItem(BREAKING_TICKER_STORAGE_KEY);
    if (!raw) return getDefaultBreakingTickerConfig();
    return sanitizeBreakingTickerConfig(JSON.parse(raw));
  } catch {
    return getDefaultBreakingTickerConfig();
  }
}

export function saveBreakingTickerToStorage(
  config: BreakingTickerConfig,
  storage?: Pick<Storage, 'setItem'>
): BreakingTickerConfig {
  const clean = sanitizeBreakingTickerConfig(config);
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (store) {
    try {
      store.setItem(BREAKING_TICKER_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore quota errors gracefully
    }
  }
  return clean;
}

export function formatCurrentBangkokTimeLabel(date: Date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Bangkok',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
    return `${formatted} ICT`;
  } catch {
    return 'LIVE ICT';
  }
}
