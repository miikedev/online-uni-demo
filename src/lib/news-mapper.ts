import {
  NEWS_DOCUMENT_FALLBACK_IMAGE,
  NEWS_LETTER_FALLBACK_IMAGE,
} from "~/data/news";
import type { Article, ArticleBlock, NewsTag } from "~/data/news/types";
import type { ApiPost, ApiPostWithContent } from "./news-api";

/** Existing public URLs use "announcements"; the CMS tag is singular. */
const apiTagByCategory: Record<string, string> = {
  news: "news",
  announcements: "announcement",
  "opening-ceremony": "opening-ceremony",
};

export function apiTagForCategory(categorySlug: string): string {
  return apiTagByCategory[categorySlug] ?? categorySlug;
}

export function postMatchesCategory(
  post: Pick<ApiPost, "tags">,
  categorySlug: string,
): boolean {
  const tag = apiTagForCategory(categorySlug);
  return post.tags.some((item) => item.slug === tag);
}

function toNewsTags(tags: ApiPost["tags"]): NewsTag[] {
  return tags.map((tag) => ({
    id: String(tag.id),
    name: tag.name,
    slug: tag.slug,
  }));
}

/** Reuse the prototype's own inline-SVG fallbacks when the CMS has no cover. */
function fallbackCover(post: ApiPost | ApiPostWithContent): string {
  return post.tags.some((tag) => tag.slug === "opening-ceremony")
    ? NEWS_LETTER_FALLBACK_IMAGE
    : NEWS_DOCUMENT_FALLBACK_IMAGE;
}

/** Map one validated CMS post into the shape the news components already use.
 * Returns null when the post does not belong to the requested section. */
export function postToArticle(
  post: ApiPost | ApiPostWithContent,
  categorySlug: string,
): Article | null {
  if (!postMatchesCategory(post, categorySlug)) return null;
  const tags = toNewsTags(post.tags);
  const sectionTag = apiTagForCategory(categorySlug);
  const primaryTag = tags.find((tag) => tag.slug === sectionTag) ?? tags[0];

  return {
    id: post.slug,
    title: { en: post.title, my: post.title_mm ?? "" },
    date: formatPublishedDate(post.published_at),
    tag: primaryTag?.name ?? "News",
    tags,
    excerpt: post.excerpt ?? post.excerpt_mm ?? "",
    thumbnail: post.cover_image_url || fallbackCover(post),
    detailUrl: `/news/${categorySlug}/${post.slug}`,
    body: "content" in post ? htmlToBlocks(post.content) : [],
  };
}

/** The backend currently ignores ?tags= in list responses, so always filter by
 * the post's own tag list after fetching. */
export function postsToArticles(posts: ApiPost[], categorySlug: string): Article[] {
  return posts
    .filter((post) => postMatchesCategory(post, categorySlug))
    .map((post) => postToArticle(post, categorySlug))
    .filter((article): article is Article => article !== null);
}

export function formatPublishedDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

const namedEntities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(value: string): string {
  return value.replace(/&(#(?:x[0-9a-f]+|[0-9]+)|[a-z]+);/gi, (whole, entity: string) => {
    if (entity[0] === "#") {
      const isHex = entity[1]?.toLowerCase() === "x";
      const code = Number.parseInt(entity.slice(isHex ? 2 : 1), isHex ? 16 : 10);
      return Number.isInteger(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : whole;
    }
    return namedEntities[entity.toLowerCase()] ?? whole;
  });
}

function textFromHtml(html: string): string {
  return decodeEntities(
    html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

/** CMS content is HTML. Convert only inline text to Solid nodes instead of
 * injecting raw HTML; headings and paragraphs map to the existing block
 * renderer, and unknown markup is reduced to plain text. */
export function htmlToBlocks(html: string | null | undefined): ArticleBlock[] {
  if (!html?.trim()) return [];
  const pattern = /<(p|h[2-6]|li|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  const blocks: ArticleBlock[] = [];
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(html)) !== null) {
    const text = textFromHtml(match[2]);
    if (!text) continue;
    blocks.push(
      match[1].toLowerCase().startsWith("h")
        ? { type: "heading", text }
        : { type: "paragraph", text },
    );
  }
  if (blocks.length) return blocks;
  const fallback = textFromHtml(html);
  return fallback ? [{ type: "paragraph", text: fallback }] : [];
}
