import type { ArticleData, LangCode } from '../data/types';

export type ArticleSpeechStatus = 'idle' | 'playing' | 'paused';

export interface ArticleSpeechState {
  activeArticleId: string | null;
  status: ArticleSpeechStatus;
  chunkIndex: number;
  totalChunks: number;
  supported: boolean;
  queueActive: boolean;
  queueMode: 'briefing' | 'bookmarks' | 'edition' | null;
  queueIndex: number;
  queueTotal: number;
  rate: number;
}

export interface SpeechQueueTrack {
  id: string;
  text: string;
}

export interface SpeechUiLabels {
  listenLabel: string;
  pauseLabel: string;
  resumeLabel: string;
  stopLabel: string;
  readingStatusLabel: string;
  pausedStatusLabel: string;
  unsupportedLabel: string;
  readArticleAria: (headline: string) => string;
}

export const SPEECH_LANG_TAGS: Record<LangCode, string> = {
  de: 'de-DE',
  th: 'th-TH',
  en: 'en-US',
  ru: 'ru-RU',
  zh: 'zh-CN',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
};

export const SPEECH_UI_LABELS: Record<LangCode, SpeechUiLabels> = {
  de: {
    listenLabel: 'Vorlesen',
    pauseLabel: 'Pause',
    resumeLabel: 'Fortsetzen',
    stopLabel: 'Stopp',
    readingStatusLabel: 'Liest vor',
    pausedStatusLabel: 'Pausiert',
    unsupportedLabel: 'Vorlesen wird von diesem Browser nicht unterstützt.',
    readArticleAria: (headline) => `Artikel vorlesen: ${headline}`,
  },
  th: {
    listenLabel: 'ฟังข่าว',
    pauseLabel: 'พักชั่วคราว',
    resumeLabel: 'เล่นต่อ',
    stopLabel: 'หยุด',
    readingStatusLabel: 'กำลังอ่าน',
    pausedStatusLabel: 'หยุดชั่วคราว',
    unsupportedLabel: 'เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง',
    readArticleAria: (headline) => `ฟังบทความ: ${headline}`,
  },
  en: {
    listenLabel: 'Listen',
    pauseLabel: 'Pause',
    resumeLabel: 'Resume',
    stopLabel: 'Stop',
    readingStatusLabel: 'Reading',
    pausedStatusLabel: 'Paused',
    unsupportedLabel: 'Read aloud is not supported in this browser.',
    readArticleAria: (headline) => `Listen to article: ${headline}`,
  },
  ru: {
    listenLabel: 'Слушать',
    pauseLabel: 'Пауза',
    resumeLabel: 'Продолжить',
    stopLabel: 'Стоп',
    readingStatusLabel: 'Чтение',
    pausedStatusLabel: 'На паузе',
    unsupportedLabel: 'Озвучивание не поддерживается этим браузером.',
    readArticleAria: (headline) => `Прослушать статью: ${headline}`,
  },
  zh: {
    listenLabel: '朗读',
    pauseLabel: '暂停',
    resumeLabel: '继续',
    stopLabel: '停止',
    readingStatusLabel: '朗读中',
    pausedStatusLabel: '已暂停',
    unsupportedLabel: '当前浏览器不支持语音朗读。',
    readArticleAria: (headline) => `朗读报道：${headline}`,
  },
  fr: {
    listenLabel: 'Écouter',
    pauseLabel: 'Pause',
    resumeLabel: 'Reprendre',
    stopLabel: 'Arrêter',
    readingStatusLabel: 'Lecture',
    pausedStatusLabel: 'En pause',
    unsupportedLabel: 'La lecture audio n’est pas prise en charge par ce navigateur.',
    readArticleAria: (headline) => `Écouter l’article : ${headline}`,
  },
  es: {
    listenLabel: 'Escuchar',
    pauseLabel: 'Pausa',
    resumeLabel: 'Reanudar',
    stopLabel: 'Detener',
    readingStatusLabel: 'Leyendo',
    pausedStatusLabel: 'En pausa',
    unsupportedLabel: 'La lectura en voz alta no es compatible con este navegador.',
    readArticleAria: (headline) => `Escuchar artículo: ${headline}`,
  },
  it: {
    listenLabel: 'Ascolta',
    pauseLabel: 'Pausa',
    resumeLabel: 'Riprendi',
    stopLabel: 'Stop',
    readingStatusLabel: 'In lettura',
    pausedStatusLabel: 'In pausa',
    unsupportedLabel: 'La lettura vocale non è supportata da questo browser.',
    readArticleAria: (headline) => `Ascolta articolo: ${headline}`,
  },
};

