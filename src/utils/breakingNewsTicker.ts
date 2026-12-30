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

export const BREAKING_TICKER_STORAGE_KEY = 'thailand_aktuell_issue18_breaking_ticker_v1';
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
    id: 'brk-18-seven-days',
    kind: 'breaking',
    severity: 'urgent',
    timestamp: '08:30 ICT',
    targetAnchor: '#article-nat-1',
    enabled: true,
    texts: {
      de: 'Tag 2 der „Sieben gefährlichen Tage“: 40.000 Polizisten & 50-mg-Null-Toleranz-Kontrollen – Gegenfahrspuren auf dem Mittraphap Highway aktiv',
      th: 'วันที่ 2 “7 วันอันตราย”: ตำรวจ 40,000 นายคุมเข้มทั่วไทย เป่าแอลกอฮอล์เกิน 50 มก. จับทันที – เปิดช่องทางพิเศษถนนมิตรภาพรับคลื่นกลับบ้าน',
      en: 'Day 2 of “Seven Dangerous Days”: 40,000 police enforce 50 mg/100 ml zero-tolerance DUI checks as reversible lanes open on Mittraphap Highway',
      ru: 'День 2 «Семи опасных дней»: 40 000 полицейских проверяют водителей на порог 50 мг/100 мл — на трассе Миттрапхап открыты реверсивные полосы',
      zh: '“七天危险期”第2天：4万警力全线严查50毫克酒驾红线，友谊公路开启潮汐车道疏导返乡车潮',
      fr: '2e jour des « Sept Jours Dangereux » : 40 000 policiers appliquent la tolérance zéro (50 mg/100 ml) et voies réversibles sur Mittraphap',
      es: 'Día 2 de los «Siete Días Peligrosos»: 40.000 policías aplican tolerancia cero (50 mg/100 ml) y carriles reversibles en Mittraphap',
      it: 'Giorno 2 dei «Sette giorni pericolosi»: 40.000 agenti per controlli tolleranza zero (50 mg/100 ml) e corsie reversibili sulla Mittraphap',
    },
  },
  {
    id: 'brk-18-fire-fuel',
    kind: 'breaking',
    severity: 'warning',
    timestamp: '07:50 ICT',
    targetAnchor: '#article-nat-2',
    enabled: true,
    texts: {
      de: 'Brandschutz-Alarm für Silvester-Venues & ab heute 1 Baht/Liter Spritrabatt bei PTT & Bangchak – SET-Index legt auf 1.487,15 Punkte zu',
      th: 'นายกฯ อนุทินสั่งตรวจเข้มอัคคีภัยเวทีเคานต์ดาวน์ทั่วประเทศ – วันนี้ ปตท.–บางจากลดน้ำมันลิตรละ 1 บาท, ดัชนี SET แตะ 1,487.15 จุด',
      en: 'PM Anutin orders nationwide NYE fire-safety sweep as PTT & Bangchak -1 baht/L fuel cut takes effect 30 Dec; SET edges up to 1,487.15',
      ru: 'Премьер Анутин усилил пожарный контроль площадок к Новому году; с 30.12 топливо PTT и Bangchak дешевле на 1 бат/л, SET — 1 487,15',
      zh: '总理阿努廷下令彻查跨年会场消防隐患，PTT与Bangchak今起每升直降1泰铢，SET指数升至1,487.15点',
      fr: 'Alerte incendie sur les lieux du Réveillon et baisse de 1 baht/L chez PTT & Bangchak dès le 30 déc. — l’indice SET grimpe à 1 487,15 pts',
      es: 'Alerta antiincendios en locales de Nochevieja y rebaja de 1 baht/L en PTT y Bangchak desde el 30 dic.; el SET sube a 1.487,15 puntos',
      it: 'Allerta antincendio nei locali di Capodanno e taglio di 1 baht/L da PTT e Bangchak dal 30 dic.; l’indice SET sale a 1.487,15 punti',
    },
  },
  {
    id: 'brk-18-korat-officer',
    kind: 'breaking',
    severity: 'info',
    timestamp: '09:45 ICT',
    targetAnchor: '#article-isaan-1',
    enabled: true,
    texts: {
      de: 'Vom Ampel-Verkäufer zum Offizier: Korats berühmter „Donut-Junge“ rührt ganz Thailand – und UNESCO adelt „Chud Thai“ als Kulturerbe',
      th: 'เรื่องราวสุดประทับใจส่งท้ายปี: “น้องขายโดนัท” แยกไฟแดงโคราชสู่เกียรติยศนายทหารบก – พร้อมยินดี “ชุดไทย” ขึ้นทะเบียนมรดกยูเนสโก',
      en: 'From traffic-light vendor to Royal Thai Army officer: Korat’s viral “doughnut boy” moves Thailand — plus UNESCO inscribes Chud Thai',
      ru: 'От продавца пончиков у светофора до офицера тайской армии: история из Кората тронула страну, а ЮНЕСКО признала костюм «Чут Тхай»',
      zh: '年度暖心励志：呵叻“红绿灯甜甜圈男孩”荣升泰国陆军军官，联合国教科文组织同期将“泰装”列入非遗',
      fr: 'De vendeur de beignets au feu rouge à officier de l’armée royale : le « garçon aux donuts » de Korat émeut la Thaïlande — et l’UNESCO consacre le Chud Thai',
      es: 'De vendedor de dónuts en un semáforo a oficial del Ejército Real: la historia viral de Korat emociona a Tailandia y la UNESCO consagra el Chud Thai',
      it: 'Da venditore di ciambelle al semaforo a ufficiale dell’Esercito Reale: la storia di Korat commuove la Thailandia e l’UNESCO consacra il Chud Thai',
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
    enabled: true,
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
    timestamp: 'TMD 30.12.',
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
