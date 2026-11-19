import { query } from "@solidjs/router";
import { z } from "zod";
import { fetchApi, fetchApiOrNull } from "./api";
import { createApiQuery } from "./api-query";

/** The backend's public post payload. Unknown fields are ignored so CMS
 * additions do not break the site; required fields are validated here. */
export const newsTagSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  slug: z.string(),
});

export const apiPostSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  title_mm: z.string().nullable(),
  slug: z.string().min(1),
  excerpt: z.string().nullable(),
  excerpt_mm: z.string().nullable(),
  published_at: z.string(),
  cover_image_url: z.string().nullable(),
  tags: z.array(newsTagSchema),
});

export const postListSchema = z.object({
  data: z.array(apiPostSchema),
  links: z.object({
    first: z.string().nullable(),
    last: z.string().nullable(),
    prev: z.string().nullable(),
    next: z.string().nullable(),
  }),
  meta: z.object({
    current_page: z.number().int(),
    last_page: z.number().int(),
    per_page: z.number().int(),
    total: z.number().int(),
  }),
});

export const postDetailSchema = z.object({
  data: apiPostSchema.extend({
    content: z.string().nullable(),
    content_mm: z.string().nullable(),
  }),
});

export type ApiNewsTag = z.infer<typeof newsTagSchema>;
export type ApiPost = z.infer<typeof apiPostSchema>;
export type ApiPostList = z.infer<typeof postListSchema>;
export type ApiPostDetail = z.infer<typeof postDetailSchema>;
export type ApiPostWithContent = ApiPostDetail["data"];

/** Runs only on the server: the backend has no CORS headers and the site's CSP
 * blocks browser-side cross-origin requests. The backend ignores `tags=`, so
 * one list request serves every section and `postsToArticles()` filters it by
 * each post's own tags. A single cache key keeps that response warm across
 * tab switches instead of starting a new request for each section. */
async function requestNewsPosts(page: number): Promise<ApiPostList> {
  "use server";
  return fetchApi("/api/posts", postListSchema, { page, per_page: 50 });
}

async function requestPostBySlug(slug: string): Promise<ApiPostDetail | null> {
  "use server";
  return fetchApiOrNull(`/api/posts/${encodeURIComponent(slug)}`, postDetailSchema);
}

/** query() deduplicates by key, so every list and detail page shares one
 * response while the user moves between the three sections. */
export const fetchNewsPosts = query(requestNewsPosts, "news-posts");
export const fetchNewsPost = query(requestPostBySlug, "news-post");

export function createNewsPosts(page = 1) {
  return createApiQuery(fetchNewsPosts, () => [page] as const);
}

export function createNewsPost(slug: () => string) {
  return createApiQuery(fetchNewsPost, () => [slug()] as const);
}

/** Route preload helpers. SolidStart calls these before it renders a route on
 * client-side navigation, so the query cache already holds the response when
 * the route's createAsync hooks mount. */
export function preloadNewsPosts(page = 1) {
  return fetchNewsPosts(page);
}

export function preloadNewsArticle(slug: string) {
  return Promise.all([fetchNewsPost(slug), fetchNewsPosts(1)]);
}
