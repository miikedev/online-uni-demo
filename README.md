# SolidStart

News & Events lists and article details are now driven by the live CMS API, filtered by tag and validated at the network boundary. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` for your environment. See [API integration](docs/api-integration.md) and [news & events navigation](docs/news-events-nav.md).

Collaboration headings still use a validated catalog source that is mock backed today and prepared for a future API. See [collaboration category and API planning](docs/collaboration-categories.md).

## Project status and implementation history

Student admission and Google sign-in are temporarily paused; their source is preserved for the developer handoff. See [admission pause and reactivation](docs/admission-pause.md).

Record every implementation step and its validation in the [implementation change log](docs/change-log.md). Repository working agreements are in [AGENTS.md](AGENTS.md).

Site font sizes are centralized in `src/styles/typography.css`; see the [typography token guide](docs/typography.md) for usage and adjustments.

Collaboration headings and groups use a validated catalog source that is mock backed today and prepared for an API. See [collaboration categories and API planning](docs/collaboration-categories.md).

The [academic navigation documentation](docs/academic-navigation.md) traces faculty → department → program pages, explains provisional content, and lists maintenance checks. Use `bun test src/data/departments.test.ts` for catalog validation, `bun run build` to build, and `bun run start` to serve the built app with Bun.

Everything you need to build a Solid project, powered by [`solid-start`](https://start.solidjs.com);

## Error pages

- **404** — rendered by the catch-all route `src/routes/[...404].tsx`.
- **500** — rendered by the `ErrorBoundary` fallback in `src/app.tsx`.
- **503** — served at the hosting/CDN level (the app can't render itself while it's down). Use the static `mnou-503.html` at the repo root as the maintenance page and configure your host to serve it (e.g. `--page=mnou-503.html` on Vercel/Netlify during maintenance).

Error copy lives in `errorPages` in `src/data/pages.ts`; the shared layout is `src/components/ErrorPage.tsx`.

## Creating a project

```bash
# create a new project in the current directory
npm init solid@latest

# create a new project in my-app
npm init solid@latest my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

Solid apps are built with _presets_, which optimise your project for deployment to different environments.

By default, `npm run build` will generate a Node app that you can run with `npm start`. To use a different preset, add it to the `devDependencies` in `package.json` and specify in your `app.config.js`.

## This project was created with the [Solid CLI](https://github.com/solidjs-community/solid-cli)
