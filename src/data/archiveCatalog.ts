import { CURRENT_ISSUE_NUMBER, CURRENT_ISSUE_SLUG } from './sharedMedia';
import type { LangCode, RubricId } from './types';

export const ARCHIVE_RUBRIC_IDS: RubricId[] = [
  'ueberregional',
  'bangkok',
  'pattaya',
  'koh-samui',
  'koh-chang',
  'phuket',
  'chiang-mai',
  'isaan',
];

export interface LocalizedIssueSummary {
  issueLabel: string;
  dateLine: string;
  leadHeadline: string;
  rubricHeadlines?: Partial<Record<RubricId, string[]>>;
}

export interface PublishedIssueEntry {
  issueNumber: number;
  slug: string;
  isoDate?: string;
  dateLine: string;
  title: string;
  leadHeadline: string;
  photoCount: number;
  languages: LangCode[];
  localized?: Partial<Record<LangCode, LocalizedIssueSummary>>;
}

export interface ArchiveSectionLabels {
  navLabel: string;
  heading: string;
  subheading: string;
  currentBadge: string;
  languagesLabel: string;
  allArchiveLink: string;
  issueCountLabel: (count: number) => string;
  filteredCountLabel: (visible: number, total: number) => string;
  searchLabel: string;
  searchPlaceholder: string;
  dateFilterLabel: string;
  allDatesOption: string;
  rubricFilterLabel: string;
  allRubricsOption: string;
  resetFiltersLabel: string;
  noResultsHeading: string;
  noResultsBody: string;
  rubricArticlesHeading: (rubricName: string) => string;
  matchingArticlesHeading: string;
  openRubricLabel: string;
  archivedIssueTag: string;
  backToCurrentIssueLabel: (issueNumber: number) => string;
  allIssuesShortLabel: string;
}

export type ArchiveLinkContext = 'spa' | 'root-static' | 'archive-issue';

export interface ArchiveFilterCriteria {
  query?: string;
  isoDate?: string;
  rubric?: RubricId | '';
}

export interface ArchiveMatchedArticle {
  rubricId: RubricId;
  headline: string;
}

export interface FilteredArchiveMatch {
  issue: PublishedIssueEntry;
  summary: LocalizedIssueSummary;
  isoDate: string;
  matchedArticles: ArchiveMatchedArticle[];
}

export const ARCHIVE_RUBRIC_LABELS: Record<LangCode, Record<RubricId, string>> = {
  de: {
    ueberregional: 'THAILAND ÜBERREGIONAL',
    bangkok: 'BANGKOK',
    pattaya: 'PATTAYA',
    'koh-samui': 'KOH SAMUI',
    'koh-chang': 'KOH CHANG',
    phuket: 'PHUKET',
    'chiang-mai': 'CHIANG MAI',
    isaan: 'ISAAN',
  },
  th: {
    ueberregional: 'ข่าวทั่วประเทศไทย',
    bangkok: 'กรุงเทพมหานคร',
    pattaya: 'พัทยา',
    'koh-samui': 'เกาะสมุย',
    'koh-chang': 'เกาะช้าง',
    phuket: 'ภูเก็ต',
    'chiang-mai': 'เชียงใหม่',
    isaan: 'ภาคอีสาน',
  },
  en: {
    ueberregional: 'THAILAND NATIONAL',
    bangkok: 'BANGKOK',
    pattaya: 'PATTAYA',
    'koh-samui': 'KOH SAMUI',
    'koh-chang': 'KOH CHANG',
    phuket: 'PHUKET',
    'chiang-mai': 'CHIANG MAI',
    isaan: 'ISAAN',
  },
  ru: {
    ueberregional: 'ТАИЛАНД: ОБЩЕНАЦИОНАЛЬНЫЕ',
    bangkok: 'БАНГКОК',
    pattaya: 'ПАТТАЙЯ',
    'koh-samui': 'КО САМУИ',
    'koh-chang': 'КО ЧАНГ',
    phuket: 'ПХУКЕТ',
    'chiang-mai': 'ЧИАНГМАЙ',
    isaan: 'ИСАН',
  },
  zh: {
    ueberregional: '泰国全国要闻',
    bangkok: '曼谷',
    pattaya: '芭堤雅',
    'koh-samui': '苏梅岛',
    'koh-chang': '象岛',
    phuket: '普吉岛',
    'chiang-mai': '清迈',
    isaan: '伊桑东北',
  },
  fr: {
    ueberregional: 'THAÏLANDE NATIONALE',
    bangkok: 'BANGKOK',
    pattaya: 'PATTAYA',
    'koh-samui': 'KOH SAMUI',
    'koh-chang': 'KOH CHANG',
    phuket: 'PHUKET',
    'chiang-mai': 'CHIANG MAI',
    isaan: 'ISAAN',
  },
  es: {
    ueberregional: 'TAILANDIA NACIONAL',
    bangkok: 'BANGKOK',
    pattaya: 'PATTAYA',
    'koh-samui': 'KOH SAMUI',
    'koh-chang': 'KOH CHANG',
    phuket: 'PHUKET',
    'chiang-mai': 'CHIANG MAI',
    isaan: 'ISAAN',
  },
  it: {
    ueberregional: 'THAILANDIA NAZIONALE',
    bangkok: 'BANGKOK',
    pattaya: 'PATTAYA',
    'koh-samui': 'KOH SAMUI',
    'koh-chang': 'KOH CHANG',
    phuket: 'PHUKET',
    'chiang-mai': 'CHIANG MAI',
    isaan: 'ISAAN',
  },
};

export const ARCHIVE_LABELS: Record<LangCode, ArchiveSectionLabels> = {
  de: {
    navLabel: 'Archiv',
    heading: 'Bisher erschienene Ausgaben',
    subheading: 'Alle Ausgaben von THAILAND AKTUELL im Überblick — direkt verlinkt in allen acht Sprachausgaben',
    currentBadge: 'Aktuelle Ausgabe',
    languagesLabel: 'Sprachausgaben',
    allArchiveLink: 'Vollständiges Archiv öffnen',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'Ausgabe' : 'Ausgaben'}`,
    filteredCountLabel: (visible, total) =>
      visible === total ? `${total} ${total === 1 ? 'Ausgabe' : 'Ausgaben'}` : `${visible} von ${total} Ausgaben`,
    searchLabel: 'Suche',
    searchPlaceholder: 'Schlagzeile, Stichwort oder Datum suchen…',
    dateFilterLabel: 'Datum',
    allDatesOption: 'Alle Daten',
    rubricFilterLabel: 'Rubrik',
    allRubricsOption: 'Alle Rubriken',
    resetFiltersLabel: 'Filter zurücksetzen',
    noResultsHeading: 'Keine passenden Ausgaben gefunden',
    noResultsBody: 'Für diese Kombination aus Suchbegriff, Datum und Rubrik gibt es im Archiv keinen Treffer.',
    rubricArticlesHeading: (rubricName) => `Beiträge in ${rubricName}`,
    matchingArticlesHeading: 'Passende Beiträge in dieser Ausgabe',
    openRubricLabel: 'Zur Rubrik',
    archivedIssueTag: 'Archiv-Ausgabe',
    backToCurrentIssueLabel: (num) => `Zur aktuellen Ausgabe (Nr. ${num})`,
    allIssuesShortLabel: 'Alle Ausgaben',
  },
  th: {
    navLabel: 'คลังฉบับย้อนหลัง',
    heading: 'ฉบับที่เผยแพร่แล้วทั้งหมด',
    subheading: 'รวมทุกฉบับของ THAILAND AKTUELL พร้อมลิงก์อ่านตรงครบทั้ง 8 ภาษา',
    currentBadge: 'ฉบับปัจจุบัน',
    languagesLabel: 'ฉบับภาษาต่าง ๆ',
    allArchiveLink: 'เปิดคลังฉบับทั้งหมด',
    issueCountLabel: (count) => `${count} ฉบับ`,
    filteredCountLabel: (visible, total) => (visible === total ? `${total} ฉบับ` : `แสดง ${visible} จาก ${total} ฉบับ`),
    searchLabel: 'ค้นหา',
    searchPlaceholder: 'ค้นหาพาดหัว คำสำคัญ หรือวันที่…',
    dateFilterLabel: 'วันที่',
    allDatesOption: 'ทุกวันที่',
    rubricFilterLabel: 'หมวดข่าว',
    allRubricsOption: 'ทุกหมวดข่าว',
    resetFiltersLabel: 'ล้างตัวกรอง',
    noResultsHeading: 'ไม่พบฉบับที่ตรงกับเงื่อนไข',
    noResultsBody: 'ไม่มีฉบับย้อนหลังที่ตรงกับคำค้นหา วันที่ หรือหมวดข่าวที่เลือก',
    rubricArticlesHeading: (rubricName) => `ข่าวในหมวด ${rubricName}`,
    matchingArticlesHeading: 'บทความที่ตรงกันในฉบับนี้',
    openRubricLabel: 'เปิดหมวดนี้',
    archivedIssueTag: 'ฉบับย้อนหลัง',
    backToCurrentIssueLabel: (num) => `กลับสู่ฉบับปัจจุบัน (ฉบับที่ ${num})`,
    allIssuesShortLabel: 'ทุกฉบับ',
  },
  en: {
    navLabel: 'Archive',
    heading: 'Previously Published Issues',
    subheading: 'Browse all archived issues of THAILAND AKTUELL — directly linked across all eight language editions',
    currentBadge: 'Current Issue',
    languagesLabel: 'Language Editions',
    allArchiveLink: 'Open Full Archive',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'Issue' : 'Issues'}`,
    filteredCountLabel: (visible, total) =>
      visible === total ? `${total} ${total === 1 ? 'Issue' : 'Issues'}` : `${visible} of ${total} Issues`,
    searchLabel: 'Search',
    searchPlaceholder: 'Search headline, keyword, or date…',
    dateFilterLabel: 'Date',
    allDatesOption: 'All Dates',
    rubricFilterLabel: 'Section',
    allRubricsOption: 'All Sections',
    resetFiltersLabel: 'Reset Filters',
    noResultsHeading: 'No matching issues found',
    noResultsBody: 'No archived issues match your current search term, date, and section filter.',
    rubricArticlesHeading: (rubricName) => `Articles in ${rubricName}`,
    matchingArticlesHeading: 'Matching articles in this issue',
    openRubricLabel: 'Open section',
    archivedIssueTag: 'Archived Issue',
    backToCurrentIssueLabel: (num) => `Back to Current Issue (No. ${num})`,
    allIssuesShortLabel: 'All Issues',
  },
  ru: {
    navLabel: 'Архив',
    heading: 'Вышедшие выпуски',
    subheading: 'Все опубликованные выпуски THAILAND AKTUELL — прямые ссылки на все восемь языковых версий',
    currentBadge: 'Текущий выпуск',
    languagesLabel: 'Языковые версии',
    allArchiveLink: 'Открыть полный архив',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'выпуск' : count < 5 ? 'выпуска' : 'выпусков'}`,
    filteredCountLabel: (visible, total) =>
      visible === total
        ? `${total} ${total === 1 ? 'выпуск' : total < 5 ? 'выпуска' : 'выпусков'}`
        : `${visible} из ${total} выпусков`,
    searchLabel: 'Поиск',
    searchPlaceholder: 'Поиск по заголовку, ключевому слову или дате…',
    dateFilterLabel: 'Дата',
    allDatesOption: 'Все даты',
    rubricFilterLabel: 'Рубрика',
    allRubricsOption: 'Все рубрики',
    resetFiltersLabel: 'Сбросить фильтры',
    noResultsHeading: 'Подходящие выпуски не найдены',
    noResultsBody: 'По выбранному запросу, дате и рубрике в архиве нет совпадений.',
    rubricArticlesHeading: (rubricName) => `Материалы рубрики ${rubricName}`,
    matchingArticlesHeading: 'Совпадения в этом выпуске',
    openRubricLabel: 'К рубрике',
    archivedIssueTag: 'Архивный выпуск',
    backToCurrentIssueLabel: (num) => `К текущему выпуску (№ ${num})`,
    allIssuesShortLabel: 'Все выпуски',
  },
  zh: {
    navLabel: '往期存档',
    heading: '已发行各期报纸',
    subheading: '浏览《THAILAND AKTUELL》历期存档 — 直达全部八种语言版本',
    currentBadge: '当前期',
    languagesLabel: '各语言版本',
    allArchiveLink: '查看完整存档',
    issueCountLabel: (count) => `共 ${count} 期`,
    filteredCountLabel: (visible, total) => (visible === total ? `共 ${total} 期` : `显示 ${visible} / ${total} 期`),
    searchLabel: '搜索',
    searchPlaceholder: '搜索标题、关键词或日期…',
    dateFilterLabel: '日期',
    allDatesOption: '全部日期',
    rubricFilterLabel: '版块',
    allRubricsOption: '全部版块',
    resetFiltersLabel: '重置筛选',
    noResultsHeading: '未找到匹配的期号',
    noResultsBody: '存档中没有符合当前搜索词、日期和版块条件的报纸。',
    rubricArticlesHeading: (rubricName) => `${rubricName} 版块报道`,
    matchingArticlesHeading: '本期匹配报道',
    openRubricLabel: '前往版块',
    archivedIssueTag: '往期存档',
    backToCurrentIssueLabel: (num) => `返回最新一期（第 ${num} 期）`,
    allIssuesShortLabel: '全部期号',
  },
  fr: {
    navLabel: 'Archives',
    heading: 'Éditions publiées',
    subheading: 'Toutes les éditions archivées de THAILAND AKTUELL — liens directs vers les huit versions linguistiques',
    currentBadge: 'Édition actuelle',
    languagesLabel: 'Versions linguistiques',
    allArchiveLink: 'Ouvrir les archives complètes',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'édition' : 'éditions'}`,
    filteredCountLabel: (visible, total) =>
      visible === total ? `${total} ${total === 1 ? 'édition' : 'éditions'}` : `${visible} sur ${total} éditions`,
    searchLabel: 'Recherche',
    searchPlaceholder: 'Rechercher un titre, mot-clé ou une date…',
    dateFilterLabel: 'Date',
    allDatesOption: 'Toutes les dates',
    rubricFilterLabel: 'Rubrique',
    allRubricsOption: 'Toutes les rubriques',
    resetFiltersLabel: 'Réinitialiser',
    noResultsHeading: 'Aucune édition correspondante',
    noResultsBody: 'Aucune édition archivée ne correspond à cette combinaison de recherche, date et rubrique.',
    rubricArticlesHeading: (rubricName) => `Articles dans ${rubricName}`,
    matchingArticlesHeading: 'Articles correspondants dans cette édition',
    openRubricLabel: 'Voir la rubrique',
    archivedIssueTag: 'Édition archivée',
    backToCurrentIssueLabel: (num) => `Retour à l'édition actuelle (n° ${num})`,
    allIssuesShortLabel: 'Toutes les éditions',
  },
  es: {
    navLabel: 'Archivo',
    heading: 'Ediciones publicadas',
    subheading: 'Todas las ediciones archivadas de THAILAND AKTUELL — enlazadas directamente en los ocho idiomas',
    currentBadge: 'Edición actual',
    languagesLabel: 'Ediciones por idioma',
    allArchiveLink: 'Abrir archivo completo',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'edición' : 'ediciones'}`,
    filteredCountLabel: (visible, total) =>
      visible === total ? `${total} ${total === 1 ? 'edición' : 'ediciones'}` : `${visible} de ${total} ediciones`,
    searchLabel: 'Buscar',
    searchPlaceholder: 'Buscar titular, palabra clave o fecha…',
    dateFilterLabel: 'Fecha',
    allDatesOption: 'Todas las fechas',
    rubricFilterLabel: 'Sección',
    allRubricsOption: 'Todas las secciones',
    resetFiltersLabel: 'Restablecer filtros',
    noResultsHeading: 'No se encontraron ediciones',
    noResultsBody: 'No hay ediciones archivadas que coincidan con el término, la fecha y la sección seleccionados.',
    rubricArticlesHeading: (rubricName) => `Artículos en ${rubricName}`,
    matchingArticlesHeading: 'Artículos coincidentes en esta edición',
    openRubricLabel: 'Ir a la sección',
    archivedIssueTag: 'Edición archivada',
    backToCurrentIssueLabel: (num) => `Volver a la edición actual (n.º ${num})`,
    allIssuesShortLabel: 'Todas las ediciones',
  },
  it: {
    navLabel: 'Archivio',
    heading: 'Edizioni pubblicate',
    subheading: 'Tutte le edizioni archiviate di THAILAND AKTUELL — collegate direttamente in tutte e otto le lingue',
    currentBadge: 'Edizione attuale',
    languagesLabel: 'Edizioni linguistiche',
    allArchiveLink: 'Apri archivio completo',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'edizione' : 'edizioni'}`,
    filteredCountLabel: (visible, total) =>
      visible === total ? `${total} ${total === 1 ? 'edizione' : 'edizioni'}` : `${visible} di ${total} edizioni`,
    searchLabel: 'Cerca',
    searchPlaceholder: 'Cerca titolo, parola chiave o data…',
    dateFilterLabel: 'Data',
    allDatesOption: 'Tutte le date',
    rubricFilterLabel: 'Sezione',
    allRubricsOption: 'Tutte le sezioni',
    resetFiltersLabel: 'Reimposta filtri',
    noResultsHeading: 'Nessuna edizione trovata',
    noResultsBody: 'Nessuna edizione in archivio corrisponde alla combinazione di ricerca, data e sezione selezionata.',
    rubricArticlesHeading: (rubricName) => `Articoli in ${rubricName}`,
    matchingArticlesHeading: 'Articoli corrispondenti in questa edizione',
    openRubricLabel: 'Vai alla sezione',
    archivedIssueTag: 'Edizione archiviata',
    backToCurrentIssueLabel: (num) => `Torna all’edizione attuale (n. ${num})`,
    allIssuesShortLabel: 'Tutte le edizioni',
  },
};

const MONTH_NAME_TO_NUMBER: Record<string, string> = {
  januar: '01',
  january: '01',
  februar: '02',
  february: '02',
  märz: '03',
  maerz: '03',
  march: '03',
  april: '04',
  mai: '05',
  may: '05',
  juni: '06',
  june: '06',
  juli: '07',
  july: '07',
  august: '08',
  september: '09',
  oktober: '10',
  october: '10',
  november: '11',
  dezember: '12',
  december: '12',
  gennaio: '01',
  febbraio: '02',
  marzo: '03',
  aprile: '04',
  maggio: '05',
  giugno: '06',
  luglio: '07',
  agosto: '08',
  settembre: '09',
  ottobre: '10',
  novembre: '11',
  dicembre: '12',
};

/**
 * Extracts a canonical `YYYY-MM-DD` ISO date from German/English date lines or ISO/dotted dates.
 */
export function parseIssueIsoDate(rawDate: string): string {
  const cleaned = rawDate.trim();
  if (!cleaned) return '';

  const isoMatch = cleaned.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  }

  const dottedMatch = cleaned.match(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/);
  if (dottedMatch) {
    return `${dottedMatch[3]}-${dottedMatch[2].padStart(2, '0')}-${dottedMatch[1].padStart(2, '0')}`;
  }

  const namedMatch = cleaned.match(/\b(\d{1,2})\.?\s+([A-Za-zÄÖÜäöüß]+)\s+(\d{4})\b/);
  if (namedMatch) {
    const monthNum = MONTH_NAME_TO_NUMBER[namedMatch[2].toLowerCase()];
    if (monthNum) {
      return `${namedMatch[3]}-${monthNum}-${namedMatch[1].padStart(2, '0')}`;
    }
  }

  return '';
}

export function getIssueIsoDate(issue: PublishedIssueEntry): string {
  if (issue.isoDate && /^\d{4}-\d{2}-\d{2}$/.test(issue.isoDate)) {
    return issue.isoDate;
  }
  const fromDe = parseIssueIsoDate(issue.localized?.de?.dateLine ?? '');
  if (fromDe) return fromDe;
  return parseIssueIsoDate(issue.dateLine);
}

/**
 * Formats a `YYYY-MM-DD` date cleanly for the date filter dropdown.
 */
export function formatIsoDateForDisplay(isoDate: string, lang: LangCode): string {
  const m = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return isoDate;
  const [, year, month, day] = m;
  if (lang === 'zh') return `${year}年${Number(month)}月${Number(day)}日`;
  if (lang === 'en') return `${day}/${month}/${year}`;
  return `${day}.${month}.${year}`;
}

/**
 * Fallback catalog used in the browser SPA and client-side HTML/ZIP export when disk scanning
 * is not available. Server-side static generation and `/api/archive` dynamically scan `/ausgaben/`.
 */
