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

export const BREAKING_TICKER_STORAGE_KEY = 'thailand_aktuell_issue19_breaking_ticker_v1';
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
    id: 'brk-19-pm25-bkk',
    kind: 'breaking',
    severity: 'urgent',
    timestamp: '07:00 ICT',
    targetAnchor: '#article-bkk-1',
    enabled: true,
    texts: {
      de: 'Smog-Alarm am Silvestermorgen: Alle 50 Bezirke Bangkoks über PM2,5-Grenzwert (Schnitt 58,6 µg/m³, Pathum Wan 75,3 µg/m³) – BMA empfiehlt N95-Masken beim Countdown',
      th: 'เตือนภัยฝุ่นพิษเช้าวันสิ้นปี: กทม. ครบทั้ง 50 เขตค่า PM2.5 เกินมาตรฐาน (เฉลี่ย 58.6 มคก./ลบ.ม. ปทุมวันพุ่ง 75.3 สีแดง) – กทม. แนะสวมหน้ากาก N95 เที่ยวเคานต์ดาวน์',
      en: 'NYE smog alert: All 50 Bangkok districts exceed safe PM2.5 limit (58.6 µg/m³ avg, Pathum Wan red zone at 75.3 µg/m³) — BMA urges N95 masks for outdoor countdowns',
      ru: 'Смог утром 31 декабря: во всех 50 районах Бангкока превышен порог PM2.5 (среднее 58,6 мкг/м³, Патхумван — 75,3 мкг/м³); власти советуют маски N95 на празднике',
      zh: '跨年晨间雾霾警报：曼谷全部50区PM2.5超标（均值58.6微克/立方米，巴吞旺达75.3红色警戒）——市政府呼吁跨年佩戴N95口罩',
      fr: 'Alerte smog du Réveillon : les 50 districts de Bangkok dépassent le seuil PM2,5 (moy. 58,6 µg/m³, Pathum Wan en zone rouge à 75,3) — masques N95 conseillés',
      es: 'Alerta por smog en Nochevieja: los 50 distritos de Bangkok superan el límite PM2,5 (media 58,6 µg/m³, Pathum Wan en zona roja con 75,3) — se recomiendan mascarillas N95',
      it: 'Allerta smog a San Silvestro: tutti i 50 distretti di Bangkok oltre la soglia PM2,5 (media 58,6 µg/m³, Pathum Wan in zona rossa a 75,3) — consigliate mascherine N95',
    },
  },
  {
    id: 'brk-19-seven-days',
    kind: 'breaking',
    severity: 'warning',
    timestamp: '09:15 ICT',
    targetAnchor: '#article-nat-1',
    enabled: true,
    texts: {
      de: '„Sieben gefährliche Tage“ – Zweitagesbilanz (29.–30.12.): 341 Unfälle, 333 Verletzte, 60 Tote – BTS, MRT & 74 Buslinien fahren in Bangkok bis 02:45 Uhr',
      th: 'สรุป 2 วัน “7 วันอันตราย” (29–30 ธ.ค.): เกิดอุบัติเหตุ 341 ครั้ง บาดเจ็บ 333 ราย เสียชีวิต 60 ราย – BTS, MRT และรถเมล์ ขสมก. 74 สายขยายเวลาถึง 02.45 น.',
      en: '“Seven Dangerous Days” 2-day toll (29–30 Dec): 341 crashes, 333 injured, 60 dead — Bangkok BTS, MRT & 74 BMTA bus routes extended until 02:00–02:45 AM',
      ru: 'Итоги 2 дней «Семи опасных дней» (29–30 дек.): 341 ДТП, 333 раненых, 60 погибших — BTS, MRT и 74 автобуса Бангкока продлены до 02:45',
      zh: '“七天危险期”前两日统计（12月29-30日）：事故341起、伤333人、亡60人；曼谷BTS、MRT及74路公交延长运营至凌晨2:45',
      fr: 'Bilan 2 jours des « Sept Jours Dangereux » (29–30 déc.) : 341 accidents, 333 blessés, 60 morts — BTS, MRT et 74 lignes de bus prolongés jusqu’à 2h45 à Bangkok',
      es: 'Balance de 2 días de los «Siete Días Peligrosos» (29–30 dic.): 341 accidentes, 333 heridos y 60 fallecidos — BTS, MRT y 74 líneas de bus amplían hasta las 02:45 en Bangkok',
      it: 'Bilancio di 2 giorni dei «Sette giorni pericolosi» (29–30 dic.): 341 incidenti, 333 feriti e 60 vittime — BTS, MRT e 74 linee bus estesi fino alle 02:45 a Bangkok',
    },
  },
  {
    id: 'brk-19-phuket-mahan',
    kind: 'breaking',
    severity: 'info',
    timestamp: '10:30 ICT',
    targetAnchor: '#article-phuket-1',
    enabled: true,
    texts: {
      de: 'Diplomatisches Tauziehen in Phuket: Nach Annullierung eines Mahan-Air-Flugs nach Teheran gerät Thailand zwischen US-Sanktionsdruck und iranische Entschädigungsforderungen',
      th: 'ปมการทูตภูเก็ต: ยกเลิกเที่ยวบิน Mahan Air ภูเก็ต–เตหะราน ทำผู้โดยสารเกือบ 300 คนตกค้าง ท่ามกลางแรงกดดันมาตรการคว่ำบาตรสหรัฐฯ และข้อเรียกร้องจากอิหร่าน',
      en: 'Phuket diplomatic row: Grounded Mahan Air Phuket–Tehran flight strands nearly 300 passengers amid US IRGC sanctions pressure and Iranian compensation demands',
      ru: 'Дипломатический спор на Пхукете: отмена рейса Mahan Air в Тегеран оставила почти 300 пассажиров на острове между давлением США и требованиями Ирана',
      zh: '普吉外交风波：马汉航空飞往德黑兰航班取消致近300名旅客滞留，泰国面临美方制裁施压与伊朗索赔要求',
      fr: 'Tensions diplomatiques à Phuket : l’annulation d’un vol Mahan Air vers Téhéran bloque près de 300 passagers entre sanctions américaines et demandes iraniennes',
      es: 'Pulso diplomático en Phuket: la cancelación de un vuelo de Mahan Air a Teherán deja varados a casi 300 pasajeros entre sanciones de EE. UU. y reclamos de Irán',
      it: 'Caso diplomatico a Phuket: cancellato un volo Mahan Air per Teheran con quasi 300 passeggeri bloccati, tra pressioni USA sulle sanzioni e richieste iraniane',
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
