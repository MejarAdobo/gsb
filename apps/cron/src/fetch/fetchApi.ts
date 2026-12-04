import axios from "axios";

const apiKey = process.env["API_KEY"];

const getObservationURL = (stationId: string) => {
  // return `pws/observations/current?apiKey=${apiKey}&stationId=${stationId}&numericPrecision=decimal&format=json&units=m`;
  return `pws/observations/current?stationId=${stationId}&numericPrecision=decimal&format=json&units=m&extraVars=1&apiKey=${apiKey}`;
};

const getPwsURL = (stationId: string) => {
  return `pwsidentity?apiKey=${apiKey}&stationId=${stationId}&format=json&units=m`;
};

const instance = axios.create({
  baseURL: "https://api.weather.com/v2/",
  timeout: 15000,
});

export const fetchAPI = async (stationId: string) => {
  const pwsURL = getPwsURL(stationId);
  const observationURL = getObservationURL(stationId);

  try {
    const pwsResponse = await instance.get(pwsURL);
    const observationResponse = await instance.get(observationURL);
    return { pws: pwsResponse.data, observation: observationResponse.data };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch API for station ${stationId}: ${error.message}`, {
        cause: error,
      });
    }
    throw error;
  }
};
