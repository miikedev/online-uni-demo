import { createMiddleware } from "@solidjs/start/middleware";

const isDev = import.meta.env.DEV;

export default createMiddleware([
  async (event, next) => {
    if (!isDev) {
      return next();
    }

    // Strip control characters (e.g. CR/LF) before logging to prevent log
    // injection/forging via crafted request URLs.
    const safeUrl = event.req.url.replace(/[\r\n]+/g, "");
    console.log("Request received:", safeUrl);
    const startedAt = Date.now();

    const response = await next();

    console.log(`Request took ${Date.now() - startedAt}ms`);
    return response;
  },
]);