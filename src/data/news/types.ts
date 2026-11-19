export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "figure"; src: string; caption: string; alt: string }
  | { type: "letter"; paragraphs: string[]; my?: string }
  | { type: "signature"; text: string };

export interface NewsTag {
  id: string;
  name: string;
  slug: string;
}

export interface Article {
  id: string;
  title: { en: string; my: string };
  date: string;
  tag: string;
  /** All tags from the CMS payload. Older static articles may omit it. */
  tags?: NewsTag[];
  excerpt: string;
  thumbnail?: string;
  detailUrl: string;
  body: ArticleBlock[];
}

/** Cards render every tag; static articles without the API shape fall back to
 * their single display tag. */
export function articleTags(article: Article): NewsTag[] {
  if (article.tags?.length) return article.tags;
  return [{ id: article.tag, name: article.tag, slug: article.tag }];
}

export interface NewsCategory {
  slug: string;
  label: string;
  countLabel: string;
  relatedLabel: string;
  articles: Article[];
}
