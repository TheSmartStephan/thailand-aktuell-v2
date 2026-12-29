import type { LangCode, NewspaperEdition, RubricId, WeatherDay } from '../data/types';
import { getArticleSeo } from './articleSeo';
import { estimateReadingMinutes } from './readerTools';

export interface ThailandMapPin {
  rubricId: Exclude<RubricId, 'ueberregional'>;
  x: number;
  y: number;
  labelDx: number;
  labelDy: number;
  labelAnchor: 'start' | 'middle' | 'end';
  islandPath?: string;
}

export interface ThailandMapRegionArticle {
  id: string;
  anchorId: string;
  kicker: string;
  location: string;
  headline: string;
  readingMinutes: number;
}

export interface ThailandMapRegionSummary {
  rubricId: RubricId;
  title: string;
  shortLabel: string;
  subtitle: string;
  editionPage: string;
  currentC: number;
  weatherSummary: string;
  days: WeatherDay[];
  articleCount: number;
  articles: ThailandMapRegionArticle[];
  pin: ThailandMapPin | null;
}

export interface ThailandMapUiLabels {
  toolbarButtonLabel: string;
  mastheadNavLabel: string;
  drawerHeading: string;
  drawerSubtitle: string;
  closeLabel: string;
  nationalOverviewLabel: string;
  jumpToRubricLabel: (rubricTitle: string) => string;
  articlesHeading: string;
  articleCountLabel: (count: number) => string;
  forecastHeading: string;
  rainChanceShort: string;
  mapAriaLabel: string;
  andamanSeaLabel: string;
  gulfOfThailandLabel: string;
  northLabel: string;
  hintText: string;
}

export const THAILAND_MAP_VIEWBOX = '0 0 380 560';

/**
 * True-to-scale geographic projection of Thailand mainland (lon 97.0..106.0 -> x 58..339, lat 20.6..5.4 -> y 26..534).
 */
export const THAILAND_MAINLAND_PATH =
  'M 148 31 L 154 34 L 164 37 L 189 61 L 186 118 L 203 116 L 237 117 L 266 101 L 301 133 L 299 162 L 323 202 L 314 235 L 261 235 L 231 257 L 230 293 L 242 325 L 230 307 L 192 291 L 179 282 L 182 264 L 170 262 L 153 263 L 150 294 L 145 320 L 127 364 L 131 408 L 150 417 L 156 433 L 170 474 L 191 485 L 217 506 L 187 527 L 164 499 L 153 493 L 131 462 L 117 444 L 97 424 L 108 382 L 126 340 L 125 260 L 100 208 L 113 179 L 107 156 L 87 108 L 88 69 L 116 51 L 127 42 Z';

export const THAILAND_ISLAND_PATHS: Record<'phuket' | 'koh-samui' | 'koh-chang', string> = {
  phuket: 'M 100 443 C 104 444 105 452 102 460 C 99 461 97 454 98 446 Z',
  'koh-samui': 'M 153 391 C 158 391 160 397 157 402 C 152 403 149 398 150 393 Z',
  'koh-chang': 'M 220 307 C 224 306 228 311 227 316 C 224 317 219 312 220 307 Z',
};

export const THAILAND_MAP_PINS: ThailandMapPin[] = [
  {
    rubricId: 'chiang-mai',
    x: 120,
    y: 87,
    labelDx: 11,
    labelDy: 4,
    labelAnchor: 'start',
  },
  {
    rubricId: 'isaan',
    x: 247,
    y: 172,
    labelDx: 0,
    labelDy: 20,
    labelAnchor: 'middle',
  },
  {
    rubricId: 'bangkok',
    x: 167,
    y: 255,
    labelDx: -12,
    labelDy: 4,
    labelAnchor: 'end',
  },
  {
    rubricId: 'pattaya',
    x: 179,
    y: 282,
    labelDx: -12,
    labelDy: 6,
    labelAnchor: 'end',
  },
  {
    rubricId: 'koh-chang',
    x: 224,
    y: 311,
    labelDx: 12,
    labelDy: 4,
    labelAnchor: 'start',
    islandPath: THAILAND_ISLAND_PATHS['koh-chang'],
  },
  {
    rubricId: 'koh-samui',
    x: 154,
    y: 397,
    labelDx: 12,
    labelDy: 4,
    labelAnchor: 'start',
    islandPath: THAILAND_ISLAND_PATHS['koh-samui'],
  },
  {
    rubricId: 'phuket',
    x: 101,
    y: 451,
    labelDx: -11,
    labelDy: 4,
    labelAnchor: 'end',
    islandPath: THAILAND_ISLAND_PATHS.phuket,
  },
];

