import PageHead from "~/components/PageHead";
import NewsSubnav from "~/components/news-events/NewsSubnav";
import ArticleList from "~/components/news-events/ArticleList";
import { news } from "~/data/news-events";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "News & Events", href: "/news-and-events/opening-ceremony" },
  { label: "News" },
];

export default function News() {
  return (
    <>
      <PageHead
        title="News"
        subtitle="Latest news and updates from Myanmar Nway-Oo University's Interim Education Program."
        crumbs={crumbs}
      />
      <NewsSubnav />
      <ArticleList
        articles={news.articles}
        countLabel={news.countLabel}
      />
    </>
  );
}
