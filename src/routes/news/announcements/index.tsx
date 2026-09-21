import PageHead from "~/components/PageHead";
import NewsSubnav from "~/components/news-events/NewsSubnav";
import ArticleList from "~/components/news-events/ArticleList";
import { announcements } from "~/data/news";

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
      <ArticleList
        label={announcements.label}
        articles={announcements.articles}
        countLabel={announcements.countLabel}
      />
    </>
  );
}
