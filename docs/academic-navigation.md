# Academic navigation: original component trace

## Current Solid implementation — all faculties

As of the latest implementation, every faculty card leads through department selection and a department-specific program list to individual program details. The catalog covers 15 faculties, 41 department groupings, and 49 program destinations.

- `src/data/academic.ts` retains the faculty/program inventory and full BBA HRM details. It assigns missing program slugs using a faculty prefix, preventing collisions between identically named programs in different faculties. Other details expose known name/faculty/level data with `detailsPending: true` and no invented curriculum, duration, or career information.
- `src/data/departments.ts` groups the existing programs by subject. Business keeps its three reference department names; other groupings carry `provisional: true` and are visibly described as awaiting confirmation. These inferred groupings must be replaced with approved institutional mappings before being treated as official.
- `DepartmentGrid` renders each faculty's departments. `/academic/departments/[faculty]/[slug]` resolves the department within its faculty and reuses `FacultyDetail` to list only its programs. Unknown combinations return 404.
- `/academic/programs/[slug]` calls `getProgramPage` to attach the owning department, facts, and breadcrumbs. `ProgramDetail` offers “Back to Department”, “View Departments”, and “View All Faculties”. Missing content is explicitly labeled and empty detailed sections are hidden.
- Diploma and certificate cards display their correct level. Existing BBA HRM bookmarks continue to work. The separate Degree Program tab's existing destinations are preserved.
- Admission remains paused; program-page admission links lead to `/academic/admission`.

### Maintaining the data

1. Update faculty programs in `facultyPages`; keep established slugs stable when renaming programs.
2. Replace the inferred grouping logic in `departments.ts` with supplied department names/memberships as they become available; mark confirmed mappings non-provisional.
3. Add approved detail entries to `programPages` using the matching slug. Omit `detailsPending` for complete entries; generated fallback details never replace supplied entries.
4. Run `bun test src/data/departments.test.ts` and `bun run build`, then document results in `docs/change-log.md`.

Validation: all five catalog tests (560 assertions) and the Bun-invoked production build passed. Browser/live-route checks remain unverified. The original trace and HTML audit below are historical context; limitations noted there describe the earlier implementation.

## Supplied HTML navigation audit

Reviewed the actual anchor tags and scripts on 2026-10-25. These are normal click-through links, not automatic redirects.

| Step | HTML source | Navigation |
| --- | --- | --- |
| Faculty index | `mnou-faculty-school.html:219` | Business and Management Sciences links to `mnou-facultyandschool-28.html`. The other 14 cards are `div` elements without destinations. |
| Faculty departments | `mnou-facultyandschool-28.html:191` | Three department cards: Banking and Finance, Marketing, Human Resource Management; each displays “2 programs”. Only HRM is an anchor, at line 195, linking to `mnou-facultyandschool-28-dept.html`. |
| Department programs | `mnou-facultyandschool-28-dept.html:191` | BCom HRM is a non-linked card. BBA HRM at line 193 links to `mnou-facultyandschool-28-76.html`. |
| Program detail | `mnou-facultyandschool-28-76.html:239` | “Back to Department” returns to the HRM program list. “View Departments” at line 244 returns to the Business faculty. A separate “View All Faculties” link at line 245 returns to the faculty index. |

All paths above are relative to `src/mnou-portfolio-updated-ui/`.

Additional findings:

- Academic is marked active in the main navigation on all four pages. Faculty & School is marked active in the subnavigation only on the index HTML, not on the three descendant pages.
- Breadcrumbs progressively add the faculty, department, and program. The program breadcrumb links both to the Business faculty and the HRM department.
- The index still says “View programs” on the Business card, although its destination now shows departments.
- The scripts handle the mobile navigation toggle, reveal animation, and (on the index) faculty search. They do not add navigation to the non-anchor cards.
- The index displays faculties alphabetically; the Business faculty is second. Department/program lists use two-column cards with a mobile single-column layout.
- The supplied HTML confirms two programs per department but provides the actual program list only for HRM. Banking/Finance and Marketing program membership in the initial implementation was inferred from the existing six-program data, not supplied by separate department HTML pages.
- The initial working-tree implementation adds links for all three Business departments and keeps other faculty routes accessible, going beyond the HTML's clickable sample. It also replaces the program sidebar's “View All Faculties” link with “View Departments”; the reference includes **both**, so that remains a fidelity gap to address when implementation resumes.

This audit changes documentation only. It does not reactivate admission or alter the reference files.

Reviewed 2026-10-25 against Git HEAD (before the department changes in the working tree).

## Original flow

1. `src/routes/academic/faculty-school.tsx` loads `faculties` from `src/data/academic.ts` and renders `FacultySchoolGrid`.
2. `src/components/academic/FacultySchoolGrid.tsx` handles English/Myanmar search, faculty counts, the responsive grid, and the empty-search state. Each result renders `FacultyCard`.
3. `src/components/academic/FacultyCard.tsx` links to `/academic/faculties/{slug}` and displays “View programs”.
4. `src/routes/academic/faculties/[slug].tsx` looks up `facultyPages[slug]`, renders page headings and academic tabs, then passes the data to `FacultyDetail`. Unknown slugs return 404.
5. Despite its name, `src/components/academic/FacultyDetail.tsx` renders the **program card list**, not a department list. Cards with a program slug link to `/academic/programs/{slug}`; cards without a slug have no destination.
6. `src/routes/academic/programs/[slug].tsx` resolves `programPages` and renders `ProgramDetail`, with 404 handling for unknown programs.
7. `src/components/academic/ProgramDetail.tsx` renders facts, overview, objectives, curriculum, careers, and admission information. Originally its return link led directly to the faculty's program list.

## Business and Management Sciences example

The original faculty data contains six programs: three Commerce programs and three Business Administration programs. Only BBA Human Resources Management has a detail slug and a populated `programPages` entry. There is no department model or department component in the original implementation.

Original: Faculty & School → Business faculty → six program cards → BBA HRM detail.

Updated reference: Faculty & School → Business faculty → three department cards → department-specific program cards → BBA HRM detail.

The supplied HTML defines Banking and Finance, Marketing, and Human Resource Management, with two programs each. Only the HRM department and BBA HRM detail are linked through in the reference HTML.

## Reuse boundary

Preserve `FacultySchoolGrid` and its search. Keep `FacultyCard`'s existing faculty route. Insert department selection at the faculty route, reuse `FacultyDetail` for the department's filtered program list, and preserve `ProgramDetail` and existing program URLs while updating breadcrumb and return context. `DegreeProgramTabs` is a separate entry point that also links directly to existing program details; it need not be routed through department selection.

Do not invent department mappings or program-detail content for the other faculties. The current working tree already contains an initial department implementation; further changes and runtime checks were paused at the user's request to review the original components first.
