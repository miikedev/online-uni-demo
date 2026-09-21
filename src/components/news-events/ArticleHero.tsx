import { Show } from "solid-js";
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
          class="mb-[18px] inline-flex items-center gap-[6px] text-[12px] font-bold text-blue-mid transition-colors hover:text-blue"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-3.5 w-3.5">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Back to {props.category.label}
        </a>
        <div class="mb-4 flex flex-wrap items-center gap-[10px]">
          <span class="inline-flex items-center gap-[6px] rounded-[20px] bg-blue px-[12px] py-[5px] text-[12px] font-bold uppercase tracking-[0.04em] text-white">
            {props.article.tag}
          </span>
          <Show when={props.article.date}>
            <span class="text-[12px] font-semibold text-blue-mid">{props.article.date}</span>
          </Show>
        </div>
        <h1 class="max-w-[820px] text-[clamp(24px,3.4vw,34px)] font-extrabold leading-[1.35] tracking-[-0.02em] text-blue-darker">
          {props.article.title.en}
        </h1>
        <Show when={props.article.title.my}>
          <p class="mt-[14px] max-w-[820px] text-[16px] font-medium leading-[1.85] text-ink-soft">
            {props.article.title.my}
          </p>
        </Show>
      </div>
    </header>
  );
}