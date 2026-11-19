# API integration

Updated: 2026-11-19

The News & Events sections are now backed by the live CMS API. Other data-driven pages (academic, homepage, collaboration) still read local modules; the collaboration HTTP adapter remains dormant. See [collaboration categories and API planning](collaboration-categories.md) for that feature's proposed contract.

## Configuration

Local development reads `VITE_API_BASE_URL` from `.env`:

```bash
cp .env.example .env
# edit .env if the backend host differs
```

`.env` is gitignored; `.env.example` is committed. The value is a public base URL, not a secret. It is baked into the build by Vite, so set it on the machine that runs `bun run build` and rebuild to change hosts. No API tokens, cookies, or credentials are sent.

The configured origin is also added to the `img-src` directive in `src/middleware/index.ts` so CMS-hosted cover images render under the site's strict CSP. Server functions run on the server, which is required because the backend sends no `Access-Control-Allow-Origin` header and the site's `connect-src` is `'self'`.

The middleware sets the per-request CSP header on `event.res.headers` and returns whatever `next()` produces unchanged. Do not rebuild the response with `new Response(response.body, …)`: SolidStart streams server-function results (`/_server?id=…`) through that body, and reconstructing the Response drops the stream, leaving client-side `query()` fetches with an empty body (visible as news tabs that show no data until a full reload).

## Solid data-fetching pattern

The project uses `solid-js@1.9.14` and `@solidjs/router@1.0.0`. The [Solid data fetching guide](https://docs.solidjs.com/guides/data-fetching-patterns) documents Solid 2 primitives (`Loading`, `Errored`, `refresh`, async memos); those names are not available here. The equivalent installed primitives are used instead:

| Guide pattern | This project |
| --- | --- |
| One request = one reactive computation | `createApiQuery()` wraps router `createAsync()` (a `createResource` wrapper) |
| Independent requests start together | List and detail requests are created in the same `NewsArticleRoute` scope |
| Smallest fallback region | Local `Suspense` around the list or article body, not the whole page |
| Failures per region | Local `ErrorBoundary` with a retry control |
| Share one request | Router `query()` deduplicates by key (`news-posts` for the shared list, `news-post` per slug) across list, detail, preload, and related cards |
| Start before a route renders | Route-level `route.preload` exports call the same query functions, so client-side tab clicks fetch during the router transition |
| Keep previous data while a new request runs | `createAsync` keeps the last value and exposes `latest` |
| Validate before rendering | Zod schemas run inside `fetchApi()` at the network boundary |

Each endpoint adds one server function to `src/lib/news-api.ts` and one hook built from `createApiQuery()`. To add another endpoint, add its Zod schema, a `"use server"` request function wrapped in `query()`, a `create…()` hook, and a route `preload` that calls the same cached function; components never call `fetch` directly. The six news routes use the shared `preloadNewsPosts` / `preloadNewsArticle` helpers. All three list routes and the related-card requests call `fetchNewsPosts(1)` under the same key, so the first load fills one cache entry that every section reads from immediately on later tab clicks.

## Live news endpoints

- `GET /api/posts?page=1&per_page=50` — one paginated post-summary list shared by all three sections.
- `GET /api/posts/{slug}` — one post with `content` and `content_mm` HTML.

Response envelopes are validated in `src/lib/news-api.ts`:

```json
{
  "data": [
    {
      "id": 3,
      "title": "Sample: Opening ceremony",
      "title_mm": null,
      "slug": "sample-opening-ceremony",
      "excerpt": "A draft for ceremony dates.",
      "excerpt_mm": null,
      "published_at": "2026-11-17T00:29:00.000000Z",
      "cover_image_url": null,
      "tags": [{ "id": 2, "name": "news", "slug": "news" }]
    }
  ],
  "links": { "first": "…", "last": "…", "prev": null, "next": null },
  "meta": { "current_page": 1, "last_page": 1, "per_page": 12, "total": 2 }
}
```

The detail endpoint replaces `data` with one object that also has `content` and `content_mm`.

### Tags

As of 2026-11-19 the backend ignores `tags=` in list responses: every tag query returns the same posts. The frontend therefore makes one list request and caches it under a single router `query()` key (`news-posts`), then `postsToArticles()` in `src/lib/news-mapper.ts` filters by each post's own `tags` array to keep the three sections distinct. One shared key means clicking a subnav tab reuses the already-loaded response instead of starting a new request; the cache stays live while any news page is mounted. Previously each tab used its own tag-specific key, and the router treats untracked entries as stale after a few seconds, so switching back to a tab could show a loading state while a duplicate request ran.

| Public section | CMS tag |
| --- | --- |
| `/news/news` | `news` |
| `/news/announcements` | `announcement` (singular) |
| `/news/opening-ceremony` | `opening-ceremony` |

All tags are rendered as badges on cards, heroes, and related cards. A detail slug whose tags do not include the section tag renders the site's 404 page.

### Content mapping

`src/lib/news-mapper.ts` maps validated posts to the existing `Article` shape: slug → `id`/`detailUrl`, `title`/`title_mm` → bilingual title, `published_at` → formatted date, and `tags` → display tags. `cover_image_url` is used when present. When it is null, the post falls back to the inline-SVG placeholder art from the previous dummy data, exported as `NEWS_LETTER_FALLBACK_IMAGE` / `NEWS_DOCUMENT_FALLBACK_IMAGE` from `src/data/news/opening-ceremony.ts`; posts tagged `opening-ceremony` use the letter art and all others use the document art. CMS `content` HTML is converted to plain-text paragraph/heading blocks rather than injected with `innerHTML`; unknown markup is stripped. Lists request only the first 50 posts; pagination controls are not wired yet. Static article files under `src/data/news/` remain as reference data and fallback-image sources but are no longer rendered as article records by these routes.

## Dormant collaboration adapter

`src/lib/partner-catalog.ts` still defaults to `loadMockPartnerCatalog()`. Its injectable `createPartnerCatalogHttpSource()` adapter is unchanged and is not selected because no collaboration endpoint exists. The site continues to show mock partner data.

## Verification and follow-up

- `bun test src/lib/api.test.ts src/lib/news-mapper.test.ts` covers URL construction, response validation, HTTP error/404 handling, tag filtering, date/tag mapping, cover-image fallback/preservation, and HTML-to-block conversion. The full `bun test` run also passes these; its two failures are the pre-existing, unrelated partner-category assertions.
- `bun run build` passed. A built server was checked with `curl`: all three list routes rendered API posts, a detail route rendered CMS content and its related card, and an unknown slug rendered the 404 page.
- A headless browser click-through verified client-side navigation between all three subnav tabs: each tab rendered its own API-filtered article immediately with no console errors. Retry buttons and image loading have not been verified automatically.
- Pagination, revalidation after CMS edits, and true server-side tag filtering remain backend follow-ups. The router `query()` cache serves one shared list response for all sections; if the backend later enforces `tags=`, replace the shared request with per-tag keys and prefetch the other sections on hover so tab clicks stay instant.
- To reverse this integration, restore the static `articles={news.articles}` props and remove the `route.preload` exports in the six `src/routes/news/*` files, restore the original `NewsArticleRoute`, then remove the `src/lib/api*.ts`/`news-mapper.ts` files and this section. Keep `.env.example` if another integration needs it.