export const PUBLISHED_ISSUES_FALLBACK: PublishedIssueEntry[] = [
  {
    issueNumber: 21,
    slug: 'ausgabe-21',
    isoDate: '2027-01-02',
    dateLine: 'Samstag, 2. Januar 2027',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 21 · Samstag, 2. Januar 2027',
    leadHeadline: 'Nahost-Eskalation: Thailands Außenministerium schaltet Krisenstab für mehr als 76.000 Landsleute frei',
    photoCount: 0,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es', 'it'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 21',
        dateLine: 'Samstag, 2. Januar 2027',
        leadHeadline: 'Nahost-Eskalation: Thailands Außenministerium schaltet Krisenstab für mehr als 76.000 Landsleute frei',
        rubricHeadlines: {
          ueberregional: [
            'Nahost-Eskalation: Thailands Außenministerium schaltet Krisenstab für mehr als 76.000 Landsleute frei',
            'Vier Tage „Sieben gefährliche Tage“: 165 Tote und 762 Unfälle – aber fast ein Viertel weniger Kollisionen als im Vorjahr',
            'Anutins 2027-Agenda nimmt Fahrt auf: Energie-Wende, Film-Boom und digitales Cannabis-Exportportal am Netz',
            'Neujahrsgeschenk des Außenministeriums: Kostenlose Express-Pässe am selben Tag vom 4. bis 15. Januar',
            'Chinesisches Hochdruckgebiet fegt über Thailand: Temperatursturz im Norden, saubere Luft in Bangkok, Sturm im Golf',
          ],
          bangkok: [
            'Rückreisewelle erreicht Bangkok: 20 Prozent mehr Busse, strikte Alkoholtests und Notfall-Ladestationen für E-Autos',
            'Gouverneur Chadchart setzt zum Kindertag 2027 auf Herz statt Druck: „Prüfe zuerst dein eigenes Gefühl“',
            'Suvarnabhumi und Don Mueang: Thai-Luftraum offen, aber Nahost-Fluglinien streichen einzelne Verbindungen',
            'Bangkoks Film-Boom zum Jahresstart: Internationale Studios und Hollywood-Crews drehen dem Wettbewerb davon',
            'Durchatmen in Bangkok: Frischer Nordostwind bläst den PM2.5-Smog fort – 35 Grad und glasklarer Himmel',
          ],
          pattaya: [
            'Rote Flaggen in Pattaya: Starker Nordostwind und rauer Seegang bremsen Koh-Larn-Überfahrten',
            'Rund-um-die-Uhr-Einsatz am Bali Hai Pier: Touristenpolizei prüft Rettungswesten und Besucherströme',
            'Sicherheitsoffensive in Sriracha und am Koh Loy Pier: Westenpflicht, Roller-Checks und Warnung vor Hotel-Betrügern',
            'Starke Countdown-Bilanz in Pattaya – jetzt rollt die Abreisewelle über Sukhumvit und Motorway 7',
            'Trocken, sonnig, 32 Grad: Ostküste zeigt sich von ihrer klaren Seite – nur Schwimmer und Skipper müssen aufpassen',
          ],
          'koh-samui': [
            'Reisebus mit 45 ausländischen Urlaubern auf dem Weg nach Koh Samui verunglückt – elf Verletzte in Surat Thani',
            'TMD warnt vor kräftigem Golf-Monsun: 95 Prozent Regenwahrscheinlichkeit, 26 Grad und 2,3 Meter hohe Wellen vor Samui',
            'Großfähren trotzen dem Wellengang: Stabile Verbindungen zwischen Donsak, Nathon, Phangan und Koh Tao',
            'Fließender Ablauf am Garten-Flughafen Samui: Digitale TDAC-Einreise beschleunigt europäische Winter-Ankünfte',
            'Licht am Ende der Regenwolken: Nach nassem Wochenende hellt es über Koh Samui ab Montag spürbar auf',
          ],
          'koh-chang': [
            'Ausnahmezustand im Inselparadies: Kilometerlange Fährschlangen und fast 100 Prozent Auslastung auf Koh Chang, Koh Kood und Koh Mak',
            'Katamarane am Limit: Boonsiri, Seudam Go und Koh Kood Express fahren dank starker Europa-Buchungen nahe Volllast',
            'Karibik-Kontrast im Ostgolf: Kristallklares, ruhiges Wasser rund um Koh Kood und Koh Mak begeistert Schnorchler',
            'Geordneter Rückreise-Takt am Festland: Trats Autobahnpolizei lenkt Fährabfluss ohne Vordrängler',
            'Traumklima im Ostarchipel: Sonnige 31 Grad und frische Brise halten bis Montag stabil an',
          ],
          phuket: [
            'Nach tödlicher Silvester-Explosion am Karon Beach: Phuket verhängt strikte Razzien gegen illegale Feuerwerke',
            'Nahost-Luftraumsperrungen treffen auch Phuket: Sieben Abflüge verspätet, regulärer Betrieb sonst stabil',
            'Internationale Fahndung erfolgreich: Gesuchter dänischer Flüchtiger auf Phuket festgenommen',
            '„Thailand Winter Blast“ zündet voll: Patong, Kata, Karon und Old Town bleiben bis März prall gefüllt',
            'Warm und freundlich bei 33 Grad: Heute noch sonnige Andamanen-Pause, ab Sonntag häufigere Tropenschauer',
          ],
          'chiang-mai': [
            'Nach illegalem Silvester-Massenstart in Mae On: Chiang Mai erhebt vier Anklagen gegen Himmelslaternen-Veranstalter',
            'Echter Lanna-Winter: Kaltfront drückt Talwerte auf 28 Grad und lässt Doi Inthanon auf 6 bis 14 Grad frösteln',
            'Blütenpracht und Handwerkskunst: Flower Festival und „Sawasdee Craft Festival“ in Baankangwat locken Wintergäste',
            'Prall gefüllter Januar in Chiang Mai: Winter Fair ab 8. Januar und legendäres Bo-Sang-Schirmfest ab 15. Januar',
            'Chiang Rai an trauriger Unfallspitze: 37 Kollisionen in vier Tagen – strikte Kontrollen auf Highway 11',
          ],
          isaan: [
            'Großer Rückreise-Stau im Isaan: Erhöhte M6 und Mittraphap am Lam Takhong dicht – Zusatzbusse und Notfall-E-Lader im Einsatz',
            'Kaltfront trifft den Isaan am härtesten: Temperatursturz um 2 bis 4 Grad und 36-km/h-Wind – 13 Grad in Khon Kaen',
            'Starkes Echo der Neujahrsfeste: UD Town in Udon Thani, Khon Kaen und Korat melden begeisterten Besucherzulauf',
            'Mehr als nur Transitland: Oberer Isaan rückt in TAT-Strategie 2027 für Longevity- und Wellnesstourismus vor',
            'Null Toleranz bis 4. Januar: Engmaschige Kontrollpunkte auf allen Isaan-Korridoren gegen Alkohol, Tempo und Helmpflicht-Verstöße',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 21',
        dateLine: 'วันเสาร์ที่ 2 มกราคม 2570',
        leadHeadline: 'สถานการณ์ตะวันออกกลางตึงเครียด: กระทรวงการต่างประเทศเปิดวอร์รูม 24 ชม. คุ้มครองคนไทยกว่า 76,000 ชีวิต',
      },
      en: {
        issueLabel: 'Issue No. 21',
        dateLine: 'Saturday, 2 January 2027',
        leadHeadline: 'Middle East Escalation: Thai Foreign Ministry Activates 24/7 War Room to Protect Over 76,000 Citizens',
      },
      ru: {
        issueLabel: 'Выпуск № 21',
        dateLine: 'Суббота, 2 января 2027 г.',
        leadHeadline: 'Эскалация на Ближнем Востоке: МИД Таиланда открыл круглосуточный кризисный штаб ради безопасности более 76 000 граждан',
      },
      zh: {
        issueLabel: '第 21 期',
        dateLine: '2027年1月2日 星期六',
        leadHeadline: '中东局势骤紧：泰外交部启动24小时“作战室”护佑在以色列与伊朗逾7.6万名公民',
      },
      fr: {
        issueLabel: 'Édition n° 21',
        dateLine: 'Samedi 2 janvier 2027',
        leadHeadline: 'Escalade au Moyen-Orient : le ministère thaïlandais des Affaires étrangères active sa cellule de crise pour plus de 76 000 ressortissants',
      },
      es: {
        issueLabel: 'Edición n.º 21',
        dateLine: 'Sábado, 2 de enero de 2027',
        leadHeadline: 'Escalada en Oriente Medio: Exteriores activa una sala de crisis 24 horas para proteger a más de 76.000 tailandeses',
      },
      it: {
        issueLabel: 'Edizione n. 21',
        dateLine: 'Sabato 2 gennaio 2027',
        leadHeadline: 'Escalation in Medio Oriente: il Ministero degli Esteri thailandese attiva la War Room 24 ore su 24 per oltre 76.000 cittadini',
      },
    },
  },
  {
    issueNumber: 20,
    slug: 'ausgabe-20',
    isoDate: '2027-01-01',
    dateLine: 'Freitag, 1. Januar 2027',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 20 · Freitag, 1. Januar 2027',
    leadHeadline: 'Premier Anutin schwört Thailand auf „Quick Big Win“ ein – und blickt auf das Weltbank-Gipfeljahr 2027',
    photoCount: 29,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es', 'it'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 20',
        dateLine: 'Freitag, 1. Januar 2027',
        leadHeadline: 'Premier Anutin schwört Thailand auf „Quick Big Win“ ein – und blickt auf das Weltbank-Gipfeljahr 2027',
        rubricHeadlines: {
          ueberregional: [
            'Premier Anutin schwört Thailand auf „Quick Big Win“ ein – und blickt auf das Weltbank-Gipfeljahr 2027',
            'Drei Tage „Sieben gefährliche Tage“: 532 Unfälle und 109 Tote – Silvesternacht treibt Bilanz nach oben',
            'Neujahrs-Gesetze in Kraft: Bis 35 Prozent Steuer auf E-Auto-Importe, Cannabis-Exportportal und teurerer Sprit',
            'Freier Eintritt zum Neujahrsfest: Zehntausende strömen gratis in Nationalmuseen, Geschichts- und Nationalparks',
            'Heute noch 34 Grad und Dunst – doch ab morgen drückt die China-Kältefront die Temperaturen um bis zu 4 Grad',
          ],
          bangkok: [
            '„The Golden Dawn“ über dem Wat Arun: 1.000 Drohnen und sieben Minuten Feuerwerk verzaubern den Chao Phraya',
            '1.400 Meter Klebreis-Feuerwerk am ICONSIAM: Glamour-Konzert am Flussufer spült Millionen in die Kassen',
            '„Times Square of Asia“ im Konfetti-Regen: Hunderttausende feiern an CentralwOrld und One Bangkok',
            'Nachtschicht ohne Panne: Verlängerte BTS- und MRT-Züge bringen Silvestergäste sicher bis nach 2 Uhr heim',
            'Neujahrsmorgen noch im Feinstaub-Dunst: Bangkok wartet sehnsüchtig auf die frische Brise vom 2. Januar',
          ],
          pattaya: [
            'Tausende an der Beach Road: „MONOMAX Pattaya Countdown 2027“ krönt drei Festtage mit Feuerwerks-Rausch',
            'Neujahrs-Ansturm am Bali Hai Pier: Tausende setzen unter enger Sicherheitsaufsicht nach Koh Larn über',
            'Null Nachsicht bei Alkohol am Steuer: Polizei Chonburi verstärkt Neujahrs-Kontrollen rund um Walking Street und Sukhumvit',
            'Fast jedes Bett belegt: Pattayas und Jomtiens Hotels starten mit kräftigem Schwung ins neue Jahr 2027',
            'Sonnige 33 Grad und spiegelruhige Bucht: Perfektes Neujahrs-Strandwetter vor der frischen Brise am 2. Januar',
          ],
          'koh-samui': [
            'Nach kräftigen Regengüssen: Behörden mahnen Rollerfahrer auf tief gelegenen Straßen in Bo Phut zur Vorsicht',
            'Bessere Stege und flüssigere Abläufe: Nathon und Bangrak bereiten Pier-Modernisierung für den Januar vor',
            'Hangvillen mit Meerblick heiß begehrt: Koh Samuis Luxusimmobilien-Markt zieht kraftvoll ins Jahr 2027',
            'Flughafen im Hochbetrieb, Chaweng im Festglanz: Koh Samui startet mit Rückenwind ins erste Quartal 2027',
            'Heute noch 31 Grad und freundliche Sonne – ab morgen ziehen wieder Monsunschauer über Koh Samui',
          ],
          'koh-chang': [
            'Fähren im Dauerbetrieb: Ao Thammachat baut Neujahrs-Spitze ab und rüstet sich für die Rückreisewelle',
            'Kein Pardon für Drängler: Autobahnpolizei Trat schickt Spurwechsler konsequent ans Ende der Fährschlange zurück',
            'Katamarane im Takt: Volle Boote ab Laem Sok und Bang Bao Richtung Koh Kood und Koh Mak',
            'Öko-Resorts und White Sand Beach ausgebucht: Europäische Winterflüchtlinge entdecken Koh Changs grüne Seite',
            'Strahlende 31 Grad in den Westbuchten – draußen Richtung Koh Kood weht abends eine frischere Brise',
          ],
          phuket: [
            'Tödlicher Feuerwerks-Fehlzünder am Karon Beach überschattet Phukets Start ins Jahr 2027',
            'Sino-portugiesischer Glanz und Patong-Bühnen: Phuket empfängt 2027 mit Konzerten und voller Kasse',
            'Dauerbetrieb auf dem Rollfeld: Phuket International Airport meistert Neujahrs-Spitze mit Zusatzpersonal',
            'Nachspiel nach gestrichenem Mahan-Air-Flug: Behörden prüfen Umbuchungen und Luftfahrt-Protokolle auf Phuket',
            'Strahlende 33 Grad und ruhige Andamanensee – vor leichten Wochenendwolken und aktiven Helmkontrollen',
          ],
          'chiang-mai': [
            '250.000 Gäste und zwei Milliarden Baht: Chiang Mai feiert einen rauschenden Winter-Triumph ins Jahr 2027',
            'Sonnenaufgang über dem Nebelmeer: Tausende am Doi Inthanon – Reisebus-Verbot hält Bergstraßen sicher',
            'Winterblüten und Hochland-Orchideen: Chiang Mai Botanic Festival lockt naturbegeisterte Familien ins Grüne',
            'Röstereien, Werkstätten und Design-Studios: Chiang Mais Kreativwirtschaft startet mit Volldampf in 2027',
            'Heute noch 16 Grad am Morgen und 31 Grad Sonne – ab morgen bringt die Kältefront minus zwei bis vier Grad',
          ],
          isaan: [
            'Milliarden-Schub für Buriram: Sportbehörde SAT verteidigt staatliche MotoGP-Förderung bis ins Jahr 2031',
            'Zwölf Nächte Feststimmung in Korat: Mor Lam, Lichterglanz und Straßenküchen rund um das Ya-Mo-Denkmal',
            'Freie Fahrt über dem Lam-Takhong-Stausee: Mautfreie M6-Autobahn entschärft den Neujahrsverkehr im Isaan',
            'Schwung auf den Märkten: Einzelhandel in Korat, Khon Kaen und Udon Thani blickt stabil ins erste Quartal 2027',
            'Isaan zuerst im Kälte-Griff: Auf sonnige 32 Grad heute folgen ab 2. Januar Nächte um 12 Grad und Gipfelkälte',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 20',
        dateLine: 'วันศุกร์ที่ 1 มกราคม 2570',
        leadHeadline: 'นายกฯ อนุทินชูแผน “Quick Big Win” รับศักราช 2027 ชวนคนไทยสามัคคีพร้อมรับบทเจ้าภาพประชุม IMF–เวิลด์แบงก์',
      },
      en: {
        issueLabel: 'Issue No. 20',
        dateLine: 'Friday, 1 January 2027',
        leadHeadline: 'PM Anutin Rallies Thailand Around “Quick Big Win” Revival Ahead of 2027 IMF & World Bank Meetings',
      },
      ru: {
        issueLabel: 'Выпуск № 20',
        dateLine: 'Пятница, 1 января 2027 г.',
        leadHeadline: 'Премьер Анутин делает ставку на стратегию «Quick Big Win» в преддверии сессии МВФ и Всемирного банка в Бангкоке',
      },
      zh: {
        issueLabel: '第 20 期',
        dateLine: '2027年1月1日 星期五',
        leadHeadline: '阿努廷新年致辞力推“Quick Big Win”经济复苏 为泰国主办2027年IMF与世行年会凝聚共识',
      },
      fr: {
        issueLabel: 'Édition n° 20',
        dateLine: 'Vendredi 1er janvier 2027',
        leadHeadline: 'Le Premier ministre Anutin mise sur son plan « Quick Big Win » avant d’accueillir les assemblées du FMI et de la Banque mondiale en 2027',
      },
      es: {
        issueLabel: 'Edición n.º 20',
        dateLine: 'Viernes, 1 de enero de 2027',
        leadHeadline: 'El primer ministro Anutin impulsa su plan «Quick Big Win» mientras Tailandia prepara las reuniones del FMI y el Banco Mundial de 2027',
      },
      it: {
        issueLabel: 'Edizione n. 20',
        dateLine: 'Venerdì 1° gennaio 2027',
        leadHeadline: 'Il premier Anutin rilancia il piano «Quick Big Win» mentre la Thailandia si prepara alle assemblee FMI e Banca Mondiale del 2027',
      },
    },
  },
  {
    issueNumber: 19,
    slug: 'ausgabe-19',
    isoDate: '2026-12-31',
    dateLine: 'Donnerstag, 31. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 19 · Donnerstag, 31. Dezember 2026',
    leadHeadline: 'Zwei Tage „Sieben gefährliche Tage“: 341 Unfälle und 60 Tote – weniger als im Vorjahr, doch Zweiräder bleiben Brennpunkt',
    photoCount: 29,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es', 'it'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 19',
        dateLine: 'Donnerstag, 31. Dezember 2026',
        leadHeadline: 'Zwei Tage „Sieben gefährliche Tage“: 341 Unfälle und 60 Tote – weniger als im Vorjahr, doch Zweiräder bleiben Brennpunkt',
        rubricHeadlines: {
          ueberregional: [
            'Zwei Tage „Sieben gefährliche Tage“: 341 Unfälle und 60 Tote – weniger als im Vorjahr, doch Zweiräder bleiben Brennpunkt',
            'Countdown 2027 im ganzen Land: Längere Öffnungszeiten bis zum Morgengrauen und gratis in alle Nationalmuseen',
            'Zweite Bahnbrücke über den Mekong: Thailand, Laos und China treiben den Schienenkorridor Nong Khai–Vientiane voran',
            '61 Gleisklammern für Drogen gestohlen, US-Druck auf Scam-Netze – und Gold stürzt zum Börsen-Jahresschluss ab',
            'Erst dunstig-warmer Silvesterabend, dann der Kälte-Hammer: TMD kündigt ab 2. Januar bis zu vier Grad Temperatursturz an',
          ],
          bangkok: [
            'Roter Smog-Alarm am Silvestermorgen: Alle 50 Bezirke Bangkoks über PM2,5-Grenzwert – Pathum Wan klettert auf 75,3 µg/m³',
            'Nachtschicht auf Schienen und Rädern: BTS, MRT, Red Line, Airport Rail Link und 74 BMTA-Buslinien fahren bis nach 2 Uhr',
            'Vier Mega-Bühnen für eine Metropole: CentralwOrld, ICONSIAM auf CNN, One-Bangkok-Premiere mit TEN und 1.000 Drohnen am Wat Arun',
            'Zwischen Phra Sumen Fort und Song Wat Road: Wie Bangkoks Altstadt den Titel „World’s Best City 2026“ stilvoll feiert',
            'Großrazzien gegen ausländische Scam-Syndikate und weiträumige Sperrungen rund um Ratchaprasong zum Jahreswechsel',
          ],
          pattaya: [
            'Großes Finale für „Pattaya Countdown 2027“: Eigener Feuerwerks-Ponton vor dem Strand und Star-Aufgebot bis Mitternacht',
            'Bis zu 600 Streetfood-Stände säumen die Beach Road – doch für wilde Händler und private Drohnen gilt heute striktes Verbot',
            'Bester Beifahrer an der Ostküste: Pattayas kleiner „Kleinkind-Navigator“ im Bolt-Taxi erobert die sozialen Netzwerke',
            'Über 300 Polizisten und Einsatzkräfte im Silvester-Einsatz: Strenge Präsenz an Walking Street, South Pier und Beach Road',
            'Postkarten-Silvester an der Ostküste: Trockene 32 Grad Sonne und spiegelglatte See für alle Koh-Larn-Fähren',
          ],
          'koh-samui': [
            'Tödlicher Motorrad-Zusammenstoß in Bo Phut überschattet den Silvester-Ansturm auf Koh Samui',
            'Nach Doppeldecker-Bus-Schreck in Surat Thani: Über ein Dutzend Verletzte lösen scharfe Kontrollen auf der Samui-Zubringerroute aus',
            'Vollbelegung am Chaweng Beach: ARKbar, Club Seen und Strandresorts melden ausverkaufte Countdown-Partys zum Jahreswechsel',
            'Smaragdgrüne Rückkehr: Nationalpark Mu Ko Ang Thong wieder für Ausflügler offen – und Samui plant den 12-Milliarden-Kreuzfahrtterminal',
            'Rechtzeitig zu Mitternacht beruhigt sich der Golf: 1 bis 1,5 Meter Dünung heute – aber ab 2. Januar wieder lokale Schauer im Blick',
          ],
          'koh-chang': [
            'Nur drei von fünf Fähren im Einsatz: 1,5 Kilometer Blechschlange am Pier Ao Thammachat – Polizei schickt Drängler ans Ende zurück',
            'Über 90 Prozent Auslastung auf Koh Chang: Europäer entdecken den Dreiklang aus Koh Chang, Koh Mak und Koh Kood',
            'Rekord-Andrang am Laem Sok Pier: Bis zu 3.000 Passagiere täglich strömen auf ausgebuchten Katamaranen nach Koh Kood und Koh Mak',
            'Hafenamt Trat zieht Sicherheits-Kontrollen an: Pflicht-Check für Schwimmwesten, Passagierlisten und pünktliche Transfer-Puffer',
            'Trockene 31 Grad und spiegelglatte Westbuchten: Koh Chang belohnt geduldige Urlauber mit perfektem Silvester-Strandwetter',
          ],
          phuket: [
            'Gestrichener Mahan-Air-Flug löst diplomatisches Tauziehen zwischen USA, Iran und Thailand rund um Phuket aus',
            'Inselweiter Countdown 2027: Sino-portugiesischer Glanz in Phukets Altstadt und „Golden Light & Sound“ am Bangla Square',
            'Widersprüchliche Unfall-Bilanzen auf Phuket: Provinz-Komitee meldet null Vorfälle, während MCOT verletzte Rollerfahrer in Patong zeigt',
            'Nach früheren Club-Bränden in Patong: Prüfer kontrollieren Notausgänge, Elektrik und Pyrotechnik in Phukets Ausgehmeilen',
            'Agoda-Spitzenreiter im Tropenglück: Phuket startet mit 32 Grad, ruhiger Andamanensee und Rekordnachfrage ins Jahr 2027',
          ],
          'chiang-mai': [
            '250.000 Gäste, 96 Prozent Auslastung und zwei Milliarden Baht: Chiang Mai erlebt einen rauschenden Silvester-Boom',
            'Schwere Reisebusse von Berggipfeln verbannt: Nationalparkamt setzt an Doi Inthanon und Doi Suthep auf lokale Songthaews',
            'Ein-Milliarden-Baht-Betrüger in Chiang Mai geschnappt: Flüchtiger Chinese lebte mit Vanuatu-Pass im Norden untergetaucht',
            'Lautlos durch die Kulturstadt: Neue 15,8 Kilometer lange Elektro-Tram „Chiang Mai Tram by Lannatique“ startet in die Ferienwoche',
            'Frische 17 Grad am Morgen, 6 Grad auf den Gipfeln – und ab 2. Januar drückt die nächste Kältewelle noch einmal vier Grad nach unten',
          ],
          isaan: [
            'Isan Poll 2026 der Universität Khon Kaen: Premier Anutin ist „Politiker des Jahres“ – und Weltstar „Lisa“ bleibt der größte Stolz der Region',
            'Spardisziplin der Extraklasse: Familienvater in Korat knackt sein riesiges Paul-Frank-Sparschwein – und zählt über 1,22 Millionen Baht',
            'Virales KI-Fake-Video vom M6-Stau entlarvt – während Korat an vier freien Bühnen feiert und von „The Mall“ bald Abschied nimmt',
            'Festnahme am Mekong-Korridor: Grenzpolizei fasst chinesischen Dreifachmord-Verdächtigen in Nong Khai',
            'Erst 32 Grad Silvester-Sonne, dann minus vier Grad Temperatursturz: Isaan wappnet sich für den Kälte-Hammer ab 2. Januar',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 19',
        dateLine: 'วันพฤหัสบดีที่ 31 ธันวาคม 2569',
        leadHeadline: 'สรุป 2 วัน “7 วันอันตราย” เกิดอุบัติเหตุ 341 ครั้ง เสียชีวิต 60 ราย — ลดลงจากปีก่อน แต่มอเตอร์ไซค์ยังครองแชมป์เสี่ยงสูง',
      },
      en: {
        issueLabel: 'Issue No. 19',
        dateLine: 'Thursday, 31 December 2026',
        leadHeadline: 'Two-Day “Seven Dangerous Days” Toll: 341 Crashes and 60 Deaths — Down Year-on-Year, Yet Motorcycles Remain Deadly',
      },
      ru: {
        issueLabel: 'Выпуск № 19',
        dateLine: 'Четверг, 31 декабря 2026 г.',
        leadHeadline: 'Итоги двух дней «Семи опасных дней»: 341 ДТП и 60 погибших — ниже прошлогоднего, но мотоциклы по-прежнему в зоне риска',
      },
      zh: {
        issueLabel: '第 19 期',
        dateLine: '2026年12月31日 星期四',
        leadHeadline: '“七天危险期”前两日累计341起事故60人遇难 虽同比下降但摩托车仍占七成风险',
      },
      fr: {
        issueLabel: 'Édition n° 19',
        dateLine: 'Jeudi 31 décembre 2026',
        leadHeadline: 'Bilan à 48h des « Sept Jours Dangereux » : 341 accidents et 60 décès — en recul sur un an, mais les motos paient encore le prix fort',
      },
      es: {
        issueLabel: 'Edición n.º 19',
        dateLine: 'Jueves, 31 de diciembre de 2026',
        leadHeadline: 'Balance de 48 horas de los «Siete Días Peligrosos»: 341 accidentes y 60 muertos — menos que hace un año, pero las motos siguen en riesgo',
      },
      it: {
        issueLabel: 'Edizione n. 19',
        dateLine: 'Giovedì 31 dicembre 2026',
        leadHeadline: 'Bilancio di 48 ore dei «Sette giorni pericolosi»: 341 incidenti e 60 vittime — in calo sull’anno scorso, ma le moto restano ad alto rischio',
      },
    },
  },
  {
    issueNumber: 18,
    slug: 'ausgabe-18',
    isoDate: '2026-12-30',
    dateLine: 'Mittwoch, 30. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 18 · Mittwoch, 30. Dezember 2026',
    leadHeadline: 'Tag 2 der „Sieben gefährlichen Tage“: 40.000 Polizisten und Null-Toleranz-Kontrollen beim Neujahrs-Exodus',
    photoCount: 30,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es', 'it'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 18',
        dateLine: 'Mittwoch, 30. Dezember 2026',
        leadHeadline: 'Tag 2 der „Sieben gefährlichen Tage“: 40.000 Polizisten und Null-Toleranz-Kontrollen beim Neujahrs-Exodus',
        rubricHeadlines: {
          ueberregional: [
            'Tag 2 der „Sieben gefährlichen Tage“: 40.000 Polizisten und Null-Toleranz-Kontrollen beim Neujahrs-Exodus',
            'Brandschutz-Alarm für Silvester-Hotspots – und ab heute ein Baht Rabatt pro Liter an den Zapfsäulen',
            'Rund 31,5 Millionen Gäste im Jahr 2026: Thailand visiert für 2027 die Marke von 2,82 Billionen Baht an',
            'BOI genehmigt 13,6-Milliarden-Baht-Schub für KI-Server – derweil belasten Senats-Klage und Online-Glücksspiel-Ermittlungen',
            'UNESCO adelt „Chud Thai“ als Kulturerbe – Nida-Umfrage nennt Lebenshaltungskosten als größte Jahressorge',
          ],
          bangkok: [
            'Generalprobe am Chao Phraya: ICONSIAM und Wat Arun rüsten sich für das Mega-Feuerwerk der Superlative',
            'Zurück im orangenen Bereich: Flauer Nordostwind lässt Feinstaub PM2.5 in Bangkoks Westen spürbar ansteigen',
            'Sterne gratis über Ekkamai: Renoviertes Bangkok Planetarium öffnet mit freien Shows – und die Rotkreuz-Messe verlängert die Festlaune',
            'Vollbetrieb an Mo Chit, Krung Thep Aphiwat und Flughäfen: So meistert Bangkok die große Neujahrs-Abreisewelle',
            'Bangkoks Tankstellen geben den 1-Baht-Rabatt weiter – während Feuerwehr-Prüfer Dachterrassen und Clubs durchleuchten',
          ],
          pattaya: [
            'Pattaya ganz vorn bei thailändischen Urlaubssuchen: Beach Road verwandelt sich für den Countdown in eine Festmeile',
            'Neues Wahrzeichen im Norden: 390 Meter langer Fischerpier von Naklua eröffnet mit frischem Glanz für Fang und Flanierer',
            'Mehr Streifen an Beach Road und Jomtien: Polizei reagiert mit sichtbarer Präsenz auf Vorfälle und heikle Ermittlungen',
            'Saubere Seeluft und 30 Grad Sonne: Pattaya bietet zum Jahreswechsel deutlich klarere Luft als das dunstige Bangkok',
            'Dichter Kolonnenverkehr auf Motorway 7 – und strenge Schwimmwesten-Kontrollen für die Koh-Larn-Fähren am Bali Hai Pier',
          ],
          'koh-samui': [
            'Verschärfte Buskontrollen auf Highway 41 nach Reisebus-Unfall auf der Zubringerroute nach Koh Samui',
            'Durchgecheckt bis unter Palmen: Bangkok Airways baut Codeshare-Anbindung für Wintergäste auf Koh Samui weiter aus',
            'Koh Samui und Koh Phangan unter den Top 10 von Agoda: Volle Resorts und ausverkaufte Galadinner zum Jahreswechsel',
            'Trockene 27 Grad über der Insel – aber abflauende 1,5- bis 2-Meter-Dünung mahnt kleine Boote noch zur Vorsicht',
            'Lichterglanz von „Neramit Hat Yai“ bis in den Golf: Südthailands Winterfestivals beflügeln die regionale Urlaubswelle',
          ],
          'koh-chang': [
            '1,5 Kilometer Geduldsprobe vor dem Inselparadies: Lange Fährschlangen am Pier Ao Thammachat in Trat',
            'Rückstau befeuert Brückendebatte neu: Braucht Koh Chang eine feste Straßenverbindung zum Festland?',
            'Klare Botschaft aus Trat: Koh Chang, Koh Mak und Koh Kood sind vollständig geöffnet und unberührt von Grenzhinweisen',
            'Wenn der Stau Appetit macht: Obst-, Kaffee- und Seafood-Stände entlang der Fährzufahrt erleben ein kleines Wirtschaftswunder',
            'Sonnige 30 Grad und geschützte Westbuchten: Traumwetter belohnt alle geduldigen Ankömmlinge auf Koh Chang',
          ],
          phuket: [
            'Nordische Winterflucht im Nonstop-Takt: SAS-Direktflüge aus Kopenhagen heizen die Hochsaison auf Phuket und in Krabi an',
            'Silbermedaille hinter Bangkok: Phuket landet bei ausländischen Neujahrs-Unterkunftssuchen landesweit auf Platz zwei',
            'Internationales Lob für die Nachbarprovinz: UNHCR würdigt Krabi für rasche humanitäre Hilfe und Kampf gegen Menschenhandel',
            'Engmaschige Kontrollen an der Thepkrasattri Road und am Patong Hill: Polizei zieht am Tag 2 der „Sieben gefährlichen Tage“ an',
            'Warme 31 Grad und 35 Prozent Schauerrisiko: Tropische Sonne mit kurzen Wolkengrüßen über Phuket',
          ],
          'chiang-mai': [
            'Winterstimmung im Norden: 18 Grad im Tal und vier bis zehn Grad am Doi Inthanon locken tausende Silvestergäste nach Chiang Mai',
            'Dichter Morgennebel und vereinzelte Bergschauer: Wetterdienst mahnt Fahrer auf Doi Suthep und Samoeng-Loop zur Vorsicht',
            'Blitzsaubere Dezemberluft als Rückenwind: Chiang Mai schmiedet frühzeitig Anti-Smog- und Waldbrand-Pläne für das Frühjahr',
            'Großaufgebot auf Superhighway 11 und Bergzufahrten: Nordthailand zieht bei den „Sieben gefährlichen Tagen“ das Kontrollnetz enger',
            'Lanna-Stolz am Tha-Phae-Tor: Chiang Mais Neujahrsfeiern stellen die frisch gekürte UNESCO-Tracht „Chud Thai“ ins Rampenlicht',
          ],
          isaan: [
            'Vom Ampel-Verkäufer zum Offizier: Wie Korats berühmter „Donut-Junge“ ganz Thailand zum Jahresende rührt',
            'Großkampftag auf dem Mittraphap Highway: Gegenfahrspuren und kostenlose M6-Abschnitte bändigen den Heimreise-Sturm',
            'Milde Wende nach der Kältewelle: Klare 14 Grad am Morgen und 29 Grad Nachmittagssonne verzaubern den Isaan',
            'Sandstein statt Strandliege: Khon Kaens Boulder-Felsen und Öko-Parks erobern neue Fans des langsamen Reisens',
            'Steinerne Geschichte und ruhige Flussabende: Khmer-Tempelrouten und Mekong-Städtchen gewinnen treue Wintergäste',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 18',
        dateLine: 'วันพุธที่ 30 ธันวาคม 2569',
        leadHeadline: 'วันที่ 2 “7 วันอันตราย”: ตำรวจ 40,000 นายตั้งด่านเข้มทั่วไทย คุมแอลกอฮอล์เกิน 50 มก. ไม่มีละเว้นรับคลื่นกลับบ้าน',
      },
      en: {
        issueLabel: 'Issue No. 18',
        dateLine: 'Wednesday, 30 December 2026',
        leadHeadline: 'Day 2 of the “Seven Dangerous Days”: 40,000 Police and Zero-Tolerance Checks Guard Thailand’s New Year Exodus',
      },
      ru: {
        issueLabel: 'Выпуск № 18',
        dateLine: 'Среда, 30 декабря 2026 г.',
        leadHeadline: 'Второй день «Семи опасных дней»: 40 тысяч полицейских и нулевая терпимость на трассах новогоднего исхода',
      },
      zh: {
        issueLabel: '第 18 期',
        dateLine: '2026年12月30日 星期三',
        leadHeadline: '“七天危险期”进入第二天：4万警力全线值守 严查酒驾与超速护航新年返乡潮',
      },
      fr: {
        issueLabel: 'Édition n° 18',
        dateLine: 'Mercredi 30 décembre 2026',
        leadHeadline: '2e jour des « Sept Jours Dangereux » : 40 000 policiers et tolérance zéro face au grand exode du Nouvel An',
      },
      es: {
        issueLabel: 'Edición n.º 18',
        dateLine: 'Miércoles, 30 de diciembre de 2026',
        leadHeadline: 'Día 2 de los «Siete Días Peligrosos»: 40.000 policías y tolerancia cero ante el éxodo masivo de Año Nuevo',
      },
      it: {
        issueLabel: 'Edizione n. 18',
        dateLine: 'Mercoledì 30 dicembre 2026',
        leadHeadline: 'Giorno 2 dei «Sette giorni pericolosi»: 40.000 agenti e tolleranza zero per il grande esodo di Capodanno',
      },
    },
  },
  {
    issueNumber: 17,
    slug: 'ausgabe-17',
    isoDate: '2026-12-29',
    dateLine: 'Dienstag, 29. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 17 · Dienstag, 29. Dezember 2026',
    leadHeadline: 'Start der „Sieben gefährlichen Tage“: Hochalarm auf Thailands Straßen – bis zwei Jahre Haft für Wiederholungs-Alkoholsünder',
    photoCount: 30,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es', 'it'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 17',
        dateLine: 'Dienstag, 29. Dezember 2026',
        leadHeadline: 'Start der „Sieben gefährlichen Tage“: Hochalarm auf Thailands Straßen – bis zwei Jahre Haft für Wiederholungs-Alkoholsünder',
        rubricHeadlines: {
          ueberregional: [
            'Start der „Sieben gefährlichen Tage“: Hochalarm auf Thailands Straßen – bis zwei Jahre Haft für Wiederholungs-Alkoholsünder',
            '31,07 Millionen Gäste und Börsen-Endspurt: TAT setzt auf „Festival Economy“, SET-Index springt auf 1.484,52 Punkte',
            'Außenminister Sihasak warnt vor Gewalt gegen Kuba – während Guilin-Gespräche nach Grenzfrieden suchen',
            'Skurrile Sushi-Theorie im Senat sorgt für Spott – während 25 suspendierte Senatoren das Oberhaus lähmen',
            'Kältefront mildert sich leicht, aber Golf tobt weiter: Behörden warnen vor 3-Meter-Wellen, rohem Schweinefleisch und Bränden',
          ],
          bangkok: [
            'Doppel-Countdown am Wat Arun und in Ayutthaya: Hauptstadt schaltet mit Sicherheitszonen und Nacht-ÖPNV in den Silvester-Takt',
            'Aufatmen nach Tuk-Tuk-Unfall: Vermisster indischer Urlauber wohlbehalten in Bangkoker Klinik gefunden',
            'Morgennebel bei 19 Grad und schwacher Nordostwind: Feinstaub-Werte in Bangkok schwanken vor dem Jahreswechsel',
            'Brandschutz-Kontrollen vor Silvester: Behörden prüfen Fluchtwege, Feuerlöscher und Pyrotechnik in Clubs und Rooftop-Bars',
            'Abreise-Höhepunkt an Mo Chit, Ekkamai und Suvarnabhumi – ab morgen senken PTT und Bangchak Sprit um einen Baht',
          ],
          pattaya: [
            'Auftakt für „Pattaya Countdown 2027“: Dreitägiges Strand-Festival an der Beach Road startet mit Bühnen, Musik und Absperrungen',
            'Razzia in Luxusvilla in Huay Yai: Einwanderungspolizei hebt illegales Callcenter mit fünf Südkoreanern aus',
            'Nach Stöckelschuh-Eklat auf offener Straße: Deutscher Urlauber versorgt – Polizei prüft widersprüchliche Aussagen',
            'Ermittlungen nach tödlichen Weihnachtsschüssen in Nong Prue: Schwager des getöteten Finnen bleibt in Untersuchungshaft',
            '31 Grad Sonne trotz Golf-Warnung: Koh-Larn-Fähren nach Schnellboot-Stopp unter verschärfter Wind- und Wellenaufsicht',
          ],
          'koh-samui': [
            'Doppeldecker-Touristenbus verunglückt auf Highway 41: 45 Urlauber auf dem Weg nach Koh Samui – elf Ausländer leicht verletzt',
            'Starker Nordostmonsun im Golf: TMD belässt 2-bis-3-Meter-Wellenwarnung und Kleinboot-Stopp bis Dienstagabend aktiv',
            'Menschenhandels-Ermittlungen im Süden ausgeweitet: Polizei bestätigt Verstrickung von Beamten zwischen Krabi und Koh Tao',
            'Nominee-Kontrollen auf Koh Samui laufen 2027 weiter: Behörden nehmen Luxusvillen mit Strohmann-Firmen ins Visier',
            'Silvester-Vorfreude trotz rauer See: Samuis Hotels setzen auf geschützte Buchten, Gala-Menüs und Entspannung ab 30. Dezember',
          ],
          'koh-chang': [
            'Bis zu 1,5 Kilometer Blechschlange am Pier Ao Thammachat: Neujahrs-Ansturm zwingt Koh-Chang-Fähren in den Dauerbetrieb',
            'Keine schnelle Öffnung bei Ban Hat Lek: Premier Anutin bremst Hoffnungen an der Kambodscha-Grenze trotz Handelsdruck',
            'Hochbetrieb am Laem Sok Pier: Fähren nach Koh Kood und Koh Mak fast ausgebucht – schärfere Schwimmwesten-Checks',
            'Kontrast in Trat: Während der Grenzhandel ruht, spülen zehntausende Pkw-Urlauber Umsätze in Obst- und Fischmärkte',
            '30 Grad und trockene Ostbrise auf den Inseln: White Sand Beach und Kai Bae starten windgeschützt in die Silvestertage',
          ],
          phuket: [
            'Schwarzer Montag auf Phuket: Tourist stirbt nach Rettung am Karon Beach, Todesfall in Rawai-Pool und elf Verletzte bei Pickup-Überschlag',
            'Zugriff auf Phuket: Einwanderungspolizei fasst 25-jährigen Dänen mit Haftbefehl aus der Heimat und entzieht Visum',
            'Cannabis-Razzien auf der Ferieninsel: Drei Betreiber wegen fehlender oder widerrufener Genehmigungen festgenommen',
            'Zechpreller-Appell in Phukets Altstadt: Gastronom bittet ausländische Gäste öffentlich um Begleichung offener Rechnungen',
            'Großübung bei Central Phuket: Polizei Wichit probt Feueralarm und Evakuierung vor Silvester bei 33 Grad Andamanen-Sonne',
          ],
          'chiang-mai': [
            '„Feuerball“-Rätsel über Chiang Mai gelöst: NARIT-Astronomen identifizieren leuchtenden Streifen als Flugzeug-Kondensstreifen',
            '„Glow Countdown“ am One Nimman und Altstadt-Meilen: Chiang Mai feiert fünf Tage lang ins Jahr 2027',
            'Mahnung nach tödlicher Kollision am Doi Inthanon: Parkverwaltung und Polizei appellieren nach KM40-Unfall an Tempodisziplin',
            'Morgennebel bei 15 Grad im Tal, 4 bis 12 Grad auf den Gipfeln: Nordthailands Kältefront wird tagsüber spürbar milder',
            'Klare Winterluft statt Smog: Familien und Kaffeeliebhaber genießen glasklare Fernsicht in Chiang Mai und Chiang Rai',
          ],
          isaan: [
            'Stau-Alarm auf der mautfreien M6 bei Pak Chong: Polizei warnt E-Auto-Fahrer nach mehreren Pannen mit leerem Akku',
            'Abschied nach 26 Jahren: „The Mall Korat“ schließt am 19. Januar 2027 – während Korat an vier Plätzen Silvester feiert',
            'Kälteschock und Jahrtausend-Fund in Korat: Zehn Tonnen Zuchtfische verenden am Lam-Chae-Damm, 1.000-jähriges Relief gesichert',
            'Chaos nach Unfall in Khon Kaen: Betrunkener Motorradfahrer demoliert Rettungswagen mit Sauerstoffflasche',
            '55 Tage Overstay am Busbahnhof Udon Thani gestoppt – während die Horticultural Expo 2026 Besucherscharen anzieht',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 17',
        dateLine: 'วันอังคารที่ 29 ธันวาคม 2569',
        leadHeadline: 'เปิดฉาก “7 วันอันตราย” ทั่วไทย: ปภ. คุมเข้มถนนช่วงปีใหม่ เมาแล้วขับซ้ำโทษคุกสูงสุด 2 ปี',
      },
      en: {
        issueLabel: 'Issue No. 17',
        dateLine: 'Tuesday, 29 December 2026',
        leadHeadline: '“Seven Dangerous Days” Begin Nationwide: DDPM on High Alert With Tougher Repeat-DUI Jail Terms and Live Cell Broadcasts',
      },
      ru: {
        issueLabel: 'Выпуск № 17',
        dateLine: 'Вторник, 29 декабря 2026 г.',
        leadHeadline: 'Старт «Семи опасных дней»: усиленный контроль на дорогах Таиланда и до двух лет тюрьмы за повторное пьяное вождение',
      },
      zh: {
        issueLabel: '第 17 期',
        dateLine: '2026年12月29日 星期二',
        leadHeadline: '泰国“七天危险期”全面启动：防灾厅严查酒驾累犯最高判两年并启用小区广播预警',
      },
      fr: {
        issueLabel: 'Édition n° 17',
        dateLine: 'Mardi 29 décembre 2026',
        leadHeadline: 'Début des « Sept jours dangereux » : alerte maximale sur les routes thaïlandaises et prison ferme pour récidive d’alcoolémie',
      },
      es: {
        issueLabel: 'Edición n.º 17',
        dateLine: 'Martes, 29 de diciembre de 2026',
        leadHeadline: 'Arrancan los «Siete días peligrosos»: alerta máxima en las carreteras de Tailandia y cárcel para reincidentes por alcoholemia',
      },
      it: {
        issueLabel: 'Edizione n. 17',
        dateLine: 'Martedì 29 dicembre 2026',
        leadHeadline: 'Al via i «Sette giorni pericolosi»: allerta massima sulle strade thailandesi e fino a due anni di carcere per i recidivi alla guida in stato di ebbrezza',
      },
    },
  },
  {
    issueNumber: 16,
    slug: 'ausgabe-16',
    isoDate: '2026-12-28',
    dateLine: 'Montag, 28. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 16 · Montag, 28. Dezember 2026',
    leadHeadline: 'Paukenschlag im Oberhaus: Oberster Gerichtshof suspendiert 25 Senatoren wegen Absprache-Verdachts bei Wahl 2024',
    photoCount: 29,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 16',
        dateLine: 'Montag, 28. Dezember 2026',
        leadHeadline: 'Paukenschlag im Oberhaus: Oberster Gerichtshof suspendiert 25 Senatoren wegen Absprache-Verdachts bei Wahl 2024',
        rubricHeadlines: {
          ueberregional: [
            'Paukenschlag im Oberhaus: Oberster Gerichtshof suspendiert 25 Senatoren wegen Absprache-Verdachts bei Wahl 2024',
            'EU mahnt dauerhaften Frieden an – Thai-Konzerne ziehen sich aus Kambodscha zurück',
            'Großoffensive „Safe Thailand“: Polizei meldet fast 70.000 Fälle vor Neujahr und schickt 40.000 Beamte auf Streife',
            'Ein Baht weniger pro Liter ab 30. Dezember: PTT-Neujahrsrabatt trifft auf gedämpfte 2027-Prognose der Notenbank',
            'Kältefront erreicht Höhepunkt – und lockert ab Mittwoch: TMD meldet Frostgefahr im Norden und 4-Meter-Wellen im Golf',
          ],
          bangkok: [
            'Feinstaub-Alarm vor dem Jahreswechsel: Bangkoks Luftamt warnt vor Smog-Stau zwischen 28. Dezember und 1. Januar',
            'Elf Millionen Fahrzeuge auf den Ausfallstraßen: Busbahnhöfe über 100.000 Gäste täglich – BTS und MRT bis 2 Uhr',
            'Rätselhafter Doppel-Todesfall im Hotel: Zwei vermisste Polen in Bangkok tot aufgefunden',
            'Nach Balkonsturz eines Achtjährigen: Polizei in Bangkok nimmt verdächtigen Nachbarn fest',
            'Straßensperren am Ratchaprasong und Hochbetrieb in Suvarnabhumi: Hauptstadt schaltet in den Silvester-Takt',
          ],
          pattaya: [
            'Rote Flaggen und raue See an der Ostküste: Kleinboote in Pattaya gestoppt, Koh-Larn-Fähren mit Verspätung',
            'Tödlicher Unfall auf der Mapprachan Road: 34-jähriger Russe prallt mit Motorrad gegen laufenden Hund',
            'Stöckelschuh-Eklat und Prügelei am Strand: Polizei in Pattaya klärt Feiertags-Tumulte zwischen Touristen',
            'Countdown-Fieber an der Beach Road: Sicherheitspuffer, Bühnenaufbau und tausende Besucher zum Jahreswechsel',
            'Gerichte bleiben über Neujahr erreichbar – und Polizei verschärft Präsenz rund um Walking Street und Jomtien',
          ],
          'koh-samui': [
            'Acht Golf-Provinzen im Wellen-Alarm: Zwei bis vier Meter Brandung legen Bootsausflüge um Koh Samui lahm',
            'Flugpuffer statt Hektik am Pier: Autofähren ab Donsak fahren unter Vorbehalt – Inselreisende brauchen Geduld',
            'Ab 30. Dezember flaut der Monsun ab: Wetteramt macht Samuis Silvester-Gästen Hoffnung auf ruhigere See',
            'Inselprogramm bei Roter Flagge: Warum Samuis Bergtempel, Kochkurse und Spa-Resorts jetzt Hochkonjunktur haben',
            'Scharfe Pier- und Einreisekontrollen in Surat Thani: „Safe Thailand“-Einsatz erreicht auch die Ferieninseln',
          ],
          'koh-chang': [
            'Friedliche Inseln, aber Versicherungs-Falle: Warum Koh-Chang-Urlauber vor der Abreise ihre Police prüfen sollten',
            'Nach 1,5 Kilometern Fährstau am Wochenende: Trat setzt auf zügige Abfertigung für den Silvester-Endspurt',
            'Ein Jahr Waffenruhe, aber Schranken bleiben zu: Ban Hat Lek wartet nach EU-Appell weiter auf Entspannung',
            'Rückzug thailändischer Marken aus Kambodscha: Was das Ende von 7-Eleven jenseits der Grenze für Trats Handel bedeutet',
            'Sonnige 30 Grad und klare Buchten: Koh Chang, Koh Mak und Koh Kood genießen windgeschütztes Inselwetter',
          ],
          phuket: [
            'Nächtliche Raser-Razzia in Wichit: Polizei beschlagnahmt zehn Motorräder und lädt Eltern von zwölf Jugendlichen vor',
            'Weiße Limousine auf dem Mittelstreifen: Virales Park-Foto nahe Patong Beach sorgt landesweit für Schmunzeln',
            'Triumph für Phuket bei „The Voice Thailand 2026“: Sängerin Susira „Khao“ Clersang siegt mit über 52 Prozent',
            'Drohnen-Suche nach angeblichem Krokodil vor Khao Lak: Meeresbehörden geben nach ersten Flügen Entwarnung',
            'Sonnige 32 Grad an der Andamanenküste: Phuket glänzt mit Traumwetter, mahnt Ausflugsboote aber zu Wind-Vorsicht',
          ],
          'chiang-mai': [
            'Tödlicher Motorradunfall auf dem Doi Inthanon: Behörden mahnen nach Kollision bei Abfahrt zu äußerster Vorsicht',
            'Noch einmal 1 bis 3 Grad kälter: Nordthailand erlebt eisige Gipfelnächte bis zwei Grad und Frostgefahr',
            'Bergpässe und Nationalparks im Hochsaison-Andrang: Tipps für sichere Ausflüge nach Doi Suthep, Mon Jam und Chiang Rai',
            'Polizei-Großeinsatz im Norden: Chiang Mai und Chiang Rai verstärken Verkehrskontrollen und Einreise-Checks vor Neujahr',
            'Klare Winterluft statt Rauch: Nordthailand feiert das alte Jahr mit glasklarem Himmel und gemütlicher Café-Kultur',
          ],
          isaan: [
            'Tragischer Morgen in Buriram: 82-jähriger Deutscher am Tag seines Rückflugs tot aufgefunden – Kälteschock vermutet',
            'Zittern bei acht bis zwölf Grad: Kältewelle im Isaan erreicht Höhepunkt – Wind flaut erst am Mittwoch ab',
            '„Silk & Sound“ am Stadttor: Khon Kaen macht sich bereit für großes Gratis-Countdown-Festival mit Isaan-Stars',
            'Blütezeit am Roten Lotussee: Udon Thanis rosa Morgenwunder zieht zum Jahresende Bootsgäste in Scharen an',
            'Flüssiger Heimreise-Auftakt Richtung Korat und Khon Kaen: Frühstarter umgehen den großen Silvester-Stau',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 16',
        dateLine: 'วันจันทร์ที่ 28 ธันวาคม 2569',
        leadHeadline: 'เขย่าสภาสูง: ศาลฎีกาสั่งหยุดปฏิบัติหน้าที่ 25 สว. ปมคำร้องฮั้วเลือกวุฒิสภาปี 2567',
      },
      en: {
        issueLabel: 'Issue No. 16',
        dateLine: 'Monday, 28 December 2026',
        leadHeadline: 'Shockwave in the Upper House: Supreme Court Suspends 25 Senators Over 2024 Election Collusion Petition',
      },
      ru: {
        issueLabel: 'Выпуск № 16',
        dateLine: 'Понедельник, 28 декабря 2026 г.',
        leadHeadline: 'Потрясение в Сенате: Верховный суд Таиланда отстранил 25 сенаторов по делу о сговоре на выборах 2024 года',
      },
      zh: {
        issueLabel: '第 16 期',
        dateLine: '2026年12月28日 星期一',
        leadHeadline: '上议院震动：泰国最高法院就 2024 年选举串通案暂停 25 名参议员职务',
      },
      fr: {
        issueLabel: 'Édition n° 16',
        dateLine: 'Lundi 28 décembre 2026',
        leadHeadline: 'Onde de choc au Sénat : la Cour suprême suspend 25 sénateurs pour soupçons de collusion électorale en 2024',
      },
      es: {
        issueLabel: 'Edición n.º 16',
        dateLine: 'Lunes, 28 de diciembre de 2026',
        leadHeadline: 'Sacudida en el Senado: el Tribunal Supremo suspende a 25 senadores por presunto pacto electoral en 2024',
      },
    },
  },
  {
    issueNumber: 15,
    slug: 'ausgabe-15',
    isoDate: '2026-12-27',
    dateLine: 'Sonntag, 27. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 15 · Sonntag, 27. Dezember 2026',
    leadHeadline: 'NIDA-Umfrage & Minister-Spitznamen: 60,69 % klagen über Wirtschaftsdruck – Anutin als „Morgens tagen, abends naschen“ verspottet',
    photoCount: 27,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 15',
        dateLine: 'Sonntag, 27. Dezember 2026',
        leadHeadline: 'NIDA-Umfrage & Minister-Spitznamen: 60,69 % klagen über Wirtschaftsdruck – Anutin als „Morgens tagen, abends naschen“ verspottet',
        rubricHeadlines: {
          ueberregional: [
            'NIDA-Umfrage & Minister-Spitznamen: 60,69 % klagen über Wirtschaftsdruck – Anutin als „Morgens tagen, abends naschen“ verspottet',
            'Gipfel in Guilin statt schneller Grenzöffnung: Premier Anutin dämpft Hoffnungen an der Kambodscha-Grenze',
            'Strenge Sicherheitswelle vor Silvester: DDPM warnt 68 Provinzen vor Kältefront, Windböen und Brandgefahr',
            '2,82 Billionen Baht Ziel für 2027: Tourismuskomitee peilt 33 Millionen Gäste an – Silvester soll 20,44 Milliarden bringen',
            '22 Jahre nach dem Tsunami vom 26. Dezember: Schweigeminuten und Gebete entlang der Andamanenküste',
          ],
          bangkok: [
            'Frostiger Hauch am Chao Phraya: Kältefront drückt Bangkoks Morgenwerte auf 19 Grad und sorgt für klare Sicht',
            'Doppeltes Mega-Countdown-Duell: Wat Arun und ICONSIAM rüsten sich mit Lichtshows und 240 KI-Kameras',
            'DSI und Polizei folgen den Geldflüssen: Ermittlungen gegen Wettnetzwerke rund um Aktivist „Gun Jompalang“ ausgeweitet',
            'Späte U-Bahn und freie Maut: Hauptstadt schaltet für den Jahreswechsel in den 24-Stunden-Mobilitätsmodus',
            'Ziemlich beste Jahresend-Tradition: Regierungssprecher geben sich nach den Kabinetts-Spitznamen betont humorvoll',
          ],
          pattaya: [
            'Großrazzia außerhalb der Party-Zone: Polizei testet 152 Gäste in Pattaya – 24 positiv, 75 „Ketamin-Vapes“ beschlagnahmt',
            'Khao-Talo-Bahnstraße offiziell wieder offen: Pattaya feiert spürbare Entlastung für Urlauber und Pendler',
            'Festnahme nach tödlichen Schüssen an Weihnachten: Thai nach Tod des finnischen Schwagers in Haft',
            'Countdown 2027 an der Central Pattaya Beach: 4EVE, Jeff Satur, URBOYTJ, LYKN und 600 Food-Stände stehen bereit',
            'Urlauber-Welle rollt in die Ostbucht: Sonnenschein, 30 Grad und strammer Ostwind locken an Jomtien und Naklua',
          ],
          'koh-samui': [
            'Alarmstufe im Golf von Thailand: Wellen bis vier Meter stoppen Kleinboote rund um Samui, Phangan und Koh Tao',
            'Fährpläne im Wackelkurs: Große Autofähren fahren weiter – Urlauber müssen Puffer einplanen',
            'Ausgebuchte Luxusvillen trotz rauer See: Inselhotels setzen auf Wellness, Gala-Dinners und Panorama-Bars',
            'Strenge Kontrollen an Bars und Piers: Behörden prüfen Rettungswesten, Fluchtwege und Preislisten',
            'Statt Baden lieber Inselrundfahrt: Warum die windige Südseite Fotografen und Kaffeeliebhaber anzieht',
          ],
          'koh-chang': [
            '1,5 Kilometer Blechlawine am Pier: Urlauberrush treibt Wartezeiten an der Fähre Ao Thammachat in die Höhe',
            'Über 90 Prozent Betten belegt: Koh Chang, Koh Kood und Koh Mak erleben starken Jahresend-Boom',
            'Kein schnelles Öffnen an Trats Ostgrenze: Händler hoffen nach Anutins Guilin-Reise auf Perspektive',
            'Trockene Brise und klares Wasser am Kai Bae Beach: Perfektes Kajak- und Familienwetter',
            'Park-Rangern sei Dank: Strengere Müll- und Ankerkontrollen schützen Korallenriffe vor der Feiertagsflut',
          ],
          phuket: [
            'Vier Monate Haft ohne Bewährung: Gericht verurteilt russischen Vater wegen sechsjährigem Rollerfahrer',
            'Patongs neuer Elektro-Ringbus im Praxistest: Für 40 Baht pauschal auf zwölf Haltestellen',
            'Stille Gedenkfeier im Loma Park: Patong erinnert mit fünf Glaubensrichtungen an Tsunami-Opfer',
            'Zwei Briten zersägen Parkkralle – und illegale Guides in Chalong gefasst: Polizei greift durch',
            'Neujahrs-Sicherheitszentrum eröffnet: Phuket verschärft Promille-, Tempo- und Helmkontrollen',
          ],
          'chiang-mai': [
            'Zwei Grad und Raureif auf dem Doi Inthanon: Nordthailands Berggipfel ziehen Winterfans in Scharen an',
            'Gesundheitswarnung im Norden: Tückischer Sprung zwischen kühler Nacht und warmer Mittagssonne',
            'Brandschutz-Check vor dem Laternenfest: Behörden kontrollieren Bars, Rooftops und Notausgänge',
            '„Colors of Doi Tung“ im Hochsaison-Rausch: Chiang Rai lockt mit Bergkultur und smogfreiem Himmel',
            'Strickjacke statt Klimaanlage: Cafés in Nimman und der Altstadt melden Rekord-Umsätze mit heißem Latte',
          ],
          isaan: [
            'Bis zu acht Grad Temperatursturz: Kältewelle überzieht Korat und Khon Kaen – Behörden verteilen Decken',
            'Welle Richtung Heimat: Starker Neujahrsverkehr rollt über Mittraphap Road und mautfreien M6-Abschnitt',
            'Ein Jahr nach dem Waffenstillstand: Warum die Grenze zu Kambodscha im Isaan geschlossen bleibt',
            'Feuer- und Sicherheitskontrollen in Korat und Khon Kaen: Klubs müssen Fluchtwege freihalten',
            'Dampfende Suppe unterm Winterhimmel: Nachtmärkte im Nordosten erleben gemütlichen Rekord-Dezember',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 15',
        dateLine: 'วันอาทิตย์ที่ 27 ธันวาคม 2569',
        leadHeadline: 'นิด้าโพลชี้ 60.69% กังวลปากท้อง–เศรษฐกิจ ขณะนักข่าวทำเนียบตั้งฉายานายกฯ “เช้าประชุม เย็นชิม”',
      },
      en: {
        issueLabel: 'Issue No. 15',
        dateLine: 'Sunday, 27 December 2026',
        leadHeadline: 'NIDA Poll & Cabinet Nicknames: 60.69% Cite Economic Strain as Reporters Dub PM Anutin “Morning Meetings, Evening Tastings”',
      },
      ru: {
        issueLabel: 'Выпуск № 15',
        dateLine: 'Воскресенье, 27 декабря 2026 г.',
        leadHeadline: 'Опрос NIDA и прозвища министров: 60,69 % жалуются на экономическое давление, Анутина прозвали «Утром заседания, вечером дегустации»',
      },
      zh: {
        issueLabel: '第 15 期',
        dateLine: '2026年12月27日 星期日',
        leadHeadline: 'NIDA 民调与内阁年度绰号：60.69% 民众直指经济压力，阿努廷被调侃“早开会、晚品尝”',
      },
      fr: {
        issueLabel: 'Édition n° 15',
        dateLine: 'Dimanche 27 décembre 2026',
        leadHeadline: 'Sondage NIDA et surnoms des ministres : 60,69 % dénoncent la pression économique, Anutin rebaptisé « Réunions le matin, dégustations le soir »',
      },
      es: {
        issueLabel: 'Edición n.º 15',
        dateLine: 'Domingo, 27 de diciembre de 2026',
        leadHeadline: 'Encuesta NIDA y apodos del gabinete: el 60,69 % sufre presión económica mientras Anutin recibe el mote «Reuniones por la mañana, catas por la noche»',
      },
    },
  },
  {
    issueNumber: 14,
    slug: 'ausgabe-14',
    isoDate: '2026-12-26',
    dateLine: 'Samstag, 26. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 14 · Samstag, 26. Dezember 2026',
    leadHeadline: 'Grenze zu Kambodscha bleibt vorerst dicht: Premier Anutin stoppt schnelle Wiedereröffnung – Treibstoffschmuggel im Visier',
    photoCount: 0,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 14',
        dateLine: 'Samstag, 26. Dezember 2026',
        leadHeadline: 'Grenze zu Kambodscha bleibt vorerst dicht: Premier Anutin stoppt schnelle Wiedereröffnung – Treibstoffschmuggel im Visier',
        rubricHeadlines: {
          ueberregional: [
            'Grenze zu Kambodscha bleibt vorerst dicht: Premier Anutin stoppt schnelle Wiedereröffnung – Treibstoffschmuggel im Visier',
            'Mehrwertsteuer bleibt 2027 bei sieben Prozent: Finanzministerium nutzt starke Jahresend-Einnahmen als Puffer',
            '„Politik vor Militär“ im tiefen Süden: Anutin stellt bei ISOC-Sitzung neuen Sicherheitskurs für Grenzprovinzen vor',
            'Harte Strafen vor Silvester: Polizei zieht Raser-Autos ein – Lkw-Verbot ab zehn Rädern auf Hauptrouten',
            'Nach Rettung von über 250 Migranten vor Krabi: Regierung verteidigt Tier-2-Status und OECD-Kurs bis 2028',
          ],
          bangkok: [
            'Durchatmen in der Hauptstadt: Nordostwind senkt PM2.5-Schnitt auf 32,2 – nur drei Bezirke noch im orangenen Bereich',
            '1.400 Meter Klebreis-Feuerwerk am Chao Phraya: ICONSIAM testet 240 KI-Kameras und 510 Sicherheitskräfte',
            'Kältefront fegt über Bangkok: Morgenwerte sinken auf 19 bis 22 Grad – Hauptstädter packen endlich Pullover aus',
            'Nachtverkehr bis zwei Uhr morgens: BTS Skytrain und MRT verlängern Betrieb für die große Silvesternacht',
            'Massenabfahrt ab Bang Pa-in: Polizei steuert Neujahrs-Verkehrswelle – 196 Kilometer M6 rund um die Uhr mautfrei',
          ],
          pattaya: [
            '4.000 US-Seeleute sorgen für Umsatz-Sprung: Pattayas Handel und Sporthändler melden Rekord-Weihnachtsgeschäft',
            'Entlastung im Hochsaison-Stau: Stadtverwaltung öffnet Bahnstraße Khao Talo wieder für den Verkehr',
            'Ermittlungen nach Weihnachtstat in Nong Prue: Polizei wertet Aussage des Schwagers nach Schüssen auf Finnen aus',
            'Silvester-Kontrollen zwischen Beach Road und Walking Street: Stadt prüft Brandschutz, Fluchtwege und Preislisten',
            'Pralles Festtags-Wetter an der Ostküste: 30 Grad und frische Brise treiben Gäste an die Strände von Jomtien bis Naklua',
          ],
          'koh-samui': [
            'Wellen bis vier Meter im Golf: Meteorologen warnen kleine Boote rund um Koh Samui bis zum 29. Dezember',
            'Teuerste Woche des Jahres gestartet: Luxusresorts auf Koh Samui verlangen über 14.000 Baht für Silvester-Galadinner',
            'Nach der Full Moon Party an Heiligabend: Fähren zwischen Koh Phangan und Koh Samui unter erhöhter Monsun-Aufsicht',
            'Ang-Thong-Meeresnationalpark im Hochbetrieb: Seit Wiedereröffnung am 16. Dezember ziehen Inseltouren wieder kräftig an',
            'Schöne Bescherung unter Kokospalmen: Warum Samui zwischen Sonnenlücken und rauer See trotzdem fast ausgebucht ist',
          ],
          'koh-chang': [
            'Grenzdebatte in Trat: Betriebe an der Ostküste ringen um Perspektive – Anutin hält an Sicherheitskurs fest',
            'Brücken-Projekt nach Koh Chang erneut im Gespräch: Feste Verbindung zwischen Festland und Insel spaltet Anwohner',
            'Über 90 Prozent Belegung auf den Ostinseln: Autofahrer weichen wegen hoher Flugpreise auf Koh Chang und Koh Kood aus',
            'Klare Tage und 30 Grad am Kai Bae Beach: Perfekte Bedingungen für Kajak, Schnorcheln und Neujahrs-Urlauber',
            'Nachhaltig durch die Hochsaison: Parkwächter und Fährbetriebe auf Koh Chang verschärfen Müll- und Korallenschutz',
          ],
          phuket: [
            '628.000 Passagiere in zehn Tagen: Flughafen Phuket verstärkt Sicherheitskontrollen mit neuen Röntgenscannern und Spürhunden',
            'Elektro-Stadtbusse vor dem Testbetrieb: Patong bereitet umweltfreundliche Nahverkehrs-Probe vor dem offiziellen Start vor',
            'Nach Brand bei Rollerverleih Ohm Racing: Sicherheitsdebatte in Patong flammt vor Silvester wieder auf',
            'Ermittlungswelle reicht von Krabi bis Phuket: Behörden sichern über 240 gerettete Migranten aus Dschungelcamps',
            'Andamanen-Traum statt Monsun-Frust: Während der Golf tobt, glänzt Phuket mit ruhiger See und 32 Grad',
          ],
          'chiang-mai': [
            'Nur noch zwei Grad auf dem Doi Inthanon: Chinesische Kältefront bringt eisige Gipfelnächte und klaren Talhimmel',
            'Platz 15 der coolsten Straßen der Welt: Time Out adelt Chiang Mais historische Chang Moi Road',
            'Festival-Finale zwischen Blumenmeer und Design: Sanpakoi Christmas Street und Charming Flower Festival locken Massen',
            'Sternegucken in den Bergen von Chiang Dao: „Beyond the Stars“-Retreat setzt auf Ruhe, Wellness und klaren Winterhimmel',
            'Chiang Rai zwischen Tempelglanz und Smog-Vorsorge: Weißer Tempel im Hochbetrieb, Mekong-Gespräche gegen Rauch',
          ],
          isaan: [
            'Minus vier bis acht Grad im Nordosten: Kältewelle trifft alle 20 Isaan-Provinzen mit kräftigem Nordostwind',
            'Mautfreie M6 als Lebensader nach Korat: Nach Öffnung am 25. Dezember rollt der erste große Heimreise-Strom gen Nordosten',
            'Ein Jahr nach dem Waffenstillstand an der Grenze: Isaan-Gemeinden blicken zwischen Stabilität und Handels-Sorgen ins neue Jahr',
            'Kletter-Geheimtipp Khon Kaen: Nam Phong Nationalpark punktet im internationalen Outdoor-Tourismus',
            'Winter-Markt, Gesundheits-Tipps und klare Nächte: Wie sich Korat und Khon Kaen auf den frostigen Jahreswechsel einstellen',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 14',
        dateLine: 'วันเสาร์ที่ 26 ธันวาคม 2569',
        leadHeadline: 'ด่านชายแดนกัมพูชายังปิดต่อ: นายกฯ อนุทินชี้ยังไม่เปิดเร็วๆ นี้ พร้อมเข้มสกัดลักลอบขนน้ำมัน',
      },
      en: {
        issueLabel: 'Issue No. 14',
        dateLine: 'Saturday, 26 December 2026',
        leadHeadline: 'Thai-Cambodian Border Checkpoints Stay Closed: PM Anutin Halts Quick Reopening as Fuel Smuggling Crackdown Tightens',
      },
      ru: {
        issueLabel: 'Выпуск № 14',
        dateLine: 'Суббота, 26 декабря 2026 г.',
        leadHeadline: 'Граница с Камбоджей остаётся закрытой: премьер Анутин исключил скорое открытие и усилил борьбу с контрабандой топлива',
      },
      zh: {
        issueLabel: '第 14 期',
        dateLine: '2026年12月26日 星期六',
        leadHeadline: '泰柬边境口岸继续关闭：总理阿努廷暂缓重开并严查走私燃油',
      },
      fr: {
        issueLabel: 'Édition n° 14',
        dateLine: 'Samedi 26 décembre 2026',
        leadHeadline: 'Frontière avec le Cambodge toujours fermée : Anutin écarte une réouverture rapide et cible la contrebande de carburant',
      },
      es: {
        issueLabel: 'Edición n.º 14',
        dateLine: 'Sábado, 26 de diciembre de 2026',
        leadHeadline: 'La frontera con Camboya sigue cerrada: Anutin frena la reapertura rápida y estrecha el cerco al contrabando de combustible',
      },
    },
  },
  {
    issueNumber: 13,
    slug: 'ausgabe-13',
    isoDate: '2026-12-25',
    dateLine: 'Freitag, 25. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 13 · Freitag, 25. Dezember 2026',
    leadHeadline: '14,8 Milliarden Dollar Rekorddefizit: KI- und Rechenzentrums-Boom treibt Thailands November-Importe auf Höchststand',
    photoCount: 28,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 13',
        dateLine: 'Freitag, 25. Dezember 2026',
        leadHeadline: '14,8 Milliarden Dollar Rekorddefizit: KI- und Rechenzentrums-Boom treibt Thailands November-Importe auf Höchststand',
        rubricHeadlines: {
          ueberregional: [
            '14,8 Milliarden Dollar Rekorddefizit: KI- und Rechenzentrums-Boom treibt Thailands November-Importe auf Höchststand',
            'Sieben-Punkte-Sicherheitsplan für Silvester: Behörden prüfen landesweit Clubs, Hotels und Fluchtwege',
            'Kältewelle aus China und bis zu vier Meter Wellen: TMD warnt vor frostigem Jahreswechsel und rauem Golf',
            'Über 23.000 Einreisen am Grenzübergang Sadao – und Feuerquallen-Warnung vor Satun',
            'Klare Ansage nach Livestream-Festnahmen: Non-B-Visum reicht für bezahlte Influencer-Arbeit nicht aus',
          ],
          bangkok: [
            'Dicker Smog am ersten Weihnachtstag: PM2.5-Alarm in über 23 Bangkoker Bezirken – Pathum Wan bei 49,1',
            '2.000 Teddybären auf dem Gepäckband: Suvarnabhumi empfängt Weihnachtsreisende – 4,45 Millionen Passagiere erwartet',
            'MRT fährt an Silvester bis zwei Uhr morgens: Blaue, violette, gelbe und rosa Linien verlängern Betrieb',
            'Haftstrafen nach verheerendem Schulbusbrand von 2024: Fünf Angeklagte wegen gefälschter Sicherheitstests verurteilt',
            'Kühler Nordostwind bringt endlich Hoffnung: Bangkok rüstet sich für Countdown-Bühnen und kühlere Nächte',
          ],
          pattaya: [
            'Tödliche Schüsse am Weihnachtsmorgen in Nong Prue: Finne vor Wohnsiedlung erschossen – Schwager stellt sich',
            'Volle Walking Street und glitzernde Beach Road: Pattaya feiert lebhaften Heiligabend unter verstärktem Polizeischutz',
            '50 neue Servicepunkte am Fähranleger: Pattaya eröffnet modernes Toilettengebäude am Pier Laem Bali Hai',
            'Razzia gegen Online-Glücksspiel in Pattaya: Chinesische und indonesische Tatverdächtige festgenommen',
            'Weihnachtskäufe durch US-Marines und 250.000 Baht von Rotary: Festtags-Schub für Pattayas Handel und Sozialprojekte',
          ],
          'koh-samui': [
            'Full-Moon-Razzia auf Koh Phangan: Illegales Hostel mit 100 Gästen, 223 Joints und 20-Kilo-Lachgasflasche ausgehoben',
            'Ombudsmann-Frist läuft am 25. Dezember ab: Druck auf Surat Thani bei Abriss illegaler Hangvillen auf Koh Samui',
            'Zwei bis vier Meter Wellen im Golf: Fährbetreiber zwischen Samui, Phangan und Koh Tao fahren unter Monsun-Vorsicht',
            'Festtags-Glanz unter Palmen: Beach Clubs und Resorts auf Koh Samui feiern ausgelassenen Weihnachtsabend',
            'Spitzenwerte bei Agoda-Buchungen: Koh Samui und Koh Phangan starten nahezu ausgebucht in die Silvesterwoche',
          ],
          'koh-chang': [
            'Premier Anutin an der Grenze in Trat: Schwere Folgen für Handel bei Ban Hat Lek – keine schnelle Öffnung in Sicht',
            'Küstenerosion bei Ban Hat Lek im Fokus: Behörden prüfen Folgen umstrittener Wellenbrecher an der Ostgrenze',
            'Inselboom trotz Flaute auf dem Festland: Koh Chang, Koh Kood und Koh Mak erleben strahlende Weihnachtswoche',
            'Hochbetrieb an den Fähranlegern in Trat: Zusätzliche Abfertigungen gegen Staus zwischen Weihnachten und Neujahr',
            '31 Grad und frische Ostbrise: Wie Trats Inseln zwischen Rekordandrang und Nachhaltigkeit balancieren',
          ],
          phuket: [
            'Schlosskette im Halteverbot gekappt: Britische Touristen nach viralem Video auf Phang Nga Road in Phuket festgenommen',
            'Interpol-Zugriff auf Phuket: Einwanderungspolizei fasst 21-jährigen Deutschen wegen Polizisten-Trickbetrugs',
            'Zwei Russen am Chalong Pier festgenommen: Unerlaubte Arbeit als Bootstour-Guides zieht Ermittlungen nach sich',
            'Zweite Müllverbrennungsanlage auf Phuket zu rund 90 Prozent fertig – und Suchaufruf am Kata Beach läuft weiter',
            'Schlag gegen Menschenhandelsnetzwerk an der Andamanenküste – während Phuket sonnigen Luxus-Boom feiert',
          ],
          'chiang-mai': [
            'Kältewelle rollt auf Nordthailand zu: TMD erwartet bis zu acht Grad tiefere Werte und möglichen Gipfelfrost',
            'Wärmelampen für Nashorn „Power“: Chiang Mai Zoo schützt Neuzugang „Rot Thang“ vor erstem Nordthailand-Winter',
            'Zwei Millionen Baht Spende in Chiang Rai: Unternehmen rüsten das Krankenhaus Mae Chan für Notfall- und Reha-Medizin aus',
            'Bürgeranhörungen in Chiang Rai: Umweltministerium prüft Kontrollzonen für Kok-, Sai- und Ruak-Fluss',
            'Träges Grenzgeschäft in Mae Sai, Hilfsbereitschaft in Chiang Mai und Lichterglanz für die Festtage',
          ],
          isaan: [
            'Bis zu acht Grad Temperatursturz: Kältefront trifft alle 20 Provinzen des Isaan mit voller Wucht',
            'Mautfreie M6-Autobahn als Heimreise-Magnet: Nordosten rüstet sich für die große Neujahrswelle',
            'Nach Vermittler-Festnahme in Buriram: Familie eines Opfers warnt in Bangkok vor falscher Australien-Jobfalle',
            'Wirbel um 40.000-Baht-Festivalstand in Korat: Stromkasten mitten in der Verkaufsbude sorgt für Spott',
            'Proteste gegen Müllkippe in Khon Kaen – und Ehrendoktorwürde der KKU für ehemaligen Vize-Premier aus Laos',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 13',
        dateLine: 'วันศุกร์ที่ 25 ธันวาคม 2569',
        leadHeadline: 'ขาดดุลการค้าพุ่งทุบสถิติ 1.48 หมื่นล้านดอลลาร์: บูม AI และดาต้าเซ็นเตอร์ดันยอดนำเข้าเดือนพฤศจิกายนทะยานสูง',
      },
      en: {
        issueLabel: 'Issue No. 13',
        dateLine: 'Friday, 25 December 2026',
        leadHeadline: 'Record $14.8 Billion Trade Deficit: AI and Data-Center Surge Drives November Imports to All-Time High',
      },
      ru: {
        issueLabel: 'Выпуск № 13',
        dateLine: 'Пятница, 25 декабря 2026 г.',
        leadHeadline: 'Рекордный дефицит $14,8 млрд: бум ИИ и дата-центров резко разогнал ноябрьский импорт Таиланда',
      },
      zh: {
        issueLabel: '第 13 期',
        dateLine: '2026年12月25日 星期五',
        leadHeadline: '148 亿美元创纪录贸易逆差：AI 与数据中心热潮推高泰国 11 月进口',
      },
      fr: {
        issueLabel: 'Édition n° 13',
        dateLine: 'Vendredi 25 décembre 2026',
        leadHeadline: 'Déficit commercial record de 14,8 milliards de dollars : le boom de l’IA dope les importations de novembre',
      },
      es: {
        issueLabel: 'Edición n.º 13',
        dateLine: 'Viernes, 25 de diciembre de 2026',
        leadHeadline: 'Déficit comercial récord de 14.800 millones de dólares: el auge de la IA y los centros de datos dispara las importaciones',
      },
    },
  },
  {
    issueNumber: 12,
    slug: 'ausgabe-12',
    isoDate: '2026-12-24',
    dateLine: 'Donnerstag, 24. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 12 · Donnerstag, 24. Dezember 2026',
    leadHeadline: '46 Millionen Baht eingefroren: DSI und CIB nehmen Star-Influencer „Gun Jompalang“ in Bangkok fest',
    photoCount: 0,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 12',
        dateLine: 'Donnerstag, 24. Dezember 2026',
        leadHeadline: '46 Millionen Baht eingefroren: DSI und CIB nehmen Star-Influencer „Gun Jompalang“ in Bangkok fest',
        rubricHeadlines: {
          ueberregional: [
            '46 Millionen Baht eingefroren: DSI und CIB nehmen Star-Influencer „Gun Jompalang“ in Bangkok fest',
            'Gegenwind für Washingtons Zölle: Thailand fordert bis 5. Januar Ausnahmen für sieben Produktgruppen',
            '66.800 Euro ungemeldet im Gepäck: Zoll am Flughafen Suvarnabhumi beschlagnahmt 2,51 Millionen Baht Bargeld',
            'Zwei Jahre Haft nach Paragraf 112 und Beweise zur Senatswahl: Juristischer Paukenschlag vor den Feiertagen',
            'Kälteschub ab 27. Dezember und „Amazing Thailand Countdown“ in Ayutthaya: Königreich rüstet für Silvester',
          ],
          bangkok: [
            'Feinstaub-Glocke zu Heiligabend: PM2.5 überschreitet Grenzwerte in 23 Bangkoker Bezirken',
            'Nach 17 Jahren auf der Flucht: Einwanderungspolizei fasst 65-jährigen Südkoreaner auf Bangkoker Baustelle',
            'Lichtkunst statt Baustellenlärm: Historisches Mahakan-Fort lädt zu drei kostenlosen Weihnachts-Abenden',
            'Paris Hilton im Chud Thai am Wat Arun: Viral-Hit beschert Bangkoks Tempeln zusätzlichen Festtags-Glanz',
            'Springflut am Chao Phraya und Notausgang-Debatte im Flugzeug: Was Bangkoks Reisende jetzt wissen müssen',
          ],
          pattaya: [
            'Sechster Tag der Suche vor Koh Sak: Ermittler befragen Tauchguide nach Verschwinden von 31-jähriger Inderin',
            'Tödlicher Motorradunfall auf der Jomtien Second Road: 64-jähriger Niederländer kommt ums Leben',
            'Sneaker-Boom durch US-Marines: Warum Pattayas Schuhläden über Weihnachten Sonderschichten fahren',
            'Razzia gegen Online-Glücksspiel und schärfere Parkregeln: Pattaya zieht die Ordnungsschraube an',
            'Weihnachts-Hilfe von Rotary und Gala-Countdowns am Golf: Pattaya zwischen Besinnlichkeit und Hochsaison',
          ],
          'koh-samui': [
            '95.000 Baht pro Nacht trotz Abrissverfügung: Ombudsmann zwingt Behörden auf Koh Samui zum Handeln',
            'Weihnachtsabend in Fisherman’s Village und Lamai: Nachtmärkte und Resorts im vollen Festtags-Takt',
            'Wellenwarnung im Golf trifft Festtags-Fähren: TMD mahnt Kleinboote zwischen Samui, Phangan und Festland zur Vorsicht',
            'Nach der 500-Meter-Schwimmflucht vor Koh Phangan: Justiz und Vermieter ziehen Bilanz zum Rollerdiebstahl',
            'Druck auf Surat Thani vor dem Jahreswechsel: Warum illegaler Hangbau Samuis Ruf bedroht',
          ],
          'koh-chang': [
            '„Koh Kood bleibt thailändisch“: Premier Anutin schließt schnelle Grenzöffnung in Trat aus',
            'Laufen statt Glühwein: „Koh Chang Bikini Run“ lockt an Heiligabend an den Kai Bae Beach',
            '100 Milliarden Baht Handelsverlust an der Ostgrenze: Trats Betriebe fordern Klarheit',
            'Volle Fähren nach Koh Chang, Koh Kood und Koh Mak: Über 90 Prozent Belegung zum Fest',
            'Küstenerosion und rote Flaggen im Blick: Inselschutz zwischen Traumstrand und Nordostwind',
          ],
          phuket: [
            'Touristenpolizei sucht vermisste Amerikanerin am Kata Beach – dringender Zeugenaufruf auf Phuket',
            'Schwarzes Abwasser am Bang Tao Beach: Gemeinde Cherng Talay erklärt Ursache nach Starkregen',
            'Ex-Gouverneur Chotnarin schlägt juristisch zurück: Verleumdungsklage gegen Abgeordneten und Facebook-Seiten',
            'Tödlicher Stromschlag in Kamala, Unfall am Patong Hill – und 60.000 Baht für „Phuket Eye“',
            'Spendenaufruf für schwer verletzten Schotten und „Christmas Beach Fest“ in Laguna',
          ],
          'chiang-mai': [
            'Minus ein Grad am Boden: Zweiter Raureif der Saison verzaubert den Gipfel des Doi Inthanon',
            'Anhörungen zu Kok, Sai und Ruak: Nordthailand will Giftflüsse zu Kontrollzonen erklären',
            'Mais für Fleisch, Rauch für die Stadt: Studie beleuchtet verborgene Lieferketten hinter Chiang Mais Smog',
            'Kurioser Stammgast im Nudellokal: Ausländer isst wiederholt Reste fremder Tische in Chiang Mai',
            'Kabel unter die Erde in Nimman und neues Königliches Denkmal in Chiang Rai: Der Norden rüstet für Neujahr',
          ],
          isaan: [
            '196 Kilometer freie Fahrt ab 25. Dezember: Motorway M6 nach Korat öffnet rund um die Uhr und mautfrei',
            'Trauer in Korat: Angeschossener Verkehrspolizist Pol. Lt. Wutthi erliegt seinen Verletzungen',
            'Verzweifelter Appell einer Mutter: Suche nach Mörder der 20-jährigen Studentin „Nong Ice“ in Korat',
            'Bis zu sieben Grad kälter ab 27. Dezember: Isaan vor dem stärksten Kälte-Einbruch der Weihnachtswoche',
            'The Mall Korat bleibt offen und Gartenbau-Expo in Udon Thani rüstet nach: Rückenwind für den Nordosten',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 12',
        dateLine: 'วันพฤหัสบดีที่ 24 ธันวาคม 2569',
        leadHeadline: 'อายัด 46 ล้านบาท: ดีเอสไอ-สอบสวนกลาง บุกรวบ “กัน จอมพลัง” ย่านปิ่นเกล้า แจ้งข้อหาฉ้อโกงประชาชนและฟอกเงิน',
      },
      en: {
        issueLabel: 'Issue No. 12',
        dateLine: 'Thursday, 24 December 2026',
        leadHeadline: '46 Million Baht Frozen: DSI and CIB Arrest Star Influencer “Gun Jompalang” in Bangkok',
      },
      ru: {
        issueLabel: 'Выпуск № 12',
        dateLine: 'Четверг, 24 декабря 2026 г.',
        leadHeadline: 'Заморожены 46 млн бат: DSI и CIB задержали в Бангкоке популярного блогера «Ган Джомпаланга»',
      },
      zh: {
        issueLabel: '第 12 期',
        dateLine: '2026年12月24日 星期四',
        leadHeadline: '4,600 万泰铢遭冻结：泰国 DSI 与中央调查局在曼谷逮捕知名网红“Gun Jompalang”',
      },
      fr: {
        issueLabel: 'Édition n° 12',
        dateLine: 'Jeudi 24 décembre 2026',
        leadHeadline: '46 millions de bahts gelés : le DSI et le CIB arrêtent l’influenceur vedette « Gun Jompalang » à Bangkok',
      },
      es: {
        issueLabel: 'Edición n.º 12',
        dateLine: 'Jueves, 24 de diciembre de 2026',
        leadHeadline: '46 millones de baht congelados: el DSI y el CIB detienen al célebre influencer «Gun Jompalang» en Bangkok',
      },
    },
  },
  {
    issueNumber: 11,
    slug: 'ausgabe-11',
    isoDate: '2026-12-23',
    dateLine: 'Mittwoch, 23. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 11 · Mittwoch, 23. Dezember 2026',
    leadHeadline: 'Freie Fahrt, günstigere Flüge, neuer Bahntarif: Kabinett schnürt „BE HAPPY Transport 2027“',
    photoCount: 10,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 11',
        dateLine: 'Mittwoch, 23. Dezember 2026',
        leadHeadline: 'Freie Fahrt, günstigere Flüge, neuer Bahntarif: Kabinett schnürt „BE HAPPY Transport 2027“',
        rubricHeadlines: {
          ueberregional: [
            'Freie Fahrt, günstigere Flüge, neuer Bahntarif: Kabinett schnürt „BE HAPPY Transport 2027“',
            'Ab März 2027 wird Markenmedizin teuer: Beamte müssen Preisdifferenz künftig selbst tragen',
            'Nach der Rettung von 240 Migranten: Polizei durchkämmt Waldlager in Krabi und fasst Hauptverdächtige',
            'Staatlicher Glanz für Seide und Tradition: Kabinett erklärt den 8. Januar zum Nationalen Chud-Thai-Tag',
            'Anklage nach Russland-Rekrutierungsnetzwerk – und TMD warnt vor neuem Kälteschub ab dem 26. Dezember',
          ],
          bangkok: [
            'Sterne in 8K-Schärfe über Ekkamai: Bangkoks Planetarium feiert glanzvolle Wiedereröffnung',
            '1,7 Milliarden Baht Bonus mit klarer Botschaft: Gouverneur Chadchart belohnt Straßenkehrer voll – Spitzenbeamte bekommen fünf Prozent',
            'Über 538.000 Baht auf der Rückbank vergessen: Ehrlicher Bangkoker Taxifahrer wird landesweit gefeiert',
            'Skytrain fährt zum Jahreswechsel bis 2 Uhr morgens – und BTS-Übernahme durch MRTA nimmt Gestalt an',
            'Längste Nacht des Jahres über dem Chao Phraya: 12 Stunden und 41 Minuten Dunkelheit bescheren Bangkok goldene Winterstimmung',
          ],
          pattaya: [
            'Über 4.000 US-Seeleute und Marines auf Weihnachtsurlaub: Flaggschiff USS Boxer beschert Pattaya ein Millionen-Fest',
            'Todesstrafe für beide Haupttäter: Provinzgericht Pattaya verurteilt Mörder russischer Geschwister und dreier Thais',
            '„Festnehmen, zahlen, umschrauben“: Pattayas Polizei macht nachts Jagd auf 100-Dezibel-Auspuffrohre',
            'Wohnzimmer als illegales Online-Casino: Polizei sprengt Glücksspiel-Zentrale an der Soi 12 in Süd-Pattaya',
            'Dritter Tag der Suche vor Koh Sak: Drohnen, Spezialtaucher und Motorschirme fahnden nach vermisstem Taucher',
          ],
          'koh-samui': [
            'Flucht über 500 Meter ins offene Meer: Polizei schnappt japanischen Rollerdieb vor Koh Phangan per Rettungsboot',
            '16 Prozent mehr Kaufanfragen: Koh Samuis Luxusvillen ziehen internationale Käufer magisch an',
            'Nathon Pier vor der Frischzellenkur: Großer Umbau für Fähren und Kreuzfahrttender startet im Januar 2027',
            'Wellen bis über drei Meter: TMD verlängert Golf-Warnung und Kleinboot-Verbot bis Heiligabend',
            'Sterne-Menüs unter Palmen und strenge Behörden-Checks: Samui und Phangan starten ins Weihnachts-Finale',
          ],
          'koh-chang': [
            'Über 90 Prozent ausgebucht: Internationale Urlauber stürmen Koh Chang, Koh Kood und Koh Mak',
            'Fünf Autofähren am Anschlag: Hohe Inlandsflugpreise treiben Selbstfahrer scharenweise nach Trat',
            '3.000 Quadratmeter Strand weggespült: Hochrangige Inspektion in Trat nimmt Küstenerosion bei Ban Hat Lek und Koh Kood unter die Lupe',
            '5,9 Kilometer Brücke über den Golf: Streit um feste Verbindung nach Koh Chang kocht über die Feiertage wieder hoch',
            'Zurück zu alter Ruhe: Nach Grenz-Schlagzeilen Ende 2025 kehren Weihnachts-Stammgäste voll nach Trat zurück',
          ],
          phuket: [
            '170.000 Baht aus Poolvilla gestohlen: Nachbarn melden ganze Diebstahl-Serie zum EDC-Auftakt auf Phuket',
            'Endstation Passkontrolle: Einwanderungspolizei fasst belgischen Drogenboss „Jeramy“ am Flughafen Phuket',
            'Falsche Polizisten kassieren bis zu 30.000 Baht für E-Zigaretten: Influencer fordert Aufklärung auf Phuket',
            'Nach der Versetzung von Gouverneur Chotnarin: Phukets Wirtschaft rechnet mit scharfen Kontrollen gegen Strohmann-Firmen',
            'Spur auf E-Motorrad nach Brand bei Ohm Racing Patong – und Applaus für Van-Fahrer nach SOS-Rettung in Laem Panwa',
          ],
          'chiang-mai': [
            'Schwermetalle aus Myanmar-Minen: Minister Suchart will Kok-, Sai- und Ruak-Fluss zu Schutz- und Kontrollzonen erklären',
            'Blumenmeer, Lichtfontänen und Lanna-Weihnachtsbäume: Chiang Mai im rauschenden Dezember-Fieber',
            '70 Kilo Crystal Meth im Pickup mit falschen Kennzeichen: Fahrer aus Mae Sai gesteht 200.000-Baht-Kurierlohn',
            '8 bis 15,9 Grad am Morgen und knochentrockener Wind: TMD hält Kälte- und Brandwarnung im Norden aktiv',
            'Vorschau auf das Botanic Festival 2027 und Benefiz-Abende in Nimman: Chiang Mai feiert kreativ ins neue Jahr',
          ],
          isaan: [
            'Wenn plötzlich kein Autoschlüssel mehr funkt: Polizei und Regulierer NBTC scannen Supermarkt-Parkplatz in Korat',
            'Kurze Verschnaufpause vor dem nächsten Frost-Gefühl: Ab dem 26. Dezember stürzen Temperaturen im Isaan um bis zu sechs Grad',
            'Blick nach dem Urteil am 24. Dezember: Aktivistin Jutatip Sirikhan erwartet Richterspruch nach Paragraf 112',
            'Von der Blumen-Expo in Udon Thani zur großen Agrarmesse in Khon Kaen: Der Isaan zeigt seine grüne Zukunft',
            'Mautfrei über M6 und Mittraphap in die Heimat: Kabinetts-Geschenk beflügelt die große Rückreisewelle in den Isaan',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 11',
        dateLine: 'วันพุธที่ 23 ธันวาคม 2569',
        leadHeadline: 'ครม. เคาะแพ็กเกจ “BE HAPPY Transport 2027” ขึ้นทางด่วน-มอเตอร์เวย์ฟรี ลดตั๋วเครื่องบินในประเทศ 20% พร้อมจัดระเบียบรถไฟฟ้า',
      },
      en: {
        issueLabel: 'Issue No. 11',
        dateLine: 'Wednesday, 23 December 2026',
        leadHeadline: 'Toll-Free Highways, 20% Airfare Discounts and Rail Reform: Cabinet Launches “BE HAPPY Transport 2027”',
      },
      ru: {
        issueLabel: 'Выпуск № 11',
        dateLine: 'Среда, 23 декабря 2026 г.',
        leadHeadline: 'Бесплатные трассы, скидка 20 % на авиабилеты и реформа рельсов: кабмин запустил «BE HAPPY Transport 2027»',
      },
      zh: {
        issueLabel: '第 11 期',
        dateLine: '2026年12月23日 星期三',
        leadHeadline: '泰国推出“BE HAPPY Transport 2027”计划：免费高速、国内机票八折优惠与轨交整合同步落地',
      },
      fr: {
        issueLabel: 'Édition n° 11',
        dateLine: 'Mercredi 23 décembre 2026',
        leadHeadline: 'Autoroutes gratuites, vols intérieurs à -20 % et rail unifié : le gouvernement lance « BE HAPPY Transport 2027 »',
      },
      es: {
        issueLabel: 'Edición n.º 11',
        dateLine: 'Miércoles, 23 de diciembre de 2026',
        leadHeadline: 'Autopistas sin peaje, vuelos domésticos con 20 % de descuento y reforma ferroviaria: el Gabinete lanza «BE HAPPY Transport 2027»',
      },
    },
  },
  {
    issueNumber: 10,
    slug: 'ausgabe-10',
    isoDate: '2026-12-22',
    dateLine: 'Dienstag, 22. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 10 · Dienstag, 22. Dezember 2026',
    leadHeadline: 'Schluss mit dem Kopier-Marathon: Thailands Behörden schaffen Papierkopien ab dem 4. Januar endgültig ab',
    photoCount: 10,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 10',
        dateLine: 'Dienstag, 22. Dezember 2026',
        leadHeadline: 'Schluss mit dem Kopier-Marathon: Thailands Behörden schaffen Papierkopien ab dem 4. Januar endgültig ab',
        rubricHeadlines: {
          ueberregional: [
            'Schluss mit dem Kopier-Marathon: Thailands Behörden schaffen Papierkopien ab dem 4. Januar endgültig ab',
            'Dramatische Rettung vor Krabi: Behörden befreien 240 Migranten aus versteckten Insellagern',
            'Tödliche Job-Falle in Russland: Arbeitsministerium meldet 18 betroffene Thais und zwei Todesfälle',
            '24-Stunden-Touristenpolizei und Mücken-Offensive: Königreich rüstet sich für die Feiertagswelle',
            'Beschwerde bei der Menschenrechtskommission: Journalist Murray Hunter prangert Nacht auf Bangkoker Wache an',
          ],
          bangkok: [
            'Machtwechsel auf den Hochbahngleisen: Verkehrsministerium bringt Übertragung der BTS-Linien an die MRTA auf den Weg',
            'Hochwasser-Alarm am Chao Phraya: Katastrophenschutz warnt Bangkok und sechs Provinzen vor Springflut ab 23. Dezember',
            'Kostenlose Stadtautobahnen und Skytrain bis zwei Uhr nachts: Hauptstadt lockert den Neujahrs-Verkehr',
            'OTOP City 2026 in Muang Thong Thani: Premier Anutin eröffnet XXL-Handwerksmesse mit über 2.900 Ständen',
            'Fujii Kaze nennt Ersatztermin im Nationalstadion – und Klimaforscher warnen vor El-Niño-Hitzerekord 2027',
          ],
          pattaya: [
            'Todesurteile vor dem Provinzgericht Pattaya: Richter sprechen zwei Männer im Fünffach-Mordfall schuldig',
            'Kettenreaktion auf der Thapphraya Road: Weißer BMW rammt vier Fahrzeuge in Jomtien – acht Verletzte',
            'Goldkette für 60.000 Baht in zwei Stunden zurück: Blitz-Fahndung der Polizei an der Beach Road',
            'Verteidigung zweifelt Autopsie an: Im australischen „Koffermord“-Prozess fällt das Urteil am 16. Februar',
            '390-Meter-Pier in Naklua fertig und Tomorrowland 2027 bestätigt: Ostküste feiert Infrastruktur-Schub',
          ],
          'koh-samui': [
            'Drei-Meter-Brecher im Golf von Thailand: Monsun zwingt Kleinboote an Land und bremst Fährverkehr vor Samui',
            'Nathon Pier vor dem großen Umbau: Samuis wichtigstes Fährdrehkreuz rüstet für Kreuzfahrtschiffe auf',
            'Full Moon Party direkt an Heiligabend: Koh Phangan erwartet tausende Feiernde am 24. Dezember',
            'Pflicht-Galadinner als Preisfalle: Luxusresorts auf Koh Samui schnüren pralle Festtagskalender',
            'Ang-Thong-Meeresnationalpark wieder offen und Codeshare-Flüge ausgebaut: Neue Impulse für die Insel',
          ],
          'koh-chang': [
            'Vollbelegung zwischen weißem Sand und klarer Ostbrise: Koh Chang startet entspannt in die Weihnachtswoche',
            'Versicherungscheck vor der Fahrt nach Trat: Was Reisende zu den regionalen Grenzhinweisen wissen sollten',
            'Flug-Anbindung nach Trat wächst per Codeshare: Schneller vom Langstreckenflug an die Fähranleger',
            'Fähr-Taktung auf Hochtouren: Autofähren zwischen Laem Ngop und Ao Sapparot fahren gegen den Feiertagsstau an',
            '24-Stunden-Streifen auch auf den Ostinseln: Touristenpolizei und Nationalparkwächter verstärken Kontrollen',
          ],
          phuket: [
            'Beben im Provinzrathaus: Innenministerium versetzt Phukets Gouverneur Chotnarin Kerdsom nach Thalang-Affäre',
            'Direkt am Passschalter vorbei zum Gepäckband: Flughafen Phuket gibt Bodenpersonal Schuld an TikTok-Panne',
            'Drogenrazzia am Chalong Pier: Marinepolizei fasst vier Tauchboot-Mitarbeiter mit über 200 Meth-Pillen',
            'Erneuter Brand in Patong-Rollerverleih und SOS-Rettung in Laem Panwa: Turbulente 24 Stunden für Einsatzkräfte',
            'Nach dem 50.000-Gäste-Finale von EDC Thailand: Über 680 Sicherheitskräfte ziehen Bilanz und rüsten für Silvester',
          ],
          'chiang-mai': [
            'Platz 15 der coolsten Straßen der Welt: Time Out adelt Chiang Mais historische Chang Moi Road',
            'Globale Suchanfragen schießen hoch: Chiang Mai landet unter Thailands Top 3 – zweistelliges Plus aus Deutschland',
            'Gipfelfrost bis fünf Grad und Wärmelampen im Zoo: Nordthailand im Griff der chinesischen Kaltluft',
            'Razzien in Doi Saket und San Sai: Einwanderungsbehörde überprüft Mietshäuser und widerruft Visa',
            'Trockene Winterluft im Blick: Behörden starten frühzeitige PM2.5-Überwachung vor der Brennsaison',
          ],
          isaan: [
            '14 Grad und eisige Böen im Nordosten: Der Isaan bekommt die chinesische Kältewelle am stärksten zu spüren',
            'Das Funkschlüssel-Rätsel von Korat: Warum Autofahrer in Nakhon Ratchasima plötzlich vor verschlossenen Türen standen',
            'Weihnachts-Heimreisewelle rollt an: Kostenlose Autobahnen und 24-Stunden-Polizeiposten entlang der Mittraphap-Route',
            'Gesundheits- und Luft-Monitoring in Khon Kaen und Korat: Behörden warnen vor Kälte-Infekten und späten Dengue-Herden',
            'Handwerk aus dem Nordosten auf der großen Bühne: Isaan-Manufakturen glänzen bei OTOP City 2026',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 10',
        dateLine: 'วันอังคารที่ 22 ธันวาคม 2569',
        leadHeadline: 'ปิดตำนาน “สำเนาถูกต้อง”: รัฐบาลไทยสั่งเลิกขอสำเนาเอกสารกระดาษทุกหน่วยงาน เริ่ม 4 มกราคม',
      },
      en: {
        issueLabel: 'Issue No. 10',
        dateLine: 'Tuesday, 22 December 2026',
        leadHeadline: 'End of the Photocopy Marathon: Thai Government Offices Scrap Paper Copy Rules From 4 January',
      },
      ru: {
        issueLabel: 'Выпуск № 10',
        dateLine: 'Вторник, 22 декабря 2026 г.',
        leadHeadline: 'Конец эпохи бумажных ксерокопий: с 4 января госучреждения Таиланда переходят на цифровую проверку',
      },
      zh: {
        issueLabel: '第 10 期',
        dateLine: '2026年12月22日 星期二',
        leadHeadline: '告别“蓝笔签字复印件”时代：泰国政府宣布自 1 月 4 日起全面停收纸质证件复印件',
      },
      fr: {
        issueLabel: 'Édition n° 10',
        dateLine: 'Mardi 22 décembre 2026',
        leadHeadline: 'Fin du marathon des photocopies : les administrations thaïlandaises abandonnent les copies papier dès le 4 janvier',
      },
      es: {
        issueLabel: 'Edición n.º 10',
        dateLine: 'Martes, 22 de diciembre de 2026',
        leadHeadline: 'Fin al maratón de fotocopias: las oficinas públicas de Tailandia eliminan el papel a partir del 4 de enero',
      },
    },
  },
  {
    issueNumber: 9,
    slug: 'ausgabe-9',
    isoDate: '2026-12-21',
    dateLine: 'Montag, 21. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 9 · Montag, 21. Dezember 2026',
    leadHeadline: 'Abschied von einem politischen Urgestein: Ex-Premier General Chavalit Yongchaiyudh stirbt mit 94 Jahren in Bangkok',
    photoCount: 10,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 9',
        dateLine: 'Montag, 21. Dezember 2026',
        leadHeadline: 'Abschied von einem politischen Urgestein: Ex-Premier General Chavalit Yongchaiyudh stirbt mit 94 Jahren in Bangkok',
        rubricHeadlines: {
          ueberregional: [
            'Abschied von einem politischen Urgestein: Ex-Premier General Chavalit Yongchaiyudh stirbt mit 94 Jahren in Bangkok',
            'Wäschetrommel-Pass und Sechs-Stunden-Märchen: Suvarnabhumi räumt mit Einreise-Mythen auf – und öffnet E-Gates für 33 Länder',
            'Rekord-Drehjahr im Königreich: Ausländische Film- und Serien-Teams lassen 10,1 Milliarden Baht in Thailand',
            'Über 41.500 Dengue-Fälle im Land: Gesundheitsbehörden schlagen in zehn Schwerpunkt-Provinzen Alarm',
            '450-Baht-Einreisegebühr in der Kritik: Hotelverband THA und Reisebüros ATTA zweifeln an Timing und Versicherungspaket',
          ],
          bangkok: [
            'Freie Fahrt auf den Expressways zum Jahreswechsel – und Machtprobe um BTS Green und Gold Line',
            'Interpol-Fahndung und 5,9 Millionen Baht im Koffer: Doppelter Zugriff am Flughafen Suvarnabhumi',
            'Endlich wieder Durchatmen am Chao Phraya: Kräftiger Nordostwind bläst Bangkoks Feinstaub-Glocke auf',
            'Zweiter Tag am Sanam Luang: Zehntausende Besucher strömen geordnet zum Königlichen Krematorium',
            'Feiertags-Offensive auf Bangkoks Straßen: Polizei startet scharfe Helm-, Gurt- und Promille-Kontrollen',
          ],
          pattaya: [
            '55.660 Baht auf der Walking Street und Fußweg-Razzia an der Soi 6: Pattaya räumt vor Weihnachten auf',
            'Festnahme in der Hotellobby: Polizei schnappt zwei von New York gesuchte Betrüger und einen Interpol-Flüchtigen in Pattaya',
            'Visum futsch nach Livestream-Eklat: Behörden schieben russischen Influencer nach Flaschenwurf ab',
            'Übergriff nahe Tukcom auf der South Pattaya Road: Polizei verstärkt Streifen in der Vorweihnachtswoche',
            'Weihnachts-Stammtisch unter Palmen: Deutschsprachige Gemeinde und Wintergäste feiern Festwoche in Pattaya und Jomtien',
          ],
          'koh-samui': [
            'Drei Meter hohe Wellen im Golf: Behörden halten Kleinboote bis Heiligabend im Hafen – große Fähren fahren nach Wetterlage',
            'Heiligabend-Vollmond auf Koh Phangan: Ansturm auf Fähren und Galadinner-Zuschläge bis 14.000 Baht auf Samui',
            'Illegales „Tantra“-Studio auf Koh Phangan ausgehoben: Touristenpolizei nimmt russischen Betreiber fest',
            'Baustart im Januar am Nathon Pier: Samui rüstet wichtigstes Fähr-Drehkreuz und Hochwasserschutz auf',
            'Zwischen Monsun-Resten und Sonnenschein: Warum Samuis Spitzenwoche dennoch volle Buchungsbücher meldet',
          ],
          'koh-chang': [
            'Weihnachtssprint am Sandstrand: Koh Chang lockt mit „Bikini Run“ an Heiligabend und über 90 Prozent Buchungsquote',
            'Brücke vom Festland nach Koh Chang: Neue Debatte zwischen Fährstau-Ende und Schutz des Regenwalds',
            'Ruhige Strände trotz Grenz-Schlagzeilen: Trat trennt strikte Grenzposten sauber vom entspannten Inselbetrieb',
            'Kühle Ostbrise und klare Sicht: Schnorchel-Touren nach Koh Rang profitieren vom trockenen Hochdruck',
            'Fähren-Fahrplan für die Festtage: Betreiber an den Anlegern in Trat warnen vor Stoßzeiten am 24. und 31. Dezember',
          ],
          phuket: [
            '5,6 Milliarden Baht für die Insel: Nach dem EDC-Finale rückt Phuket die E-Gates am Flughafen und die Chalong-Patong-Straße in den Fokus',
            'Korruptionsverdacht in Kamala: Antikorruptionsbehörde NACC nimmt frühere Gemeindebeamte ins Visier',
            'Zechpreller auf Video und Jagd auf jugendliche Straßenraser: Phukets Polizei im Doppel-Einsatz',
            'Offene Fragen nach dem Brand von Patong: Öffentlichkeit fordert Aufklärung über das Feuer mit elf Toten',
            'Hoffnungszeichen nördlich von Phuket: Drittes Lederschildkröten-Nest der Saison am Strand von Phang Nga entdeckt',
          ],
          'chiang-mai': [
            '50.000 Baht Prämie für null Feuer: Chiang Mai startet Früh-Offensive gegen den Super-El-Niño-Smog 2027',
            'Arsen-Wert 28-mal über dem Grenzwert: Thailand drängt China auf Prüfung von 50 Minen im Norden Myanmars',
            'Hausverbot wegen Quesadilla-Streit und Brand in San Kamphaeng: Aufregung in Chiang Mais Gastro- und Expat-Szene',
            'Ausreißer auf eigenen Pfoten: Entlaufenes Capybara in Pai spaziert seelenruhig von selbst nach Hause',
            'Fünf Grad auf den Gipfeln, 16 Grad in der Altstadt: Kältefront verwandelt den Norden in Thailands Winter-Märchen',
          ],
          isaan: [
            '14 Grad und eisige Böen: Kältefront trifft den Isaan mit voller Wucht – Warnungen in allen Provinzen',
            'Neue reine Eisenbahnbrücke über den Mekong bis 2030: Thailand, Laos und China besiegeln Schienen-Schulterschluss',
            '„Bus to Air“ rollt an: Kombi-Ticket von AirAsia und BKS verknüpft den Isaan ab 2.500 Baht nahtlos mit Laos',
            'Warnung aus Buriram nach Jahrmarkt-Piercing: Ärzte mahnen vor unhygienischen Ständen auf Winterfesten',
            'Ruhige Wintertage zwischen Korat, Khon Kaen und Udon Thani: Wie der Nordosten sich auf die Feiertags-Heimkehrer vorbereitet',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 9',
        dateLine: 'วันจันทร์ที่ 21 ธันวาคม 2569',
        leadHeadline: 'ปิดตำนานนักการเมืองอาวุโส: อดีตนายกฯ พล.อ.ชวลิต ยงใจยุทธ ถึงแก่อสัญกรรมอย่างสงบในวัย 94 ปี',
      },
      en: {
        issueLabel: 'Issue No. 9',
        dateLine: 'Monday, 21 December 2026',
        leadHeadline: 'Farewell to a Political Veteran: Former Prime Minister General Chavalit Yongchaiyudh Dies at 94 in Bangkok',
      },
      ru: {
        issueLabel: 'Выпуск № 9',
        dateLine: 'Понедельник, 21 декабря 2026 г.',
        leadHeadline: 'Ушла эпоха тайской политики: бывший премьер генерал Чавалит Йонгчайют скончался в Бангкоке в возрасте 94 лет',
      },
      zh: {
        issueLabel: '第 9 期',
        dateLine: '2026年12月21日 星期一',
        leadHeadline: '泰国政坛一代元老谢幕：前总理差瓦立·永猜裕上将在曼谷逝世，享年 94 岁',
      },
      fr: {
        issueLabel: 'Édition n° 9',
        dateLine: 'Lundi 21 décembre 2026',
        leadHeadline: 'Adieu à un vétéran de la politique : l’ex-Premier ministre général Chavalit Yongchaiyudh s’est éteint à 94 ans à Bangkok',
      },
      es: {
        issueLabel: 'Edición n.º 9',
        dateLine: 'Lunes, 21 de diciembre de 2026',
        leadHeadline: 'Adiós a un referente político: fallece en Bangkok a los 94 años el ex primer ministro general Chavalit Yongchaiyudh',
      },
    },
  },
  {
    issueNumber: 8,
    slug: 'ausgabe-8',
    isoDate: '2026-12-20',
    dateLine: 'Sonntag, 20. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 8 · Sonntag, 20. Dezember 2026',
    leadHeadline: 'Sanam Luang öffnet heute das Königliche Krematorium – Kältefront erreicht Thailand pünktlich zur Weihnachtswoche',
    photoCount: 10,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 8',
        dateLine: 'Sonntag, 20. Dezember 2026',
        leadHeadline: 'Sanam Luang öffnet heute das Königliche Krematorium – Kältefront erreicht Thailand pünktlich zur Weihnachtswoche',
        rubricHeadlines: {
          ueberregional: [
            'Sanam Luang öffnet heute das Königliche Krematorium – Kältefront erreicht Thailand pünktlich zur Weihnachtswoche',
            'Schluss mit Wartemarken: Verkehrsamt startet ab 30. Dezember landesweite Online-Führerscheinverlängerung',
            'JSCCIB sieht 2,6 Prozent Wachstum dank Elektronik-Boom – doch die Haushaltsschulden mahnen zur Vorsicht',
            'Null Toleranz vor dem Fest: Behörden warnen Urlauber vor E-Zigaretten-Strafen und abgegriffenen Reisepässen',
            'Aktienhandel ab 15, Rekord-Gold bei 59.400 Baht und Supermond an Heiligabend: Thailands kuriose Weihnachtswoche',
          ],
          bangkok: [
            '„Bus to Air“ ab Don Mueang: AirAsia und Transport Co. schmieden Kombi-Ticket bis nach Laos',
            'Cannabis-Extrakt in Schokoladenpapier und 66 Kilo Blüten: Fahnder stellen zwei Vietnamesen in Bangkok',
            'Kollaps-Gefahr am 4. Januar? Verkehrsausschuss warnt vor Gedränge unter dem neuen 17–45-Baht-Bahntarif',
            'Feinstaub hängt zäh über dem Chao Phraya: BMA verschärft Kontrollen bis zur kühlen Nordost-Brise',
            'Ausgesetztes Neugeborenes in Bang Khun Thian: Schnelle Festnahme weckt Debatte über Notfallhilfen für Mütter',
          ],
          pattaya: [
            'Bis zu 90 Prozent Bettenauslastung: Nach Tomorrowland rollt in Pattaya die Weihnachts- und Silvesterwelle',
            'Falscher Durchzug am Kartenterminal: Polizei in Pattaya hebt organisierte Kreditkarten-Betrugsringe aus',
            '90-Tage-Ultimatum im Ostkorridor: Industrieministerium jagt Risikofabriken und illegale Müllkippen',
            'Langzeit-Overstay am Golf beendet: Einwanderungspolizei nimmt Ausländer bei Schwerpunkt-Kontrolle fest',
            'Kaviar-Menü trifft Som Tam: Kühle Abendbrise an der Beach Road beschert Gastronomen volle Terrassen',
          ],
          'koh-samui': [
            'Hanglage mit Meerblick heiß begehrt: Ausländische Investoren treiben Villen-Boom auf Samui und Phangan',
            'Enge Fahndungsachse im Golf: Polizei auf Koh Samui verschärft Zusammenarbeit mit internationalen Ermittlern',
            'Sonne, Wolken, kurze Schauer: Fährbetreiber zwischen Samui und Festland sichern den Weihnachtsverkehr',
            '317 Schwarzspitzen-Riffhaie in der Maya Bay gezählt – Rückenwind für Meeresschutz rund um Ang Thong',
            'Wellness statt Massentrubel: Wie Samuis Boutique-Resorts von Thailands Gesundheitstourismus-Offensive profitieren',
          ],
          'koh-chang': [
            'Milliarden-Masterplan für die Elefanteninsel: Regierung will Koh Chang zur Ökotourismus-Vorzeigeregion machen',
            '5,9 Kilometer Beton übers Meer: EXAT treibt Machbarkeitsstudien für die mautpflichtige Koh-Chang-Brücke voran',
            'Grüne Auszeichnungen zahlen sich aus: Hohe Festtags-Buchungen auf Koh Chang, Koh Mak und Koh Kood',
            'Hochsaison ohne Müllberg: Nationalpark Mu Ko Chang und Hoteliers kämpfen gemeinsam für saubere Riffe',
            '32 Grad und frische Ostbrise: Der White Sand Beach startet strahlend in die Weihnachtswoche',
          ],
          phuket: [
            'Hunderte Polizisten im Dauereinsatz: Nach dem Festival EDC Thailand 2026 lenkt Phuket die Weihnachtswelle',
            'Bremsversagen in Karon, Crash auf der Thepkrasattri Road: Phukets Straßenverkehr sorgt erneut für Entsetzen',
            'Konsequenzen nach dem Feuer-Drama von Patong: Behörden verschärfen Brandschutz-Prüfungen nach elf Todesopfern',
            'Rote Flaggen ernst nehmen: Rettungsschwimmer mahnen nach jüngsten Badeunfällen zu mehr Respekt vor der Strömung',
            'Sandelholzblüten im Sonnenschein: Phukets Tempel gedenken Königinmutter Sirikit bei 33 Grad',
          ],
          'chiang-mai': [
            'Blütenpracht, Weihnachtsmarkt und Lanna-Laternen: Chiang Mai feiert das große Dezember-Finale',
            'Umweltzonen für die Rose des Nordens: Stadt und Provinz feilen an strengeren Regeln gegen Winter-Smog',
            'Vom Marathon in die Kunstgassen: Design Week und Läufer füllen die Altstadt rund um den Wassergraben',
            '18 Grad zum Morgenkaffee, Nebelmeer am Gipfel: Doi Inthanon, Nan und Mae Hong Son im Winterrausch',
            'Gänsebraten neben Khao Soi: Festliche Community-Dinners lassen Chiang Mais Lokale aufblühen',
          ],
          isaan: [
            'Böiger Nordostwind mit bis zu 75 km/h: Kältefront stürzt Isaan in trockene Winterkühle und erhöht Brandgefahr',
            'Vollgas bis 2031: Sportbehörde SAT verteidigt Milliarden-Budget für die MotoGP-Rennen in Buriram',
            'Kampf um Thailands größten Wählerblock: Pheu Thai, Bhumjaithai und Herausforderer machen im Isaan mobil',
            'Entwarnung für Kunden und Mieter: The Mall Korat läuft trotz laufender Pachtprüfungen stabil weiter',
            'Klare Nächte bei 16 Grad: Korat, Udon Thani und Khon Kaen werden zum ruhigen Weihnachtsziel für Familien',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 8',
        dateLine: 'วันอาทิตย์ที่ 20 ธันวาคม 2569',
        leadHeadline: 'ท้องสนามหลวงเปิดให้ประชาชนเข้าชมพระเมรุมาศวันแรก – มวลอากาศเย็นแผ่ปกคลุมไทยรับสัปดาห์คริสต์มาส',
      },
      en: {
        issueLabel: 'Issue No. 8',
        dateLine: 'Sunday, 20 December 2026',
        leadHeadline: 'Sanam Luang Opens Royal Crematorium Today as Cold Front Reaches Thailand for Christmas Week',
      },
      ru: {
        issueLabel: 'Выпуск № 8',
        dateLine: 'Воскресенье, 20 декабря 2026 г.',
        leadHeadline: 'Королевский крематорий на Санам Луанг открылся сегодня — холодный фронт приходит в Таиланд к рождественской неделе',
      },
      zh: {
        issueLabel: '第 8 期',
        dateLine: '2026年12月20日 星期日',
        leadHeadline: '王家田皇家火化亭今日正式向公众开放，强冷空气如期抵泰迎接圣诞周',
      },
      fr: {
        issueLabel: 'Édition n° 8',
        dateLine: 'Dimanche 20 décembre 2026',
        leadHeadline: 'Sanam Luang ouvre aujourd’hui le crématorium royal alors qu’un front froid rafraîchit la Thaïlande pour Noël',
      },
      es: {
        issueLabel: 'Edición n.º 8',
        dateLine: 'Domingo, 20 de diciembre de 2026',
        leadHeadline: 'Sanam Luang abre hoy el crematorio real mientras un frente frío refresca Tailandia para la semana navideña',
      },
    },
  },
  {
    issueNumber: 7,
    slug: 'ausgabe-7',
    isoDate: '2026-12-19',
    dateLine: 'Samstag, 19. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 7 · Samstag, 19. Dezember 2026',
    leadHeadline: 'Sanam Luang öffnet morgen das Königliche Krematorium – Kältefront drückt Temperaturen um sechs Grad',
    photoCount: 10,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 7',
        dateLine: 'Samstag, 19. Dezember 2026',
        leadHeadline: 'Sanam Luang öffnet morgen das Königliche Krematorium – Kältefront drückt Temperaturen um sechs Grad',
        rubricHeadlines: {
          ueberregional: [
            'Sanam Luang öffnet morgen das Königliche Krematorium – Kältefront drückt Temperaturen um sechs Grad',
            'SEC-Kommissar Pachara warnt: Strenge Einreisehürden bremsen Elektronik-Techniker aus',
            '40 Millionen Baht noch offen: TAT erklärt Schlusszahlung für Tomorrowland Thailand',
            'Euro bei 36,52 Baht, Brent über 90 Dollar: Weihnachtsurlaub und Expat-Rente unter Rechendruck',
            'Arsen in Nordthailands Böden: Agrarministerium und UN-FAO starten Pilot-Sanierung auf 30 Feldern',
          ],
          bangkok: [
            '17 bis 45 Baht für BTS und MRT: Experte Surachet warnt vor Fahrgast-Kollaps am 4. Januar',
            'Feinstaub-Alarm über dem Chao Phraya: PM2.5-Werte steigen vor dem erhofften Kältefront-Wind',
            'Cannabis-Extrakt in Schokoladenpapier: Polizei hebt Schmuggelring mit Ziel Brasilien aus',
            'Rettung in letzter Minute in Bang Khun Thian: Ausgesetztes Neugeborenes überlebt',
            'Countdown am Sanam Luang: Shuttlebusse und Schatten-Zelte für den 20. Dezember bereit',
          ],
          pattaya: [
            'Nach 150.000 Tomorrowland-Fans: Pattaya rüstet für den großen Silvester-Ansturm',
            '250 Baht für keine 300 Meter: Virales Video bringt Motorradtaxi-Fahrer vor die Polizei',
            'Flaschenwurf im Livestream: Einwanderungsbehörde setzt russischen Influencer auf Schwarze Liste',
            'Behörden prüfen Themen-Cafés und Nachtleben: Razzien für Tierschutz und Hotel-Sicherheit',
            'Sauberes Trinkwasser für Nong Prue: Rotary Club Global Pattaya hilft Schulkindern',
          ],
          'koh-samui': [
            'Schlag gegen illegale Ausländer-Jobs auf Samui und Phangan: „Tantra-Masseur“ festgenommen',
            'Zwei bis drei Meter hohe Wellen im Golf: TMD warnt Fähren zwischen Samui, Phangan und Koh Tao',
            'Milliardenprojekt Kreuzfahrt-Terminal: Samui prüft Balance zwischen Luxusgästen und Riffschutz',
            'Volle Flieger, volle Fähren: Samui erlebt kräftigen Reiseansturm vor den Festtagen',
            'Lehren aus der Trockenheit: Hotels auf Samui rüsten eigene Wasserreserven für 2027 auf',
          ],
          'koh-chang': [
            'Brücke nach Koh Chang wieder auf dem Tisch: Schnellere Anreise gegen Angst vor dem Insel-Stau',
            'Premier Anutin reist nach Trat: Streit um kambodschanischen Schlickdamm bei Grenzstein 73',
            '26.000 Quadratkilometer im Golf: Verhandlungen über Meeresgrenzen und Gas nahe Koh Kood laufen weiter',
            'DASTA-Masterplan für den Archipel: Moderne Infrastruktur und sanfter Tourismus für Koh Chang',
            'Auffrischender Ostwind ab Montag: Fähren von Laem Ngop wappnen sich für die Festwoche',
          ],
          phuket: [
            'Kippen aufsammeln statt wegfahren: Phuketer Hotelbesitzerin stellt Touristen im Netz bloß',
            '628.000 Fluggäste erwartet: Flughafen Phuket fährt Sicherheit und Abfertigung hoch',
            'Dengue-Warnung zur Hauptsaison: Gesundheitsbehörde meldet landesweit höchste Rate in Phuket',
            'Giftige Dornenkronenseesterne vor Mai Khao: Taucher retten Korallenriffe vor dem Weihnachtsansturm',
            'Rajadamnern-Muay-Thai und neue Diplomatie: Phuket baut Sport- und Wirtschaftsbrücken aus',
          ],
          'chiang-mai': [
            'Gratis-E-Busse gegen den Winter-Smog: Chiang Mai testet „Smart Go Green Go“-Flotte',
            'Blumenfestival und Sternennacht am Chiang Dao: Winterboom beschert dem Norden volle Häuser',
            'Arsen im Kok- und Sai-Fluss: Minister Yodchanan bittet Chinas Botschafter um Hilfe',
            'Bürger-Hackathons für saubere Luft: Chiang Mai baut eigene PM2.5-Sensoren vor der Brandsaison',
            'Frostige Aussichten auf dem Doi Inthanon: Kältefront drückt Nachttemperaturen auf 14 Grad',
          ],
          isaan: [
            'Kältefront trifft den Isaan zuerst: Temperaturen stürzen ab Sonntag um bis zu sechs Grad ab',
            '2,5-Milliarden-Baht-Gartenbau-Expo in Udon Thani: TAT lockt Reisebusse für Smart Farming',
            'Rotes Lotusmeer in voller Blüte: Talay Bua Daeng erlebt Ansturm der Frühaufsteher',
            'Korat schaut genau nach Udon Thani: Lehren aus der Garten-Expo für die Weltausstellung 2029',
            'Schienen- und Grenzboom über Nong Khai: Udon Thani behauptet Spitzenplatz im oberen Isaan',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 7',
        dateLine: 'วันเสาร์ที่ 19 ธันวาคม 2569',
        leadHeadline: 'ท้องสนามหลวงพร้อมเปิดให้ประชาชนเข้าชมพระเมรุมาศพรุ่งนี้ – มวลอากาศเย็นจ่อกดอุณหภูมิลดฮวบ 6 องศา',
      },
      en: {
        issueLabel: 'Issue No. 7',
        dateLine: 'Saturday, 19 December 2026',
        leadHeadline: 'Sanam Luang Opens Royal Crematorium Tomorrow as Cold Front Prepares Six-Degree Plunge',
      },
      ru: {
        issueLabel: 'Выпуск № 7',
        dateLine: 'Суббота, 19 декабря 2026 г.',
        leadHeadline: 'Королевский крематорий на Санам Луанг откроется завтра — на Таиланд надвигается похолодание на шесть градусов',
      },
      zh: {
        issueLabel: '第 7 期',
        dateLine: '2026年12月19日 星期六',
        leadHeadline: '王家田皇家火化亭明日向公众开放，强冷空气南下泰国北部降温可达六摄氏度',
      },
      fr: {
        issueLabel: 'Édition n° 7',
        dateLine: 'Samedi 19 décembre 2026',
        leadHeadline: 'Le crématorium royal de Sanam Luang ouvre demain au public alors qu’un front froid annonce une chute de six degrés',
      },
      es: {
        issueLabel: 'Edición n.º 7',
        dateLine: 'Sábado, 19 de diciembre de 2026',
        leadHeadline: 'Sanam Luang abre mañana el crematorio real mientras un frente frío prepara un desplome de seis grados',
      },
    },
  },
  {
    issueNumber: 6,
    slug: 'ausgabe-6',
    isoDate: '2026-12-17',
    dateLine: 'Donnerstag, 17. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 6 · Donnerstag, 17. Dezember 2026',
    leadHeadline: 'Königliche Reliquien kehren in den Großen Palast zurück – Krematorium öffnet ab 20. Dezember',
    photoCount: 0,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 6',
        dateLine: 'Donnerstag, 17. Dezember 2026',
        leadHeadline: 'Königliche Reliquien kehren in den Großen Palast zurück – Krematorium öffnet ab 20. Dezember',
        rubricHeadlines: {
          ueberregional: [
            'Königliche Reliquien kehren in den Großen Palast zurück – Krematorium öffnet ab 20. Dezember',
            '2,1 Millionen Meth-Pillen im Kofferraum: Polizei stoppt Großschmuggler am Checkpoint Pu Kaeng',
            'Erst orange Smog-Warnung, dann Kältewelle: TMD kündigt Temperatursturz ab 20. Dezember an',
          ],
          bangkok: [
            '38 Minuten Stille im Herzen Bangkoks – und danach kehrt das Brummen der Millionenstadt zurück',
            '42,4 Mikrogramm zum Frühstück: Bangkoks Luft springt am Donnerstagmorgen in die orange Warnstufe',
            'Blechsalat nach dem Feiertag: Serienunfälle legen Bang Na-Trat, Pattanakan und Motorway 7 lahm',
            'Beton wird grün: Bauverband TCA holt 48. IFAWPCA-Kongress nach 22 Jahren zurück nach Bangkok',
            'Zwischen Khon-Tanz und Jahresendspurt: Wie Bangkok vom stillen Gedenken in die Weihnachtswoche wechselt',
          ],
          pattaya: [
            'Livestream endet auf der Blacklist: Einwanderungspolizei schnappt russischen Streamer nach Pool-Villa-Eklat',
            'Razzia im Luxus-Condo von Wong Amat: Zwei Festnahmen und vier rätselhafte Pässe',
            'Stille Würde am Wat Chai Mongkhon: Über 100 Betriebe spendieren Speisen bei Pattayas Trauerfeier',
            'Nachtdienst mit Herz: Touristenpolizei lotst verirrten US-Urlauber sicher zurück ins Resort',
            'Dezibel-Debatte auf der Walking Street: Zwischen Hochsaison-Boom und dem Kampf um die Lautstärke',
          ],
          'koh-samui': [
            'Grünes Licht fürs Inselparadies: Nationalpark Mu Ko Ang Thong nach 45 Tagen Monsunpause wieder offen',
            'Neuer Hafen-Fahrplan für den Golf: Dritter Pier in Nathon ab Januar und Ausbaupläne für Koh Phangan',
            'Umzug in Bangkok: Lomprayah verlegt Check-in und Bus-Drehkreuz für Golfinsel-Reisende nach Pinklao',
            'Strenger Kurs vor dem Jahreswechsel: Behörden ziehen bei Overstay- und Arbeitskontrollen an',
            'Monsun im Rückzug, Wellness im Aufwind: Was die „Treasure Islands“ jetzt bieten',
          ],
          'koh-chang': [
            'Europäer füllen den Ost-Archipel: Über 70 Prozent der Wintergäste auf Koh Chang kommen aus Übersee',
            'Zusatzschiffe ab Laem Ngop und Laem Sok: Fährbetreiber rüsten für die Weihnachtswoche auf',
            'Ruhe als Luxusgut: Warum sich die Nachfrage nach der Nachbarinsel Koh Mak verdreifacht hat',
            'Ruhige See, klare Sicht unter Wasser: Traumbedingungen für Schnorchler vor der frischen Brise',
            '450-Baht-Einreisegebühr: Warum See- und Landreisende in Trat erst ein Jahr später zahlen',
          ],
          phuket: [
            'Bremsversagen am Hang von Kata: Betonmischer rammt Blumenkübel und Van – neun Verletzte',
            'Trauer vor Karon Beach: 325 Kilo schwerer Dugong ertrinkt qualvoll in Fischernetz',
            'Ausnahmezustand in Cherng Talay: Einbahnstraßen und Parkverbote für das EDC Thailand 2026',
            'Sandholzblüten an Phukets Tempeln – und nahtloser Übergang in die sonnige Weihnachtswoche',
            'Tourismus-Einnahmen als Anker: Warum Phukets Vermietungsmarkt trotz Gegenwind stabil bleibt',
          ],
          'chiang-mai': [
            'Flammen im Teakholzhaus von San Kamphaeng: Retter bergen 75-jährigen Ausländer und seine Ehefrau',
            'Empörung über CCTV-Video in Chiang Mai: Ausländischer Gast schubst Restaurant-Mitarbeiter wegen Rechnung',
            'Arsen-Messungen in vier Nordflüssen: DDPM gibt Entwarnung für alle 39 Trinkwasserwerke und Ernten',
            'Über 1,1 Millionen Sandelholzblüten: Chiang Mais 25 Bezirke verneigen sich vor der Königinmutter',
            'Blütenpracht bis Januar und Sternenhimmel über Chiang Dao: Nordthailands schönste Wochen',
          ],
          isaan: [
            'Temperatursturz um bis zu sechs Grad: Der Isaan rüstet sich für die Kältewelle ab 20. Dezember',
            'Goldener Triumph in Korat: Thailands U19-Futsal-Mädchen holen ASEAN-Titel mit 4:1 gegen Indonesien',
            'Aufatmen für Korats Einkaufsmeile: The Mall Korat setzt Betrieb auch nach Januar 2027 regulär fort',
            'Ochsenkarren statt Autobahn: Premiere des „Nai Hoi Lueat Isan“-Festivals begeistert in Khon Kaen',
            'Lektionen aus Udon Thani: Was Korat schon jetzt von der laufenden Gartenbau-Expo lernt',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 6',
        dateLine: 'วันพฤหัสบดีที่ 17 ธันวาคม 2569',
        leadHeadline: 'อัญเชิญพระบรมอัฐิและพระบรมราชสรีรางคารกลับสู่พระบรมมหาราชวัง – เปิดให้เข้าชมพระเมรุมาศตั้งแต่ 20 ธันวาคม',
      },
      en: {
        issueLabel: 'Issue No. 6',
        dateLine: 'Thursday, 17 December 2026',
        leadHeadline: 'Royal Relics Return to the Grand Palace — Royal Crematorium Opens to Public on December 20',
      },
      ru: {
        issueLabel: 'Выпуск № 6',
        dateLine: 'Четверг, 17 декабря 2026 г.',
        leadHeadline: 'Королевские реликвии возвращаются в Большой дворец — крематорий откроется для публики 20 декабря',
      },
      zh: {
        issueLabel: '第 6 期',
        dateLine: '2026年12月17日 星期四',
        leadHeadline: '王室圣骨恭迎回大皇宫，王家田皇家火化亭将于12月20日起向公众开放',
      },
      fr: {
        issueLabel: 'Édition n° 6',
        dateLine: 'Jeudi 17 décembre 2026',
        leadHeadline: 'Les reliques royales regagnent le Grand Palais — le crématorium ouvrira au public dès le 20 décembre',
      },
      es: {
        issueLabel: 'Edición n.º 6',
        dateLine: 'Jueves, 17 de diciembre de 2026',
        leadHeadline: 'Las reliquias reales regresan al Gran Palacio — el crematorio abrirá al público desde el 20 de diciembre',
      },
    },
  },
  {
    issueNumber: 5,
    slug: 'ausgabe-5',
    isoDate: '2026-12-16',
    dateLine: 'Mittwoch, 16. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 5 · Mittwoch, 16. Dezember 2026',
    leadHeadline: 'Historischer Abschied am Sanam Luang: Thailand geleitet Königinmutter Sirikit zur letzten Ruhe',
    photoCount: 10,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 5',
        dateLine: 'Mittwoch, 16. Dezember 2026',
        leadHeadline: 'Historischer Abschied am Sanam Luang: Thailand geleitet Königinmutter Sirikit zur letzten Ruhe',
        rubricHeadlines: {
          ueberregional: [
            'Historischer Abschied am Sanam Luang: Thailand geleitet Königinmutter Sirikit zur letzten Ruhe',
            '450 Baht für den Eintritt ins Paradies: Kabinett macht die Einreisegebühr endgültig amtlich',
            'Elf Gebote fürs Smartphone: Verteidigungsministerium zieht Soldaten im Netz an die kurze Leine',
            'NACC macht ernst gegen „Big Joke“: Ermittlungen wegen mutmaßlicher Vermögensverschleierung',
            '„Fast Pass“ für drei Prozent Wachstum – und tödlicher E-Auto-Unfall auf der Phetkasem Road',
          ],
          bangkok: [
            'Rattanakosin im Ausnahmezustand: 16 Straßen gesperrt, 93 Blüten-Pavillons in der Metropole',
            'Kransturz an der Phahon Yothin Road: Drei Frauen auf Baustelle in Bang Khen verletzt',
            'Flammen-Schock auf dem Expressway: Luxus-Sportwagen geht in Rauch auf – zwei Verletzte',
            'Feinstaub-Gipfel über dem Chao Phraya: BMA setzt weiter auf Homeoffice und weniger Pendler',
            'Stille Einkaufstempel, offene Schranken: Wie Bangkok den besonderen Mittwoch begeht',
          ],
          pattaya: [
            'Sintflut zur Abendessenszeit: Seltenes Dezember-Gewitter setzt Pattaya unter Wasser',
            'Verfolgungsjagd bis zur Third Road: Zehn Biker stellen ausländischen Autofahrer nach Crash',
            'Fünf Milliarden Baht für die Region: TAT feiert Tomorrowland-Debüt und fixiert Termin 2027',
            'Sozial-Offensive an der Beach Road – und freie Fahrt auf dem Motorway M7 am Feiertag',
            'Riesen-Weihnachtsbären am Strand – und Ermittler klären schwere Kriminalfälle in Jomtien',
          ],
          'koh-samui': [
            'Halbmond-Fieber und Weihnachts-Ansturm: Fähren und Flüge zu den Golfinseln am Limit',
            'Töne aus Kuala Lumpur: Malaysias Premier äußert Sicherheitsbedenken zu Süd-Inseln',
            'Vertrauen ins Tropengeschäft: Centara baut Hotel-Portfolio auf Koh Samui aus',
            'Nathon Pier, Kreuzfahrtterminal und Wasserversorgung: Samuis große Zukunftsbaustellen',
            'Strohmann-Firmen im Visier: Provinz Surat Thani zieht auf Samui und Phangan die Zügel an',
          ],
          'koh-chang': [
            'Über 90 Prozent Auslastung: Koh Chang, Koh Kood und Koh Mak steuern auf Rekord-Weihnachten zu',
            'Die geplante Brücke nach Koh Chang: Zwischen Fährstau-Frust und Sorge um das grüne Idyll',
            'Klare Entwarnung für Urlauber: Koh Chang und Koh Kood ruhig und im vollen Normalbetrieb',
            'Stille Würde unter Palmen: Tempel-Zeremonien und gedämpfte Abende am White Sand Beach',
            'Ranger im Einsatz: Korallenschutz und strengere Bootsregeln rund um Koh Rang',
          ],
          phuket: [
            'Stiller Abschied am Wat Chalong – und Flughafen Phuket rüstet sich für 628.000 Passagiere',
            'Mietroller im Meer von Patong: Video von drei Touristen sorgt für Kopfschütteln und Polizei-Appell',
            '200-Millionen-Baht-Betrug: Polizei fasst gesuchte Geschäftsfrau im Luxushotel in Cherng Talay',
            'Justizprüfung in Chalong, Yacht-Todesfall und Badeunglück vor den Similan-Inseln',
            'Hunderte künstliche Riffe für die Andamanensee – und neue Impulse für Phuket und Indonesien',
          ],
          'chiang-mai': [
            '650 Angehörige aus sieben Bergvölkern erweisen der „Mutter des Landes“ in Chiang Mai die letzte Ehre',
            'Vergiftete Flüsse aus Myanmar: Abgeordneter fordert Kläranlagen über Mekong-Sonderfonds',
            'Razzia in Hai Ya: Polizei zerschlägt Drei-Millionen-Baht-Strohmann-Netzwerk',
            'Rückführung über Chiang Rai: 27 Thais aus Scam-Zentren in Laos befreit',
            '14 Grad am Morgen, Nebel über dem Doi Inthanon: Chiang Mai holt die Strickjacken raus',
          ],
          isaan: [
            '900 Jahre alter Khmer-Schatz entdeckt: Archäologen bergen Baphuon-Skulptur am Ku Prasat Hin Sai',
            'Horticultural Expo 2026: Zusätzliches Budget für Schatten, Shuttlebusse und AIPH-Standards',
            'Nach dem tödlichen Bus-Crash von Khon Kaen: Schärfere Bremsen-Checks auf der Mittraphap Road',
            'Trockene Winterbrise, steigender Staub: Gesundheitsministerium warnt im oberen Isaan vor PM2.5',
            'Trauerpavillons am Thung Si Mueang – und eindringliche Warnung nach Job-Falle in Buriram',
          ],
        },
      },
      th: {
        issueLabel: 'ฉบับที่ 5',
        dateLine: 'วันพุธที่ 16 ธันวาคม 2569',
        leadHeadline: 'ประวัติศาสตร์ ณ ท้องสนามหลวง: พสกนิกรทั่วไทยน้อมส่งเสด็จสมเด็จพระบรมราชชนนีพันปีหลวงสู่สวรรคาลัย',
      },
      en: {
        issueLabel: 'Issue No. 5',
        dateLine: 'Wednesday, 16 December 2026',
        leadHeadline: 'Historic Farewell at Sanam Luang: Thailand Bids Final Tribute to Queen Mother Sirikit',
      },
      ru: {
        issueLabel: 'Выпуск № 5',
        dateLine: 'Среда, 16 декабря 2026 г.',
        leadHeadline: 'Историческое прощание на Санам Луанг: Таиланд провожает в последний путь Королеву-мать Сирикит',
      },
      zh: {
        issueLabel: '第 5 期',
        dateLine: '2026年12月16日 星期三',
        leadHeadline: '皇家田广场历史性送别：泰国全国肃穆悼念诗丽吉王太后陛下',
      },
      fr: {
        issueLabel: 'Édition n° 5',
        dateLine: 'Mercredi 16 décembre 2026',
        leadHeadline: 'Adieu historique à Sanam Luang : la Thaïlande accompagne la Reine Mère Sirikit vers son dernier repos',
      },
      es: {
        issueLabel: 'Edición n.º 5',
        dateLine: 'Miércoles, 16 de diciembre de 2026',
        leadHeadline: 'Histórico adiós en Sanam Luang: Tailandia acompaña a la Reina Madre Sirikit hasta su última morada',
      },
    },
  },
];

