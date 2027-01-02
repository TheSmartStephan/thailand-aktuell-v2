import type { ArticleData, LangCode, NewspaperEdition, RubricId } from '../data/types';
import { getArticleSeo } from './articleSeo';
import { estimateReadingMinutes } from './readerTools';
import { buildArticleSpeechText } from './speechReader';

export type BriefingQueueMode = 'briefing' | 'bookmarks' | 'edition';
export type BriefingPlaybackRate = number;

export const BRIEFING_QUEUE_MODES: readonly BriefingQueueMode[] = ['briefing', 'bookmarks', 'edition'] as const;
export const BRIEFING_PLAYBACK_RATES = [0.75, 0.85, 1, 1.15, 1.3, 1.5, 2] as const;
export const MIN_PLAYBACK_RATE = 0.5;
export const MAX_PLAYBACK_RATE = 2;
export const PLAYBACK_RATE_STEP = 0.05;
export const SPEECH_RATE_STORAGE_KEY = 'thailand_aktuell_speech_rate_v1';

export const WAVEFORM_BAR_COUNT = 28;
export const MINI_WAVEFORM_BAR_COUNT = 9;

export interface WaveformBarSpec {
  index: number;
  baseScale: number;
  minScale: number;
  maxScale: number;
  durationMs: number;
  delayMs: number;
}

export interface BriefingItem {
  id: string;
  anchorId: string;
  rubricId: RubricId;
  rubricTitle: string;
  kicker: string;
  location: string;
  headline: string;
  summary: string;
  briefingSpeechText: string;
  fullSpeechText: string;
  readingMinutes: number;
}

export interface BriefingUiLabels {
  toolbarButtonLabel: string;
  drawerHeading: string;
  drawerSubtitle: string;
  closeLabel: string;
  openDrawerLabel: string;
  modeTabsAriaLabel: string;
  modeBriefingLabel: (count: number) => string;
  modeBookmarksLabel: (count: number) => string;
  modeEditionLabel: (count: number) => string;
  playQueueLabel: string;
  playBriefingLabel: string;
  pauseLabel: string;
  resumeLabel: string;
  stopLabel: string;
  prevTrackLabel: string;
  nextTrackLabel: string;
  speedLabel: string;
  decreaseSpeedLabel: string;
  increaseSpeedLabel: string;
  cycleSpeedLabel: string;
  speedResetLabel: string;
  waveformAriaLabel: string;
  trackProgressLabel: (current: number, total: number) => string;
  durationApproxLabel: (minutes: number) => string;
  readyStatusLabel: string;
  playingStatusLabel: string;
  pausedStatusLabel: string;
  playFromHereLabel: string;
  readArticleLabel: string;
  nowPlayingLabel: string;
  emptyBookmarksHeading: string;
  emptyBookmarksBody: string;
  unsupportedNotice: string;
}

