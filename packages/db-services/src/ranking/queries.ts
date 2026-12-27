import { db } from "@gsb/db/client";

export const getRanking = async (id: number) =>
  db.query.ranking.findFirst({
    where: {
      id,
    },
  });

// Get the most recent ranking
export const getLatestRanking = async () =>
  db.query.ranking.findFirst({
    orderBy: {
      createdAt: "desc",
    },
  });

export const getAllRanking = async () => db.query.ranking.findMany();
