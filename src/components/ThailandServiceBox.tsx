import { Calendar, FileCheck2, PhoneCall } from 'lucide-react';
import { THAILAND_SERVICE_BOX } from '../data/editorialExtras';
import type { LangCode } from '../data/types';

interface ThailandServiceBoxProps {
  activeLang: LangCode;
}

export function ThailandServiceBox({ activeLang }: ThailandServiceBoxProps) {
  const data = THAILAND_SERVICE_BOX[activeLang];

  return (
    <section
      id="servicebox"
      aria-labelledby="servicebox-heading"
      data-testid="thailand-service-box"
      className="my-10 border-t-[3px] border-b border-[#161412] bg-[#EFECE3]/70 p-5 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#CBC4B6]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B1E24] font-semibold">
            {data.kicker}
          </p>
          <h2 id="servicebox-heading" className="font-display text-xl sm:text-2xl font-bold text-[#161412] mt-0.5">
            {data.heading}
          </h2>
        </div>
        <p className="font-serif text-xs sm:text-sm text-[#524B42] max-w-md sm:text-right">
          {data.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 md:divide-x md:divide-[#CBC4B6]">
        {/* Column 1: Holidays */}
        <div className="md:pr-5">
          <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#161412] mb-3">
            <Calendar className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <span>{data.holidaysTitle}</span>
          </h3>
          <ul className="space-y-2.5">
            {data.holidays.map((item) => (
              <li key={item.label} className="border-b border-[#DDD7C9] pb-2 last:border-b-0 last:pb-0">
                <p className="font-sans text-xs font-semibold text-[#161412]">{item.label}</p>
                <p className="font-serif text-xs text-[#464038] mt-0.5 leading-snug">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Visa & Entry */}
        <div className="md:px-5">
          <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#161412] mb-3">
            <FileCheck2 className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <span>{data.visaTitle}</span>
          </h3>
          <ul className="space-y-2.5">
            {data.visa.map((item) => (
              <li key={item.label} className="border-b border-[#DDD7C9] pb-2 last:border-b-0 last:pb-0">
                <p className="font-sans text-xs font-semibold text-[#161412]">{item.label}</p>
                <p className="font-serif text-xs text-[#464038] mt-0.5 leading-snug">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Emergency & Embassies */}
        <div className="md:pl-5">
          <h3 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#161412] mb-3">
            <PhoneCall className="w-3.5 h-3.5 text-[#8B1E24] shrink-0" aria-hidden="true" />
            <span>{data.emergencyTitle}</span>
          </h3>
          <ul className="space-y-2.5">
            {data.emergency.map((item) => (
              <li key={item.label} className="border-b border-[#DDD7C9] pb-2 last:border-b-0 last:pb-0">
                <p className="font-sans text-xs font-semibold text-[#161412]">{item.label}</p>
                {item.tel ? (
                  <a
                    href={`tel:${item.tel}`}
                    className="inline-block font-mono text-xs font-semibold text-[#8B1E24] hover:underline mt-0.5"
                  >
                    {item.detail}
                  </a>
                ) : (
                  <p className="font-mono text-xs text-[#464038] mt-0.5">{item.detail}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