export const BRIEFING_UI_LABELS: Record<LangCode, BriefingUiLabels> = {
  de: {
    toolbarButtonLabel: 'Briefing',
    drawerHeading: '60-Sekunden-Briefing & Audio-Warteschlange',
    drawerSubtitle: 'Die 8 Aufmacher im Schnellüberblick — oder die Ausgabe fortlaufend anhören',
    closeLabel: 'Briefing schließen',
    openDrawerLabel: 'Briefing öffnen',
    modeTabsAriaLabel: 'Wiedergabeliste wählen',
    modeBriefingLabel: (n) => `60-Sek.-Briefing (${n})`,
    modeBookmarksLabel: (n) => `Merkliste (${n})`,
    modeEditionLabel: (n) => `Gesamte Ausgabe (${n})`,
    playQueueLabel: 'Abspielen',
    playBriefingLabel: 'Briefing anhören',
    pauseLabel: 'Pause',
    resumeLabel: 'Fortsetzen',
    stopLabel: 'Stopp',
    prevTrackLabel: 'Vorheriger Beitrag',
    nextTrackLabel: 'Nächster Beitrag',
    speedLabel: 'Tempo',
    decreaseSpeedLabel: 'Tempo verringern (−0,05×)',
    increaseSpeedLabel: 'Tempo erhöhen (+0,05×)',
    cycleSpeedLabel: 'Wiedergabetempo wechseln',
    speedResetLabel: 'Normaltempo 1×',
    waveformAriaLabel: 'Audio-Wellenform der Sprachausgabe',
    trackProgressLabel: (c, t) => `Beitrag ${c} von ${t}`,
    durationApproxLabel: (m) => (m <= 1 ? 'ca. 1 Min.' : `ca. ${m} Min.`),
    readyStatusLabel: 'Bereit',
    playingStatusLabel: 'Läuft',
    pausedStatusLabel: 'Pausiert',
    playFromHereLabel: 'Ab hier hören',
    readArticleLabel: 'Zum Artikel',
    nowPlayingLabel: 'Audio-Warteschlange',
    emptyBookmarksHeading: 'Noch keine Artikel in der Merkliste',
    emptyBookmarksBody:
      'Klicken Sie bei beliebigen Artikeln auf „Merken“, um Ihre persönliche Audio-Warteschlange zusammenzustellen.',
    unsupportedNotice: 'Die Sprachausgabe wird von diesem Browser nicht unterstützt — der Schnellüberblick bleibt lesbar.',
  },
  th: {
    toolbarButtonLabel: 'สรุปข่าว',
    drawerHeading: 'สรุปข่าว 60 วินาที & คิวฟังต่อเนื่อง',
    drawerSubtitle: '8 ข่าวเด่นประจำฉบับแบบกระชับ — หรือฟังต่อเนื่องทั้งฉบับ',
    closeLabel: 'ปิดสรุปข่าว',
    openDrawerLabel: 'เปิดสรุปข่าว',
    modeTabsAriaLabel: 'เลือกเพลย์ลิสต์เสียง',
    modeBriefingLabel: (n) => `สรุป 60 วิ (${n})`,
    modeBookmarksLabel: (n) => `รายการที่บันทึก (${n})`,
    modeEditionLabel: (n) => `ทั้งฉบับ (${n})`,
    playQueueLabel: 'เล่น',
    playBriefingLabel: 'ฟังสรุปข่าว',
    pauseLabel: 'พัก',
    resumeLabel: 'เล่นต่อ',
    stopLabel: 'หยุด',
    prevTrackLabel: 'ข่าวก่อนหน้า',
    nextTrackLabel: 'ข่าวถัดไป',
    speedLabel: 'ความเร็ว',
    decreaseSpeedLabel: 'ลดความเร็ว (−0.05×)',
    increaseSpeedLabel: 'เพิ่มความเร็ว (+0.05×)',
    cycleSpeedLabel: 'เปลี่ยนความเร็วการอ่าน',
    speedResetLabel: 'ความเร็วปกติ 1×',
    waveformAriaLabel: 'คลื่นเสียงการอ่านข่าว',
    trackProgressLabel: (c, t) => `ข่าวที่ ${c} จาก ${t}`,
    durationApproxLabel: (m) => `ประมาณ ${Math.max(1, m)} นาที`,
    readyStatusLabel: 'พร้อมฟัง',
    playingStatusLabel: 'กำลังอ่าน',
    pausedStatusLabel: 'พักชั่วคราว',
    playFromHereLabel: 'ฟังจากข่าวนี้',
    readArticleLabel: 'อ่านข่าวเต็ม',
    nowPlayingLabel: 'คิวฟังเสียง',
    emptyBookmarksHeading: 'ยังไม่มีข่าวในรายการที่บันทึก',
    emptyBookmarksBody: 'กดปุ่ม “บันทึก” ในบทความที่สนใจเพื่อสร้างคิวฟังส่วนตัวของคุณ',
    unsupportedNotice: 'เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง แต่ยังสามารถอ่านสรุปข่าวได้ตามปกติ',
  },
  en: {
    toolbarButtonLabel: 'Briefing',
    drawerHeading: '60-Second Briefing & Audio Queue',
    drawerSubtitle: 'All 8 lead stories at a glance — or listen straight through the edition',
    closeLabel: 'Close briefing',
    openDrawerLabel: 'Open briefing',
    modeTabsAriaLabel: 'Choose audio queue',
    modeBriefingLabel: (n) => `60-Sec. Briefing (${n})`,
    modeBookmarksLabel: (n) => `Reading List (${n})`,
    modeEditionLabel: (n) => `Full Edition (${n})`,
    playQueueLabel: 'Play',
    playBriefingLabel: 'Listen to Briefing',
    pauseLabel: 'Pause',
    resumeLabel: 'Resume',
    stopLabel: 'Stop',
    prevTrackLabel: 'Previous story',
    nextTrackLabel: 'Next story',
    speedLabel: 'Speed',
    decreaseSpeedLabel: 'Decrease speed (−0.05×)',
    increaseSpeedLabel: 'Increase speed (+0.05×)',
    cycleSpeedLabel: 'Cycle playback speed',
    speedResetLabel: 'Normal speed 1×',
    waveformAriaLabel: 'Audio briefing waveform visualization',
    trackProgressLabel: (c, t) => `Story ${c} of ${t}`,
    durationApproxLabel: (m) => (m <= 1 ? '~1 min' : `~${m} min`),
    readyStatusLabel: 'Ready',
    playingStatusLabel: 'Playing',
    pausedStatusLabel: 'Paused',
    playFromHereLabel: 'Play from here',
    readArticleLabel: 'Read article',
    nowPlayingLabel: 'Audio Queue',
    emptyBookmarksHeading: 'Your Reading List is empty',
    emptyBookmarksBody: 'Tap “Save” on any article to build your personal audio playlist.',
    unsupportedNotice: 'Speech playback is not supported in this browser — the written digest remains available.',
  },
  ru: {
    toolbarButtonLabel: 'Брифинг',
    drawerHeading: 'Брифинг за 60 секунд и аудиоочередь',
    drawerSubtitle: '8 главных тем номера кратко — или непрерывное прослушивание выпуска',
    closeLabel: 'Закрыть брифинг',
    openDrawerLabel: 'Открыть брифинг',
    modeTabsAriaLabel: 'Выбрать аудиоочередь',
    modeBriefingLabel: (n) => `Брифинг 60 сек. (${n})`,
    modeBookmarksLabel: (n) => `Закладки (${n})`,
    modeEditionLabel: (n) => `Весь выпуск (${n})`,
    playQueueLabel: 'Слушать',
    playBriefingLabel: 'Слушать брифинг',
    pauseLabel: 'Пауза',
    resumeLabel: 'Продолжить',
    stopLabel: 'Стоп',
    prevTrackLabel: 'Предыдущая статья',
    nextTrackLabel: 'Следующая статья',
    speedLabel: 'Скорость',
    decreaseSpeedLabel: 'Замедлить (−0.05×)',
    increaseSpeedLabel: 'Ускорить (+0.05×)',
    cycleSpeedLabel: 'Переключить скорость',
    speedResetLabel: 'Обычная скорость 1×',
    waveformAriaLabel: 'Визуализация звуковой волны',
    trackProgressLabel: (c, t) => `Материал ${c} из ${t}`,
    durationApproxLabel: (m) => `~${Math.max(1, m)} мин.`,
    readyStatusLabel: 'Готово',
    playingStatusLabel: 'Воспроизведение',
    pausedStatusLabel: 'На паузе',
    playFromHereLabel: 'Слушать отсюда',
    readArticleLabel: 'К статье',
    nowPlayingLabel: 'Аудиоочередь',
    emptyBookmarksHeading: 'В списке закладок пока пусто',
    emptyBookmarksBody: 'Нажмите «Сохранить» у нужных статей, чтобы составить личную аудиоочередь.',
    unsupportedNotice: 'Озвучивание не поддерживается этим браузером — краткий обзор доступен для чтения.',
  },
  zh: {
    toolbarButtonLabel: '每日简报',
    drawerHeading: '60秒每日简报与连播队列',
    drawerSubtitle: '速览8大板块头条 — 或连续收听整期报纸',
    closeLabel: '关闭简报',
    openDrawerLabel: '打开简报',
    modeTabsAriaLabel: '选择收听队列',
    modeBriefingLabel: (n) => `60秒简报 (${n})`,
    modeBookmarksLabel: (n) => `收藏夹 (${n})`,
    modeEditionLabel: (n) => `整期连播 (${n})`,
    playQueueLabel: '播放',
    playBriefingLabel: '收听简报',
    pauseLabel: '暂停',
    resumeLabel: '继续',
    stopLabel: '停止',
    prevTrackLabel: '上一篇',
    nextTrackLabel: '下一篇',
    speedLabel: '语速',
    decreaseSpeedLabel: '降低语速 (−0.05×)',
    increaseSpeedLabel: '提高语速 (+0.05×)',
    cycleSpeedLabel: '切换播放语速',
    speedResetLabel: '标准语速 1×',
    waveformAriaLabel: '语音朗读音频波形图',
    trackProgressLabel: (c, t) => `第 ${c} / ${t} 篇`,
    durationApproxLabel: (m) => `约 ${Math.max(1, m)} 分钟`,
    readyStatusLabel: '就绪',
    playingStatusLabel: '播放中',
    pausedStatusLabel: '已暂停',
    playFromHereLabel: '从此篇播放',
    readArticleLabel: '阅读全文',
    nowPlayingLabel: '音频连播',
    emptyBookmarksHeading: '收藏夹暂无文章',
    emptyBookmarksBody: '点击任意文章旁的“收藏”，即可创建您的专属连播列表。',
    unsupportedNotice: '当前浏览器不支持语音朗读，您仍可阅读文字版60秒简报。',
  },
  fr: {
    toolbarButtonLabel: 'Briefing',
    drawerHeading: 'Briefing 60 secondes & file audio',
    drawerSubtitle: 'Les 8 grands titres en un coup d’œil — ou écoute continue de l’édition',
    closeLabel: 'Fermer le briefing',
    openDrawerLabel: 'Ouvrir le briefing',
    modeTabsAriaLabel: 'Choisir la file audio',
    modeBriefingLabel: (n) => `Briefing 60 s (${n})`,
    modeBookmarksLabel: (n) => `Liste de lecture (${n})`,
    modeEditionLabel: (n) => `Édition complète (${n})`,
    playQueueLabel: 'Lire',
    playBriefingLabel: 'Écouter le briefing',
    pauseLabel: 'Pause',
    resumeLabel: 'Reprendre',
    stopLabel: 'Arrêter',
    prevTrackLabel: 'Article précédent',
    nextTrackLabel: 'Article suivant',
    speedLabel: 'Vitesse',
    decreaseSpeedLabel: 'Ralentir (−0,05×)',
    increaseSpeedLabel: 'Accélérer (+0,05×)',
    cycleSpeedLabel: 'Changer la vitesse de lecture',
    speedResetLabel: 'Vitesse normale 1×',
    waveformAriaLabel: 'Forme d’onde audio de la lecture',
    trackProgressLabel: (c, t) => `Article ${c} sur ${t}`,
    durationApproxLabel: (m) => `~${Math.max(1, m)} min`,
    readyStatusLabel: 'Prêt',
    playingStatusLabel: 'Lecture',
    pausedStatusLabel: 'En pause',
    playFromHereLabel: 'Lire à partir d’ici',
    readArticleLabel: 'Lire l’article',
    nowPlayingLabel: 'File audio',
    emptyBookmarksHeading: 'Votre liste de lecture est vide',
    emptyBookmarksBody: 'Cliquez sur « Enregistrer » sur vos articles favoris pour créer votre file audio.',
    unsupportedNotice: 'La lecture vocale n’est pas prise en charge par ce navigateur — le résumé écrit reste disponible.',
  },
  es: {
    toolbarButtonLabel: 'Resumen',
    drawerHeading: 'Resumen en 60 segundos y cola de audio',
    drawerSubtitle: 'Los 8 titulares principales de un vistazo — o escucha continua de la edición',
    closeLabel: 'Cerrar resumen',
    openDrawerLabel: 'Abrir resumen',
    modeTabsAriaLabel: 'Elegir lista de audio',
    modeBriefingLabel: (n) => `Resumen 60 s (${n})`,
    modeBookmarksLabel: (n) => `Guardados (${n})`,
    modeEditionLabel: (n) => `Edición completa (${n})`,
    playQueueLabel: 'Reproducir',
    playBriefingLabel: 'Escuchar resumen',
    pauseLabel: 'Pausa',
    resumeLabel: 'Reanudar',
    stopLabel: 'Detener',
    prevTrackLabel: 'Artículo anterior',
    nextTrackLabel: 'Artículo siguiente',
    speedLabel: 'Velocidad',
    decreaseSpeedLabel: 'Reducir velocidad (−0,05×)',
    increaseSpeedLabel: 'Aumentar velocidad (+0,05×)',
    cycleSpeedLabel: 'Cambiar velocidad de reproducción',
    speedResetLabel: 'Velocidad normal 1×',
    waveformAriaLabel: 'Onda visual de reproducción de audio',
    trackProgressLabel: (c, t) => `Artículo ${c} de ${t}`,
    durationApproxLabel: (m) => `~${Math.max(1, m)} min`,
    readyStatusLabel: 'Listo',
    playingStatusLabel: 'Reproduciendo',
    pausedStatusLabel: 'En pausa',
    playFromHereLabel: 'Escuchar desde aquí',
    readArticleLabel: 'Ir al artículo',
    nowPlayingLabel: 'Cola de audio',
    emptyBookmarksHeading: 'Aún no hay artículos guardados',
    emptyBookmarksBody: 'Pulse «Guardar» en cualquier artículo para crear su lista de reproducción personal.',
    unsupportedNotice: 'Este navegador no admite lectura en voz alta — el resumen escrito sigue disponible.',
  },
  it: {
    toolbarButtonLabel: 'Briefing',
    drawerHeading: 'Briefing in 60 secondi e coda audio',
    drawerSubtitle: 'Gli 8 titoli principali a colpo d’occhio — o ascolto continuo dell’intera edizione',
    closeLabel: 'Chiudi briefing',
    openDrawerLabel: 'Apri briefing',
    modeTabsAriaLabel: 'Scegli coda audio',
    modeBriefingLabel: (n) => `Briefing 60 s (${n})`,
    modeBookmarksLabel: (n) => `Lista lettura (${n})`,
    modeEditionLabel: (n) => `Intera edizione (${n})`,
    playQueueLabel: 'Riproduci',
    playBriefingLabel: 'Ascolta briefing',
    pauseLabel: 'Pausa',
    resumeLabel: 'Riprendi',
    stopLabel: 'Stop',
    prevTrackLabel: 'Articolo precedente',
    nextTrackLabel: 'Articolo successivo',
    speedLabel: 'Velocità',
    decreaseSpeedLabel: 'Riduci velocità (−0,05×)',
    increaseSpeedLabel: 'Aumenta velocità (+0,05×)',
    cycleSpeedLabel: 'Cambia velocità di riproduzione',
    speedResetLabel: 'Velocità normale 1×',
    waveformAriaLabel: 'Forma d’onda audio della lettura',
    trackProgressLabel: (c, t) => `Articolo ${c} di ${t}`,
    durationApproxLabel: (m) => `~${Math.max(1, m)} min`,
    readyStatusLabel: 'Pronto',
    playingStatusLabel: 'In riproduzione',
    pausedStatusLabel: 'In pausa',
    playFromHereLabel: 'Ascolta da qui',
    readArticleLabel: 'Vai all’articolo',
    nowPlayingLabel: 'Coda audio',
    emptyBookmarksHeading: 'Nessun articolo nella lista di lettura',
    emptyBookmarksBody: 'Clicca su «Salva» sugli articoli preferiti per creare la tua coda audio personale.',
    unsupportedNotice: 'La lettura vocale non è supportata da questo browser — il riepilogo scritto resta disponibile.',
  },
};

