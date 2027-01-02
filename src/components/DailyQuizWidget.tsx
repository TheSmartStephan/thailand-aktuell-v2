import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { DAILY_QUIZ_DATA } from '../data/editorialExtras';
import { CURRENT_ISSUE_SLUG } from '../data/sharedMedia';
import type { LangCode, NewspaperEdition } from '../data/types';
import { getArticleSeo } from '../utils/articleSeo';
import { COLLAPSIBLE_WIDGET_LABELS } from '../utils/collapsibleWidgets';
import {
  gradeQuizAnswers,
  loadQuizAnswers,
  saveQuizAnswers,
  type QuizAnswerMap,
} from '../utils/editorialExtrasLogic';

interface DailyQuizWidgetProps {
  activeLang: LangCode;
  edition: NewspaperEdition;
  onJumpToAnchor: (anchorId: string) => void;
  isOpen?: boolean;
  onToggleOpen?: () => void;
}

export function DailyQuizWidget({
  activeLang,
  edition,
  onJumpToAnchor,
  isOpen = false,
  onToggleOpen,
}: DailyQuizWidgetProps) {
  const quiz = DAILY_QUIZ_DATA[activeLang];
  const collapseCopy = COLLAPSIBLE_WIDGET_LABELS[activeLang];
  const [answers, setAnswers] = useState<QuizAnswerMap>(() => loadQuizAnswers(CURRENT_ISSUE_SLUG));
  const [localOpen, setLocalOpen] = useState(isOpen);
  const effectiveOpen = onToggleOpen ? isOpen : localOpen;
  const handleToggle = onToggleOpen ?? (() => setLocalOpen((prev) => !prev));

  const articleAnchorById = useMemo(() => {
    const map = new Map<string, string>();
    for (const rubric of edition.rubrics) {
      for (const article of rubric.articles) {
        map.set(article.id, getArticleSeo(article, rubric.title, activeLang).anchorId);
      }
    }
    return map;
  }, [edition, activeLang]);

  const summary = useMemo(
    () => gradeQuizAnswers(quiz.questions, answers),
    [quiz.questions, answers]
  );

  function handleSelectOption(questionId: string, optionIndex: number) {
    setAnswers((prev) => {
      if (typeof prev[questionId] === 'number') return prev;
      return saveQuizAnswers(CURRENT_ISSUE_SLUG, { ...prev, [questionId]: optionIndex });
    });
  }

  function handleReset() {
    setAnswers(saveQuizAnswers(CURRENT_ISSUE_SLUG, {}));
  }

  const verdictMessage =
    summary.correct === summary.total
      ? quiz.perfectMessage
      : summary.correct >= 3
        ? quiz.goodMessage
        : quiz.keepReadingMessage;

  return (
    <section
      id="tages-quiz"
      aria-labelledby="daily-quiz-heading"
      data-testid="daily-quiz-section"
      data-widget-open={effectiveOpen ? 'true' : 'false'}
      className="no-print my-8 border-t-[3px] border-b border-[#161412] bg-[#F4F1E9] p-4 sm:p-5"
    >
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          effectiveOpen ? 'pb-4 border-b border-[#CBC4B6]' : ''
        }`}
      >
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B1E24] font-semibold flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{quiz.kicker}</span>
          </p>
          <h2 id="daily-quiz-heading" className="font-display text-xl sm:text-2xl font-bold text-[#161412] mt-0.5">
            {quiz.heading}
          </h2>
          <p className="font-serif text-xs sm:text-sm text-[#524B42] mt-0.5">
            {effectiveOpen
              ? quiz.subtitle
              : collapseCopy.quizSummaryLabel(summary.correct, summary.answered, summary.total)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            data-testid="daily-quiz-score"
            className="border border-[#CBC4B6] bg-[#F8F5EE] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#161412] tabular-nums"
          >
            {quiz.scoreLabel}: {summary.correct}/{summary.total} · {summary.answered}/{summary.total}{' '}
            {quiz.answeredLabel}
          </div>
          {effectiveOpen && summary.answered > 0 && (
            <button
              type="button"
              onClick={handleReset}
              data-testid="daily-quiz-reset"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#9A9184] bg-[#F8F5EE] hover:bg-white text-xs font-sans font-semibold text-[#161412] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{quiz.resetButton}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={effectiveOpen}
            aria-controls="daily-quiz-body"
            data-testid="daily-quiz-toggle"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#161412] bg-[#F8F5EE] hover:bg-[#161412] text-[#161412] hover:text-[#F8F5EE] font-sans text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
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
        <div
          id="daily-quiz-body"
          data-testid="daily-quiz-body"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-5"
        >
        {quiz.questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = typeof picked === 'number';
          const isCorrect = isAnswered && picked === q.correctIndex;
          const anchorId = articleAnchorById.get(q.articleId);

          return (
            <article
              key={q.id}
              data-testid={`quiz-question-${q.id}`}
              className="border border-[#CBC4B6] bg-[#F8F5EE] p-4 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E665B] mb-1">
                  0{qIdx + 1} / 0{quiz.questions.length}
                </p>
                <h3 className="font-serif text-sm font-semibold text-[#161412] leading-snug mb-3">
                  {q.prompt}
                </h3>

                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => {
                    const chosen = picked === optIdx;
                    const rightOpt = optIdx === q.correctIndex;
                    let cls =
                      'border-[#CBC4B6] bg-[#F4F1E9] text-[#161412] hover:bg-[#EFECE3] hover:border-[#161412]';
                    if (isAnswered) {
                      if (rightOpt) {
                        cls = 'border-[#185A37] bg-[#E7F3EC] text-[#123E26] font-semibold';
                      } else if (chosen) {
                        cls = 'border-[#8B1E24] bg-[#F7E6E7] text-[#6E161B] font-semibold';
                      } else {
                        cls = 'border-[#DDD7C9] bg-[#F4F1E9] text-[#6E665B] opacity-75';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        data-testid={`quiz-option-${q.id}-${optIdx}`}
                        className={`w-full text-left px-3 py-2 border text-xs font-sans transition-colors flex items-center justify-between gap-2 ${cls} ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span>{opt}</span>
                        {isAnswered && rightOpt && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#185A37] shrink-0" aria-hidden="true" />
                        )}
                        {isAnswered && chosen && !rightOpt && (
                          <XCircle className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isAnswered && (
                <div
                  data-testid={`quiz-feedback-${q.id}`}
                  className="mt-3 pt-2.5 border-t border-[#DDD7C9] text-xs font-serif text-[#464038]"
                >
                  <p className="font-sans font-bold text-[#161412] mb-0.5">
                    {isCorrect ? quiz.correctFeedback : quiz.wrongFeedback}
                  </p>
                  <p className="leading-snug">{q.explanation}</p>
                  {anchorId && (
                    <button
                      type="button"
                      onClick={() => onJumpToAnchor(anchorId)}
                      className="mt-1.5 inline-flex items-center gap-1 font-sans text-[11px] font-semibold text-[#8B1E24] hover:underline cursor-pointer"
                    >
                      <span>{quiz.jumpToArticleLabel}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}

        {summary.completed && (
          <div
            data-testid="daily-quiz-summary"
            className="border-2 border-[#161412] bg-[#161412] text-[#F8F5EE] p-5 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#CBC4B6]">
                {quiz.scoreLabel}
              </p>
              <p className="font-display text-3xl font-black mt-1">
                {summary.correct} / {summary.total}
              </p>
              <p className="font-serif text-sm text-[#EFECE3] mt-2 leading-relaxed">{verdictMessage}</p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#8B1E24] hover:bg-[#6E161B] text-[#F8F5EE] font-sans text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{quiz.resetButton}</span>
            </button>
          </div>
        )}
        </div>
      )}
    </section>
  );
}
