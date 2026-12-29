import type { ArticleData, LangCode, NewspaperEdition, RubricId } from '../data/types';
import { getArticleSeo } from './articleSeo';
import { estimateReadingMinutes } from './readerTools';

export const READ_ARTICLES_STORAGE_KEY = 'thailand-aktuell-read-articles-v1';

export type ReadArticlesMap = Record<string, string[]>;

export interface FocusArticleEntry {
  index: number;
  total: number;
  id: string;
  anchorId: string;
  rubricId: RubricId;
  rubricTitle: string;
  article: ArticleData;
  readingMinutes: number;
}

export interface ReadingProgressStats {
  readCount: number;
  totalCount: number;
  percent: number;
}

export interface FocusReaderUiLabels {
  openFocusButtonLabel: string;
  openFocusAria: (headline: string) => string;
  toolbarProgressLabel: (readCount: number, totalCount: number) => string;
  toolbarOpenFocusTitle: string;
  toolbarOpenFocusAria: (readCount: number, totalCount: number) => string;
  modalAriaLabel: string;
  closeLabel: string;
  articleCounterLabel: (current: number, total: number) => string;
  prevArticleLabel: string;
  nextArticleLabel: string;
  markReadLabel: string;
  markedReadLabel: string;
  markUnreadAria: (headline: string) => string;
  markReadAria: (headline: string) => string;
  readBadgeLabel: string;
  keyboardHint: string;
  jumpToPaperLabel: string;
  allReadMessage: string;
}