function ensureTerminalPunctuation(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (/[.!?。！？…]$/.test(clean)) return clean;
  return `${clean}.`;
}

/**
 * Extracts a crisp, natural 1-sentence digest for the 60-second briefing card and audio digest.
 */
export function extractBriefingSummary(article: Pick<ArticleData, 'subheadline' | 'paragraphs'>): string {
  const sub = article.subheadline?.replace(/\s+/g, ' ').trim();
  if (sub && sub.length >= 24) {
    return sub.length > 200 ? `${sub.slice(0, 197).trim()}…` : sub;
  }

  const firstPara = (article.paragraphs[0] ?? '').replace(/\s+/g, ' ').trim();
  if (!firstPara) return sub ?? '';

  const sentenceMatch = firstPara.match(/^.+?[.!?。！？](?=\s|$)/);
  const firstSentence = sentenceMatch ? sentenceMatch[0].trim() : firstPara;
  if (firstSentence.length <= 210) {
    return firstSentence;
  }
  const clipped = firstSentence.slice(0, 200);
  const lastSpace = clipped.lastIndexOf(' ');
  return `${(lastSpace > 120 ? clipped.slice(0, lastSpace) : clipped).trim()}…`;
}

function toBriefingItem(
  article: ArticleData,
  rubricId: RubricId,
  rubricTitle: string,
  lang: LangCode
): BriefingItem {
  const seo = getArticleSeo(article, rubricTitle, lang);
  const summary = extractBriefingSummary(article);
  const briefingSpeechText = [
    `${rubricTitle}:`,
    ensureTerminalPunctuation(article.headline),
    summary ? ensureTerminalPunctuation(summary) : '',
  ]
    .filter(Boolean)
    .join(' ');

  return {
    id: article.id,
    anchorId: seo.anchorId,
    rubricId,
    rubricTitle,
    kicker: article.kicker,
    location: article.location,
    headline: article.headline,
    summary,
    briefingSpeechText,
    fullSpeechText: buildArticleSpeechText(article),
    readingMinutes: estimateReadingMinutes(article, lang),
  };
}

