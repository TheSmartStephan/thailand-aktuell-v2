import { ChevronDown, ChevronUp, Cloud, CloudLightning, CloudRain, Satellite, Sun, Wind } from 'lucide-react';
import type { EditionUI, LangCode, NewspaperEdition, RegionalWeather } from '../data/types';
import { COLLAPSIBLE_WIDGET_LABELS } from '../utils/collapsibleWidgets';
import type { FrontPageCityForecast } from '../utils/frontWeatherForecast';
import { SERVICE_DESK_TAB_LABELS } from '../utils/thailandBudgetCalculator';

function WeatherGlyph({
  conditionKey,
  className = 'w-4 h-4',
}: {
  conditionKey: 'sun' | 'partly-cloudy' | 'rain' | 'cool-clear' | 'storm';
  className?: string;
}) {
  switch (conditionKey) {
    case 'sun':
      return <Sun className={`${className} text-[#A15E14]`} aria-hidden="true" />;
    case 'partly-cloudy':
      return <Cloud className={`${className} text-[#524B42]`} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={`${className} text-[#294D6E]`} aria-hidden="true" />;
    case 'storm':
      return <CloudLightning className={`${className} text-[#8B1E24]`} aria-hidden="true" />;
    case 'cool-clear':
      return <Wind className={`${className} text-[#2D5E4C]`} aria-hidden="true" />;
  }
}

