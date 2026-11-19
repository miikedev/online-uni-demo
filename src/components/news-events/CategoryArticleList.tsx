import { ErrorBoundary, Show, Suspense } from "solid-js";
import type { NewsCategory } from "~/data/news";
import { createNewsPosts } from "~/lib/news-api";
import { postsToArticles } from "~/lib/news-mapper";
import ArticleList from "./ArticleList";

function Notice(props: { message: string; role: "status" | "alert"; onRetry?: () => void }) {
  return (
    <div
      class="mx-auto flex w-full max-w-[1180px] flex-col items-center gap-4 px-8 py-20 text-center text-body text-ink-soft max-sm:px-5"
      role={props.role}
    >
      <p>{props.message}</p>
      {props.onRetry && (
        <button
          type="button"
          onClick={props.onRetry}
          class="rounded-lg border-[1.5px] border-blue-mid px-4 py-2 text-label font-bold text-blue-mid transition-colors hover:bg-blue-tint-2"
        >
          Try again
        </button>
      )}
    </div>
  );
}

/** Shared list loader for every news sub-section. Requests start here, so the
 * smallest region shows the fallback and the error stays local to the list. */
export default function CategoryArticleList(props: { category: NewsCategory }) {
  const posts = createNewsPosts();

  return (
    <ErrorBoundary
      fallback={(_error, reset) => (
        <Notice
          role="alert"
          message={`${props.category.label} are temporarily unavailable.`}
          onRetry={() => reset()}
        />
      )}
    >
      <Suspense fallback={<Notice role="status" message={`Loading ${props.category.label}…`} />}>
        <Show when={posts()}>
          {(payload) => (
            <ArticleList
              label={props.category.label}
              countLabel={props.category.countLabel}
              articles={postsToArticles(payload().data, props.category.slug)}
              emptyLabel={`No ${props.category.countLabel} have been published yet.`}
            />
          )}
        </Show>
      </Suspense>
    </ErrorBoundary>
  );
}