/**
 * Builds the 8-point 60-Second Daily Briefing (lead story from each of the 8 rubrics).
 */
export function buildDailyBriefingItems(edition: NewspaperEdition): BriefingItem[] {
  const items: BriefingItem[] = [];
  for (const rubric of edition.rubrics) {
    const lead = rubric.articles[0];
    if (!lead) continue;
    items.push(toBriefingItem(lead, rubric.id, rubric.title, edition.lang));
  }
  return items;
}

/**
 * Builds the complete ordered list of all articles in the edition for continuous audio playback.
 */
export function buildAllEditionAudioItems(edition: NewspaperEdition): BriefingItem[] {
  const items: BriefingItem[] = [];
  for (const rubric of edition.rubrics) {
    for (const article of rubric.articles) {
      items.push(toBriefingItem(article, rubric.id, rubric.title, edition.lang));
    }
  }
  return items;
}

/**
 * Resolves the ordered audio items for a selected queue mode.
 */
export function buildAudioQueueForMode(
  edition: NewspaperEdition,
  mode: BriefingQueueMode,
  bookmarkedIds: readonly string[] = []
): BriefingItem[] {
  if (mode === 'briefing') {
    return buildDailyBriefingItems(edition);
  }
  const allItems = buildAllEditionAudioItems(edition);
  if (mode === 'edition') {
    return allItems;
  }

  const byId = new Map<string, BriefingItem>();
  for (const item of allItems) {
    byId.set(item.id, item);
  }
  const ordered: BriefingItem[] = [];
  for (const id of bookmarkedIds) {
    const found = byId.get(id);
    if (found) ordered.push(found);
  }
  return ordered;
}

