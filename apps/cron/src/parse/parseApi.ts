import type { PwsData, ObservationData } from "../utils/interfaces";

export const parseAPI = (pwsData: PwsData, observationData: ObservationData) => {
  const starStatus = pwsData.goldStar;

  const obs = observationData.observations?.[0];

  const metricData = {
    temp: obs?.metric.temp ?? null,
    humidity: obs?.humidity ?? null,
    heatIndex: obs?.metric.heatIndex ?? null,
    dewPoint: obs?.metric.dewpt ?? null,
    windSpeed: obs?.metric.windSpeed ?? null,
    windChill: obs?.metric.windChill ?? null,
    windGust: obs?.metric.windGust ?? null,
    windDir: obs?.winddir ?? null,
    pressure: obs?.metric.pressure ?? null,
    precipRate: obs?.metric.precipRate ?? null,
    precipAccum: obs?.metric.precipTotal ?? null,
    uv: obs?.uv ?? null,
  };

  return { starStatus, metricData };
};
