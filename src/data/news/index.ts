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
  { label: "Announcements", url: "/news/announcements" },
  { label: "News", url: "/news/news" },
  { label: "Opening Ceremony", url: "/news/opening-ceremony" },
];