/**
 * Estimates total listening duration in rounded minutes for a given queue and playback speed.
 */
export function estimateQueueMinutes(
  items: readonly BriefingItem[],
  mode: BriefingQueueMode,
  rate: number = 1
): number {
  if (items.length === 0) return 0;
  const safeRate = rate > 0.25 ? rate : 1;
  if (mode === 'briefing') {
    const totalChars = items.reduce((sum, item) => sum + item.briefingSpeechText.length, 0);
    // ~950 chars/min spoken comfortably at 1.0x (shortened proportionally by rate)
    return Math.max(1, Math.round(totalChars / (950 * safeRate)));
  }
  const totalMinutes = items.reduce((sum, item) => sum + Math.max(1, item.readingMinutes), 0);
  return Math.max(1, Math.round(totalMinutes / safeRate));
}

export function getSpeechTextForQueueMode(item: BriefingItem, mode: BriefingQueueMode): string {
  return mode === 'briefing' ? item.briefingSpeechText : item.fullSpeechText;
}

/**
 * Clamps and normalizes any speech playback rate into [MIN_PLAYBACK_RATE, MAX_PLAYBACK_RATE]
 * rounded to two decimal places.
 */
export function clampPlaybackRate(rate: number): number {
  if (!Number.isFinite(rate) || rate <= 0) return 1;
  const clamped = Math.max(MIN_PLAYBACK_RATE, Math.min(MAX_PLAYBACK_RATE, rate));
  return Math.round(clamped * 100) / 100;
}

