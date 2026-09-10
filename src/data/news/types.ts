export interface Article {
  id: string;
  title: { en: string; my: string };
  date: string;
  tag: string;
  excerpt: string;
  thumbnail?: string;
  detailUrl: string;
}

export interface NewsCategory {
  slug: string;
  label: string;
  countLabel: string;
  articles: Article[];
}
