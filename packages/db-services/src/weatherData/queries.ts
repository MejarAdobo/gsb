import { db } from "@gsb/db/client";

// Get weather data
export const getWeatherData = async (id: string) =>
  db.query.weatherData.findFirst({
    where: {
      id,
    },
  });

// Get all weather data
export const getAllWeatherData = async () => db.query.weatherData.findMany();