export function FrontPageCityForecastBand({
  forecasts,
  forecastLabel,
}: {
  forecasts: FrontPageCityForecast[];
  forecastLabel: string;
}) {
  if (forecasts.length === 0) return null;

  return (
    <div data-testid="front-weather-forecast-band" className="mb-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
        <div className="flex flex-wrap items-baseline gap-1.5">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B1E24]">
            {forecastLabel}
          </span>
          <span aria-hidden="true" className="text-[#9A9184]">
            ·
          </span>
          <span className="font-serif text-xs font-semibold text-[#3A352E]">
            {forecasts.map((item) => item.cityName).join(' · ')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D6D0C4] border border-[#D6D0C4]">
        {forecasts.map((item) => (
          <div
            key={item.rubricId}
            data-testid={`front-forecast-city-${item.rubricId}`}
            className="bg-[#F8F5EE] px-3 py-2.5 flex flex-col"
          >
            <div className="flex items-baseline justify-between gap-2 pb-1.5 mb-1.5 border-b border-[#D6D0C4]">
              <a
                href={`#${item.rubricId}`}
                className="font-serif font-bold text-xs text-[#161412] hover:text-[#8B1E24] hover:underline underline-offset-2 transition-colors"
              >
                {item.cityName}
              </a>
              <span className="font-serif text-[11px] text-[#6E665B] truncate">
                {item.regionName}
              </span>
            </div>

            <div className="divide-y divide-[#DDD7C9]">
              {item.days.map((day) => (
                <div
                  key={`${item.rubricId}-${day.dayLabel}`}
                  data-testid="front-forecast-day"
                  className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-x-2 py-1.5 first:pt-0 last:pb-0"
                >
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-[#161412] whitespace-nowrap">
                    {day.dayLabel}
                  </span>
                  <span className="flex items-center gap-1.5 min-w-0">
                    <WeatherGlyph conditionKey={day.conditionKey} className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[11px] text-[#524B42] truncate" title={day.conditionText}>
                      {day.conditionText}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-[#161412] whitespace-nowrap">
                    {day.highC}°
                    <span className="font-normal text-[#6E665B]">/{day.lowC}°C</span>
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-[#6E665B] whitespace-nowrap text-right min-w-[34px]">
                    ☂ {day.rainPct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FrontPageWeatherStrip({
  ui,
  cities,
  lang = 'de',
  onOpenWeatherStudio,
  isOpen = true,
  onToggleOpen,
}: {
  ui: EditionUI;
  cities: NewspaperEdition['frontWeatherCities'];
  lang?: LangCode;
  onOpenWeatherStudio?: () => void;
  isOpen?: boolean;
  onToggleOpen?: () => void;
}) {
  const studioCta = SERVICE_DESK_TAB_LABELS[lang].openWeatherStudioCta;
  const collapseCopy = COLLAPSIBLE_WIDGET_LABELS[lang];
  const highlightCities = cities.slice(0, 3);

  return (
    <section
      aria-label={ui.frontWeatherHeading}
      data-testid="front-weather-strip"
      data-widget-open={isOpen ? 'true' : 'false'}
      className="border-t border-b border-[#161412] bg-[#F2EFE7] py-3 px-3.5 sm:px-4 mb-0 break-inside-avoid"
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-2 ${
          isOpen ? 'pb-2 mb-2.5 border-b border-[#CBC4B6]' : ''
        }`}
      >
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
          <h2 className="font-display text-base font-bold text-[#161412] tracking-tight">
            {ui.frontWeatherHeading}
          </h2>
          <span className="font-mono text-[11px] text-[#5C554B]">{ui.frontWeatherSubheading}</span>
          {!isOpen && highlightCities.length > 0 && (
            <span
              data-testid="front-weather-collapsed-summary"
              className="font-mono text-[11px] text-[#3A352E] tabular-nums"
            >
              · {highlightCities.map((c) => `${c.city} ${c.highC}°/${c.lowC}°`).join(' · ')}
            </span>
          )}
        </div>
        <div className="no-print flex flex-wrap items-center gap-1.5 shrink-0">
          {onOpenWeatherStudio ? (
            <button
              type="button"
              onClick={onOpenWeatherStudio}
              data-testid="front-weather-studio-link"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#8B1E24]/50 bg-[#F8F5EE] hover:bg-[#8B1E24] hover:border-[#8B1E24] text-[#8B1E24] hover:text-[#F8F5EE] font-sans text-[11px] font-semibold transition-colors cursor-pointer"
            >
              <Satellite className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{studioCta}</span>
            </button>
          ) : (
            <a
              href="#servicebox"
              data-testid="front-weather-studio-link"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#8B1E24]/50 bg-[#F8F5EE] hover:bg-[#8B1E24] hover:border-[#8B1E24] text-[#8B1E24] hover:text-[#F8F5EE] font-sans text-[11px] font-semibold transition-colors"
            >
              <Satellite className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{studioCta}</span>
            </a>
          )}
          {onToggleOpen && (
            <button
              type="button"
              onClick={onToggleOpen}
              aria-expanded={isOpen}
              aria-controls="front-weather-grid"
              data-testid="front-weather-toggle"
              className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#CBC4B6] bg-[#F8F5EE] hover:border-[#161412] text-[#161412] font-sans text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>
                {isOpen
                  ? collapseCopy.collapseLabel
                  : `${collapseCopy.expandLabel} (${collapseCopy.weatherCitiesCountLabel(cities.length)})`}
              </span>
              {isOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-[#524B42]" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-[#8B1E24]" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
      {isOpen && (
        <div
          id="front-weather-grid"
          data-testid="front-weather-grid"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[#D6D0C4]"
        >
          {cities.map((c) => (
            <div
              key={c.city}
              data-testid="front-weather-city"
              className="flex flex-col justify-between bg-[#F2EFE7] px-2.5 py-2"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-serif font-bold text-xs text-[#161412] truncate">{c.city}</span>
                <WeatherGlyph conditionKey={c.conditionKey} className="w-3.5 h-3.5 shrink-0" />
              </div>
              <div className="font-mono text-xs font-semibold tabular-nums text-[#161412] mt-1">
                {c.highC}° <span className="text-[#6E665B] font-normal">/ {c.lowC}°C</span>
              </div>
              <p className="text-[11px] leading-tight text-[#524B42] mt-0.5">{c.conditionText}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function RubricWeatherBox({
  weather,
  forecastLabel,
}: {
  weather: RegionalWeather;
  forecastLabel: string;
}) {
  return (
    <aside
      aria-label={`${forecastLabel}: ${weather.regionName}`}
      className="bg-[#EFECE3] border border-[#CBC4B6] p-3.5 mb-5 break-inside-avoid"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="md:max-w-sm">
          <div className="flex items-baseline gap-2">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B1E24]">
              {forecastLabel}
            </span>
            <span aria-hidden="true" className="text-[#9A9184]">
              ·
            </span>
            <span className="font-serif font-bold text-sm text-[#161412]">{weather.regionName}</span>
          </div>
          <p className="font-serif text-xs text-[#464038] leading-relaxed mt-1">{weather.summary}</p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0 border-t md:border-t-0 md:border-l border-[#CBC4B6] pt-2.5 md:pt-0 md:pl-4">
          {weather.days.map((day) => (
            <div key={day.dayLabel} className="min-w-[88px]">
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[11px] font-semibold text-[#161412]">{day.dayLabel}</span>
                <WeatherGlyph conditionKey={day.conditionKey} className="w-3.5 h-3.5 shrink-0" />
              </div>
              <div className="font-mono text-xs font-bold tabular-nums text-[#161412] mt-0.5">
                {day.highC}° / <span className="font-normal text-[#5C554B]">{day.lowC}°C</span>
              </div>
              <div className="text-[11px] text-[#524B42] leading-tight mt-0.5">{day.conditionText}</div>
              <div className="font-mono text-[10px] text-[#6E665B] tabular-nums mt-0.5">
                ☂ {day.rainPct} %
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