export const THAILAND_MAP_SHORT_LABELS: Record<LangCode, Record<RubricId, string>> = {
  de: {
    ueberregional: 'Überregional',
    bangkok: 'Bangkok',
    pattaya: 'Pattaya',
    'koh-samui': 'Koh Samui',
    'koh-chang': 'Koh Chang',
    phuket: 'Phuket',
    'chiang-mai': 'Chiang Mai',
    isaan: 'Isaan',
  },
  th: {
    ueberregional: 'ทั่วประเทศ',
    bangkok: 'กรุงเทพฯ',
    pattaya: 'พัทยา',
    'koh-samui': 'เกาะสมุย',
    'koh-chang': 'เกาะช้าง',
    phuket: 'ภูเก็ต',
    'chiang-mai': 'เชียงใหม่',
    isaan: 'อีสาน',
  },
  en: {
    ueberregional: 'National',
    bangkok: 'Bangkok',
    pattaya: 'Pattaya',
    'koh-samui': 'Koh Samui',
    'koh-chang': 'Koh Chang',
    phuket: 'Phuket',
    'chiang-mai': 'Chiang Mai',
    isaan: 'Isaan',
  },
  ru: {
    ueberregional: 'Вся страна',
    bangkok: 'Бангкок',
    pattaya: 'Паттайя',
    'koh-samui': 'Самуи',
    'koh-chang': 'Ко Чанг',
    phuket: 'Пхукет',
    'chiang-mai': 'Чиангмай',
    isaan: 'Исан',
  },
  zh: {
    ueberregional: '泰国全国',
    bangkok: '曼谷',
    pattaya: '芭堤雅',
    'koh-samui': '苏梅岛',
    'koh-chang': '象岛',
    phuket: '普吉岛',
    'chiang-mai': '清迈',
    isaan: '伊桑',
  },
  fr: {
    ueberregional: 'National',
    bangkok: 'Bangkok',
    pattaya: 'Pattaya',
    'koh-samui': 'Koh Samui',
    'koh-chang': 'Koh Chang',
    phuket: 'Phuket',
    'chiang-mai': 'Chiang Mai',
    isaan: 'Isaan',
  },
  es: {
    ueberregional: 'Nacional',
    bangkok: 'Bangkok',
    pattaya: 'Pattaya',
    'koh-samui': 'Koh Samui',
    'koh-chang': 'Koh Chang',
    phuket: 'Phuket',
    'chiang-mai': 'Chiang Mai',
    isaan: 'Isaan',
  },
  it: {
    ueberregional: 'Nazionale',
    bangkok: 'Bangkok',
    pattaya: 'Pattaya',
    'koh-samui': 'Koh Samui',
    'koh-chang': 'Koh Chang',
    phuket: 'Phuket',
    'chiang-mai': 'Chiang Mai',
    isaan: 'Isaan',
  },
};

