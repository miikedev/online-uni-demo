# Implementation change log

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
