import { For, Show } from "solid-js";
import { articleTags } from "~/data/news";
import type { Article, NewsCategory } from "~/data/news";

interface ArticleHeroProps {
  category: NewsCategory;
  article: Article;
}

/** Mirrors the prototype's .article-hero: back-link, tag/date meta, title. */
export default function ArticleHero(props: ArticleHeroProps) {
  return (
    <header class="border-b-[1.5px] border-border bg-white pb-10 pt-11">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <a
          href={`/news/${props.category.slug}`}
          class="mb-[18px] inline-flex items-center gap-[6px] text-caption font-bold text-blue-mid transition-colors hover:text-blue"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-3.5 w-3.5">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Back to {props.category.label}
        </a>
        <div class="mb-4 flex flex-wrap items-center gap-[10px]">
          <For each={articleTags(props.article)}>
            {(tag) => (
              <span class="inline-flex items-center gap-[6px] rounded-[20px] bg-blue px-[12px] py-[5px] text-caption font-bold uppercase tracking-[0.04em] text-white">
                {tag.name}
              </span>
            )}
          </For>
          <Show when={props.article.date}>
            <span class="text-caption font-semibold text-blue-mid">{props.article.date}</span>
          </Show>
        </div>
        <h1 class="max-w-[820px] text-heading-article font-extrabold leading-[1.35] tracking-[-0.02em] text-blue-darker">
          {props.article.title.en}
        </h1>
        <Show when={props.article.title.my}>
          <p class="mt-[14px] max-w-[820px] text-body font-medium leading-[1.85] text-ink-soft">
            {props.article.title.my}
          </p>
        </Show>
      </div>
    </header>
  );
}
