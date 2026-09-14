import * as cheerio from "cheerio";

const parseHTML = (html: string) => {
  const $ = cheerio.load(html);
  return $;
};

export const checkStar = (html: string) => {
  const $ = parseHTML(html);

  let starFound = false;

  if ($("div.pws-gold-star").length > 0) {
    starFound = true;
  }

  return starFound;
};

export const checkStationStatus = (html: string) => {
  const $ = parseHTML(html);

  let isOnline = false;

  if ($("div.connected").length > 0) {
    isOnline = true;
  }

  return isOnline;
};
