import { HttpStatusCode } from "@solidjs/start";
import { useParams } from "@solidjs/router";
import { createMemo } from "solid-js";
import ArticleDetail from "~/components/news-events/ArticleDetail";
import ErrorPage from "~/components/ErrorPage";
import { categoryBySlug, findArticle } from "~/data/news";
import { errorPages } from "~/data/pages";

interface NewsArticleRouteProps {
  categorySlug: string;
}

/** Shared detail route: resolves a knowable category + article by slug. */
export default function NewsArticleRoute(props: NewsArticleRouteProps) {
  const params = useParams();
  const category = createMemo(() => categoryBySlug(props.categorySlug));
  const article = createMemo(() => {
    const slug = params.slug;
    return slug ? findArticle(props.categorySlug, slug) : undefined;
  });
  return (
    <>
      {article() && category() ? (
        <ArticleDetail article={article()!} category={category()!} />
      ) : (
        <>
          <HttpStatusCode code={404} />
          <ErrorPage code={404} {...errorPages[404]} />
        </>
      )}
    </>
  );
}