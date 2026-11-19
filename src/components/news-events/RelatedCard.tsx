import { For, Show } from "solid-js";
import { articleTags } from "~/data/news";
import type { Article } from "~/data/news";

interface RelatedCardProps {
  article: Article;
}

/** Mirrors the prototype's .related-card: grid on the card itself, optional
 * .thumb (120px) + .rbody, or single-column text-only when no thumbnail. */
export default function RelatedCard(props: RelatedCardProps) {
  const hasThumb = () => Boolean(props.article.thumbnail);
  return (
    <a
      href={props.article.detailUrl}
      class={`grid overflow-hidden rounded-xl border-[1.5px] border-border bg-white shadow-1 transition-all duration-150 hover:-translate-y-[2px] hover:shadow-2 ${
        hasThumb() ? "grid-cols-[120px_1fr]" : "grid-cols-1"
      }`}
    >
      <Show when={hasThumb()}>
        <div class="bg-blue-tint-2">
          <img
            src={props.article.thumbnail!}
            alt={props.article.title.en}
            loading="lazy"
            class="block h-full min-h-[90px] w-full object-cover"
          />
        </div>
      </Show>
      <div
        class={`flex flex-col justify-center gap-[6px] ${
          hasThumb() ? "px-[18px] py-4" : "px-5 py-[18px]"
        }`}
      >
        <div class="flex flex-wrap gap-x-3 gap-y-1">
          <For each={articleTags(props.article)}>
            {(tag) => (
              <span class="text-caption font-bold uppercase tracking-[0.04em] text-blue-mid">
                {tag.name}
              </span>
            )}
          </For>
        </div>
        <h5 class="text-body font-bold leading-[1.5] text-blue">
          {props.article.title.en}
        </h5>
      </div>
    </a>
  );
}
