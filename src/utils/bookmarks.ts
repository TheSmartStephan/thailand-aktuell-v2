import type { LangCode } from '../data/types';

export const BOOKMARKS_STORAGE_KEY = 'thailand_aktuell_bookmarks_v1';
const MAX_BOOKMARKS_PER_ISSUE = 100;

export interface BookmarkUiLabels {
  bookmarkLabel: string;
  bookmarkedLabel: string;
  drawerToggleLabel: string;
  drawerHeading: string;
  filterOnlyLabel: string;
  showAllLabel: string;
  clearAllLabel: string;
  removeLabel: string;
  closeDrawerLabel: string;
  emptyDrawerText: string;
  emptyFilterHeading: string;
  emptyFilterBody: string;
  savedCountLabel: (count: number) => string;
  bookmarkArticleAria: (headline: string, saved: boolean) => string;
  drawerToggleAria: (count: number, open: boolean) => string;
}

export const BOOKMARK_UI_LABELS: Record<LangCode, BookmarkUiLabels> = {
  de: {
    bookmarkLabel: 'Merken',
    bookmarkedLabel: 'Gemerkt',
    drawerToggleLabel: 'Merkliste',
    drawerHeading: 'Ihre Merkliste für diese Ausgabe',
    filterOnlyLabel: 'Nur gemerkte',
    showAllLabel: 'Alle Artikel',
    clearAllLabel: 'Leeren',
    removeLabel: 'Entfernen',
    closeDrawerLabel: 'Merkliste schließen',
    emptyDrawerText:
      'Noch keine Artikel auf Ihrer Merkliste. Klicken Sie bei einem Artikel auf „Merken“, um ihn hier schnell wiederzufinden.',
    emptyFilterHeading: 'Keine gemerkten Artikel für diese Auswahl',
    emptyFilterBody:
      'Entweder ist Ihre Merkliste derzeit leer oder kein gemerkter Beitrag passt zum Suchbegriff.',
    savedCountLabel: (n) => (n === 1 ? '1 gemerkt' : `${n} gemerkt`),
    bookmarkArticleAria: (headline, saved) =>
      saved ? `Aus Merkliste entfernen: ${headline}` : `Artikel merken: ${headline}`,
    drawerToggleAria: (count, open) =>
      open
        ? `Merkliste schließen (${count} gemerkte Artikel)`
        : `Merkliste öffnen (${count} gemerkte Artikel)`,
  },
  th: {
    bookmarkLabel: 'บันทึก',
    bookmarkedLabel: 'บันทึกแล้ว',
    drawerToggleLabel: 'รายการบันทึก',
    drawerHeading: 'รายการบทความที่บันทึกไว้ในฉบับนี้',
    filterOnlyLabel: 'เฉพาะที่บันทึก',
    showAllLabel: 'บทความทั้งหมด',
    clearAllLabel: 'ล้างทั้งหมด',
    removeLabel: 'ลบออก',
    closeDrawerLabel: 'ปิดรายการบันทึก',
    emptyDrawerText:
      'ยังไม่มีบทความในรายการบันทึก กดปุ่ม „บันทึก“ ที่บทความใดก็ได้เพื่อเก็บไว้อ่านภายหลัง',
    emptyFilterHeading: 'ไม่พบบทความที่บันทึกไว้สำหรับตัวกรองนี้',
    emptyFilterBody:
      'รายการบันทึกของคุณอาจยังว่างอยู่ หรือไม่มีบทความที่บันทึกตรงกับคำค้นหา',
    savedCountLabel: (n) => `บันทึกแล้ว ${n}`,
    bookmarkArticleAria: (headline, saved) =>
      saved ? `นำออกจากรายการบันทึก: ${headline}` : `บันทึกบทความ: ${headline}`,
    drawerToggleAria: (count, open) =>
      open
        ? `ปิดรายการบันทึก (${count} บทความ)`
        : `เปิดรายการบันทึก (${count} บทความ)`,
  },
  en: {
    bookmarkLabel: 'Save',
    bookmarkedLabel: 'Saved',
    drawerToggleLabel: 'Reading list',
    drawerHeading: 'Your Reading List for This Issue',
    filterOnlyLabel: 'Saved only',
    showAllLabel: 'All articles',
    clearAllLabel: 'Clear all',
    removeLabel: 'Remove',
    closeDrawerLabel: 'Close reading list',
    emptyDrawerText:
      'No saved articles yet. Click “Save” on any article to collect it here for quick reading.',
    emptyFilterHeading: 'No saved articles match this view',
    emptyFilterBody:
      'Your reading list is currently empty, or none of your saved articles match the current search.',
    savedCountLabel: (n) => (n === 1 ? '1 saved' : `${n} saved`),
    bookmarkArticleAria: (headline, saved) =>
      saved ? `Remove from reading list: ${headline}` : `Save article: ${headline}`,
    drawerToggleAria: (count, open) =>
      open
        ? `Close reading list (${count} saved articles)`
        : `Open reading list (${count} saved articles)`,
  },
  ru: {
    bookmarkLabel: 'Сохранить',
    bookmarkedLabel: 'В закладках',
    drawerToggleLabel: 'Закладки',
    drawerHeading: 'Ваши закладки в этом выпуске',
    filterOnlyLabel: 'Только закладки',
    showAllLabel: 'Все статьи',
    clearAllLabel: 'Очистить',
    removeLabel: 'Удалить',
    closeDrawerLabel: 'Закрыть закладки',
    emptyDrawerText:
      'Список закладок пока пуст. Нажмите «Сохранить» рядом с любой статьёй, чтобы быстро вернуться к ней позже.',
    emptyFilterHeading: 'Нет сохранённых статей по этому фильтру',
    emptyFilterBody:
      'Ваш список закладок пуст или ни одна сохранённая статья не соответствует поисковому запросу.',
    savedCountLabel: (n) => `Сохранено: ${n}`,
    bookmarkArticleAria: (headline, saved) =>
      saved ? `Удалить из закладок: ${headline}` : `Сохранить статью: ${headline}`,
    drawerToggleAria: (count, open) =>
      open
        ? `Закрыть закладки (${count})`
        : `Открыть закладки (${count})`,
  },
  zh: {
    bookmarkLabel: '收藏',
    bookmarkedLabel: '已收藏',
    drawerToggleLabel: '收藏夹',
    drawerHeading: '本期已收藏文章',
    filterOnlyLabel: '仅看收藏',
    showAllLabel: '全部文章',
    clearAllLabel: '清空',
    removeLabel: '移除',
    closeDrawerLabel: '关闭收藏夹',
    emptyDrawerText:
      '您尚未收藏任何文章。点击任意文章旁的“收藏”，即可快速集中阅读。',
    emptyFilterHeading: '当前筛选下没有已收藏的文章',
    emptyFilterBody:
      '您的收藏夹目前为空，或没有已收藏的文章符合当前搜索关键词。',
    savedCountLabel: (n) => `已收藏 ${n} 篇`,
    bookmarkArticleAria: (headline, saved) =>
      saved ? `取消收藏：${headline}` : `收藏文章：${headline}`,
    drawerToggleAria: (count, open) =>
      open
        ? `关闭收藏夹（共 ${count} 篇）`
        : `打开收藏夹（共 ${count} 篇）`,
  },
  fr: {
    bookmarkLabel: 'Enregistrer',
    bookmarkedLabel: 'Enregistré',
    drawerToggleLabel: 'Favoris',
    drawerHeading: 'Votre liste de lecture pour ce numéro',
    filterOnlyLabel: 'Favoris uniquement',
    showAllLabel: 'Tous les articles',
    clearAllLabel: 'Effacer',
    removeLabel: 'Retirer',
    closeDrawerLabel: 'Fermer les favoris',
    emptyDrawerText:
      'Aucun article enregistré pour l’instant. Cliquez sur « Enregistrer » sur un article pour le retrouver ici.',
    emptyFilterHeading: 'Aucun article enregistré ne correspond',
    emptyFilterBody:
      'Votre liste de lecture est vide ou aucun article enregistré ne correspond à votre recherche.',
    savedCountLabel: (n) => (n === 1 ? '1 enregistré' : `${n} enregistrés`),
    bookmarkArticleAria: (headline, saved) =>
      saved ? `Retirer des favoris : ${headline}` : `Enregistrer l’article : ${headline}`,
    drawerToggleAria: (count, open) =>
      open
        ? `Fermer les favoris (${count} articles)`
        : `Ouvrir les favoris (${count} articles)`,
  },
  es: {
    bookmarkLabel: 'Guardar',
    bookmarkedLabel: 'Guardado',
    drawerToggleLabel: 'Guardados',
    drawerHeading: 'Tu lista de lectura de esta edición',
    filterOnlyLabel: 'Solo guardados',
    showAllLabel: 'Todos los artículos',
    clearAllLabel: 'Vaciar',
    removeLabel: 'Quitar',
    closeDrawerLabel: 'Cerrar guardados',
    emptyDrawerText:
      'Aún no hay artículos guardados. Pulsa «Guardar» en cualquier artículo para encontrarlo rápido aquí.',
    emptyFilterHeading: 'No hay artículos guardados para esta vista',
    emptyFilterBody:
      'Tu lista de lectura está vacía o ningún artículo guardado coincide con tu búsqueda.',
    savedCountLabel: (n) => (n === 1 ? '1 guardado' : `${n} guardados`),
    bookmarkArticleAria: (headline, saved) =>
      saved ? `Quitar de guardados: ${headline}` : `Guardar artículo: ${headline}`,
    drawerToggleAria: (count, open) =>
      open
        ? `Cerrar guardados (${count} artículos)`
        : `Abrir guardados (${count} artículos)`,
  },
  it: {
    bookmarkLabel: 'Salva',
    bookmarkedLabel: 'Salvato',
    drawerToggleLabel: 'Lista lettura',
    drawerHeading: 'La tua lista di lettura per questa edizione',
    filterOnlyLabel: 'Solo salvati',
    showAllLabel: 'Tutti gli articoli',
    clearAllLabel: 'Svuota',
    removeLabel: 'Rimuovi',
    closeDrawerLabel: 'Chiudi lista lettura',
    emptyDrawerText:
      'Nessun articolo salvato finora. Clicca su «Salva» in qualsiasi articolo per ritrovarlo subito qui.',
    emptyFilterHeading: 'Nessun articolo salvato per questa selezione',
    emptyFilterBody:
      'La tua lista di lettura è attualmente vuota oppure nessun articolo salvato corrisponde alla ricerca.',
    savedCountLabel: (n) => (n === 1 ? '1 salvato' : `${n} salvati`),
    bookmarkArticleAria: (headline, saved) =>
      saved ? `Rimuovi dalla lista lettura: ${headline}` : `Salva articolo: ${headline}`,
    drawerToggleAria: (count, open) =>
      open
        ? `Chiudi lista lettura (${count} articoli salvati)`
        : `Apri lista lettura (${count} articoli salvati)`,
  },
};

