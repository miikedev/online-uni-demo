import { Show } from "solid-js";
import type { Article } from "~/data/news";
import ArticleFigure from "./ArticleFigure";
import LetterBlock from "./LetterBlock";
import ShareRow from "./ShareRow";

interface ArticleContentProps {
  article: Article;
}

/** Mirrors the prototype's .article-shell: optional figure, lede, block
 * renderer, divider, and share row. */
export default function ArticleContent(props: ArticleContentProps) {
  const figure = () => props.article.body.find((b) => b.type === "figure");
  const blocks = () => props.article.body.filter((b) => b.type !== "figure");

  return (
    <article class="mx-auto mt-8 max-w-[840px] overflow-hidden rounded-xl border-[1.5px] border-border bg-white shadow-2">
      <Show when={figure()}>
        <ArticleFigure
          src={(figure() as { src: string }).src}
          caption={(figure() as { caption: string }).caption}
          alt={(figure() as { alt: string }).alt}
        />
      </Show>
      <div class="p-[38px_40px_42px] max-sm:p-[28px_22px_32px]">
        <p class="mb-[22px] text-body font-semibold leading-[1.8] text-ink">{props.article.excerpt}</p>
        {blocks().map((block) => {
          switch (block.type) {
            case "paragraph":
              return (
                <p class="mb-[18px] text-body leading-[1.9] text-ink last:mb-0">{block.text}</p>
              );
            case "heading":
              return (
                <h2 class="mb-[12px] mt-[26px] text-title font-bold text-blue last:mb-0">
                  {block.text}
                </h2>
              );
            case "letter":
              return <LetterBlock paragraphs={block.paragraphs} my={block.my} />;
            case "signature":
              return (
                <p class="mb-[18px] mt-[26px] text-body font-semibold leading-[1.8] text-ink-soft last:mb-0">
                  {block.text}
                </p>
              );
          }
        })}
        <hr class="my-[30px] h-[1.5px] border-0 bg-border" />
        <ShareRow />
      </div>
    </article>
  );
}