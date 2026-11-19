import { A } from "@solidjs/router";
import { For } from "solid-js";
import { articleTags } from "~/data/news";
import type { Article } from "~/data/news/types";

export default function ArticleCard(props: { article: Article }) {
  const thumb = () => props.article.thumbnail;
  const body = (
    <div class="flex flex-col gap-[10px] p-[26px_28px]">
      <div class="flex flex-wrap items-center gap-[10px]">
        <For each={articleTags(props.article)}>
          {(tag) => (
            <span class="inline-flex items-center gap-[6px] rounded-[20px] border border-border bg-white px-[10px] py-[4px] text-caption font-bold uppercase tracking-[0.04em] text-blue-mid">
              {tag.name}
            </span>
          )}
        </For>
        {props.article.date && (
          <span class="text-caption font-semibold text-ink-soft">
            {props.article.date}
          </span>
        )}
      </div>
      <h3 class="text-body font-bold leading-[1.5] text-blue">
        {props.article.title.en}
      </h3>
      {props.article.title.my && (
        <p class="text-body font-medium leading-[1.75] text-ink">
          {props.article.title.my}
        </p>
      )}
      <p class="text-body leading-[1.7] text-ink-soft">
        {props.article.excerpt}
      </p>
      <span class="mt-[4px] inline-flex items-center gap-[6px] text-caption font-bold text-blue-mid transition-all group-hover:gap-[10px]">
        Read More →
      </span>
    </div>
  );

  return (
    <A
      href={props.article.detailUrl}
      class="group block overflow-hidden rounded-xl border-[1.5px] border-border bg-white shadow-1 transition-all duration-200 hover:-translate-y-[3px] hover:border-blue-tint-2 hover:shadow-2"
    >
      {thumb() ? (
        <div class="grid grid-cols-[260px_1fr] max-sm:grid-cols-1">
          <div class="bg-blue-tint-2">
            <img
              src={thumb()!}
              alt={props.article.title.en}
              loading="lazy"
              class="block h-full w-full min-h-[180px] object-cover max-sm:max-h-[220px]"
            />
          </div>
          {body}
        </div>
      ) : (
        body
      )}
    </A>
  );
}
