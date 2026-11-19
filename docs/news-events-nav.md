# News & Events Navigation

## Structure

Two-level navigation system for the News & Events section.

## Main Nav

- "News & Events" link in the top nav bar
- Sticky positioning with dark background
- Active state: white text

## Subnav Tabs

Three tabbed sections below main nav:

1. **Opening Ceremony** → `mnou-newsandevents-openingceremony.html`
2. **Announcements** → `mnou-newsandevents-announcement.html`
3. **News** → `mnou-newsandevents-news.html`

## Behavior

- Subnav sticks at `top:66px` (below main nav)
- Active tab: blue text + 2.5px blue bottom border
- Mobile: horizontal scroll for tabs
- Mobile menu: hamburger toggle for main nav

## Article Cards

### Opening Ceremony Page
- 2 articles with grid layout (thumbnail + text)
- Cards use `.acard` class with 260px thumbnail + 1fr text grid
- Tags: "Opening Ceremony"

### Announcements Page
- 3 articles, text-only cards (no thumbnails)
- Tags: "Academic", "Admission", "E-Library"
- Count badge: "announcements"

### News Page
- 3 articles, text-only cards (no thumbnails)
- Tags: "University", "Collaboration", "Student Life"
- Count badge: "articles"

## Related Files

- `mnou-newsandevents-openingceremony.html`
- `mnou-newsandevents-announcement.html`
- `mnou-newsandevents-news.html`
- `mnou-newsandevents-openingceremony-22.html` (article detail page)

---

## Dynamic Content (live CMS API since 2026-11-19)

### Article Cards (All Pages)
- Title (English + Myanmar when supplied)
- Date from `published_at`
- Every CMS tag as a badge (not one hardcoded category label)
- Excerpt
- CMS cover image when `cover_image_url` is set, otherwise the dummy data's inline-SVG fallback art
- Link to detail page built from the section slug and post slug

### Search/Filter
- Client-side title/excerpt search over the fetched list
- Count badge reflects fetched articles or filtered results

### Count Badge
- Displays the fetched article count or filtered count
- Text varies: "articles" vs "announcements"

### Page Header
- Breadcrumb navigation, page title and description stay in static route config

## API-backed architecture

```text
.env                              VITE_API_BASE_URL (copy from .env.example)
src/lib/api.ts                    URL building, Zod validation, HTTP errors
src/lib/api-query.ts              createApiQuery() Solid hook wrapper
src/lib/news-api.ts               Per-endpoint server functions + query cache + hooks
src/lib/news-mapper.ts            CMS post -> Article, tag filtering, HTML -> blocks
src/components/news-events/
  CategoryArticleList.tsx         One Suspense/ErrorBoundary region per section
  NewsArticleRoute.tsx            Parallel detail + section-list requests
  ArticleCard.tsx / ArticleHero.tsx / RelatedCard.tsx  Render all tags
src/routes/news/{news,announcements,opening-ceremony}/index.tsx
```

The three list routes pass their static `NewsCategory` metadata (label, count label, related label) to `CategoryArticleList`; the actual posts come from one shared `GET /api/posts?page=1&per_page=50` request cached under `news-posts`. Each section filters that response by its own CMS tag. Detail routes use `GET /api/posts/{slug}` for the article and the same shared list for the related card. Every list and detail route also exports a `preload` function that calls those cached queries. Because all sections share one list key, switching tabs reuses the loaded response instead of starting another request — tab clicks show their articles immediately. Requests run in SolidStart server functions because the CMS has no CORS headers and the site CSP restricts `connect-src`.

The backend currently ignores `tags=` in list responses, so `postsToArticles()` filters by each post's `tags` array. Public section `announcements` maps to CMS tag `announcement`. Static article modules under `src/data/news/` remain as reference data and for section labels; they are no longer the rendered source. See [API integration](api-integration.md) for the response envelope, validation, configuration, and reversal steps.