export type BookmarksByIssueMap = Record<string, string[]>;

function normalizeIdList(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of input) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || trimmed.length > 120 || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
    if (out.length >= MAX_BOOKMARKS_PER_ISSUE) break;
  }
  return out;
}

export function parseBookmarksMap(raw: string | null): BookmarksByIssueMap {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: BookmarksByIssueMap = {};
    for (const [slug, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (!slug || slug.length > 80) continue;
      const list = normalizeIdList(val);
      if (list.length > 0) out[slug] = list;
    }
    return out;
  } catch {
    return {};
  }
}

export function getIssueBookmarks(map: BookmarksByIssueMap, issueSlug: string): string[] {
  return map[issueSlug] ? [...map[issueSlug]] : [];
}

export function toggleBookmarkId(ids: string[], articleId: string): string[] {
  const cleanId = articleId.trim();
  if (!cleanId) return [...ids];
  if (ids.includes(cleanId)) {
    return ids.filter((id) => id !== cleanId);
  }
  return [cleanId, ...ids].slice(0, MAX_BOOKMARKS_PER_ISSUE);
}

export function loadBookmarksForIssue(
  issueSlug: string,
  storage?: Pick<Storage, 'getItem'>
): string[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return [];
  try {
    const map = parseBookmarksMap(target.getItem(BOOKMARKS_STORAGE_KEY));
    return getIssueBookmarks(map, issueSlug);
  } catch {
    return [];
  }
}

export function saveBookmarksForIssue(
  issueSlug: string,
  ids: string[],
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): string[] {
  const clean = normalizeIdList(ids);
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return clean;
  try {
    const map = parseBookmarksMap(target.getItem(BOOKMARKS_STORAGE_KEY));
    if (clean.length === 0) {
      delete map[issueSlug];
    } else {
      map[issueSlug] = clean;
    }
    target.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private-mode errors
  }
  return clean;
}
