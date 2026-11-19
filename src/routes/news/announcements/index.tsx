import type { RouteDefinition } from "@solidjs/router";
import PageHead from "~/components/PageHead";
import NewsSubnav from "~/components/news-events/NewsSubnav";
import CategoryArticleList from "~/components/news-events/CategoryArticleList";
import { announcements } from "~/data/news";
import { preloadNewsPosts } from "~/lib/news-api";

export const route = {
  preload: () => preloadNewsPosts(),
} satisfies RouteDefinition;

const crumbs = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news/opening-ceremony" },
  { label: "Announcements" },
];

export default function Announcements() {
  return (
    <>
      <PageHead
        title="Announcements"
        subtitle="Official announcements from Myanmar Nway-Oo University's Interim Education Program."
        crumbs={crumbs}
      />
      <NewsSubnav />
      <CategoryArticleList category={announcements} />
    </>
  );
}
