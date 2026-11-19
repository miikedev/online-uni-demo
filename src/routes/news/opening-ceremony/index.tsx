import type { RouteDefinition } from "@solidjs/router";
import PageHead from "~/components/PageHead";
import NewsSubnav from "~/components/news-events/NewsSubnav";
import CategoryArticleList from "~/components/news-events/CategoryArticleList";
import { openingCeremony } from "~/data/news";
import { preloadNewsPosts } from "~/lib/news-api";

export const route = {
  preload: () => preloadNewsPosts(),
} satisfies RouteDefinition;

const crumbs = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news/news" },
  { label: "Opening Ceremony", href: "/news/opening-ceremony" },
];

export default function OpeningCeremony() {
  return (
    <>
      <PageHead
        title="Opening Ceremony"
        subtitle="Official announcements and correspondence marking the founding and opening of Myanmar Nway-Oo University's Interim Education Program."
        crumbs={crumbs}
      />
      <NewsSubnav />
      <CategoryArticleList category={openingCeremony} />
    </>
  );
}
