import axios from "axios";

const instance = axios.create({
  baseURL: process.env["PWS_URL"],
  timeout: 15000,
});

export const fetchHTML = async (stationId: string) => {
  try {
    const response = await instance.get(stationId);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch ${stationId}: ${error.message}`, { cause: error });
    }
    throw error;
  }
};