export const THAILAND_MAP_UI_LABELS: Record<LangCode, ThailandMapUiLabels> = {
  de: {
    toolbarButtonLabel: 'Karte',
    mastheadNavLabel: 'Thailand-Karte',
    drawerHeading: 'Interaktive Thailand-Karte',
    drawerSubtitle: 'Region anklicken für Wettervorhersage & aktuelle Schlagzeilen',
    closeLabel: 'Thailand-Karte schließen',
    nationalOverviewLabel: 'Ganz Thailand (Überregional)',
    jumpToRubricLabel: (title) => `Zur Rubrik „${title}“ springen`,
    articlesHeading: 'Beiträge in dieser Region',
    articleCountLabel: (count) => `${count} Artikel`,
    forecastHeading: '3-Tage-Vorhersage',
    rainChanceShort: 'Regen',
    mapAriaLabel: 'Interaktive Regionen- und Wetterkarte von Thailand',
    andamanSeaLabel: 'Andamanensee',
    gulfOfThailandLabel: 'Golf von Thailand',
    northLabel: 'N',
    hintText: 'Klick auf einen Standort wählt die Region · Klick auf eine Schlagzeile springt direkt zum Beitrag.',
  },
  th: {
    toolbarButtonLabel: 'แผนที่',
    mastheadNavLabel: 'แผนที่ประเทศไทย',
    drawerHeading: 'แผนที่ข่าวและอากาศประเทศไทย',
    drawerSubtitle: 'เลือกภูมิภาคเพื่อดูพยากรณ์อากาศและพาดหัวข่าวล่าสุด',
    closeLabel: 'ปิดแผนที่ประเทศไทย',
    nationalOverviewLabel: 'ทั่วประเทศไทย (ข่าวระดับชาติ)',
    jumpToRubricLabel: (title) => `ไปยังหมวด “${title}”`,
    articlesHeading: 'ข่าวเด่นในภูมิภาคนี้',
    articleCountLabel: (count) => `${count} ข่าว`,
    forecastHeading: 'พยากรณ์อากาศ 3 วัน',
    rainChanceShort: 'ฝน',
    mapAriaLabel: 'แผนที่ภูมิภาคและสภาพอากาศประเทศไทยแบบโต้ตอบ',
    andamanSeaLabel: 'ทะเลอันดามัน',
    gulfOfThailandLabel: 'อ่าวไทย',
    northLabel: 'น',
    hintText: 'คลิกจุดบนแผนที่เพื่อเลือกภูมิภาค · คลิกพาดหัวเพื่ออ่านข่าวเต็มทันที',
  },
  en: {
    toolbarButtonLabel: 'Map',
    mastheadNavLabel: 'Thailand Map',
    drawerHeading: 'Interactive Thailand Map',
    drawerSubtitle: 'Select any region for local weather forecasts & headlines',
    closeLabel: 'Close Thailand map',
    nationalOverviewLabel: 'All of Thailand (National)',
    jumpToRubricLabel: (title) => `Jump to “${title}”`,
    articlesHeading: 'Stories in this region',
    articleCountLabel: (count) => `${count} articles`,
    forecastHeading: '3-Day Forecast',
    rainChanceShort: 'Rain',
    mapAriaLabel: 'Interactive regional news and weather map of Thailand',
    andamanSeaLabel: 'Andaman Sea',
    gulfOfThailandLabel: 'Gulf of Thailand',
    northLabel: 'N',
    hintText: 'Click any pin to inspect the region · Click a headline to jump straight to the article.',
  },
  ru: {
    toolbarButtonLabel: 'Карта',
    mastheadNavLabel: 'Карта Таиланда',
    drawerHeading: 'Интерактивная карта Таиланда',
    drawerSubtitle: 'Выберите регион для прогноза погоды и главных новостей',
    closeLabel: 'Закрыть карту Таиланда',
    nationalOverviewLabel: 'Весь Таиланд (по стране)',
    jumpToRubricLabel: (title) => `Перейти к рубрике «${title}»`,
    articlesHeading: 'Материалы этого региона',
    articleCountLabel: (count) => `${count} статей`,
    forecastHeading: 'Прогноз на 3 дня',
    rainChanceShort: 'Дождь',
    mapAriaLabel: 'Интерактивная карта регионов и погоды Таиланда',
    andamanSeaLabel: 'Андаманское море',
    gulfOfThailandLabel: 'Сиамский залив',
    northLabel: 'С',
    hintText: 'Нажмите на регион на карте · Нажмите на заголовок, чтобы перейти прямо к статье.',
  },
  zh: {
    toolbarButtonLabel: '地图',
    mastheadNavLabel: '泰国地图',
    drawerHeading: '泰国新闻与天气互动地图',
    drawerSubtitle: '点击地区查看当地天气预报与最新头条',
    closeLabel: '关闭泰国地图',
    nationalOverviewLabel: '泰国全国（综合要闻）',
    jumpToRubricLabel: (title) => `前往“${title}”栏目`,
    articlesHeading: '本地区报道',
    articleCountLabel: (count) => `${count} 篇报道`,
    forecastHeading: '3日天气预报',
    rainChanceShort: '降水',
    mapAriaLabel: '泰国地区新闻与天气互动地图',
    andamanSeaLabel: '安达曼海',
    gulfOfThailandLabel: '泰国湾',
    northLabel: '北',
    hintText: '点击地图上的地区图标切换板块 · 点击标题直达正文。',
  },
  fr: {
    toolbarButtonLabel: 'Carte',
    mastheadNavLabel: 'Carte de Thaïlande',
    drawerHeading: 'Carte interactive de la Thaïlande',
    drawerSubtitle: 'Sélectionnez une région pour la météo et les titres du jour',
    closeLabel: 'Fermer la carte de Thaïlande',
    nationalOverviewLabel: 'Toute la Thaïlande (National)',
    jumpToRubricLabel: (title) => `Aller à la rubrique « ${title} »`,
    articlesHeading: 'Articles de cette région',
    articleCountLabel: (count) => `${count} articles`,
    forecastHeading: 'Prévisions à 3 jours',
    rainChanceShort: 'Pluie',
    mapAriaLabel: 'Carte interactive des régions et de la météo en Thaïlande',
    andamanSeaLabel: 'Mer d’Andaman',
    gulfOfThailandLabel: 'Golfe de Thaïlande',
    northLabel: 'N',
    hintText: 'Cliquez sur une région sur la carte · Cliquez sur un titre pour accéder directement à l’article.',
  },
  es: {
    toolbarButtonLabel: 'Mapa',
    mastheadNavLabel: 'Mapa de Tailandia',
    drawerHeading: 'Mapa interactivo de Tailandia',
    drawerSubtitle: 'Seleccione una región para ver el clima y los titulares del día',
    closeLabel: 'Cerrar mapa de Tailandia',
    nationalOverviewLabel: 'Toda Tailandia (Nacional)',
    jumpToRubricLabel: (title) => `Ir a la sección «${title}»`,
    articlesHeading: 'Artículos de esta región',
    articleCountLabel: (count) => `${count} artículos`,
    forecastHeading: 'Pronóstico de 3 días',
    rainChanceShort: 'Lluvia',
    mapAriaLabel: 'Mapa interactivo de regiones y clima de Tailandia',
    andamanSeaLabel: 'Mar de Andamán',
    gulfOfThailandLabel: 'Golfo de Tailandia',
    northLabel: 'N',
    hintText: 'Haga clic en un punto del mapa para elegir la región · Haga clic en un titular para ir al artículo.',
  },
  it: {
    toolbarButtonLabel: 'Mappa',
    mastheadNavLabel: 'Mappa della Thailandia',
    drawerHeading: 'Mappa interattiva della Thailandia',
    drawerSubtitle: 'Seleziona una regione per previsioni meteo e titoli del giorno',
    closeLabel: 'Chiudi mappa della Thailandia',
    nationalOverviewLabel: 'Tutta la Thailandia (Nazionale)',
    jumpToRubricLabel: (title) => `Vai alla sezione «${title}»`,
    articlesHeading: 'Articoli in questa regione',
    articleCountLabel: (count) => `${count} articoli`,
    forecastHeading: 'Previsioni a 3 giorni',
    rainChanceShort: 'Pioggia',
    mapAriaLabel: 'Mappa interattiva delle regioni e del meteo della Thailandia',
    andamanSeaLabel: 'Mare delle Andamane',
    gulfOfThailandLabel: 'Golfo di Thailandia',
    northLabel: 'N',
    hintText: 'Clicca su una località sulla mappa per selezionare la regione · Clicca su un titolo per andare subito all’articolo.',
  },
};

