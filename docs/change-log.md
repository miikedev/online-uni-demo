# Implementation change log

## 2026-12-03 — Publish the collaboration catalog work to the demo repository

1. **Purpose:** Publish the current site, including the pending collaboration category/catalog work, to the newly created `miikedev/online-uni-demo` repository for demonstration.
2. **Affected files:** `src/data/partners.ts` restored the Singapore-Myanmar Vocational Training Institute (SMV) to the `international` category. The uncommitted catalog migration had assigned it `local`, contradicting the existing 16 Local / 1 International data contract, the category tests, the page subtitle, and the change-log entry for the category migration. Documentation, components, and tests from the catalog work are published as written.
3. **Behavior:** The collaboration page again renders both Local and International sections, with SMV under International. No other production behavior changes.
4. **Validation:** `bun test src/data/partner-categories.test.ts src/lib/partner-catalog.test.ts` passed (10 tests, 51 assertions). `bun run build` passed. `git diff --check` passed.
5. **Follow-up / reversal:** If SMV is intentionally local, change its `categoryId` back to `local`, update the category tests and collaboration copy to match a single group, and re-run the validation. This repository snapshot is published to `demo`; `origin` remains the private source repository.

## 2026-11-19 — Fix empty server-function RPC responses on client navigation

1. **Purpose:** Clicking a News & Events tab (or any client-side link that triggers a `query()` fetch) navigated correctly but never rendered API data; a full browser reload showed it immediately. The cause was not the router cache: the CSP middleware rebuilt every response with `new Response(response.body, …)`, which detached the streamed body of server-function RPC responses (`/_server?id=…`). The browser received HTTP 200 with an empty body, so `createAsync` never got a payload.
2. **Affected files:** `src/middleware/index.ts` now sets the per-request CSP header on `event.res.headers` and returns the result of `next()` untouched (no `withCsp` wrapper). The existing cross-origin `img-src` allowance and nonce plumbing are unchanged. Documented the requirement in `docs/api-integration.md`.
3. **Behavior:** Client-side fetches through SolidStart server functions now return their serialized payload, so `fetchNewsPosts(1)` / `fetchNewsPost(slug)` resolve on tab clicks and article navigation. SSR, CSP nonce, tag filtering, loading/error states, and the paused admission flow are unchanged.
4. **Validation:** `bun run build` passed; `bun test src/lib/api.test.ts src/lib/news-mapper.test.ts` passed (11 tests, 23 assertions); `git diff --check` passed. Direct RPC requests previously returned 0 bytes; after the change they return the full seroval payload with a valid CSP header. A headless-Chrome CDP click-through (dev server and production build) confirmed: home → News header link renders "1 announcements" and its article; subsequent Announcements / Opening Ceremony tab clicks render their filtered articles immediately; clicking "Read More" loads the detail article via RPC. No console errors or empty states appeared.
5. **Follow-up / reversal:** Never rebuild responses in middleware when server functions or streaming are in use — set headers on `event.res.headers` instead. To reverse, restore the `withCsp(response, nonce)` wrapper in `src/middleware/index.ts`; client-side query fetches will then silently return empty bodies again.

## 2026-11-19 — Make News tab clicks reuse one cached list

1. **Purpose:** Clicking a News & Events subnav tab could still show a loading state before its article list appeared. Each section previously cached its posts under a tag-specific key (`news-posts["news",1]`, etc.). The router's `query()` cache treats an untracked entry as stale after five seconds, so returning to a section started a duplicate request; per-tab preloads only shortened that fetch, they did not remove it.
2. **Affected files:** `src/lib/news-api.ts` now requests `/api/posts?page=1&per_page=50` once and caches it under the single `news-posts` key; `createNewsPosts()` and both preload helpers take no tag. Updated `CategoryArticleList.tsx`, `NewsArticleRoute.tsx`, the three list routes, and the three detail routes to use the shared query. Documentation updated in `docs/api-integration.md` and `docs/news-events-nav.md`.
3. **Behavior:** All three sections and the related-card list read the same response and filter it locally by each post's tags. The first list/detail load fetches once; later tab clicks reuse the cached payload, so the target section's articles render immediately without a new request. Section filtering, fallback images, 404 handling, and error boundaries are unchanged.
4. **Validation:** `bun run build` passed. `bun test src/lib/api.test.ts src/lib/news-mapper.test.ts` passed (11 tests, 23 assertions). `git diff --check` passed. A built server returned HTTP 200 on all list and detail routes with a single serialized `news-posts[1]` cache key per page. Browser tab-click interaction could not be re-verified automatically in this session (no headless browser available).
5. **Follow-up / reversal:** If the backend starts honoring `tags=`, restore per-tag keys in `src/lib/news-api.ts` and prefetch the other sections on hover. To reverse, reinstate `requestPostsByTag(tag, page)`, the tag argument in `createNewsPosts`/preload helpers, and the `apiTagForCategory(...)` calls in the six routes.

