import { createRanking} from "@gsb/db-services/ranking/mutations";
import { getRanking } from "@gsb/db-services/ranking/queries";
import { logger } from "../utils/logger";

import type { RankingStation } from "@gsb/db/schema/ranking";

const toId = (date: Date) =>
  String(date.getDate()).padStart(2, "0") +
  String(date.getMonth() + 1).padStart(2, "0") +
  date.getFullYear();
