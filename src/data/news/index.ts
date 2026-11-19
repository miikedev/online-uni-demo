export type { Article, ArticleBlock, NewsCategory, NewsTag } from "./types";
export { articleTags } from "./types";
export {
  openingCeremony,
  NEWS_LETTER_FALLBACK_IMAGE,
  NEWS_DOCUMENT_FALLBACK_IMAGE,
} from "./opening-ceremony";
export { announcements } from "./announcements";
export { news } from "./news";

import { openingCeremony } from "./opening-ceremony";
import { announcements } from "./announcements";
import { news } from "./news";
import type { Article, NewsCategory } from "./types";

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

export function categoryBySlug(slug: string): NewsCategory | undefined {
  return newsCategories.find((c) => c.slug === slug);
}

export function findArticle(categorySlug: string, id: string): Article | undefined {
  return categoryBySlug(categorySlug)?.articles.find((a) => a.id === id);
}

/** The next article in the same category (wrapping), mirroring the
 * prototype's per-category "More <Category>" related card (1->2->3->1). */
export function relatedArticle(category: NewsCategory, currentId: string): Article | undefined {
  const articles = category.articles;
  const index = articles.findIndex((a) => a.id === currentId);
  if (articles.length <= 1 || index === -1) return undefined;
  return articles[(index + 1) % articles.length];
}