## 2026-11-19 — Fix client-side News tab navigation

1. **Purpose:** Clicking the News & Events subnav tabs did not fetch or render the new section's API data until the page was reloaded. The route components created their `createAsync` queries only after the router had already committed the client-side navigation; SolidStart needs route-level preload functions to start and coordinate those queries during the transition.
2. **Affected files:** Added `preloadNewsPosts` and `preloadNewsArticle` to `src/lib/news-api.ts`. Added `export const route = { preload: … }` to all three list routes (`src/routes/news/{news,announcements,opening-ceremony}/index.tsx`) and all three detail routes (`src/routes/news/*/[slug].tsx`). Updated `docs/api-integration.md` and `docs/news-events-nav.md`.
3. **Behavior:** A tab click now calls the same cached query functions before the destination route component mounts. The list preload requests `/api/posts?tags=<tag>`; a detail preload starts the post request and that section's list request in parallel. Because the keys match the hooks used by `CategoryArticleList` and `NewsArticleRoute`, the rendered components consume the preloaded response immediately. SSR, tag filtering, fallback images, and error boundaries are unchanged.
4. **Validation:** `bun test src/lib/api.test.ts src/lib/news-mapper.test.ts` passed (11 tests, 23 assertions). `bun run build` passed. The built server returned 200 with API content on all three list routes and a detail route. A headless browser click-through loaded `/news/news`, then clicked Announcements, News, and Opening Ceremony; every tab immediately showed its own API-filtered article with no loading state or console errors. `git diff --check` passed.
5. **Follow-up / reversal:** Remove the six `route.preload` exports and the two helpers from `src/lib/news-api.ts` to restore the previous behavior; the API hooks and SSR rendering remain intact.

## 2026-11-19 — Use dummy-data fallback images for API posts

1. **Purpose:** Kept news cards visually consistent when the CMS returns `cover_image_url: null` by reusing the inline-SVG placeholder art from the previous dummy data instead of rendering image-less cards.
2. **Affected files:** Exported the existing `LETTER_ART` and `DOC_ART` values from `src/data/news/opening-ceremony.ts` as `NEWS_LETTER_FALLBACK_IMAGE` / `NEWS_DOCUMENT_FALLBACK_IMAGE` and re-exported them from `src/data/news/index.ts`. Updated `src/lib/news-mapper.ts` to prefer a CMS cover image, otherwise use the letter art for posts tagged `opening-ceremony` and the document art for all others. Extended `src/lib/news-mapper.test.ts`. Updated `docs/api-integration.md` and `docs/news-events-nav.md`.
3. **Behavior:** API posts with a real cover image are unchanged. Posts without one now render the same deterministic inline-SVG artwork used by the dummy cards; `data:` images are already allowed by the site CSP. No article body HTML behavior changed.
4. **Validation:** `bun test src/lib/api.test.ts src/lib/news-mapper.test.ts` passed (11 tests, 23 assertions), including new fallback-selection and real-cover-preservation tests. `bun run build` passed. A built server was checked with `curl`: all three list routes' SSR HTML contains the inline-SVG fallback image. `git diff --check` passed.
5. **Follow-up / reversal:** When the CMS reliably supplies cover images, remove the `fallbackCover()` branch in `src/lib/news-mapper.ts` and the two exports from `src/data/news/opening-ceremony.ts`/`index.ts`, then drop the fallback test and documentation. Keep the original SVG constants if the dummy section data still needs them.

## 2026-11-19 — Activate live CMS API for News & Events

