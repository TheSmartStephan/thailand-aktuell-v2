import type { ArticleData, LangCode } from '../data/types';

export interface ReaderUiLabels {
  searchPlaceholder: string;
  searchAriaLabel: string;
  clearSearchLabel: string;
  matchCountLabel: (visible: number, total: number) => string;
  noMatchHeading: string;
  noMatchBody: string;
  resetSearchLabel: string;
  readingTimeLabel: (minutes: number) => string;
  shareLabel: string;
  copyLinkLabel: string;
  copiedLabel: string;
  whatsappLabel: string;
  xLabel: string;
  emailLabel: string;
  rssFeedLabel: string;
  quickNavAriaLabel: string;
  jumpToSectionLabel: string;
  serviceLinkShort: string;
  serviceLinkAriaLabel: string;
  serviceOptionLabel: string;
  backToTopShort: string;
}

export const READER_UI_LABELS: Record<LangCode, ReaderUiLabels> = {
  de: {
    searchPlaceholder: 'In dieser Ausgabe suchen (z. B. Bangkok, Visa, Gold, Phuket)…',
    searchAriaLabel: 'Aktuelle Ausgabe durchsuchen',
    clearSearchLabel: 'Suche löschen',
    matchCountLabel: (visible, total) =>
      visible === total ? `${total} Artikel` : `${visible} von ${total} Artikeln`,
    noMatchHeading: 'Kein passender Artikel in dieser Ausgabe',
    noMatchBody: 'Für diesen Suchbegriff gibt es in den 40 Artikeln der aktuellen Ausgabe keinen Treffer.',
    resetSearchLabel: 'Alle Artikel anzeigen',
    readingTimeLabel: (min) => `ca. ${min} Min. Lesezeit`,
    shareLabel: 'Teilen',
    copyLinkLabel: 'Link kopieren',
    copiedLabel: 'Link kopiert',
    whatsappLabel: 'WhatsApp',
    xLabel: 'X',
    emailLabel: 'E-Mail',
    rssFeedLabel: 'RSS-Feed (DE)',
    quickNavAriaLabel: 'Schnellnavigation durch Rubriken',
    jumpToSectionLabel: 'Rubrik wählen',
    serviceLinkShort: 'Service',
    serviceLinkAriaLabel: 'Zum Thailand-Servicebereich springen',
    serviceOptionLabel: 'Service & Praxis',
    backToTopShort: 'Nach oben',
  },
  th: {
    searchPlaceholder: 'ค้นหาข่าวในฉบับนี้ (เช่น กรุงเทพฯ, วีซ่า, ทองคำ, ภูเก็ต)…',
    searchAriaLabel: 'ค้นหาบทความในฉบับปัจจุบัน',
    clearSearchLabel: 'ล้างคำค้นหา',
    matchCountLabel: (visible, total) =>
      visible === total ? `${total} บทความ` : `พบ ${visible} จาก ${total} บทความ`,
    noMatchHeading: 'ไม่พบบทความที่ตรงกับคำค้นหาในฉบับนี้',
    noMatchBody: 'ไม่มีข่าวใดใน 40 บทความของฉบับปัจจุบันที่ตรงกับคำค้นหาของคุณ',
    resetSearchLabel: 'แสดงบทความทั้งหมด',
    readingTimeLabel: (min) => `อ่าน ~${min} นาที`,
    shareLabel: 'แชร์',
    copyLinkLabel: 'คัดลอกลิงก์',
    copiedLabel: 'คัดลอกแล้ว',
    whatsappLabel: 'WhatsApp',
    xLabel: 'X',
    emailLabel: 'อีเมล',
    rssFeedLabel: 'RSS ฟีด (TH)',
    quickNavAriaLabel: 'เมนูลัดข้ามหมวดข่าว',
    jumpToSectionLabel: 'เลือกหมวดข่าว',
    serviceLinkShort: 'บริการ',
    serviceLinkAriaLabel: 'ไปยังส่วนบริการข้อมูลประเทศไทย',
    serviceOptionLabel: 'บริการข้อมูลสำคัญ',
    backToTopShort: 'ขึ้นด้านบน',
  },
  en: {
    searchPlaceholder: 'Search this edition (e.g. Bangkok, visa, gold, Phuket)…',
    searchAriaLabel: 'Search current edition',
    clearSearchLabel: 'Clear search',
    matchCountLabel: (visible, total) =>
      visible === total ? `${total} articles` : `${visible} of ${total} articles`,
    noMatchHeading: 'No matching articles in this edition',
    noMatchBody: 'None of the 40 articles in the current edition match your search query.',
    resetSearchLabel: 'Show all articles',
    readingTimeLabel: (min) => `${min} min read`,
    shareLabel: 'Share',
    copyLinkLabel: 'Copy link',
    copiedLabel: 'Copied',
    whatsappLabel: 'WhatsApp',
    xLabel: 'X',
    emailLabel: 'Email',
    rssFeedLabel: 'RSS Feed (EN)',
    quickNavAriaLabel: 'Quick section navigation',
    jumpToSectionLabel: 'Jump to section',
    serviceLinkShort: 'Service',
    serviceLinkAriaLabel: 'Jump to Thailand Service section',
    serviceOptionLabel: 'Practical Desk',
    backToTopShort: 'Top',
  },
  ru: {
    searchPlaceholder: 'Поиск по этому выпуску (напр., Бангкок, виза, золото, Пхукет)…',
    searchAriaLabel: 'Поиск по текущему выпуску',
    clearSearchLabel: 'Очистить поиск',
    matchCountLabel: (visible, total) =>
      visible === total ? `${total} статей` : `${visible} из ${total} статей`,
    noMatchHeading: 'В этом выпуске совпадений не найдено',
    noMatchBody: 'Среди 40 материалов текущего выпуска нет статей по вашему запросу.',
    resetSearchLabel: 'Показать все статьи',
    readingTimeLabel: (min) => `~${min} мин чтения`,
    shareLabel: 'Поделиться',
    copyLinkLabel: 'Копировать ссылку',
    copiedLabel: 'Скопировано',
    whatsappLabel: 'WhatsApp',
    xLabel: 'X',
    emailLabel: 'E-mail',
    rssFeedLabel: 'RSS-лента (RU)',
    quickNavAriaLabel: 'Быстрая навигация по рубрикам',
    jumpToSectionLabel: 'Выбрать рубрику',
    serviceLinkShort: 'Сервис',
    serviceLinkAriaLabel: 'Перейти к сервисному блоку Таиланда',
    serviceOptionLabel: 'Справочная служба',
    backToTopShort: 'Наверх',
  },
  zh: {
    searchPlaceholder: '搜索本期内容（例如：曼谷、签证、黄金、普吉岛）…',
    searchAriaLabel: '搜索本期报纸',
    clearSearchLabel: '清除搜索',
    matchCountLabel: (visible, total) =>
      visible === total ? `共 ${total} 篇报道` : `显示 ${visible} / ${total} 篇报道`,
    noMatchHeading: '本期未找到匹配报道',
    noMatchBody: '本期 40 篇报道中没有与当前关键词相符的内容。',
    resetSearchLabel: '显示全部报道',
    readingTimeLabel: (min) => `约 ${min} 分钟阅读`,
    shareLabel: '分享',
    copyLinkLabel: '复制链接',
    copiedLabel: '已复制',
    whatsappLabel: 'WhatsApp',
    xLabel: 'X',
    emailLabel: '邮件',
    rssFeedLabel: 'RSS 订阅 (ZH)',
    quickNavAriaLabel: '版块快速导航',
    jumpToSectionLabel: '跳转版块',
    serviceLinkShort: '服务',
    serviceLinkAriaLabel: '跳转到泰国实用服务区',
    serviceOptionLabel: '实用生活服务',
    backToTopShort: '返回顶部',
  },
  fr: {
    searchPlaceholder: 'Rechercher dans cette édition (ex. Bangkok, visa, or, Phuket)…',
    searchAriaLabel: 'Rechercher dans cette édition',
    clearSearchLabel: 'Effacer la recherche',
    matchCountLabel: (visible, total) =>
      visible === total ? `${total} articles` : `${visible} sur ${total} articles`,
    noMatchHeading: 'Aucun article correspondant dans cette édition',
    noMatchBody: 'Aucun des 40 articles de cette édition ne correspond à votre recherche.',
    resetSearchLabel: 'Afficher tous les articles',
    readingTimeLabel: (min) => `~${min} min de lecture`,
    shareLabel: 'Partager',
    copyLinkLabel: 'Copier le lien',
    copiedLabel: 'Lien copié',
    whatsappLabel: 'WhatsApp',
    xLabel: 'X',
    emailLabel: 'E-mail',
    rssFeedLabel: 'Flux RSS (FR)',
    quickNavAriaLabel: 'Navigation rapide par rubrique',
    jumpToSectionLabel: 'Aller à la rubrique',
    serviceLinkShort: 'Service',
    serviceLinkAriaLabel: 'Aller à la rubrique Service Thaïlande',
    serviceOptionLabel: 'Guide pratique',
    backToTopShort: 'Haut',
  },
  es: {
    searchPlaceholder: 'Buscar en esta edición (p. ej. Bangkok, visado, oro, Phuket)…',
    searchAriaLabel: 'Buscar en la edición actual',
    clearSearchLabel: 'Borrar búsqueda',
    matchCountLabel: (visible, total) =>
      visible === total ? `${total} artículos` : `${visible} de ${total} artículos`,
    noMatchHeading: 'No hay artículos coincidentes en esta edición',
    noMatchBody: 'Ninguno de los 40 artículos de la edición actual coincide con su búsqueda.',
    resetSearchLabel: 'Mostrar todos los artículos',
    readingTimeLabel: (min) => `~${min} min de lectura`,
    shareLabel: 'Compartir',
    copyLinkLabel: 'Copiar enlace',
    copiedLabel: 'Enlace copiado',
    whatsappLabel: 'WhatsApp',
    xLabel: 'X',
    emailLabel: 'Correo',
    rssFeedLabel: 'Feed RSS (ES)',
    quickNavAriaLabel: 'Navegación rápida por secciones',
    jumpToSectionLabel: 'Ir a sección',
    serviceLinkShort: 'Servicio',
    serviceLinkAriaLabel: 'Ir a la sección de Servicio de Tailandia',
    serviceOptionLabel: 'Servicio práctico',
    backToTopShort: 'Arriba',
  },
  it: {
    searchPlaceholder: 'Cerca in questa edizione (es. Bangkok, visto, oro, Phuket)…',
    searchAriaLabel: 'Cerca nell’edizione corrente',
    clearSearchLabel: 'Cancella ricerca',
    matchCountLabel: (visible, total) =>
      visible === total ? `${total} articoli` : `${visible} di ${total} articoli`,
    noMatchHeading: 'Nessun articolo corrispondente in questa edizione',
    noMatchBody: 'Nessuno dei 40 articoli dell’edizione corrente corrisponde alla tua ricerca.',
    resetSearchLabel: 'Mostra tutti gli articoli',
    readingTimeLabel: (min) => `~${min} min di lettura`,
    shareLabel: 'Condividi',
    copyLinkLabel: 'Copia link',
    copiedLabel: 'Link copiato',
    whatsappLabel: 'WhatsApp',
    xLabel: 'X',
    emailLabel: 'E-mail',
    rssFeedLabel: 'Feed RSS (IT)',
    quickNavAriaLabel: 'Navigazione rapida per sezioni',
    jumpToSectionLabel: 'Vai alla sezione',
    serviceLinkShort: 'Servizi',
    serviceLinkAriaLabel: 'Vai alla sezione Servizi Thailandia',
    serviceOptionLabel: 'Guida pratica',
    backToTopShort: 'In alto',
  },
};

