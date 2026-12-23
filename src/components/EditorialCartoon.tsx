import { useState } from 'react';
import { CARTOON_IMAGE_PATH } from '../data/sharedMedia';
import type { EditionUI } from '../data/types';

interface EditorialCartoonProps {
  ui: EditionUI;
}

export function EditorialCartoon({ ui }: EditorialCartoonProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <figure
      data-testid="editorial-cartoon"
      className="h-full flex flex-col bg-[#EFECE3] border border-[#161412] p-4 sm:p-5 break-inside-avoid"
    >
      <div className="flex items-baseline justify-between gap-2 pb-2 mb-3 border-b border-[#CBC4B6]">
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B1E24]">
          {ui.cartoonHeading}
        </span>
        <span className="font-mono text-[10px] text-[#6E665B]">{ui.aiGeneratedCredit}</span>
      </div>

      <h3 className="font-display text-lg font-bold text-[#161412] leading-snug mb-3 text-balance">
        {ui.cartoonTitle}
      </h3>

      <div className="border border-[#161412] bg-[#F8F5EE] overflow-hidden my-auto">
        {!imgError ? (
          <img
            src={CARTOON_IMAGE_PATH}
            alt={`${ui.cartoonTitle} — ${ui.cartoonCaption}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-auto block"
          />
        ) : (
          <div className="w-full aspect-[4/3] flex flex-col items-center justify-center p-6 text-center bg-[#F4F0E6]">
            <p className="font-display italic text-base text-[#161412]">{ui.cartoonTitle}</p>
            <p className="font-serif text-xs text-[#524B42] mt-2">{ui.cartoonCaption}</p>
          </div>
        )}
      </div>

      <figcaption className="mt-3 pt-2.5 border-t border-[#D6D0C4] text-xs font-serif text-[#3A352E] leading-relaxed">
        <span className="italic">{ui.cartoonCaption}</span>{' '}
        <span className="text-[#6E665B] font-sans text-[11px] not-italic">
          ({ui.aiGeneratedCredit})
        </span>
      </figcaption>
    </figure>
  );
}