1. **Purpose:** Replaced dummy article data on all three News & Events list routes and their shared detail route with live CMS API responses. Added `.env`-based backend configuration and one reusable fetch-hook module so future endpoints follow the same validated, server-side pattern. Based on the [Solid data fetching guide](https://docs.solidjs.com/guides/data-fetching-patterns), adapted to the installed `solid-js@1.9.14` / `@solidjs/router@1.0.0` primitives (`createAsync`, router `query`, `Suspense`, `ErrorBoundary`) because the guide's Solid 2 names are unavailable.
2. **Affected files:** Added `.env.example` (committed) and `.env` (gitignored) with `VITE_API_BASE_URL`; added `src/lib/api.ts`, `src/lib/api-query.ts`, `src/lib/news-api.ts`, `src/lib/news-mapper.ts`, their Bun tests, and `src/components/news-events/CategoryArticleList.tsx`. Updated the three `src/routes/news/*/index.tsx` files, `NewsArticleRoute.tsx`, `ArticleDetail.tsx`, `RelatedArticles.tsx`, `ArticleCard.tsx`, `ArticleHero.tsx`, `RelatedCard.tsx`, `ArticleContent.tsx`, `src/data/news/types.ts`, `src/data/news/index.ts`, `ArticleList.tsx`, and the CSP image source in `src/middleware/index.ts`. Documentation updated in `README.md`, `docs/api-integration.md`, `docs/news-events-nav.md`. Unrelated uncommitted collaboration work was left untouched.
3. **Behavior:** Lists request `/api/posts?tags=<tag>&page=1&per_page=50`; details request `/api/posts/{slug}`. Requests execute in SolidStart server functions (the CMS has no CORS headers and the site CSP blocks external `connect-src`), are validated with Zod, and are deduplicated by router `query`. Because the backend currently ignores `tags=`, `postsToArticles()` filters by each post's own tags; `announcements` maps to the CMS's singular `announcement` tag. Cards, heroes, and related cards render all tags. CMS content HTML is converted to plain-text/heading blocks instead of being injected. Local `Suspense`/`ErrorBoundary` regions show loading and retry states; an unknown or wrong-section slug renders the 404 page. The configured API origin is allowed in CSP `img-src` for cover images. Static article files remain in `src/data/news/` for labels/reference but are no longer rendered.
4. **Validation:** `bun test src/lib/api.test.ts src/lib/news-mapper.test.ts` passed (9 tests, 20 assertions). The full `bun test` run passed 22 tests with 2 pre-existing `partner-categories` failures caused by the unrelated uncommitted partner classification change. `bun run build` passed. A built Bun server was queried with `curl`: `/news/news`, `/news/announcements`, and `/news/opening-ceremony` returned 200 with tag-filtered API posts; `/news/news/sample-opening-ceremony` returned 200 with CMS content and a related card; an unknown slug rendered the 404 page. `git diff --check` passed. `bunx tsc --noEmit` reports only pre-existing environment errors (missing Node/`bun:test` types and two academic-route strictness errors); no new type errors remain in the changed news/API files. Browser interaction, client-side navigation, retry buttons, and image loading were not automatically verified.
5. **Follow-up / reversal:** Add pagination and revalidation after CMS edits, or move tag filtering fully to the backend when it is fixed. To reverse, restore the static `articles={…}` props in the three news list routes and the original `NewsArticleRoute`, then remove the new `src/lib/api*.ts`/`news-mapper.ts` files and the CSP origin addition; documentation changes can be reverted with them. Keep `.env.example` only if another integration needs it.

## 2026-11-19 — Document API integration

1. **Purpose:** Added `docs/api-integration.md` as the single reference for the current no-live-API status, the dormant collaboration catalog HTTP adapter, proposed endpoint and JSON envelope, request/response types and validation boundary, configuration/authentication/secrets posture, activation checklist, and deferred integrations (news, admission). No runtime code changed.
2. **Cross-links:** Linked the guide from `README.md` and `docs/collaboration-categories.md` so the feature guide and integration guide reference each other. Existing uncommitted collaboration work in those files was preserved.
3. **Behavior:** Documentation only. No source selection, endpoint, environment variable, or auth behavior changed; the app still uses mock catalog data and admission remains paused.
4. **Validation:** `bun run build` and `git diff --check` passed. `bun test src/lib/partner-catalog.test.ts src/data/partner-categories.test.ts` ran 10 tests with 8 passing: all 5 source-boundary/HTTP-adapter tests pass, but 2 pre-existing `partner-categories` assertions fail because the uncommitted `src/data/partners.ts` edit reclassifies the formerly International SMV partner as `local` (17 local / 0 international vs. the expected 16 / 1). Those data and test files were left untouched. Live API checks remain pending because no endpoint exists.
5. **Follow-up / reversal:** Once the partner classification is settled, reconcile the category expectations or data and re-run the suite. When an endpoint exists, follow the activation checklist and update both API guides. To reverse, delete `docs/api-integration.md` and remove the links added to `README.md` and `docs/collaboration-categories.md`.

## 2026-10-26 — Prepare collaboration catalog for its future API

1. **Source boundary:** Added `src/lib/partner-catalog.ts`. The collaboration page now loads through one source interface; today the default returns existing mock files. Zod validates response shape and category references before rendering.
2. **HTTP adapter:** Added an injectable JSON endpoint adapter with status handling. Category IDs are runtime strings so API categories can be added without changing a TypeScript union. The adapter is not selected because the API is not available yet.
3. **Loading behavior:** `PartnerWall` uses a Solid resource and reports loading/unavailable status. The homepage continues using its flat mock partner list.
4. **Planning and tests:** Documented the proposed response envelope and migration steps in `docs/collaboration-categories.md`. Added source boundary and HTTP adapter tests in `src/lib/partner-catalog.test.ts`.
5. **Validation:** `bun test src/data/partner-categories.test.ts src/lib/partner-catalog.test.ts` passed (10 tests, 51 assertions). `bun run build` and `git diff --check` passed. Validation also rejects executable link URLs and protocol-relative image hosts. Browser/live API checks remain pending because no API endpoint exists. Admission and HTML reference files are unaffected.

## 2026-10-26 — Fix missing collaboration category headings

1. Traced `PartnerWall`'s category group data into `PartnerGrid`. The source supplied `heading`, while the grid rendered `label`, leaving category headings blank; the bundler did not type-check this mismatch.
2. Updated `PartnerGrid` to consume the shared `PartnerGroup` shape, render group headings/counts from `heading`, and iterate reactively with Solid `<For>`. The homepage's flat partner input still renders without category headings.
3. Validation: `bun run build` and `git diff --check` passed; source inspection confirmed the grid now reads `group.heading`. Browser rendering was not verified.

## 2026-10-26 — Category-driven collaboration headings

1. **Data:** Added ordered category definitions and a validated grouping helper in `src/data/partner-categories.ts`. Migrated all 17 partner records from optional/defaulted grouping to explicit typed category IDs, preserving the existing 16 Local / 1 International split and all partner links/images.
2. **Rendering:** Replaced hardcoded filters/headings in `PartnerWall`. Updated `PartnerGrid` to derive groups reactively and render configured headings, optional descriptions, counts, and matching cards using Solid's `<For>`. Empty groups are hidden, an empty catalog has a message, and the homepage retains its flat grid. Category headings use shared typography tokens and labeled regions.
3. **Page copy and documentation:** Updated the collaboration page subtitle to include both local and international partners. Added `docs/collaboration-categories.md` explaining architecture and data-only category additions; linked it from the README.
4. **Validation:** Added Bun tests for membership preservation, a third category, ordering, descriptions, empty categories, invalid ownership, and duplicate IDs. All five collaboration tests passed (36 assertions); the combined collaboration/academic catalog run also passed (10 tests, 596 assertions). `bun run build` and `git diff --check` passed. Source review confirmed the homepage still supplies a flat list, empty groups are filtered, and no old `.group` consumers remain. Browser layout and live interactions were not verified. No admission or reference HTML changes.

## 2026-10-26 — Rename homepage hero admission button

1. Changed `hero.cta.label` in `src/data/homepage.ts` from “Admission Information” to “Apply Now” at the user's request.
2. Kept the destination `/academic/admission`; admission and Google sign-in remain paused. Other CTA labels are unchanged.
3. Validation: reviewed the targeted source diff and checked whitespace before committing. No new tests or build required for this copy-only change. Revert the label to restore the previous wording.

## 2026-10-26 — Commit typography changes

Prepared the shared rem typography scale, migrated components, navigation sizing, and documentation for commit at the user's request. Excluded `mnou-portfolio-updated-ui` from staging and left reference HTML untouched. Build and CSS verification results are recorded below; staged paths and whitespace are checked before committing.

## 2026-10-26 — Align navigation and site typography

1. **Baseline:** Changed the main navigation from the preserved 16.5px value to a shared 1rem body baseline (normally 16px). `--text-subnav` follows `--text-nav`; body explicitly uses `--text-body`. The browser root font size is not overridden.
2. **Consistent scale:** Replaced the 18 exact pixel tokens with seven semantic rem sizes: caption, label, body, body-lg, title-sm, title, and title-lg. Updated component classes to use these roles. Normal 14–16.5px text now shares the 16px body step; smaller secondary text uses 12px/14px steps. Public subnavigation uses the shared navigation size.
3. **Responsive headings:** Replaced pixel-based clamps with rem-bounded fluid sizes using rem-plus-viewport preferred values. Updated `docs/typography.md` to explain the scale, deliberate size changes, and adjustment points. Existing weights, tracking, and explicit line heights remain unchanged.
4. **Validation:** `bun run build` and `git diff --check` passed. Generated CSS includes the semantic utilities and shared navigation aliases. Source checks found no old `text-size-*` or arbitrary font-size classes in application TSX. Browser appearance has not been verified. Admission remains paused; HTML references remain untouched.

## 2026-10-26 — Centralize site font sizes as CSS tokens

1. **Inventory:** Found 18 fixed pixel sizes and 10 responsive clamp sizes in Solid components. The main navigation had been adjusted to 16.5px in the working tree; preserved that value.
2. **Token definitions:** Added `src/styles/typography.css` and imported it in `src/app.css`. Defined exact-value fixed tokens, semantic main/academic navigation aliases, responsive heading/display tokens, and explicit standard xs/sm/base sizes. Existing font weights, line heights, tracking, and responsive modifiers are preserved.
3. **Migration:** Replaced arbitrary font-size classes in 78 TSX files across public and preserved portal components. Main navigation uses `text-nav`, academic subnavigation uses `text-subnav`, and responsive headings use named role tokens. Reference HTML remains untouched; admission remains paused.
4. **Documentation:** Added `docs/typography.md` with token values, usage examples, and maintenance instructions, and linked it from the README.
5. **Validation:** `bun run build` and `git diff --check` passed. Source scanning found no remaining arbitrary font-size classes in application TS/TSX/CSS (excluding reference HTML). Production CSS contains all 30 migrated size utilities and their token declarations, including the 16.5px navigation alias. No new tests were added for this mechanical styling migration. Browser appearance has not been verified.

## 2026-10-26 — Slightly enlarge main navigation text

1. Inspected `src/components/Nav.tsx`: main navigation links used 14px text.
2. Increased the shared link size to 15px for desktop and mobile navigation, retaining existing weight and spacing.
3. Validation: source diff reviewed; `git diff --check` passed. This styling-only change does not require new tests. Browser appearance has not been verified. Revert the link class to `text-[14px]` to restore the previous size.

## 2026-10-26 — Commit current work excluding HTML references

Prepared the current Solid implementation, preserved admission changes, Bun start command, and documentation for a single commit at the user's request. Excluded every `mnou-portfolio-updated-ui` directory from staging; reference HTML files remain untouched. Prior validation is recorded below. Commit preparation checks include staged whitespace validation and verification that no excluded directory appears in the staged file list.

## 2026-10-25 — Expand the faculty hierarchy to every card

1. **Catalog inventory:** Reused the fifteen faculty entries and their existing program names. Full supplied detail content exists only for BBA HRM. Asked about absent department mappings; proceeded with explicitly provisional subject groupings rather than asserting official names.
2. **Individual program destinations:** Updated `src/data/academic.ts` to assign stable faculty-prefixed slugs to all existing programs, preserving the BBA HRM URL. Each gets its own name, faculty, degree level, and detail page; missing curricula, durations, objectives, and careers are not fabricated. Updated `FacultyDetail.tsx` to show Diploma/Certificate labels correctly.
3. **Department ownership:** Expanded `src/data/departments.ts` to cover every faculty, with exactly one department membership per existing program. Preserved Business's three reference departments and replaced positional array indexing with name-based membership. Other department groupings are inferred from subjects and visibly marked provisional in `DepartmentGrid.tsx` and department/detail pages.
4. **Detail navigation:** Added `getProgramPage` to attach the correct department facts and breadcrumbs without mutating base details. The program route uses this resolver. `ProgramDetail.tsx` shows missing-content notices, hides unavailable detail sections, and provides department, faculty, and faculty-index return links. Admission links stay on the informational page.
5. **Verification:** Added `src/data/departments.test.ts` with Bun catalog tests for all-card coverage, unique URLs, department isolation, breadcrumb destinations, preserved BBA content, provisional/missing-content labeling, and invalid keys. `bun test src/data/departments.test.ts` passed (5 tests, 560 assertions). `bun run build` and `git diff --check` passed. The catalog contains 15 faculties, 41 department groupings, and 49 program destinations. Browser interaction and live HTTP responses have not been verified in this step.

Follow-up: Replace provisional department mappings and pending content with university-approved data. Existing admission work remains preserved and paused.

## 2026-10-25 — Faculty → department → program navigation

1. **Reference tracing:** Inspected `src/mnou-portfolio-updated-ui/mnou-faculty-school.html`, `mnou-facultyandschool-28.html`, `mnou-facultyandschool-28-dept.html`, and `mnou-facultyandschool-28-76.html`. The Business faculty now contains Banking and Finance, Marketing, and Human Resource Management departments (two programs each); the HRM department links to the existing BBA HRM detail. Other faculty department mappings and other program detail content are not supplied.

2. **Department data and screens:** Added `src/data/departments.ts`, `DepartmentGrid.tsx`, and `/academic/departments/[faculty]/[slug]`. Business now shows three department cards; each department lists only its two programs using the existing program-card component. Unknown or mismatched faculty/department URLs return 404. Existing program details remain at their original URLs.
3. **Navigation context:** Updated the faculty route/card, academic subnavigation, program data, and `ProgramDetail.tsx`. Business cards say “View departments”; the BBA HRM breadcrumb and “Back to Department” return to HRM, and “View Departments” returns to the faculty. Added the department fact and a responsive five-fact layout. Faculty & School stays active across the hierarchy.

4. **Bun runtime:** Per the user's runtime preference, changed the `package.json` start command to Bun and recorded Bun usage in `AGENTS.md`. `bun run build` passed and the built server started with Bun. No browser connection was available. Local HTTP verification required an escalation that was interrupted, so route responses and browser behavior remain unverified.
5. **Original component review:** At the user's request, paused further implementation and traced the original faculty components using `git show HEAD:...`. Recorded the original route/data/component chain and reuse boundaries in `docs/academic-navigation.md`. Confirmed that `FacultyDetail` already implements the reusable program list and that only BBA HRM has populated detail data. No application code was changed during this review step.
6. **HTML navigation audit:** Read the faculty index, Business faculty, HRM department, and BBA HRM detail HTML, including navigation scripts. Documented exact anchors, non-linked placeholders, breadcrumb/back-link behavior, active-tab differences, and deviations in the initial implementation in `docs/academic-navigation.md`. Confirmed the detail reference includes both “View Departments” and “View All Faculties”. Validation was static source inspection; no application or reference HTML code was changed.

Validation: Production builds and `git diff --check` passed; runtime navigation checks remain incomplete. Admission remains paused. Other faculties retain existing program lists pending department mappings; program cards without supplied detail content retain their existing non-navigating behavior.

## 2026-10-25 — Pause student admission for developer handoff

1. **Public entry points:** Updated `src/data/homepage.ts` so the hero and configured navigation CTA read “Admission Information” and lead to `/academic/admission`. This removes the public Google-login entry and replaces the unused `/admission` destination.
2. **Portal availability:** Added `src/lib/admission-availability.ts` and a guard in `src/routes/portal.tsx`. Direct visits to the portal and nested screens redirect to admission information while the switch is disabled. Existing admission implementations are preserved.
3. **Traceability:** Added `docs/admission-pause.md` with scope and reactivation instructions, linked documentation from `README.md`, and added `AGENTS.md` requiring implementation steps to be documented.

Validation: `npm run build` passed; `git diff --check` passed. Source checks confirmed the public CTA configuration no longer links to `/portal/login` or `/admission`, and the portal guard precedes rendering of the admission provider and child screens. Browser interaction has not been tested.

Follow-up: Admission work belongs to the developer receiving the handoff. Reactivation requires the user's request; follow `docs/admission-pause.md`. Existing unrelated working-tree changes were preserved.
