import {
  ADSENSE_CONFIG,
  SUBSCRIBE_RSS_COPY,
  type AdSlotPlacement,
  type DailyQuizQuestion,
} from '../data/editorialExtras';
import { hasAnalyticsAdsConsent, type ConsentPreferences, type StorageLike } from '../data/privacyConsent';
import { SITE_BASE_URL } from '../data/sharedMedia';
import type { LangCode } from '../data/types';

export const DAILY_QUIZ_STORAGE_KEY = 'thailand_aktuell_daily_quiz_v1';

export type QuizAnswerMap = Record<string, number>;

export function isValidAdSensePublisherId(publisherId: string | null | undefined): boolean {
  if (!publisherId || typeof publisherId !== 'string') return false;
  return /^ca-pub-\d{10,20}$/.test(publisherId.trim());
}

/**
 * Strict GDPR/TDDDG gate for AdSense:
 * Returns true ONLY when user explicitly consented to `analyticsAds`
 * AND both a valid publisher ID (`ca-pub-...`) and non-empty slot ID exist.
 */
export function shouldLoadAdSense(
  consent: ConsentPreferences | null,
  placement: AdSlotPlacement,
  config: { publisherId: string; slots: Record<AdSlotPlacement, string> } = ADSENSE_CONFIG
): boolean {
  if (!hasAnalyticsAdsConsent(consent)) return false;
  if (!isValidAdSensePublisherId(config.publisherId)) return false;
  const slotId = config.slots[placement]?.trim() ?? '';
  return /^\d{5,20}$/.test(slotId);
}

export interface QuizScoreSummary {
  total: number;
  answered: number;
  correct: number;
  completed: boolean;
}

export function gradeQuizAnswers(
  questions: readonly DailyQuizQuestion[],
  answers: QuizAnswerMap
): QuizScoreSummary {
  let answered = 0;
  let correct = 0;
  for (const q of questions) {
    const picked = answers[q.id];
    if (typeof picked === 'number' && picked >= 0 && picked < q.options.length) {
      answered += 1;
      if (picked === q.correctIndex) {
        correct += 1;
      }
    }
  }
  return {
    total: questions.length,
    answered,
    correct,
    completed: questions.length > 0 && answered === questions.length,
  };
}

function resolveStorage(storage?: StorageLike): StorageLike | null {
  if (storage) return storage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function loadQuizAnswers(issueSlug: string, storage?: StorageLike): QuizAnswerMap {
  const store = resolveStorage(storage);
  if (!store) return {};
  try {
    const raw = store.getItem(DAILY_QUIZ_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, QuizAnswerMap>;
    const bucket = parsed && typeof parsed === 'object' ? parsed[issueSlug] : null;
    if (!bucket || typeof bucket !== 'object') return {};
    const clean: QuizAnswerMap = {};
    for (const [key, val] of Object.entries(bucket)) {
      if (typeof val === 'number' && Number.isInteger(val) && val >= 0 && val <= 2) {
        clean[key] = val;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveQuizAnswers(
  issueSlug: string,
  answers: QuizAnswerMap,
  storage?: StorageLike
): QuizAnswerMap {
  const store = resolveStorage(storage);
  const clean: QuizAnswerMap = {};
  for (const [key, val] of Object.entries(answers)) {
    if (typeof val === 'number' && Number.isInteger(val) && val >= 0 && val <= 2) {
      clean[key] = val;
    }
  }
  if (store) {
    try {
      const raw = store.getItem(DAILY_QUIZ_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Record<string, QuizAnswerMap>) : {};
      const next = parsed && typeof parsed === 'object' ? { ...parsed, [issueSlug]: clean } : { [issueSlug]: clean };
      store.setItem(DAILY_QUIZ_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return clean;
}

export function buildRssFeedPublicUrl(lang: LangCode, siteBaseUrl: string = SITE_BASE_URL): string {
  const base = siteBaseUrl.replace(/\/+$/, '');
  return `${base}/feed-${lang}.xml`;
}

export function buildSubscribeMailtoUrl(lang: LangCode): string {
  const copy = SUBSCRIBE_RSS_COPY[lang];
  const params = new URLSearchParams({
    subject: copy.emailSubject,
    body: copy.emailBody,
  });
  return `mailto:stephan@trindo.de?${params.toString().replace(/\+/g, '%20')}`;
}
