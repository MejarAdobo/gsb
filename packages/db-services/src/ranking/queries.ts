import { db } from "@gsb/db/client";

export const getRanking = async (id: number) =>
  db.query.ranking.findFirst({
    where: {
      id,
    },
  });

export const getAllRanking = async () => db.query.ranking.findMany();
