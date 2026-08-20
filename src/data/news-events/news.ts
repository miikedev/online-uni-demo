import type { NewsCategory } from "./types";

export const news: NewsCategory = {
  slug: "news",
  label: "News",
  countLabel: "articles",
  articles: [
    {
      id: "faculty-expansion",
      title: {
        en: "MNOU expands faculty offerings for the Interim Education Program",
        my: "",
      },
      date: "Jul 22, 2026",
      tag: "University",
      excerpt:
        "The university has broadened its academic offerings, giving students more degree and diploma pathways to choose from.",
      detailUrl: "/news-and-events/news/faculty-expansion",
    },
    {
      id: "partnership-growth",
      title: {
        en: "Partnership discussions continue to grow MNOU's collaboration network",
        my: "",
      },
      date: "Jun 19, 2026",
      tag: "Collaboration",
      excerpt:
        "MNOU representatives have held discussions with prospective partner institutions to expand academic collaboration opportunities.",
      detailUrl: "/news-and-events/news/partnership-growth",
    },
    {
      id: "student-support",
      title: {
        en: "Student support services strengthened ahead of new semester",
        my: "",
      },
      date: "May 30, 2026",
      tag: "Student Life",
      excerpt:
        "MNOU has expanded advising and technical support resources to help students prepare for the upcoming semester.",
      detailUrl: "/news-and-events/news/student-support",
    },
  ],
};
