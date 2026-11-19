import { createAsync } from "@solidjs/router";

/** One reusable Solid hook for any validated endpoint. Each endpoint supplies
 * its own server function (see src/lib/news-api.ts); the hook owns the reactive
 * request, caching, and stale-while-reloading behavior from createAsync. */
export function createApiQuery<Args extends unknown[], Result>(
  request: (...args: Args) => Promise<Result>,
  args: () => Args,
) {
  return createAsync(() => request(...args()));
}
