import type { LangCode, NewspaperEdition, RubricId } from '../data/types';
import { getArticleSeo } from './articleSeo';
import { estimateReadingMinutes } from './readerTools';

export interface FrontPageDigestItem {
  rank: number;
  articleId: string;
  anchorId: string;
  rubricId: RubricId;
  rubricTitle: string;
  kicker: string;
  headline: string;
  readingMinutes: number;
}

export interface FrontDigestUiCopy {
  kicker: string;
  heading: string;
  subtitle: string;
  minShort: string;
  jumpAriaPrefix: string;
}

/**
 * Picks 5 diverse top headlines across Thailand for the front-page "Auf einen Blick" strip:
 * 1. National lead (ueberregional)
 * 2. Bangkok lead
 * 3. Pattaya lead
 * 4. Phuket lead
 * 5. Chiang Mai lead
 */
export const DIGEST_RUBRIC_ORDER: readonly RubricId[] = [
  'ueberregional',
  'bangkok',
  'pattaya',
  'phuket',
  'chiang-mai',
];

export const FRONT_DIGEST_LABELS: Record<LangCode, FrontDigestUiCopy> = {
  de: {
    kicker: 'Auf einen Blick',
    heading: 'Die 5 Top-Themen heute',
    subtitle: 'Direkteinstieg in die wichtigsten Meldungen der Ausgabe',
    minShort: 'Min.',
    jumpAriaPrefix: 'Direkt zum Artikel',
  },
  th: {
    kicker: 'สรุปข่าวเด่นประจำวัน',
    heading: '5 ประเด็นสำคัญวันนี้',
    subtitle: 'ทางลัดสู่ข่าวหลักของฉบับนี้ในคลิกเดียว',
    minShort: 'นาที',
    jumpAriaPrefix: 'ข้ามไปยังบทความ',
  },
  en: {
    kicker: 'At a Glance',
    heading: 'Today’s Top 5 Stories',
    subtitle: 'Direct jump to the headline reports of this edition',
    minShort: 'min',
    jumpAriaPrefix: 'Jump to article',
  },
  ru: {
    kicker: 'Главное в номере',
    heading: '5 главных тем дня',
    subtitle: 'Быстрый переход к ключевым материалам выпуска',
    minShort: 'мин.',
    jumpAriaPrefix: 'Перейти к статье',
  },
  zh: {
    kicker: '今日要闻一览',
    heading: '本期五大头条',
    subtitle: '一键直达今日核心报道',
    minShort: '分钟',
    jumpAriaPrefix: '跳转至文章',
  },
  fr: {
    kicker: 'En un coup d’œil',
    heading: 'Les 5 titres du jour',
    subtitle: 'Accès direct aux grands sujets de cette édition',
    minShort: 'min',
    jumpAriaPrefix: 'Aller à l’article',
  },
  es: {
    kicker: 'De un vistazo',
    heading: 'Las 5 claves de hoy',
    subtitle: 'Acceso directo a las noticias principales de la edición',
    minShort: 'min',
    jumpAriaPrefix: 'Ir al artículo',
  },
  it: {
    kicker: 'In sintesi',
    heading: 'I 5 temi principali di oggi',
    subtitle: 'Accesso diretto alle notizie principali di questa edizione',
    minShort: 'min',
    jumpAriaPrefix: 'Vai all’articolo',
  },
};

export function extractFrontPageDigest(edition: NewspaperEdition): FrontPageDigestItem[] {
  const items: FrontPageDigestItem[] = [];
  for (const rubricId of DIGEST_RUBRIC_ORDER) {
    const rubric = edition.rubrics.find((r) => r.id === rubricId);
    if (!rubric || rubric.articles.length === 0) continue;
    const lead = rubric.articles.find((a) => a.spanTwoColumns) ?? rubric.articles[0];
    const seo = getArticleSeo(lead, rubric.title, edition.lang);
    items.push({
      rank: items.length + 1,
      articleId: lead.id,
      anchorId: seo.anchorId,
      rubricId: rubric.id,
      rubricTitle: rubric.title,
      kicker: lead.kicker,
      headline: lead.headline,
      readingMinutes: estimateReadingMinutes(lead, edition.lang),
    });
  }
  return items;
}
