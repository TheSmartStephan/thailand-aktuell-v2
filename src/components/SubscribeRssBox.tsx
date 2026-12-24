import { useState } from 'react';
import { Check, Copy, Mail, Rss, Smartphone } from 'lucide-react';
import { SUBSCRIBE_RSS_COPY } from '../data/editorialExtras';
import { PWA_INSTALL_WIZARD_DATA, PWA_OPEN_WIZARD_EVENT } from '../data/pwaInstallGuide';
import { LANGUAGES, type LangCode } from '../data/types';
import { buildRssFeedPublicUrl, buildSubscribeMailtoUrl } from '../utils/editorialExtrasLogic';

interface SubscribeRssBoxProps {
  activeLang: LangCode;
}

export function SubscribeRssBox({ activeLang }: SubscribeRssBoxProps) {
  const copy = SUBSCRIBE_RSS_COPY[activeLang];
  const wizardCopy = PWA_INSTALL_WIZARD_DATA[activeLang];
  const [copied, setCopied] = useState(false);

  const currentRssPublicUrl = buildRssFeedPublicUrl(activeLang);
  const currentRssHref = `/ausgaben/feed-${activeLang}.xml`;
  const mailtoHref = buildSubscribeMailtoUrl(activeLang);

  async function handleCopyRss() {
    try {
      await navigator.clipboard.writeText(currentRssPublicUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  }

  return (
    <section
      id="abo-rss"
      aria-labelledby="subscribe-rss-heading"
      data-testid="subscribe-rss-box"
      className="no-print my-10 border-2 border-[#161412] bg-[#F8F5EE] p-5 sm:p-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B1E24] font-semibold flex items-center gap-1.5">
            <Rss className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.kicker}</span>
          </p>
          <h2 id="subscribe-rss-heading" className="font-display text-xl sm:text-2xl font-bold text-[#161412] mt-1">
            {copy.heading}
          </h2>
          <p className="font-serif text-sm text-[#464038] mt-1.5 leading-relaxed">{copy.body}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={currentRssHref}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#161412] text-[#F8F5EE] hover:bg-[#8B1E24] font-sans text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Rss className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.rssButtonLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => void handleCopyRss()}
            data-testid="copy-rss-url-button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#161412] bg-[#EFECE3] hover:bg-white text-[#161412] font-sans text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#185A37]" aria-hidden="true" />
                <span>{copy.copiedRssLabel}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.copyRssLabel}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent(PWA_OPEN_WIZARD_EVENT))}
            data-testid="subscribe-open-pwa-guide"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#161412] bg-[#F8F5EE] hover:bg-[#EFECE3] text-[#161412] font-sans text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
            <span>{wizardCopy.subscribeBoxButtonLabel}</span>
          </button>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#8B1E24] text-[#8B1E24] hover:bg-[#8B1E24] hover:text-[#F8F5EE] font-sans text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.emailButtonLabel}</span>
          </a>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#D6D0C4] flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans text-[#524B42]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono uppercase tracking-[0.12em] text-[#6E665B]">{copy.allFeedsLabel}:</span>
          {LANGUAGES.map((lang) => (
            <a
              key={lang.code}
              href={`/ausgaben/feed-${lang.code}.xml`}
              className={`px-1.5 py-0.5 border transition-colors ${
                lang.code === activeLang
                  ? 'border-[#8B1E24] bg-[#EFECE3] text-[#161412] font-semibold'
                  : 'border-[#CBC4B6] hover:border-[#161412] text-[#464038]'
              }`}
            >
              {lang.code.toUpperCase()}
            </a>
          ))}
        </div>
        <span className="font-mono text-[10px] text-[#6E665B]">{copy.privacyNote}</span>
      </div>
    </section>
  );
}
