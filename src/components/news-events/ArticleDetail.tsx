import type { NewsCategory } from "~/data/news";
import ArticleContent from "./ArticleContent";
import ArticleHero from "./ArticleHero";
import RelatedArticles from "./RelatedArticles";
import type { Article } from "~/data/news";

interface ArticleDetailProps {
  article: Article;
  category: NewsCategory;
  related: Article[];
}

/** Full article detail page assembled from the prototype's hero + shell +
 * related sections. */
export default function ArticleDetail(props: ArticleDetailProps) {
  return (
    <>
      <ArticleHero category={props.category} article={props.article} />
      <section class="bg-white pb-24">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <ArticleContent article={props.article} />
          <RelatedArticles
            category={props.category}
            article={props.article}
            articles={props.related}
          />
        </div>
      </section>
    </>
  );
}
