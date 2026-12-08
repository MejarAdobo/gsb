import { updateWeatherData } from "@gsb/db-services/weatherData/mutations";
import { getAllWeatherData } from "@gsb/db-services/weatherData/queries";
import { fetchAPI } from "../fetch/fetchApi";
import { parseAPI } from "../parse/parseApi";
import { logger } from "../utils/logger";

import type { WeatherData } from "@gsb/db/schema/weatherData";

export const getWeatherData = async () => {
  try {
    const allWeatherData: WeatherData[] = await getAllWeatherData();
    await Promise.allSettled(
      allWeatherData.map(async (weatherData: WeatherData) => {
        const apiData = await fetchAPI(weatherData.id);
        const { metricData } = parseAPI(apiData.pws, apiData.observation);
        await updateWeatherData(
          weatherData.id,
          metricData.temp,
          metricData.humidity,
          metricData.heatIndex,
          metricData.dewPoint,
          metricData.windSpeed,
          metricData.windChill,
          metricData.windGust,
          metricData.windDir,
          metricData.pressure,
          metricData.precipRate,
          metricData.precipAccum,
          metricData.uv,
        ).catch((error) => {
          logger.error(
            `Failed to update weather data for station ${weatherData.id}: ${error.message}`,
          );
        });
        logger.info(
          `Updated weather data for station ${weatherData.id}, { temp: ${metricData.temp}c, humidity: ${metricData.humidity}%, heatIndex: ${metricData.heatIndex}, dewPoint: ${metricData.dewPoint}, windSpeed: ${metricData.windSpeed}, windChill: ${metricData.windChill}, windGust: ${metricData.windGust}, windDir: ${metricData.windDir}, pressure: ${metricData.pressure}, precipRate: ${metricData.precipRate}, precipAccum: ${metricData.precipAccum}, uv: ${metricData.uv} }`,
        );
      }),
    );
  } catch (error) {
    throw new Error("Failed to update weather data", { cause: error });
  }
};
