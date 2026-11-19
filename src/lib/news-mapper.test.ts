import { describe, expect, test } from "bun:test";
import {
  NEWS_DOCUMENT_FALLBACK_IMAGE,
  NEWS_LETTER_FALLBACK_IMAGE,
} from "~/data/news";
import type { ApiPost, ApiPostDetail } from "./news-api";
import {
  apiTagForCategory,
  htmlToBlocks,
  postMatchesCategory,
  postsToArticles,
  postToArticle,
} from "./news-mapper";

const openingPost: ApiPost = {
  id: 3,
  title: "Sample: Opening ceremony",
  title_mm: null,
  slug: "sample-opening-ceremony",
  excerpt: "A draft for ceremony dates.",
  excerpt_mm: null,
  published_at: "2026-11-17T00:29:00.000000Z",
  cover_image_url: null,
  tags: [
    { id: 2, name: "news", slug: "news" },
    { id: 3, name: "opening-ceremony", slug: "opening-ceremony" },
  ],
};

const announcementPost: ApiPost = {
  id: 1,
  title: "Sample: Admissions announcement",
  title_mm: null,
  slug: "sample-admissions-announcement",
  excerpt: "A draft announcement.",
  excerpt_mm: null,
  published_at: "2026-11-04T00:29:00.000000Z",
  cover_image_url: null,
  tags: [{ id: 1, name: "announcement", slug: "announcement" }],
};

describe("news API mapping", () => {
  test("maps public section slugs to CMS tags", () => {
    expect(apiTagForCategory("news")).toBe("news");
    expect(apiTagForCategory("announcements")).toBe("announcement");
    expect(apiTagForCategory("opening-ceremony")).toBe("opening-ceremony");
  });

  test("filters the backend's unfiltered list by each post's tags", () => {
    const articles = postsToArticles([openingPost, announcementPost], "news");
    expect(articles.map((article) => article.id)).toEqual(["sample-opening-ceremony"]);
    expect(articles[0].tags?.map((tag) => tag.slug)).toEqual(["news", "opening-ceremony"]);
    expect(articles[0].detailUrl).toBe("/news/news/sample-opening-ceremony");
    expect(articles[0].date).toBe("Nov 17, 2026");
  });

  test("uses the dummy-data fallback art when the CMS has no cover image", () => {
    const articles = postsToArticles([openingPost, announcementPost], "news");
    expect(articles[0].thumbnail).toBe(NEWS_LETTER_FALLBACK_IMAGE);

    const announcement = postToArticle(announcementPost, "announcements");
    expect(announcement?.thumbnail).toBe(NEWS_DOCUMENT_FALLBACK_IMAGE);
  });

  test("keeps a real CMS cover image when one is supplied", () => {
    const cover = "https://srv1830688.hstgr.cloud/storage/cover.jpg";
    const article = postToArticle({ ...openingPost, cover_image_url: cover }, "news");
    expect(article?.thumbnail).toBe(cover);
  });

  test("maps the announcement section despite the singular CMS tag", () => {
    const articles = postsToArticles([openingPost, announcementPost], "announcements");
    expect(articles.map((article) => article.detailUrl)).toEqual([
      "/news/announcements/sample-admissions-announcement",
    ]);
    expect(articles[0].tag).toBe("announcement");
  });

  test("rejects a detail post from another section", () => {
    expect(postMatchesCategory(announcementPost, "opening-ceremony")).toBe(false);
    expect(postToArticle(announcementPost, "opening-ceremony")).toBeNull();
  });

  test("converts CMS content to plain-text blocks without injecting HTML", () => {
    const detail: ApiPostDetail = {
      data: {
        ...openingPost,
        content:
          "<p>This is <strong>sample</strong> content.</p><h2>Opening ceremony</h2><p>Date &amp; venue.</p>",
        content_mm: "<p></p>",
      },
    };
    const article = postToArticle(detail.data, "news");
    expect(article?.body).toEqual([
      { type: "paragraph", text: "This is sample content." },
      { type: "heading", text: "Opening ceremony" },
      { type: "paragraph", text: "Date & venue." },
    ]);
  });

  test("falls back to stripped text when content has no block tags", () => {
    expect(htmlToBlocks("<div>Plain <em>text</em></div>")).toEqual([
      { type: "paragraph", text: "Plain text" },
    ]);
    expect(htmlToBlocks(null)).toEqual([]);
  });
});
