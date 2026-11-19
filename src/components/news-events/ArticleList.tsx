import { createSignal, For } from "solid-js";
import type { Article } from "~/data/news/types";
import ArticleCard from "./ArticleCard";

export default function ArticleList(props: {
  articles: Article[];
  countLabel: string;
  label: string;
  emptyLabel?: string;
}) {
  const [query, setQuery] = createSignal("");

  const filtered = () => {
    const q = query().trim().toLowerCase();
    if (!q) return props.articles;
    return props.articles.filter(
      (a) =>
        a.title.en.toLowerCase().includes(q) ||
        a.title.my.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q)
    );  
  };

  const countText = () => {
    const q = query().trim();
    const total = props.articles.length;
    const visible = filtered().length;
    if (!q) return `${total} ${props.countLabel}`;
    return `${visible} of ${total} ${props.countLabel}`;
  };

  return (
    <>
      <section class="pt-11 pb-0">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <div class="flex flex-wrap items-center justify-between gap-5 pb-8">
            <div>
              <h2 class="text-heading-list font-extrabold tracking-heading text-blue">
                {props.label}
              </h2>
              <div class="mt-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-border bg-white px-3 py-1 text-caption font-bold text-blue-mid">
                {countText()}
              </div>
            </div>
            <div class="relative w-full max-w-[340px]">
              <svg
                class="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder={`Search ${props.countLabel}…`}
                value={query()}
                onInput={(e) => setQuery(e.currentTarget.value)}
                class="w-full rounded-[10px] border-[1.5px] border-border bg-white py-3 pl-10 pr-3.5 font-[inherit] text-label text-ink transition-all placeholder:text-[#8FA3B2] focus:border-blue-mid focus:outline-none focus:shadow-[0_0_0_3px_rgba(14,92,140,0.14)]"
              />
            </div>
          </div>
        </div>
      </section>
      <section class="pb-24">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <div class="flex flex-col gap-4.5">
            <For each={filtered()}>
              {(article) => <ArticleCard article={article} />}
            </For>
            {filtered().length === 0 && (
              <p class="py-16 text-center text-body text-ink-soft">
                {query().trim()
                  ? `No ${props.countLabel} match your search. Try a different term.`
                  : (props.emptyLabel ?? `No ${props.countLabel} available yet.`)}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