export function formatLocalizedIssueNumber(issueNumber: number, lang: LangCode): string {
  switch (lang) {
    case 'th':
      return `ฉบับที่ ${issueNumber}`;
    case 'en':
      return `Issue No. ${issueNumber}`;
    case 'ru':
      return `Выпуск № ${issueNumber}`;
    case 'zh':
      return `第 ${issueNumber} 期`;
    case 'fr':
      return `Édition n° ${issueNumber}`;
    case 'es':
      return `Edición n.º ${issueNumber}`;
    case 'it':
      return `Edizione n. ${issueNumber}`;
    case 'de':
    default:
      return `Ausgabe Nr. ${issueNumber}`;
  }
}

export function getLocalizedIssueSummary(
  issue: PublishedIssueEntry,
  lang: LangCode
): LocalizedIssueSummary {
  const fromIssue = issue.localized?.[lang];
  const fallbackMatch = PUBLISHED_ISSUES_FALLBACK.find((f) => f.slug === issue.slug);
  const fromFallback = fallbackMatch?.localized?.[lang];
  const fallbackDeRubrics = fallbackMatch?.localized?.de?.rubricHeadlines;

  if (fromIssue) {
    return {
      ...fromIssue,
      rubricHeadlines: fromIssue.rubricHeadlines ?? fromFallback?.rubricHeadlines ?? fallbackDeRubrics,
    };
  }

  if (fromFallback) {
    return {
      ...fromFallback,
      rubricHeadlines: fromFallback.rubricHeadlines ?? fallbackDeRubrics,
    };
  }

  return {
    issueLabel: formatLocalizedIssueNumber(issue.issueNumber, lang),
    dateLine: issue.dateLine,
    leadHeadline: issue.leadHeadline,
    rubricHeadlines: issue.localized?.de?.rubricHeadlines ?? fallbackDeRubrics,
  };
}