/**
 * Steps playback speed up or down by PLAYBACK_RATE_STEP (0.05×), clamped to [0.5×, 2.0×].
 */
export function stepPlaybackRate(currentRate: number, direction: -1 | 1): number {
  const safe = clampPlaybackRate(currentRate);
  return clampPlaybackRate(safe + direction * PLAYBACK_RATE_STEP);
}

/**
 * Cycles to the next preset in BRIEFING_PLAYBACK_RATES (wrapping from 2× back to 0.75×).
 */
export function cycleNextPlaybackRate(currentRate: number): number {
  const safe = clampPlaybackRate(currentRate);
  for (const preset of BRIEFING_PLAYBACK_RATES) {
    if (preset > safe + 0.005) {
      return preset;
    }
  }
  return BRIEFING_PLAYBACK_RATES[0];
}

/**
 * Returns true if the given rate matches one of the standard presets.
 */
export function isPresetPlaybackRate(rate: number): boolean {
  return BRIEFING_PLAYBACK_RATES.some((preset) => Math.abs(preset - rate) < 0.005);
}

/**
 * Formats a playback rate cleanly for tabular display (e.g. "0.75×", "1×", "1.15×", "1.5×", "2×").
 */
export function formatPlaybackRate(rate: number): string {
  const safe = clampPlaybackRate(rate);
  const formatted = Number.isInteger(safe)
    ? String(safe)
    : safe.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  return `${formatted}×`;
}

