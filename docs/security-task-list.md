# Security Hardening — Task List

Tracking follow-up work from the security review performed on branch
`security/hardening-fixes`. See git history on that branch for the fixes
already applied.

## Done

- [x] Add security headers / CSP via `nitro.routeRules` in `vite.config.ts`
- [x] Gate request-logging middleware behind dev mode + strip CR/LF
      (`src/middleware/index.ts`)
- [x] Guard `[slug]` route lookups with `Object.hasOwn()`
      (`src/routes/academic/faculties/[slug].tsx`,
      `src/routes/academic/programs/[slug].tsx`)
- [x] Patch transitive vulnerable deps (`picomatch`, `browserslist`) via
      `overrides` / `pnpm.overrides` in `package.json`
- [x] Commit the above fixes to `security/hardening-fixes`

## Not Yet Done

- [ ] Refactor `innerHTML` usage for SVG icons to a safer pattern
      (`src/components/about/AboutFaculty.tsx:19`,
      `src/components/academic/FacultyCard.tsx:21`). Currently low risk
      since icon data is hardcoded, but should be addressed before icon
      data is ever sourced from a CMS/admin panel. Consider dedicated icon
      components or a sanitizer (e.g. DOMPurify with an SVG profile) if the
      data source becomes dynamic.
- [ ] Move off the beta `nitro` release (`^3.0.260610-beta`) once a stable
      GA version is available; beta channels don't reliably backport
      security fixes.
- [ ] Confirm `vite ^8.0.0` and `@solidjs/start ^2.0.0` are tracking stable
      releases, not release candidates, and keep them current.
- [ ] Consolidate on a single package manager lockfile (both `bun.lock` and
      `pnpm-lock.yaml` are currently committed and maintained in parallel,
      which risks drift).
- [ ] Resolve pre-existing peer dependency warning:
      `@tailwindcss/vite@4.2.1` expects `vite@"^5.2.0 || ^6 || ^7"` but
      `vite@8.1.4` is installed.
- [ ] Re-run `pnpm audit` / `bun pm scan` periodically (e.g. in CI) to catch
      new transitive vulnerabilities early.
- [ ] If/when server routes, forms, or auth are added to the app, revisit
      the "not applicable" categories from the original review: CSRF
      protection, input validation, CORS configuration, SSRF/command
      injection checks, and secret handling via non-`VITE_`-prefixed env
      vars.
