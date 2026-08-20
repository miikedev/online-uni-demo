import { A } from "@solidjs/router";
import type { Article } from "~/data/news-events/types";

export default function ArticleCard(props: { article: Article; hasThumbnail?: boolean }) {
  return (
    <A
      href={props.article.detailUrl}
      class="group block rounded-xl border-[1.5px] border-border bg-white p-6 shadow-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-tint-2 hover:shadow-2"
    >
      <div class="flex flex-col gap-2.5">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="inline-flex items-center gap-1.5 rounded-full border border-border bg-blue-tint px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-mid">
            {props.article.tag}
          </span>
          {props.article.date && (
            <span class="text-[12px] font-semibold text-ink-soft">
              {props.article.date}
            </span>
          )}
        </div>
        <h3 class="text-[16.5px] font-bold leading-[1.5] text-blue">
          {props.article.title.en}
        </h3>
        {props.article.title.my && (
          <p class="text-[13.5px] font-medium leading-[1.75] text-ink">
            {props.article.title.my}
          </p>
        )}
        <p class="text-[13.5px] leading-[1.7] text-ink-soft">
          {props.article.excerpt}
        </p>
        <span class="mt-1 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-blue-mid transition-all group-hover:gap-2.5">
          Read More →
        </span>
      </div>
    </A>
  );
}
