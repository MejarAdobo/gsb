import axios from "axios";

const instance = axios.create({
  baseURL: "https://www.wunderground.com/dashboard/pws/",
  timeout: 15000,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  },
});

export const fetchHTML = async (stationId: string) => {
  const resp = await instance.get(stationId);
  return resp.data;
};