/**
 * Estimates reading time in whole minutes (minimum 1) across all 8 languages,
 * accounting for non-space-delimited scripts (Thai & Chinese) as well as Latin/Cyrillic.
 */
export function estimateReadingMinutes(
  article: Pick<ArticleData, 'headline' | 'subheadline' | 'paragraphs'>,
  lang: LangCode
): number {
  const fullText = [article.headline, article.subheadline ?? '', ...article.paragraphs]
    .join(' ')
    .trim();
  if (!fullText) return 1;

  if (lang === 'zh') {
    const chars = fullText.replace(/\s+/g, '').length;
    return Math.max(1, Math.round(chars / 320));
  }
  if (lang === 'th') {
    const chars = fullText.replace(/\s+/g, '').length;
    return Math.max(1, Math.round(chars / 500));
  }

  const words = fullText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export interface ArticleShareLinks {
  whatsapp: string;
  x: string;
  email: string;
}

/**
 * Builds properly encoded external share URLs for a given article deep link.
 */
export function buildArticleShareLinks(
  articleUrl: string,
  headline: string,
  newspaperTitle: string = 'THAILAND AKTUELL'
): ArticleShareLinks {
  const cleanTitle = headline.trim();
  const shareText = `${cleanTitle} — ${newspaperTitle}`;
  return {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${articleUrl}`)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(articleUrl)}`,
    email: `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(`${cleanTitle}\n\n${articleUrl}`)}`,
  };
}

/**
 * Performs case-insensitive multi-word AND matching across all fields of an article.
 */
export function matchesArticleSearch(
  article: Pick<ArticleData, 'kicker' | 'location' | 'byline' | 'headline' | 'subheadline' | 'paragraphs'>,
  rubricTitle: string,
  rawQuery: string
): boolean {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return true;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;

  const corpus = [
    rubricTitle,
    article.kicker,
    article.location,
    article.byline,
    article.headline,
    article.subheadline ?? '',
    ...article.paragraphs,
  ]
    .join(' ')
    .toLowerCase();

  return tokens.every((token) => corpus.includes(token));
}
