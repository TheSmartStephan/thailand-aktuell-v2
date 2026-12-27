import type { NewspaperEdition, RubricId, WeatherDay } from '../data/types';

export const FRONT_FORECAST_RUBRIC_IDS = ['bangkok', 'phuket', 'chiang-mai'] as const;

export type FrontForecastRubricId = (typeof FRONT_FORECAST_RUBRIC_IDS)[number];

const FRONT_CITY_INDEX_BY_RUBRIC: Record<FrontForecastRubricId, number> = {
  bangkok: 0,
  phuket: 3,
  'chiang-mai': 8,
};

export interface FrontPageCityForecast {
  rubricId: FrontForecastRubricId;
  cityName: string;
  regionName: string;
  days: WeatherDay[];
}

/**
 * Extracts the localized 3-day weather forecasts for Bangkok, Phuket, and Chiang Mai
 * from an edition's rubric weather data, paired with the crisp localized city names
 * from the front-page 12-region overview.
 */
export function extractFrontPageCityForecasts(
  edition: Pick<NewspaperEdition, 'frontWeatherCities' | 'rubrics'>
): FrontPageCityForecast[] {
  const byId = new Map<RubricId, (typeof edition.rubrics)[number]>();
  for (const rubric of edition.rubrics) {
    byId.set(rubric.id, rubric);
  }

  const results: FrontPageCityForecast[] = [];
  for (const rubricId of FRONT_FORECAST_RUBRIC_IDS) {
    const rubric = byId.get(rubricId);
    if (!rubric || rubric.weather.days.length === 0) continue;
    const frontCity = edition.frontWeatherCities[FRONT_CITY_INDEX_BY_RUBRIC[rubricId]];
    results.push({
      rubricId,
      cityName: frontCity?.city?.trim() || rubric.weather.regionName,
      regionName: rubric.weather.regionName,
      days: rubric.weather.days.slice(0, 3),
    });
  }
  return results;
}
