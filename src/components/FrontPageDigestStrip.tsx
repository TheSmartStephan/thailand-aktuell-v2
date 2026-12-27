import type { LangCode } from '../data/types';
import { FRONT_DIGEST_LABELS, type FrontPageDigestItem } from '../utils/frontPageDigest';

interface FrontPageDigestStripProps {
  activeLang: LangCode;
  items: FrontPageDigestItem[];
  onJumpToAnchor?: (anchorId: string) => void;
}

export function FrontPageDigestStrip({
  activeLang,
  items,
  onJumpToAnchor,
}: FrontPageDigestStripProps) {
  if (items.length === 0) return null;
  const copy = FRONT_DIGEST_LABELS[activeLang];

  return (
    <section
      aria-label={copy.heading}
      data-testid="front-page-digest"
      className="my-4 border-t-[2px] border-b border-[#161412] bg-[#F8F5EE] py-3"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-2 mb-2.5 border-b border-[#D6D0C4]">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#8B1E24]">
            {copy.kicker}
          </span>
          <span aria-hidden="true" className="text-[#ADA596] text-xs">
            ·
          </span>
          <h2 className="font-display text-sm sm:text-base font-bold text-[#161412]">
            {copy.heading}
          </h2>
        </div>
        <p className="font-serif text-xs italic text-[#5C554B] hidden sm:block">
          {copy.subtitle}
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-3 sm:gap-y-3 lg:gap-y-0 lg:divide-x lg:divide-[#D6D0C4]">
        {items.map((item) => (
          <li
            key={item.articleId}
            data-testid={`front-digest-item-${item.rank}`}
            className="min-w-0 lg:px-3.5 first:lg:pl-0 last:lg:pr-0 border-b border-[#E0D9CB] pb-2.5 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0 sm:pr-3"
          >
            <a
              href={`#${item.anchorId}`}
              onClick={(e) => {
                if (onJumpToAnchor) {
                  e.preventDefault();
                  onJumpToAnchor(item.anchorId);
                }
              }}
              aria-label={`${copy.jumpAriaPrefix}: ${item.headline}`}
              className="group block focus:outline-none"
            >
              <div className="flex items-baseline gap-1.5 font-mono text-[10px] text-[#6E665B] mb-1">
                <span className="font-bold text-[#8B1E24] tabular-nums">
                  0{item.rank}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate font-sans font-semibold uppercase tracking-[0.08em] text-[#524B42]">
                  {item.rubricTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span className="shrink-0 tabular-nums">
                  {item.readingMinutes} {copy.minShort}
                </span>
              </div>
              <p className="font-display text-[13.5px] font-bold leading-snug text-[#161412] group-hover:text-[#8B1E24] group-hover:underline underline-offset-2 line-clamp-3 transition-colors">
                {item.headline}
              </p>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
