# Project working agreements

- Use Bun for project commands and runtime verification; the user runs this project with Bun.

- Student admission, including Google sign-in, is postponed and handed off to another developer. Preserve its source code. Keep public navigation away from the login/onboarding flow and keep the portal paused until the user explicitly requests reactivation. See `docs/admission-pause.md`.
- Document every implementation step in `docs/change-log.md`: date, purpose, affected files, behavior changes, validation performed and its result, and any follow-up or reversal instructions. Update relevant feature documentation with the code so future developers can trace decisions.
- Preserve unrelated uncommitted changes.