export function findMapPin(rubricId: RubricId): ThailandMapPin | null {
  return THAILAND_MAP_PINS.find((pin) => pin.rubricId === rubricId) ?? null;
}

export function buildThailandMapRegions(edition: NewspaperEdition): ThailandMapRegionSummary[] {
  const shortLabels = THAILAND_MAP_SHORT_LABELS[edition.lang];
  return edition.rubrics.map((rubric) => ({
    rubricId: rubric.id,
    title: rubric.title,
    shortLabel: shortLabels[rubric.id] || rubric.title,
    subtitle: rubric.subtitle,
    editionPage: rubric.editionPage,
    currentC: rubric.weather.currentC,
    weatherSummary: rubric.weather.summary,
    days: rubric.weather.days,
    articleCount: rubric.articles.length,
    articles: rubric.articles.map((article) => {
      const seo = getArticleSeo(article, rubric.title, edition.lang);
      return {
        id: article.id,
        anchorId: seo.anchorId,
        kicker: article.kicker,
        location: article.location,
        headline: article.headline,
        readingMinutes: estimateReadingMinutes(article, edition.lang),
      };
    }),
    pin: findMapPin(rubric.id),
  }));
}

export function resolveMapRegion(
  regions: ThailandMapRegionSummary[],
  selectedId: string | null | undefined
): ThailandMapRegionSummary {
  if (selectedId) {
    const match = regions.find((r) => r.rubricId === selectedId);
    if (match) return match;
  }
  return regions.find((r) => r.rubricId === 'bangkok') ?? regions[0];
}