function ensureSentenceEnding(segment: string): string {
  const trimmed = segment.trim();
  if (!trimmed) return '';
  if (/[.!?。！？…]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

/**
 * Composes clean, natural spoken text for an article (headline, optional subheadline, and paragraphs).
 */
export function buildArticleSpeechText(
  article: Pick<ArticleData, 'headline' | 'subheadline' | 'paragraphs'>
): string {
  const parts: string[] = [];
  if (article.headline?.trim()) {
    parts.push(ensureSentenceEnding(article.headline));
  }
  if (article.subheadline?.trim()) {
    parts.push(ensureSentenceEnding(article.subheadline));
  }
  for (const para of article.paragraphs) {
    const clean = para.replace(/\s+/g, ' ').trim();
    if (clean) {
      parts.push(ensureSentenceEnding(clean));
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Splits spoken text into sentence-aligned chunks <= maxChunkChars to prevent Chrome/Chromium's
 * known Web Speech API timeout on long utterances while preserving natural cadence across
 * Latin, Cyrillic, Thai, and Chinese scripts.
 */
export function splitSpeechChunks(text: string, maxChunkChars = 220): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxChunkChars) return [cleaned];

  // Split on sentence boundaries (keeping punctuation attached)
  const rawSentences = cleaned
    .split(/(?<=[.!?。！？])\s+|(?<=[。！？])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';

  const pushOversized = (sentence: string) => {
    let remaining = sentence.trim();
    while (remaining.length > maxChunkChars) {
      const slice = remaining.slice(0, maxChunkChars);
      // Try to split on comma/semicolon/colon/space near the end of the slice
      const splitAt = Math.max(
        slice.lastIndexOf(', '),
        slice.lastIndexOf('; '),
        slice.lastIndexOf('，'),
        slice.lastIndexOf('、'),
        slice.lastIndexOf(' ')
      );
      if (splitAt > Math.floor(maxChunkChars * 0.45)) {
        chunks.push(remaining.slice(0, splitAt + 1).trim());
        remaining = remaining.slice(splitAt + 1).trim();
      } else {
        chunks.push(slice.trim());
        remaining = remaining.slice(maxChunkChars).trim();
      }
    }
    if (remaining) {
      chunks.push(remaining);
    }
  };

  for (const sentence of rawSentences) {
    if (sentence.length > maxChunkChars) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      pushOversized(sentence);
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= maxChunkChars) {
      current = candidate;
    } else {
      if (current) chunks.push(current);
      current = sentence;
    }
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
}

export interface MinimalSpeechVoice {
  lang: string;
  name: string;
  localService?: boolean;
  default?: boolean;
}

/**
 * Selects the best available SpeechSynthesisVoice for the requested newspaper language.
 */
export function selectBestVoice<T extends MinimalSpeechVoice>(
  voices: readonly T[],
  lang: LangCode
): T | null {
  if (!voices || voices.length === 0) return null;
  const preferredTag = SPEECH_LANG_TAGS[lang].toLowerCase();
  const basePrefix = lang.toLowerCase();

  const exactMatches = voices.filter((v) => (v.lang || '').toLowerCase().replace('_', '-') === preferredTag);
  if (exactMatches.length > 0) {
    return exactMatches.find((v) => v.localService) ?? exactMatches[0];
  }

  const prefixMatches = voices.filter((v) => {
    const normalized = (v.lang || '').toLowerCase().replace('_', '-');
    return normalized === basePrefix || normalized.startsWith(`${basePrefix}-`);
  });
  if (prefixMatches.length > 0) {
    return prefixMatches.find((v) => v.localService) ?? prefixMatches[0];
  }

  return null;
}

export interface SpeechSynthesisLike {
  speaking?: boolean;
  paused?: boolean;
  getVoices?: () => MinimalSpeechVoice[];
  speak: (utterance: SpeechSynthesisUtteranceLike) => void;
  cancel: () => void;
  pause?: () => void;
  resume?: () => void;
}

export interface SpeechSynthesisUtteranceLike {
  text: string;
  lang: string;
  rate: number;
  pitch: number;
  voice?: MinimalSpeechVoice | null;
  onend: ((ev?: unknown) => void) | null;
  onerror: ((ev?: unknown) => void) | null;
}

export type UtteranceFactory = (text: string) => SpeechSynthesisUtteranceLike;

export interface ArticleSpeechController {
  getState: () => ArticleSpeechState;
  subscribe: (listener: (state: ArticleSpeechState) => void) => () => void;
  toggleArticle: (articleId: string, text: string, lang: LangCode) => void;
  playQueue: (
    tracks: readonly SpeechQueueTrack[],
    startIndex: number,
    lang: LangCode,
    mode: 'briefing' | 'bookmarks' | 'edition',
    rate?: number
  ) => void;
  togglePlayPause: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setRate: (rate: number) => void;
  stop: () => void;
  dispose: () => void;
}

/**
 * Creates a Web Speech API playback controller supporting both single-article narration
 * and continuous multi-article audio queues (60-Second Briefing, Reading List, Full Edition),
 * with sentence chunk chaining, playback speed control, and reliable Play/Pause/Resume/Skip/Stop.
 */
export function createArticleSpeechController(options?: {
  getSynthesis?: () => SpeechSynthesisLike | null;
  createUtterance?: UtteranceFactory;
  initialRate?: number;
}): ArticleSpeechController {
  const getSynthesis =
    options?.getSynthesis ??
    (() =>
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.SpeechSynthesisUtterance !== 'undefined'
        ? (window.speechSynthesis as unknown as SpeechSynthesisLike)
        : null);

  const createUtterance: UtteranceFactory =
    options?.createUtterance ??
    ((text: string) =>
      new window.SpeechSynthesisUtterance(text) as unknown as SpeechSynthesisUtteranceLike);

  const listeners = new Set<(state: ArticleSpeechState) => void>();
  let sessionToken = 0;
  let chunks: string[] = [];
  let queueTracks: SpeechQueueTrack[] = [];
  let activeLang: LangCode = 'de';
  const safeInitialRate =
    typeof options?.initialRate === 'number' &&
    Number.isFinite(options.initialRate) &&
    options.initialRate >= 0.5 &&
    options.initialRate <= 2
      ? Math.round(options.initialRate * 100) / 100
      : 1;
  let state: ArticleSpeechState = {
    activeArticleId: null,
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    supported: Boolean(getSynthesis()),
    queueActive: false,
    queueMode: null,
    queueIndex: 0,
    queueTotal: 0,
    rate: safeInitialRate,
  };

  function emit(next: Partial<ArticleSpeechState>) {
    state = { ...state, ...next };
    for (const listener of listeners) {
      listener(state);
    }
  }

  function resetToIdle() {
    chunks = [];
    queueTracks = [];
    emit({
      activeArticleId: null,
      status: 'idle',
      chunkIndex: 0,
      totalChunks: 0,
      queueActive: false,
      queueMode: null,
      queueIndex: 0,
      queueTotal: 0,
    });
  }

  function startQueueTrackAt(trackIndex: number, token: number) {
    const synth = getSynthesis();
    if (!synth || token !== sessionToken) return;

    while (trackIndex < queueTracks.length) {
      const candidate = queueTracks[trackIndex];
      const nextChunks = splitSpeechChunks(candidate.text);
      if (nextChunks.length > 0) {
        chunks = nextChunks;
        emit({
          activeArticleId: candidate.id,
          status: 'playing',
          chunkIndex: 0,
          totalChunks: nextChunks.length,
          queueActive: true,
          queueIndex: trackIndex,
          queueTotal: queueTracks.length,
          supported: true,
        });
        speakChunkAt(0, token);
        return;
      }
      trackIndex += 1;
    }

    resetToIdle();
  }

  function speakChunkAt(index: number, token: number) {
    const synth = getSynthesis();
    if (!synth || token !== sessionToken) return;

    if (index >= chunks.length) {
      if (state.queueActive && state.queueIndex + 1 < queueTracks.length) {
        startQueueTrackAt(state.queueIndex + 1, token);
        return;
      }
      resetToIdle();
      return;
    }

    emit({ status: 'playing', chunkIndex: index, totalChunks: chunks.length });

    const utterance = createUtterance(chunks[index]);
    utterance.lang = SPEECH_LANG_TAGS[activeLang];
    utterance.rate = state.rate;
    utterance.pitch = 1;
    try {
      const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
      const voice = selectBestVoice(voices, activeLang);
      if (voice) {
        utterance.voice = voice;
      }
    } catch {
      // Ignore voice enumeration issues and rely on utterance.lang
    }

    utterance.onend = () => {
      if (token !== sessionToken || state.status !== 'playing') return;
      speakChunkAt(index + 1, token);
    };
    utterance.onerror = () => {
      if (token !== sessionToken) return;
      // Only reset if this utterance was actively playing (not cancelled for pause/stop)
      if (state.status === 'playing') {
        resetToIdle();
      }
    };

    synth.speak(utterance);
  }

  function stop() {
    sessionToken += 1;
    chunks = [];
    queueTracks = [];
    const synth = getSynthesis();
    if (synth) {
      try {
        synth.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    if (state.activeArticleId !== null || state.status !== 'idle' || state.queueActive) {
      resetToIdle();
    }
  }

  function pauseCurrent() {
    const synth = getSynthesis();
    emit({ status: 'paused' });
    try {
      if (synth && typeof synth.pause === 'function') {
        synth.pause();
      }
    } catch {
      // Fallback handled on resume
    }
  }

  function resumeCurrent() {
    const synth = getSynthesis();
    if (!synth) return;
    if (synth.paused && typeof synth.resume === 'function') {
      emit({ status: 'playing' });
      try {
        synth.resume();
        return;
      } catch {
        // Fall through to chunk replay
      }
    }
    sessionToken += 1;
    const token = sessionToken;
    try {
      synth.cancel();
    } catch {
      // Ignore
    }
    speakChunkAt(state.chunkIndex, token);
  }

  function togglePlayPause() {
    if (state.status === 'playing') {
      pauseCurrent();
    } else if (state.status === 'paused') {
      resumeCurrent();
    }
  }

  function toggleArticle(articleId: string, text: string, lang: LangCode) {
    const synth = getSynthesis();
    if (!synth) {
      emit({ supported: false });
      return;
    }

    // Same article currently playing (in single-article or queue mode) -> pause
    if (state.activeArticleId === articleId && state.status === 'playing') {
      pauseCurrent();
      return;
    }

    // Same article currently paused -> resume
    if (state.activeArticleId === articleId && state.status === 'paused') {
      resumeCurrent();
      return;
    }

    // New article (or idle) -> exit queue mode and start fresh single-article playback
    const nextChunks = splitSpeechChunks(text);
    if (nextChunks.length === 0) return;

    sessionToken += 1;
    const token = sessionToken;
    chunks = nextChunks;
    queueTracks = [];
    activeLang = lang;

    try {
      synth.cancel();
    } catch {
      // Ignore
    }

    emit({
      activeArticleId: articleId,
      status: 'playing',
      chunkIndex: 0,
      totalChunks: nextChunks.length,
      queueActive: false,
      queueMode: null,
      queueIndex: 0,
      queueTotal: 0,
      supported: true,
    });
    speakChunkAt(0, token);
  }

  function playQueue(
    tracks: readonly SpeechQueueTrack[],
    startIndex: number,
    lang: LangCode,
    mode: 'briefing' | 'bookmarks' | 'edition',
    rate?: number
  ) {
    const synth = getSynthesis();
    if (!synth) {
      emit({ supported: false });
      return;
    }

    const validTracks = tracks.filter((t) => t.id && t.text.trim().length > 0);
    if (validTracks.length === 0) {
      stop();
      return;
    }

    const clampedStart = Math.max(0, Math.min(startIndex, validTracks.length - 1));
    const nextRate = typeof rate === 'number' && rate >= 0.5 && rate <= 2 ? rate : state.rate;

    sessionToken += 1;
    const token = sessionToken;
    queueTracks = [...validTracks];
    activeLang = lang;

    try {
      synth.cancel();
    } catch {
      // Ignore
    }

    emit({
      queueActive: true,
      queueMode: mode,
      queueIndex: clampedStart,
      queueTotal: queueTracks.length,
      rate: nextRate,
      supported: true,
    });
    startQueueTrackAt(clampedStart, token);
  }

  function nextTrack() {
    if (!state.queueActive || queueTracks.length === 0) return;
    if (state.queueIndex + 1 >= queueTracks.length) {
      stop();
      return;
    }
    const synth = getSynthesis();
    sessionToken += 1;
    const token = sessionToken;
    try {
      synth?.cancel();
    } catch {
      // Ignore
    }
    startQueueTrackAt(state.queueIndex + 1, token);
  }

  function prevTrack() {
    if (!state.queueActive || queueTracks.length === 0) return;
    const targetIdx = state.queueIndex > 0 ? state.queueIndex - 1 : 0;
    const synth = getSynthesis();
    sessionToken += 1;
    const token = sessionToken;
    try {
      synth?.cancel();
    } catch {
      // Ignore
    }
    startQueueTrackAt(targetIdx, token);
  }

  function setRate(nextRate: number) {
    const clamped = Math.max(0.5, Math.min(2, Number(nextRate) || 1));
    emit({ rate: clamped });
    // If currently playing, immediately apply the new rate from the current chunk
    if (state.status === 'playing' && chunks.length > 0) {
      const synth = getSynthesis();
      sessionToken += 1;
      const token = sessionToken;
      try {
        synth?.cancel();
      } catch {
        // Ignore
      }
      speakChunkAt(state.chunkIndex, token);
    }
  }

  const handleBeforeUnload = () => {
    stop();
  };
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('beforeunload', handleBeforeUnload);
  }

  return {
    getState: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      listener(state);
      return () => {
        listeners.delete(listener);
      };
    },
    toggleArticle,
    playQueue,
    togglePlayPause,
    nextTrack,
    prevTrack,
    setRate,
    stop,
    dispose: () => {
      stop();
      listeners.clear();
      if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
        window.removeEventListener('beforeunload', handleBeforeUnload);
      }
    },
  };
}
