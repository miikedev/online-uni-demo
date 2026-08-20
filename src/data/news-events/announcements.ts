import type { NewsCategory } from "./types";

export const announcements: NewsCategory = {
  slug: "announcements",
  label: "Announcements",
  countLabel: "announcements",
  articles: [
    {
      id: "academic-calendar",
      title: {
        en: "Academic calendar released for the upcoming semester",
        my: "",
      },
      date: "Jul 15, 2026",
      tag: "Academic",
      excerpt:
        "MNOU has published the academic calendar covering registration, course start dates, and examination periods for the coming semester.",
      detailUrl: "/news-and-events/announcements/academic-calendar",
    },
    {
      id: "scholarship-applications",
      title: {
        en: "Notice on scholarship applications for the Interim Education Program",
        my: "",
      },
      date: "Jun 28, 2026",
      tag: "Admission",
      excerpt:
        "Students seeking financial assistance are invited to submit scholarship applications through the admissions office ahead of the posted deadline.",
      detailUrl: "/news-and-events/announcements/scholarship-applications",
    },
    {
      id: "elibrary-access",
      title: {
        en: "Updated guidance on e-Library access for enrolled students",
        my: "",
      },
      date: "Jun 3, 2026",
      tag: "E-Library",
      excerpt:
        "New instructions for logging into the e-Library platform and accessing digital course materials have been issued to all enrolled students.",
      detailUrl: "/news-and-events/announcements/elibrary-access",
    },
  ],
};
