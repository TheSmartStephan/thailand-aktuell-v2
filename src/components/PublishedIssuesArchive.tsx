import { useMemo, useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Filter, RotateCcw, Search } from 'lucide-react';
import {
  ARCHIVE_LABELS,
  ARCHIVE_RUBRIC_IDS,
  ARCHIVE_RUBRIC_LABELS,
  filterPublishedIssues,
  formatIsoDateForDisplay,
  getIssueIsoDate,
  isCurrentPublishedIssue,
  resolveArchiveOverviewHref,
  resolveIssueHref,
  type PublishedIssueEntry,
} from '../data/archiveCatalog';
import { CURRENT_ISSUE_NUMBER, CURRENT_ISSUE_SLUG } from '../data/sharedMedia';
import { LANGUAGES, type LangCode, type RubricId } from '../data/types';
import { COLLAPSIBLE_WIDGET_LABELS } from '../utils/collapsibleWidgets';
import { FlagIcon } from './FlagIcon';

interface PublishedIssuesArchiveProps {
  activeLang: LangCode;
  issues: PublishedIssueEntry[];
  isOpen?: boolean;
  onToggleOpen?: () => void;
}

export function PublishedIssuesArchive({
  activeLang,
  issues,
  isOpen = false,
  onToggleOpen,
}: PublishedIssuesArchiveProps) {
  const [query, setQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedRubric, setSelectedRubric] = useState<RubricId | ''>('');
  const [localOpen, setLocalOpen] = useState(isOpen);

  const effectiveOpen = onToggleOpen ? isOpen : localOpen;
  const handleToggle = onToggleOpen ?? (() => setLocalOpen((prev) => !prev));

  const labels = ARCHIVE_LABELS[activeLang];
  const rubricLabels = ARCHIVE_RUBRIC_LABELS[activeLang];
  const collapseCopy = COLLAPSIBLE_WIDGET_LABELS[activeLang];

  const availableDates = useMemo(() => {
    return Array.from(new Set(issues.map((issue) => getIssueIsoDate(issue)).filter(Boolean))).sort((a, b) =>
      b.localeCompare(a)
    );
  }, [issues]);

  const filteredMatches = useMemo(() => {
    return filterPublishedIssues(issues, activeLang, {
      query,
      isoDate: selectedDate,
      rubric: selectedRubric,
    });
  }, [issues, activeLang, query, selectedDate, selectedRubric]);

  if (issues.length === 0) return null;

  const hasActiveFilter = Boolean(query.trim() || selectedDate || selectedRubric);

  function handleReset() {
    setQuery('');
    setSelectedDate('');
    setSelectedRubric('');
  }

  return (
    <section
      id="archiv"
      aria-labelledby="archiv-heading"
      data-widget-open={effectiveOpen ? 'true' : 'false'}
      className="mt-10 pt-5 border-t-[3px] border-[#161412] break-inside-avoid"
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-3 ${
          effectiveOpen ? 'pb-3 mb-4 border-b border-[#161412]' : 'pb-4 border-b border-[#CBC4B6]'
        }`}
      >
        <div>
          <h2 id="archiv-heading" className="font-display text-2xl sm:text-[26px] font-bold text-[#161412] leading-tight">
            {labels.heading}
          </h2>
          <p className="font-serif italic text-xs sm:text-[13px] text-[#524B42] mt-1">
            {effectiveOpen ? labels.subheading : collapseCopy.archiveSummaryLabel(issues.length)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span
            data-testid="archive-filtered-count"
            className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#524B42]"
          >
            {labels.filteredCountLabel(filteredMatches.length, issues.length)}
          </span>
          <a
            href={resolveArchiveOverviewHref('spa', activeLang)}
            className="no-print font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#8B1E24] hover:text-[#161412] underline underline-offset-4 transition-colors"
          >
            {labels.allArchiveLink} →
          </a>
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={effectiveOpen}
            aria-controls="archiv-body"
            data-testid="archive-toggle"
            className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#161412] bg-[#F8F5EE] hover:bg-[#161412] text-[#161412] hover:text-[#F8F5EE] font-sans text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
          >
            <span>{effectiveOpen ? collapseCopy.collapseLabel : collapseCopy.expandLabel}</span>
            {effectiveOpen ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {effectiveOpen && (
        <div id="archiv-body" data-testid="archive-body">
          {/* Editorial Search & Date/Rubric Filter Bar */}
          <div
            role="search"
            aria-label={labels.searchLabel}
            className="no-print mb-4 p-3.5 sm:p-4 bg-[#EFECE3] border border-[#CBC4B6] border-t-2 border-t-[#161412]"
          >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto] gap-3 items-end">
          <div>
            <label
              htmlFor="spa-archive-search"
              className="flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.11em] text-[#524B42] mb-1"
            >
              <Search className="w-3 h-3 text-[#8B1E24]" aria-hidden="true" />
              {labels.searchLabel}
            </label>
            <input
              id="spa-archive-search"
              data-testid="archive-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              className="w-full px-3 py-2 text-xs sm:text-[13px] font-sans bg-[#F8F5EE] border border-[#9A9184] text-[#161412] placeholder:text-[#7A7266] focus:outline-none focus:border-[#8B1E24]"
            />
          </div>

          <div>
            <label
              htmlFor="spa-archive-date"
              className="flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.11em] text-[#524B42] mb-1"
            >
              <Calendar className="w-3 h-3 text-[#8B1E24]" aria-hidden="true" />
              {labels.dateFilterLabel}
            </label>
            <select
              id="spa-archive-date"
              data-testid="archive-date-select"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-[13px] font-sans bg-[#F8F5EE] border border-[#9A9184] text-[#161412] focus:outline-none focus:border-[#8B1E24]"
            >
              <option value="">{labels.allDatesOption}</option>
              {availableDates.map((iso) => (
                <option key={iso} value={iso}>
                  {formatIsoDateForDisplay(iso, activeLang)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="spa-archive-rubric"
              className="flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.11em] text-[#524B42] mb-1"
            >
              <Filter className="w-3 h-3 text-[#8B1E24]" aria-hidden="true" />
              {labels.rubricFilterLabel}
            </label>
            <select
              id="spa-archive-rubric"
              data-testid="archive-rubric-select"
              value={selectedRubric}
              onChange={(e) => setSelectedRubric(e.target.value as RubricId | '')}
              className="w-full px-3 py-2 text-xs sm:text-[13px] font-sans bg-[#F8F5EE] border border-[#9A9184] text-[#161412] focus:outline-none focus:border-[#8B1E24]"
            >
              <option value="">{labels.allRubricsOption}</option>
              {ARCHIVE_RUBRIC_IDS.map((rubricId) => (
                <option key={rubricId} value={rubricId}>
                  {rubricLabels[rubricId]}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              data-testid="archive-reset-btn"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-sans font-semibold text-[#161412] bg-[#F8F5EE] border border-[#161412] hover:bg-[#161412] hover:text-[#F8F5EE] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {labels.resetFiltersLabel}
            </button>
          )}
        </div>
      </div>

      {filteredMatches.length === 0 ? (
        <div
          data-testid="archive-empty-state"
          className="px-6 py-8 text-center border border-[#CBC4B6] bg-[#EFECE3]/70"
        >
          <h3 className="font-display text-lg font-bold text-[#161412] mb-1">{labels.noResultsHeading}</h3>
          <p className="font-serif text-sm text-[#524B42] mb-4">{labels.noResultsBody}</p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-sans font-semibold text-[#F8F5EE] bg-[#161412] hover:bg-[#8B1E24] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            {labels.resetFiltersLabel}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#CBC4B6] border border-[#CBC4B6] bg-[#EFECE3]/60">
          {filteredMatches.map(({ issue, summary, matchedArticles }) => {
            const isCurrent = isCurrentPublishedIssue(issue, CURRENT_ISSUE_NUMBER);
            const availableLangs = LANGUAGES.filter((l) => issue.languages.includes(l.code));
            const primaryLang: LangCode = issue.languages.includes(activeLang)
              ? activeLang
              : (availableLangs[0]?.code ?? 'de');
            const primaryHref = resolveIssueHref(
              issue.slug,
              primaryLang,
              'spa',
              CURRENT_ISSUE_SLUG,
              selectedRubric
            );

            return (
              <article
                key={issue.slug}
                data-testid={`archive-issue-${issue.slug}`}
                className="px-4 sm:px-6 py-4 sm:py-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8B1E24]">
                      {summary.issueLabel}
                    </span>
                    <span className="text-[#ADA596]" aria-hidden="true">·</span>
                    <span className="font-mono text-xs text-[#524B42]">
                      {summary.dateLine}
                    </span>
                  </div>
                  {isCurrent && (
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-[#F8F5EE] bg-[#8B1E24] px-2 py-0.5">
                      {labels.currentBadge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-[#161412] mb-3">
                  <a
                    href={primaryHref}
                    className="hover:text-[#8B1E24] hover:underline underline-offset-4 transition-colors"
                  >
                    {summary.leadHeadline}
                  </a>
                </h3>

                {matchedArticles.length > 0 && (
                  <div
                    data-testid={`archive-matches-${issue.slug}`}
                    className="mb-3.5 px-3.5 py-2.5 bg-[#F8F5EE] border-l-[3px] border-[#8B1E24]"
                  >
                    <div className="font-sans text-[10px] font-bold uppercase tracking-[0.1em] text-[#8B1E24] mb-1.5">
                      {selectedRubric
                        ? labels.rubricArticlesHeading(rubricLabels[selectedRubric])
                        : labels.matchingArticlesHeading}
                    </div>
                    <ul className="space-y-1">
                      {matchedArticles.slice(0, 6).map((match, idx) => (
                        <li key={`${match.rubricId}-${idx}`} className="font-serif text-[13px] leading-snug text-[#161412]">
                          {!selectedRubric && (
                            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.06em] text-[#524B42] mr-1.5">
                              [{rubricLabels[match.rubricId]}]
                            </span>
                          )}
                          <a
                            href={resolveIssueHref(
                              issue.slug,
                              primaryLang,
                              'spa',
                              CURRENT_ISSUE_SLUG,
                              match.rubricId
                            )}
                            className="hover:text-[#8B1E24] hover:underline underline-offset-2"
                          >
                            {match.headline}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="no-print flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6E665B] mr-1">
                    {labels.languagesLabel}:
                  </span>
                  {availableLangs.map((lang) => {
                    const isActiveLang = lang.code === activeLang;
                    const href = resolveIssueHref(
                      issue.slug,
                      lang.code,
                      'spa',
                      CURRENT_ISSUE_SLUG,
                      selectedRubric
                    );
                    return (
                      <a
                        key={lang.code}
                        href={href}
                        hrefLang={lang.htmlLang}
                        aria-current={isCurrent && isActiveLang ? 'page' : undefined}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-sans border transition-colors ${
                          isActiveLang
                            ? 'border-[#8B1E24] bg-[#F8F5EE] text-[#161412] font-bold shadow-[inset_0_-2px_0_#8B1E24]'
                            : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:bg-[#161412] hover:text-[#F8F5EE]'
                        }`}
                      >
                        <FlagIcon code={lang.code} className="w-4 h-2.5 shrink-0" />
                        <span>{lang.nativeLabel}</span>
                      </a>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      )}
        </div>
      )}
    </section>
  );
}
