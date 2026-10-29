import { updateWeatherData } from "@gsb/db-services/weatherData/mutations";
import { getAllWeatherData } from "@gsb/db-services/weatherData/queries";
import { fetchAPI } from "../fetchApi";
import { parseAPI } from "../parseApi";

import type { WeatherData } from "@gsb/db/schema/weatherData";

export const getWeatherData = async () => {
  try {
    const allWeatherData = await getAllWeatherData();
    await Promise.allSettled(
      allWeatherData.map((weatherData: WeatherData) =>
        fetchAPI(weatherData.id).then((apiData) => {
          const { metricData } = parseAPI(apiData.pws, apiData.observation);
          updateWeatherData(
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
            console.error(
              `Failed to update weather data for station ${weatherData.id}: ${error.message}`,
            );
          });
        }),
      ),
    );
  } catch (error) {
    throw new Error("Failed to update weather data", { cause: error });
  }
};
