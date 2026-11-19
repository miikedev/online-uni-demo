import { HttpStatusCode } from "@solidjs/start";
import { useParams } from "@solidjs/router";
import { ErrorBoundary, Show, Suspense, createMemo } from "solid-js";
import ArticleDetail from "~/components/news-events/ArticleDetail";
import ErrorPage from "~/components/ErrorPage";
import { categoryBySlug } from "~/data/news";
import { errorPages } from "~/data/pages";
import { createNewsPost, createNewsPosts } from "~/lib/news-api";
import { postToArticle, postsToArticles } from "~/lib/news-mapper";

interface NewsArticleRouteProps {
  categorySlug: string;
}

function NotFound() {
  return (
    <>
      <HttpStatusCode code={404} />
      <ErrorPage code={404} {...errorPages[404]} />
    </>
  );
}

/** Shared detail route: the category config is static, while the post and its
 * section list are fetched in parallel from the CMS API. */
export default function NewsArticleRoute(props: NewsArticleRouteProps) {
  const params = useParams();
  const category = createMemo(() => categoryBySlug(props.categorySlug));
  // Both requests are created here so neither waits for the other to resolve.
  const post = createNewsPost(() => params.slug ?? "");
  const posts = createNewsPosts();

  const article = () => {
    const detail = post();
    const section = category();
    if (!detail || !section) return undefined;
    return postToArticle(detail.data, section.slug);
  };
  const related = () =>
    postsToArticles(posts()?.data ?? [], props.categorySlug).filter(
      (item) => item.id !== params.slug,
    );

  return (
    <ErrorBoundary
      fallback={(_error, reset) => (
        <div class="mx-auto w-full max-w-[1180px] px-8 py-20 text-center text-body text-ink-soft max-sm:px-5" role="alert">
          <p>This article is temporarily unavailable.</p>
          <button
            type="button"
            onClick={() => reset()}
            class="mt-4 rounded-lg border-[1.5px] border-blue-mid px-4 py-2 text-label font-bold text-blue-mid transition-colors hover:bg-blue-tint-2"
          >
            Try again
          </button>
        </div>
      )}
    >
      <Suspense
        fallback={
          <div class="mx-auto w-full max-w-[1180px] px-8 py-20 text-center text-body text-ink-soft" role="status">
            Loading article…
          </div>
        }
      >
        <Show when={article()} fallback={<NotFound />}>
          {(item) => (
            <ArticleDetail
              article={item()}
              category={category()!}
              related={related()}
            />
          )}
        </Show>
      </Suspense>
    </ErrorBoundary>
  );
}
