import type { MetricData } from "./interfaces";

// moved this to web app instead
export const convertMeasurement = (metricData: MetricData) => {
  return {
    imperial: {
      temp: metricData.temp ? (metricData.temp * 9) / 5 + 32 : null,
      humidity: metricData.humidity ? metricData.humidity : null,
      heatIndex: metricData.heatIndex ? metricData.heatIndex : null,
      dewPoint: metricData.dewPoint ? (metricData.dewPoint * 9) / 5 + 32 : null,
      windSpeed: metricData.windSpeed ? metricData.windSpeed * 0.621371 : null,
      windChill: metricData.windChill ? metricData.windChill * 0.621371 : null,
      windGust: metricData.windGust ? metricData.windGust * 0.621371 : null,
      windDir: metricData.windDir ? metricData.windDir : null,
      pressure: metricData.pressure ? metricData.pressure / 25.4 : null,
      precipRate: metricData.precipRate ? metricData.precipRate / 25.4 : null,
      uv: metricData.uv ? metricData.uv : null,
    },
  };
};
