import { Show } from "solid-js";
import type { Article } from "~/data/news";

interface RelatedCardProps {
  article: Article;
}

/** Mirrors the prototype's .related-card: thumbnail (when present) + body. */
export default function RelatedCard(props: RelatedCardProps) {
  const hasThumb = () => Boolean(props.article.thumbnail);
  return (
    <a
      href={props.article.detailUrl}
      class="overflow-hidden rounded-[10px] border-[1.5px] border-border bg-white shadow-1 transition-all duration-150 hover:-translate-y-[2px] hover:shadow-2"
    >
      <Show
        when={hasThumb()}
        fallback={
          <div class="flex flex-col justify-center gap-[6px] px-5 py-[18px]">
            <span class="text-[10px] font-bold uppercase tracking-[0.04em] text-blue-mid">
              {props.article.tag}
            </span>
            <h5 class="text-[14px] font-bold leading-[1.5] text-blue">{props.article.title.en}</h5>
          </div>
        }
      >
        <div class="grid grid-cols-[120px_1fr]">
          <div class="bg-blue-tint-2">
            <img src={props.article.thumbnail!} alt="" class="h-full min-h-[90px] w-full object-cover" />
          </div>
          <div class="flex flex-col justify-center gap-[6px] px-[18px] py-4">
            <span class="text-[10px] font-bold uppercase tracking-[0.04em] text-blue-mid">
              {props.article.tag}
            </span>
            <h5 class="text-[14px] font-bold leading-[1.5] text-blue">{props.article.title.en}</h5>
          </div>
        </div>
      </Show>
    </a>
  );
}