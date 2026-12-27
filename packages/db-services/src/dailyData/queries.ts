import { db } from "@gsb/db/client";

// Get one daily data
export const getDailyData = async (id: number) =>
  db.query.dailyData.findFirst({
    where: {
      id,
    },
  });

// Get the recent daily data of a specific station
export const getStationRecentDailyData = async (stationId: string) =>
  db.query.dailyData.findFirst({
    where: {
      stationId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

// Get all daily data of a specific station
export const getStationDailyData = async (stationId: string) =>
  db.query.dailyData.findMany({
    where: {
      stationId,
    },
  });

// Get all daily data
export const getAllDailyData = async () => db.query.dailyData.findMany();
