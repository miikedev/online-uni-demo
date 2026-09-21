export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "figure"; src: string; caption: string; alt: string }
  | { type: "letter"; paragraphs: string[]; my?: string }
  | { type: "signature"; text: string };

export interface Article {
  id: string;
  title: { en: string; my: string };
  date: string;
  tag: string;
  excerpt: string;
  thumbnail?: string;
  detailUrl: string;
  body: ArticleBlock[];
}

export interface NewsCategory {
  slug: string;
  label: string;
  countLabel: string;
  relatedLabel: string;
  articles: Article[];
}