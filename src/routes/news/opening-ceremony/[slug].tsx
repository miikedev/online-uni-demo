import type { RouteDefinition } from "@solidjs/router";
import NewsArticleRoute from "~/components/news-events/NewsArticleRoute";
import { preloadNewsArticle } from "~/lib/news-api";

export const route = {
  preload: ({ params }) => preloadNewsArticle(params.slug ?? ""),
} satisfies RouteDefinition;

export default function OpeningCeremonySlugPage() {
  return <NewsArticleRoute categorySlug="opening-ceremony" />;
}