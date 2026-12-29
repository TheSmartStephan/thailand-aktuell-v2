export type LangCode = 'de' | 'th' | 'en' | 'ru' | 'zh' | 'fr' | 'es' | 'it';

export type RubricId =
  | 'ueberregional'
  | 'bangkok'
  | 'pattaya'
  | 'koh-samui'
  | 'koh-chang'
  | 'phuket'
  | 'chiang-mai'
  | 'isaan';

export interface LanguageOption {
  code: LangCode;
  href: string;
  nativeLabel: string;
  germanName: string;
  htmlLang: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'de', href: '/de.html', nativeLabel: 'Deutsch', germanName: 'Deutsch', htmlLang: 'de' },
  { code: 'th', href: '/th.html', nativeLabel: 'ไทย', germanName: 'Thailändisch', htmlLang: 'th' },
  { code: 'en', href: '/en.html', nativeLabel: 'English', germanName: 'Englisch', htmlLang: 'en' },
  { code: 'ru', href: '/ru.html', nativeLabel: 'Русский', germanName: 'Russisch', htmlLang: 'ru' },
  { code: 'zh', href: '/zh.html', nativeLabel: '中文', germanName: 'Chinesisch', htmlLang: 'zh-CN' },
  { code: 'fr', href: '/fr.html', nativeLabel: 'Français', germanName: 'Französisch', htmlLang: 'fr' },
  { code: 'es', href: '/es.html', nativeLabel: 'Español', germanName: 'Spanisch', htmlLang: 'es' },
  { code: 'it', href: '/it.html', nativeLabel: 'Italiano', germanName: 'Italienisch', htmlLang: 'it' },
];

export type MediaSlotId =
  | 'photo_nat_cremation'
  | 'photo_nat_tourism_fee'
  | 'photo_nat_3'
  | 'photo_nat_4'
  | 'photo_nat_5'
  | 'photo_bkk_rattanakosin'
  | 'photo_bkk_ferry'
  | 'photo_bkk_3'
  | 'photo_bkk_4'
  | 'photo_bkk_5'
  | 'photo_pty_tomorrowland'
  | 'photo_pty_2'
  | 'photo_pty_3'
  | 'photo_pty_4'
  | 'photo_pty_5'
  | 'photo_samui_pier'
  | 'photo_samui_2'
  | 'photo_samui_3'
  | 'photo_samui_4'
  | 'photo_samui_5'
  | 'photo_chang_bay'
  | 'photo_chang_2'
  | 'photo_chang_3'
  | 'photo_chang_4'
  | 'photo_chang_5'
  | 'photo_phuket_traffic'
  | 'photo_phuket_2'
  | 'photo_phuket_3'
  | 'photo_phuket_4'
  | 'photo_phuket_5'
  | 'photo_cm_doitung'
  | 'photo_cm_2'
  | 'photo_cm_3'
  | 'photo_cm_4'
  | 'photo_cm_5'
  | 'photo_isaan_expo'
  | 'photo_isaan_2'
  | 'photo_isaan_3'
  | 'photo_isaan_4'
  | 'photo_isaan_5';

export interface ArticleData {
  id: string;
  kicker: string;
  headline: string;
  subheadline?: string;
  location: string;
  byline: string;
  paragraphs: string[];
  /** Spans two columns in the broadsheet grid */
  spanTwoColumns?: boolean;
  /** Optional shared photo slot linked across all 7 editions */
  photoSlotId?: MediaSlotId;
  /** Localized caption for the photo slot */
  photoCaption?: string;
  /** Pull quote inside featured 2-column articles */
  pullQuote?: string;
  /** Optional explicit SEO meta title (50-65 chars); auto-derived from headline if omitted */
  metaTitle?: string;
  /** Optional explicit SEO meta description (130-160 chars); auto-derived from article if omitted */
  metaDescription?: string;
}

export interface WeatherDay {
  dayLabel: string;
  conditionKey: 'sun' | 'partly-cloudy' | 'rain' | 'cool-clear' | 'storm';
  conditionText: string;
  highC: number;
  lowC: number;
  rainPct: number;
}

export interface RegionalWeather {
  regionKey: string;
  regionName: string;
  currentC: number;
  summary: string;
  days: WeatherDay[];
}

export interface RubricSectionData {
  id: RubricId;
  title: string;
  subtitle: string;
  editionPage: string;
  weather: RegionalWeather;
  articles: ArticleData[];
  /** Only THAILAND ÜBERREGIONAL carries the embedded video placeholder */
  includeVideoPlaceholder?: boolean;
}

export interface EditionUI {
  mastheadTitle: string;
  mastheadSubtitle: string;
  issueLine: string;
  editorInChiefLine: string;
  dateLine: string;
  regionsBar: string;
  languageBarLabel: string;
  printPdfButton: string;
  exportHtmlButton: string;
  exportAllButton: string;
  marketsHeading: string;
  marketsSubheading: string;
  stockSectionLabel: string;
  fxSectionLabel: string;
  commoditiesSectionLabel: string;
  fuelSectionLabel: string;
  frontWeatherHeading: string;
  frontWeatherSubheading: string;
  forecastLabel: string;
  cartoonHeading: string;
  cartoonTitle: string;
  cartoonCaption: string;
  aiGeneratedCredit: string;
  photoPlaceholderBadge: string;
  nanoBananaPromptLabel: string;
  copyPromptLabel: string;
  copiedPromptLabel: string;
  insertPhotoLabel: string;
  replacePhotoLabel: string;
  removePhotoLabel: string;
  masterSyncHint: string;
  goToGermanMasterLabel: string;
  photoModalTitle: string;
  photoModalUploadTab: string;
  photoModalUrlTab: string;
  photoModalUrlPlaceholder: string;
  photoModalSave: string;
  photoModalCancel: string;
  photoModalHint: string;
  videoHeading: string;
  videoPlaceholderTitle: string;
  videoPlaceholderDesc: string;
  videoCaption: string;
  videoInsertButton: string;
  videoRemoveButton: string;
  videoUrlPlaceholder: string;
  impressumHeading: string;
  impressumAiNotice: string;
  impressumLegalIntro: string;
  impressumResponsibleLabel: string;
  impressumContactLabel: string;
  impressumDisclaimerTitle: string;
  impressumDisclaimerText: string;
  impressumCopyrightTitle: string;
  impressumCopyrightText: string;
  backToTopLabel: string;
  editionsLinkedNote: string;
}

export interface NewspaperEdition {
  lang: LangCode;
  metaTitle: string;
  metaDescription: string;
  ui: EditionUI;
  frontWeatherCities: Array<{
    city: string;
    highC: number;
    lowC: number;
    conditionKey: 'sun' | 'partly-cloudy' | 'rain' | 'cool-clear' | 'storm';
    conditionText: string;
  }>;
  rubrics: RubricSectionData[];
}
