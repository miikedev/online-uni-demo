export type { Article, NewsCategory } from "./types";
export { openingCeremony } from "./opening-ceremony";
export { announcements } from "./announcements";
export { news } from "./news";

import { openingCeremony } from "./opening-ceremony";
import { announcements } from "./announcements";
import { news } from "./news";
import type { NewsCategory } from "./types";

export const newsCategories: NewsCategory[] = [
  openingCeremony,
  announcements,
  news,
];

export const newsTabs = [
  { label: "Opening Ceremony", url: "/news-and-events/opening-ceremony" },
  { label: "Announcements", url: "/news-and-events/announcements" },
  { label: "News", url: "/news-and-events/news" },
];
