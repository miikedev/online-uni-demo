import PageHead from "~/components/PageHead";
import NewsSubnav from "~/components/news-events/NewsSubnav";
import ArticleList from "~/components/news-events/ArticleList";
import { openingCeremony } from "~/data/news-events";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "News & Events", href: "/news-and-events/opening-ceremony" },
  { label: "Opening Ceremony" },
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
      <ArticleList
        articles={openingCeremony.articles}
        countLabel={openingCeremony.countLabel}
      />
    </>
  );
}