export const FOCUS_READER_UI_LABELS: Record<LangCode, FocusReaderUiLabels> = {
  de: {
    openFocusButtonLabel: 'Fokus',
    openFocusAria: (h) => `Im ruhigen Fokus-Lesemodus öffnen: ${h}`,
    toolbarProgressLabel: (r, t) => `${r}/${t} gelesen`,
    toolbarOpenFocusTitle: 'Nächsten ungelesenen Artikel im Fokus-Lesemodus öffnen',
    toolbarOpenFocusAria: (r, t) =>
      `Lesefortschritt: ${r} von ${t} Artikeln gelesen — Fokus-Lesemodus öffnen`,
    modalAriaLabel: 'Fokus-Lesemodus',
    closeLabel: 'Schließen',
    articleCounterLabel: (c, t) => `Artikel ${c} von ${t}`,
    prevArticleLabel: 'Vorheriger Artikel',
    nextArticleLabel: 'Nächster Artikel',
    markReadLabel: 'Als gelesen markieren',
    markedReadLabel: 'Gelesen',
    markUnreadAria: (h) => `Als ungelesen markieren: ${h}`,
    markReadAria: (h) => `Als gelesen markieren: ${h}`,
    readBadgeLabel: 'Gelesen',
    keyboardHint: 'Tastatur: ← / → blättern · Esc schließen',
    jumpToPaperLabel: 'In der Zeitung zeigen',
    allReadMessage: 'Alle Artikel dieser Ausgabe gelesen',
  },
  th: {
    openFocusButtonLabel: 'โหมดอ่าน',
    openFocusAria: (h) => `เปิดอ่านแบบโฟกัส: ${h}`,
    toolbarProgressLabel: (r, t) => `อ่านแล้ว ${r}/${t}`,
    toolbarOpenFocusTitle: 'เปิดบทความถัดไปที่ยังไม่ได้อ่านในโหมดโฟกัส',
    toolbarOpenFocusAria: (r, t) => `ความคืบหน้าการอ่าน ${r} จาก ${t} บทความ — เปิดโหมดอ่านแบบโฟกัส`,
    modalAriaLabel: 'โหมดอ่านแบบโฟกัส',
    closeLabel: 'ปิด',
    articleCounterLabel: (c, t) => `บทความที่ ${c} จาก ${t}`,
    prevArticleLabel: 'บทความก่อนหน้า',
    nextArticleLabel: 'บทความถัดไป',
    markReadLabel: 'ทำเครื่องหมายว่าอ่านแล้ว',
    markedReadLabel: 'อ่านแล้ว',
    markUnreadAria: (h) => `ทำเครื่องหมายว่ายังไม่ได้อ่าน: ${h}`,
    markReadAria: (h) => `ทำเครื่องหมายว่าอ่านแล้ว: ${h}`,
    readBadgeLabel: 'อ่านแล้ว',
    keyboardHint: 'แป้นพิมพ์: ← / → เปลี่ยนบทความ · Esc ปิด',
    jumpToPaperLabel: 'ดูในหน้าหนังสือพิมพ์',
    allReadMessage: 'อ่านครบทุกบทความในฉบับนี้แล้ว',
  },
  en: {
    openFocusButtonLabel: 'Focus',
    openFocusAria: (h) => `Open in distraction-free focus reader: ${h}`,
    toolbarProgressLabel: (r, t) => `${r}/${t} read`,
    toolbarOpenFocusTitle: 'Open next unread article in Focus Reader',
    toolbarOpenFocusAria: (r, t) => `Reading progress: ${r} of ${t} articles read — open Focus Reader`,
    modalAriaLabel: 'Focus Reader',
    closeLabel: 'Close',
    articleCounterLabel: (c, t) => `Article ${c} of ${t}`,
    prevArticleLabel: 'Previous article',
    nextArticleLabel: 'Next article',
    markReadLabel: 'Mark as read',
    markedReadLabel: 'Read',
    markUnreadAria: (h) => `Mark as unread: ${h}`,
    markReadAria: (h) => `Mark as read: ${h}`,
    readBadgeLabel: 'Read',
    keyboardHint: 'Keyboard: ← / → flip articles · Esc close',
    jumpToPaperLabel: 'Show in paper',
    allReadMessage: 'All articles in this edition read',
  },
  ru: {
    openFocusButtonLabel: 'Фокус',
    openFocusAria: (h) => `Открыть в режиме спокойного чтения: ${h}`,
    toolbarProgressLabel: (r, t) => `${r}/${t} прочит.`,
    toolbarOpenFocusTitle: 'Открыть следующую непрочитанную статью в режиме чтения',
    toolbarOpenFocusAria: (r, t) => `Прогресс чтения: ${r} из ${t} статей — открыть режим чтения`,
    modalAriaLabel: 'Режим чтения',
    closeLabel: 'Закрыть',
    articleCounterLabel: (c, t) => `Статья ${c} из ${t}`,
    prevArticleLabel: 'Предыдущая статья',
    nextArticleLabel: 'Следующая статья',
    markReadLabel: 'Отметить прочитанной',
    markedReadLabel: 'Прочитано',
    markUnreadAria: (h) => `Отметить непрочитанной: ${h}`,
    markReadAria: (h) => `Отметить прочитанной: ${h}`,
    readBadgeLabel: 'Прочитано',
    keyboardHint: 'Клавиатура: ← / → листать · Esc закрыть',
    jumpToPaperLabel: 'Показать в газете',
    allReadMessage: 'Все статьи этого выпуска прочитаны',
  },
  zh: {
    openFocusButtonLabel: '专注阅读',
    openFocusAria: (h) => `在专注阅读模式中打开：${h}`,
    toolbarProgressLabel: (r, t) => `已读 ${r}/${t}`,
    toolbarOpenFocusTitle: '在专注阅读模式中打开下一篇未读文章',
    toolbarOpenFocusAria: (r, t) => `阅读进度：已读 ${r}/${t} 篇 — 打开专注阅读模式`,
    modalAriaLabel: '专注阅读模式',
    closeLabel: '关闭',
    articleCounterLabel: (c, t) => `第 ${c} / ${t} 篇`,
    prevArticleLabel: '上一篇文章',
    nextArticleLabel: '下一篇文章',
    markReadLabel: '标记为已读',
    markedReadLabel: '已读',
    markUnreadAria: (h) => `标记为未读：${h}`,
    markReadAria: (h) => `标记为已读：${h}`,
    readBadgeLabel: '已读',
    keyboardHint: '键盘：← / → 翻页 · Esc 关闭',
    jumpToPaperLabel: '在版面中查看',
    allReadMessage: '本期文章已全部读完',
  },
  fr: {
    openFocusButtonLabel: 'Focus',
    openFocusAria: (h) => `Ouvrir en mode lecture zen : ${h}`,
    toolbarProgressLabel: (r, t) => `${r}/${t} lus`,
    toolbarOpenFocusTitle: 'Ouvrir le prochain article non lu en mode Focus',
    toolbarOpenFocusAria: (r, t) => `Progression : ${r} sur ${t} articles lus — ouvrir le mode Focus`,
    modalAriaLabel: 'Mode lecture Focus',
    closeLabel: 'Fermer',
    articleCounterLabel: (c, t) => `Article ${c} sur ${t}`,
    prevArticleLabel: 'Article précédent',
    nextArticleLabel: 'Article suivant',
    markReadLabel: 'Marquer comme lu',
    markedReadLabel: 'Lu',
    markUnreadAria: (h) => `Marquer comme non lu : ${h}`,
    markReadAria: (h) => `Marquer comme lu : ${h}`,
    readBadgeLabel: 'Lu',
    keyboardHint: 'Clavier : ← / → feuilleter · Échap fermer',
    jumpToPaperLabel: 'Voir dans le journal',
    allReadMessage: 'Tous les articles de cette édition sont lus',
  },
  es: {
    openFocusButtonLabel: 'Enfoque',
    openFocusAria: (h) => `Abrir en modo de lectura sin distracciones: ${h}`,
    toolbarProgressLabel: (r, t) => `${r}/${t} leídos`,
    toolbarOpenFocusTitle: 'Abrir el siguiente artículo sin leer en modo Enfoque',
    toolbarOpenFocusAria: (r, t) => `Progreso de lectura: ${r} de ${t} artículos leídos — abrir modo Enfoque`,
    modalAriaLabel: 'Modo de lectura Enfoque',
    closeLabel: 'Cerrar',
    articleCounterLabel: (c, t) => `Artículo ${c} de ${t}`,
    prevArticleLabel: 'Artículo anterior',
    nextArticleLabel: 'Siguiente artículo',
    markReadLabel: 'Marcar como leído',
    markedReadLabel: 'Leído',
    markUnreadAria: (h) => `Marcar como no leído: ${h}`,
    markReadAria: (h) => `Marcar como leído: ${h}`,
    readBadgeLabel: 'Leído',
    keyboardHint: 'Teclado: ← / → pasar artículo · Esc cerrar',
    jumpToPaperLabel: 'Ver en el periódico',
    allReadMessage: 'Todos los artículos de esta edición leídos',
  },
  it: {
    openFocusButtonLabel: 'Focus',
    openFocusAria: (h) => `Apri in modalità lettura senza distrazioni: ${h}`,
    toolbarProgressLabel: (r, t) => `${r}/${t} letti`,
    toolbarOpenFocusTitle: 'Apri il prossimo articolo non letto in modalità Focus',
    toolbarOpenFocusAria: (r, t) =>
      `Avanzamento lettura: ${r} di ${t} articoli letti — apri modalità Focus`,
    modalAriaLabel: 'Modalità lettura Focus',
    closeLabel: 'Chiudi',
    articleCounterLabel: (c, t) => `Articolo ${c} di ${t}`,
    prevArticleLabel: 'Articolo precedente',
    nextArticleLabel: 'Articolo successivo',
    markReadLabel: 'Segna come letto',
    markedReadLabel: 'Letto',
    markUnreadAria: (h) => `Segna come non letto: ${h}`,
    markReadAria: (h) => `Segna come letto: ${h}`,
    readBadgeLabel: 'Letto',
    keyboardHint: 'Tastiera: ← / → sfoglia articoli · Esc chiudi',
    jumpToPaperLabel: 'Mostra nel giornale',
    allReadMessage: 'Tutti gli articoli di questa edizione sono stati letti',
  },
};

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function getBrowserStorage(storage?: StorageLike | null): StorageLike | null {
  if (storage !== undefined) return storage;
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function sanitizeArticleIdList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const entry of raw) {
    if (typeof entry !== 'string') continue;
    const trimmed = entry.trim();
    if (!trimmed || trimmed.length > 80 || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
    if (out.length >= 200) break;
  }
  return out;
}