export function loadSavedPlaybackRate(): number {
  if (typeof window === 'undefined' || !window.localStorage) return 1;
  try {
    const raw = window.localStorage.getItem(SPEECH_RATE_STORAGE_KEY);
    if (!raw) return 1;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= MIN_PLAYBACK_RATE && parsed <= MAX_PLAYBACK_RATE
      ? clampPlaybackRate(parsed)
      : 1;
  } catch {
    return 1;
  }
}

export function savePlaybackRate(rate: number): number {
  const normalized = clampPlaybackRate(rate);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(SPEECH_RATE_STORAGE_KEY, String(normalized));
    } catch {
      // Ignore storage quota / private-mode restrictions
    }
  }
  return normalized;
}

/**
 * Generates a deterministic, speech-cadence editorial waveform silhouette for any track ID.
 * Uses a fast FNV-1a hash + harmonic envelope so each story exhibits an authentic acoustic contour
 * with balanced phrasing peaks and valleys rather than flat or mechanical bars.
 */
export function buildWaveformBars(
  trackId: string,
  barCount: number = WAVEFORM_BAR_COUNT
): WaveformBarSpec[] {
  const count = Math.max(4, Math.min(64, Math.floor(barCount)));
  let hash = 2166136261;
  const seedStr = trackId || 'thailand-aktuell-briefing';
  for (let i = 0; i < seedStr.length; i += 1) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }

  const bars: WaveformBarSpec[] = [];
  for (let i = 0; i < count; i += 1) {
    // Advance deterministic PRNG per bar
    hash = (Math.imul(hash ^ (i + 17), 2246822519) ^ (hash >>> 13)) >>> 0;
    const u1 = (hash & 0xffff) / 0xffff;
    const u2 = ((hash >>> 16) & 0xffff) / 0xffff;

    // Natural phrasing envelope (gentle taper at edges + rhythmic cadence swells)
    const norm = count > 1 ? i / (count - 1) : 0.5;
    const edgeTaper = 0.58 + 0.42 * Math.sin(Math.PI * norm);
    const phraseWave = 0.65 + 0.35 * Math.abs(Math.sin(norm * Math.PI * 3.2 + u1 * 1.4));

    const rawBase = (0.24 + u1 * 0.56) * edgeTaper * phraseWave;
    const baseScale = Math.round(Math.max(0.2, Math.min(0.92, rawBase)) * 100) / 100;
    const minScale = Math.round(Math.max(0.14, Math.min(baseScale * 0.55, 0.38)) * 100) / 100;
    const maxScale =
      Math.round(Math.max(baseScale + 0.16, Math.min(1, 0.54 + u2 * 0.46) * edgeTaper + 0.12) * 100) /
      100;
    const durationMs = Math.round(540 + u2 * 420);
    const delayMs = -Math.round(((i * 97 + Math.floor(u1 * 180)) % durationMs));

    bars.push({
      index: i,
      baseScale,
      minScale,
      maxScale: Math.min(1, maxScale),
      durationMs,
      delayMs,
    });
  }
  return bars;
}

/**
 * Computes effective animation cycle duration scaled inversely by playback speed:
 * faster speeds produce a brisker waveform cadence; slower speeds calm the wave.
 */
export function computeEffectiveWaveDurationMs(baseDurationMs: number, rate: number): number {
  const safeBase = Math.max(240, baseDurationMs || 680);
  const safeRate = clampPlaybackRate(rate);
  return Math.max(220, Math.min(1800, Math.round(safeBase / safeRate)));
}

/**
 * Computes the spoken-progress ratio [0, 1] across the current track's chunks for painting
 * active/elapsed bars on the visual waveform.
 */
export function computeWaveformProgressRatio(
  chunkIndex: number,
  totalChunks: number,
  status: 'idle' | 'playing' | 'paused'
): number {
  if (status === 'idle' || totalChunks <= 0) return 0;
  const clampedChunk = Math.max(0, Math.min(chunkIndex, totalChunks - 1));
  // Show partial progress into the active chunk so even single-chunk tracks paint visible progress
  const ratio = (clampedChunk + 0.65) / totalChunks;
  return Math.round(Math.max(0.08, Math.min(1, ratio)) * 1000) / 1000;
}

