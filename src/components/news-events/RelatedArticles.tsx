import { Show, createMemo } from "solid-js";
import type { Article, NewsCategory } from "~/data/news";
import RelatedCard from "./RelatedCard";

interface RelatedArticlesProps {
  category: NewsCategory;
  article: Article;
  articles: Article[];
}

/** Mirrors the prototype's .related-section: "More <Category>" heading and the
 * next article from the same section's API list. */
export default function RelatedArticles(props: RelatedArticlesProps) {
  const related = createMemo(() =>
    props.articles.find((article) => article.id !== props.article.id),
  );
  return (
    <div class="mx-auto mt-10 max-w-[840px]">
      <h4 class="mb-4 px-[4px] text-caption font-bold uppercase tracking-[0.06em] text-ink-soft">
        {props.category.relatedLabel}
      </h4>
      <Show when={related()}>
        <RelatedCard article={related()!} />
      </Show>
    </div>
  );
}