export function parseReadArticlesMap(raw: string | null | undefined): ReadArticlesMap {
  if (!raw || typeof raw !== 'string') return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: ReadArticlesMap = {};
    for (const [slug, ids] of Object.entries(parsed as Record<string, unknown>)) {
      if (!/^[a-z0-9-]{1,40}$/i.test(slug)) continue;
      const clean = sanitizeArticleIdList(ids);
      if (clean.length > 0) {
        result[slug] = clean;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function getIssueReadArticles(map: ReadArticlesMap, issueSlug: string): string[] {
  return sanitizeArticleIdList(map[issueSlug] ?? []);
}

export function loadReadArticlesForIssue(issueSlug: string, storage?: StorageLike | null): string[] {
  const store = getBrowserStorage(storage);
  if (!store) return [];
  try {
    const map = parseReadArticlesMap(store.getItem(READ_ARTICLES_STORAGE_KEY));
    return getIssueReadArticles(map, issueSlug);
  } catch {
    return [];
  }
}

export function saveReadArticlesForIssue(
  issueSlug: string,
  articleIds: readonly string[],
  storage?: StorageLike | null
): string[] {
  const clean = sanitizeArticleIdList([...articleIds]);
  const store = getBrowserStorage(storage);
  if (!store) return clean;
  try {
    const existing = parseReadArticlesMap(store.getItem(READ_ARTICLES_STORAGE_KEY));
    if (clean.length > 0) {
      existing[issueSlug] = clean;
    } else {
      delete existing[issueSlug];
    }
    store.setItem(READ_ARTICLES_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore quota or privacy-mode storage errors
  }
  return clean;
}

export function markArticleReadId(currentIds: readonly string[], articleId: string): string[] {
  const trimmed = articleId.trim();
  if (!trimmed) return [...currentIds];
  if (currentIds.includes(trimmed)) return [...currentIds];
  return [...currentIds, trimmed];
}

export function toggleArticleReadId(currentIds: readonly string[], articleId: string): string[] {
  const trimmed = articleId.trim();
  if (!trimmed) return [...currentIds];
  if (currentIds.includes(trimmed)) {
    return currentIds.filter((id) => id !== trimmed);
  }
  return [...currentIds, trimmed];
}

export function calculateReadingProgress(
  readIds: readonly string[] | ReadonlySet<string>,
  validArticleIds: readonly string[]
): ReadingProgressStats {
  const totalCount = validArticleIds.length;
  if (totalCount === 0) {
    return { readCount: 0, totalCount: 0, percent: 0 };
  }
  const readSet = readIds instanceof Set ? readIds : new Set(readIds);
  let readCount = 0;
  for (const id of validArticleIds) {
    if (readSet.has(id)) readCount += 1;
  }
  const percent = Math.round((readCount / totalCount) * 100);
  return { readCount, totalCount, percent };
}

export function buildFocusArticleSequence(edition: NewspaperEdition): FocusArticleEntry[] {
  const flat: Omit<FocusArticleEntry, 'index' | 'total'>[] = [];
  for (const rubric of edition.rubrics) {
    for (const article of rubric.articles) {
      const seo = getArticleSeo(article, rubric.title, edition.lang);
      flat.push({
        id: article.id,
        anchorId: seo.anchorId,
        rubricId: rubric.id,
        rubricTitle: rubric.title,
        article,
        readingMinutes: estimateReadingMinutes(article, edition.lang),
      });
    }
  }
  const total = flat.length;
  return flat.map((entry, index) => ({
    ...entry,
    index,
    total,
  }));
}

export function resolveAdjacentFocusArticles(
  sequence: readonly FocusArticleEntry[],
  articleId: string
): {
  current: FocusArticleEntry | null;
  prev: FocusArticleEntry | null;
  next: FocusArticleEntry | null;
  index: number;
} {
  const index = sequence.findIndex((entry) => entry.id === articleId);
  if (index === -1) {
    return { current: null, prev: null, next: null, index: -1 };
  }
  return {
    current: sequence[index],
    prev: index > 0 ? sequence[index - 1] : null,
    next: index + 1 < sequence.length ? sequence[index + 1] : null,
    index,
  };
}

export function findFirstUnreadArticleId(
  sequence: readonly FocusArticleEntry[],
  readIds: readonly string[] | ReadonlySet<string>
): string | null {
  if (sequence.length === 0) return null;
  const readSet = readIds instanceof Set ? readIds : new Set(readIds);
  const unread = sequence.find((entry) => !readSet.has(entry.id));
  return unread ? unread.id : sequence[0].id;
}