/**
 * Pure search & filter engine for archived issues across date, rubric, and free-text query.
 * Supports multi-word AND search across issue metadata, dates, rubric titles, and per-rubric headlines.
 */
export function filterPublishedIssues(
  issues: PublishedIssueEntry[],
  lang: LangCode,
  criteria: ArchiveFilterCriteria = {}
): FilteredArchiveMatch[] {
  const rawQuery = (criteria.query ?? '').trim().toLowerCase();
  const tokens = rawQuery ? rawQuery.split(/\s+/).filter(Boolean) : [];
  const selectedIsoDate = (criteria.isoDate ?? '').trim();
  const selectedRubric = (criteria.rubric ?? '').trim() as RubricId | '';
  const rubricLabels = ARCHIVE_RUBRIC_LABELS[lang];
  const deRubricLabels = ARCHIVE_RUBRIC_LABELS.de;

  const matches: FilteredArchiveMatch[] = [];

  for (const issue of issues) {
    const summary = getLocalizedIssueSummary(issue, lang);
    const isoDate = getIssueIsoDate(issue);

    if (selectedIsoDate && isoDate !== selectedIsoDate) {
      continue;
    }

    const rubricMap = summary.rubricHeadlines ?? {};
    const targetRubrics: RubricId[] = selectedRubric ? [selectedRubric] : ARCHIVE_RUBRIC_IDS;

    const matchedArticles: ArchiveMatchedArticle[] = [];

    if (selectedRubric) {
      const headlines = rubricMap[selectedRubric] ?? [];
      if (tokens.length === 0) {
        for (const headline of headlines) {
          matchedArticles.push({ rubricId: selectedRubric, headline });
        }
      } else {
        const rubricNameLower = `${rubricLabels[selectedRubric]} ${deRubricLabels[selectedRubric]}`.toLowerCase();
        const metaCorpus = [
          summary.issueLabel,
          summary.dateLine,
          issue.dateLine,
          isoDate,
          formatIsoDateForDisplay(isoDate, lang),
          rubricNameLower,
        ]
          .join(' ')
          .toLowerCase();

        for (const headline of headlines) {
          const articleCorpus = `${headline.toLowerCase()} ${metaCorpus}`;
          if (tokens.every((t) => articleCorpus.includes(t))) {
            matchedArticles.push({ rubricId: selectedRubric, headline });
          }
        }

        if (matchedArticles.length === 0) {
          continue;
        }
      }
    } else if (tokens.length > 0) {
      const metaCorpus = [
        summary.issueLabel,
        summary.dateLine,
        issue.dateLine,
        isoDate,
        formatIsoDateForDisplay(isoDate, lang),
        summary.leadHeadline,
        issue.leadHeadline,
        `ausgabe ${issue.issueNumber}`,
      ]
        .join(' ')
        .toLowerCase();

      for (const rId of targetRubrics) {
        const headlines = rubricMap[rId] ?? [];
        const rName = `${rubricLabels[rId]} ${deRubricLabels[rId]}`.toLowerCase();
        for (const headline of headlines) {
          const articleCorpus = `${headline.toLowerCase()} ${rName}`;
          if (tokens.every((t) => articleCorpus.includes(t))) {
            matchedArticles.push({ rubricId: rId, headline });
          }
        }
      }

      const combinedCorpus = `${metaCorpus} ${targetRubrics
        .map((rId) => `${rubricLabels[rId]} ${(rubricMap[rId] ?? []).join(' ')}`)
        .join(' ')
        .toLowerCase()}`;

      if (matchedArticles.length === 0 && !tokens.every((t) => combinedCorpus.includes(t))) {
        continue;
      }
    }

    matches.push({
      issue,
      summary,
      isoDate,
      matchedArticles,
    });
  }

  return matches;
}

