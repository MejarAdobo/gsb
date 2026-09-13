import { db } from "@gsb/db/client";

// Get a stat
export const getStat = async (id: number) =>
  db.query.stats.findFirst({
    where: {
      id,
    },
  });

// Get all stats
export const getAllStats = async () => db.query.stats.findMany();
