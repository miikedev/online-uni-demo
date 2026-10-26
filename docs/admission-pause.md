# Admission portal pause

Date: 2026-10-25

Student admission, including Google sign-in, is postponed while another developer owns that work. Existing portal routes, components, schemas, and state remain in the repository for the handoff.

## Current behavior

- Public admission calls to action lead to `/academic/admission`, the existing Coming soon page, and use the label “Admission Information.”
- The parent layout in `src/routes/portal.tsx` redirects `/portal` and its nested routes to that page. This includes bookmarked login, Google onboarding, registration, and profile URLs.
- `src/lib/admission-availability.ts` holds the disabled switch and redirect destination. This is a temporary availability gate, not authentication or authorization.
- The admission prototype remains in memory only; this change does not implement Google authentication, persistence, uploads, or submission APIs.

## Reactivation

Only reactivate at the user's request after coordinating with the developer handling admission:

1. Review the handed-off implementation and its authentication and data flows.
2. Set `ADMISSION_PORTAL_ENABLED` to `true`.
3. Update the public calls to action in `src/data/homepage.ts` to the agreed entry route and label.
4. Verify direct visits and client navigation through sign-in, onboarding, registration, and logout.
5. Record the changes and verification in `docs/change-log.md`.

## Documentation convention

Record each implementation step in `docs/change-log.md`. Link the affected files and describe purpose, observable behavior, verification, and follow-up. Keep this document current when admission availability changes.