/**
 * Resolves the clean link URL to any published issue and language edition,
 * matching the hosting context:
 * - 'archive-issue': inside `ausgaben/ausgabe-N/thailand-aktuell-<lang>.html` (GitHub Pages root = `ausgaben/`)
 * - 'root-static': inside project-root `thailand-aktuell-<lang>.html`
 * - 'spa': inside the live React dev/preview app (`/`, `/en.html`, etc.)
 */
export function resolveIssueHref(
  issueSlug: string,
  targetLang: LangCode,
  context: ArchiveLinkContext,
  currentIssueSlug: string = CURRENT_ISSUE_SLUG,
  rubricHash?: RubricId | ''
): string {
  const safeSlug = encodeURIComponent(issueSlug);
  const filename = `thailand-aktuell-${targetLang}.html`;
  const hash = rubricHash ? `#${rubricHash}` : '';

  if (context === 'archive-issue') {
    if (issueSlug === currentIssueSlug) {
      return `${filename}${hash}`;
    }
    return `../${safeSlug}/${filename}${hash}`;
  }

  if (context === 'root-static') {
    if (issueSlug === currentIssueSlug) {
      return `${filename}${hash}`;
    }
    return `ausgaben/${safeSlug}/${filename}${hash}`;
  }

  // SPA context
  if (issueSlug === currentIssueSlug) {
    return `/${targetLang}.html${hash}`;
  }
  return `/ausgaben/${safeSlug}/${filename}${hash}`;
}

export function resolveArchiveOverviewHref(context: ArchiveLinkContext, lang?: LangCode): string {
  const query = lang ? `?lang=${encodeURIComponent(lang)}` : '';
  if (context === 'archive-issue') return `../archiv.html${query}`;
  if (context === 'root-static') return `ausgaben/archiv.html${query}`;
  return `/ausgaben/archiv.html${query}`;
}

export function resolveLatestIssueHref(
  latestSlug: string,
  targetLang: LangCode,
  context: ArchiveLinkContext | 'archive-overview'
): string {
  const safeSlug = encodeURIComponent(latestSlug);
  const filename = `thailand-aktuell-${targetLang}.html`;
  if (context === 'archive-issue') return `../${safeSlug}/${filename}`;
  if (context === 'archive-overview') return `${safeSlug}/${filename}`;
  if (context === 'root-static') return filename;
  return `/${targetLang}.html`;
}

export function isCurrentPublishedIssue(
  issue: Pick<PublishedIssueEntry, 'issueNumber' | 'slug'>,
  currentIssueNumber: number = CURRENT_ISSUE_NUMBER
): boolean {
  return issue.issueNumber === currentIssueNumber || issue.slug === CURRENT_ISSUE_SLUG;
}
