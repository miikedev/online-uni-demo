import { createMiddleware } from "@solidjs/start/middleware";

const isDev = import.meta.env.DEV;

// CMS cover images are cross-origin. Allow only the configured backend origin
// rather than opening img-src to every https host.
const apiImageSource = (() => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  if (!baseUrl) return null;
  try {
    return new URL(baseUrl).origin;
  } catch {
    return null;
  }
})();

// Strict CSP with a per-request nonce placeholder. SolidStart's SSR output
// includes two inline scripts (the `_$HY` hydration bootstrap and the `$R`
// streaming-RPC serializer), so `script-src 'self'` alone blocks hydration
// and every <Reveal> section below the hero stays at opacity-0. The same
// nonce is stamped on those scripts via createHandler's `nonce` option
// (entry-server.tsx), which SolidStart applies to all scripts it emits.
function contentSecurityPolicy(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data:${apiImageSource ? ` ${apiImageSource}` : ""}`,
    "font-src 'self' data:",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export default createMiddleware([
  async (event, next) => {
    const nonce = randomBytes16Base64();
    // Read back from createHandler's options fn (entry-server.tsx) via the
    // PageEvent's nativeEvent.context.
    event.context.solidNonce = nonce;
    // Set CSP on the event response instead of rebuilding the Response returned
    // by next(): server-function RPC results are streamed through that Response,
    // and wrapping it with `new Response(response.body, ...)` detaches the stream
    // so client-side query() fetches receive an empty body (no news data).
    event.res.headers.set("Content-Security-Policy", contentSecurityPolicy(nonce));

    if (isDev) {
      // Strip control characters (e.g. CR/LF) before logging to prevent log
      // injection/forging via crafted request URLs.
      const safeUrl = event.req.url.replace(/[\r\n]+/g, "");
      console.log("Request received:", safeUrl);
      const startedAt = Date.now();
      const response = await next();
      console.log(`Request took ${Date.now() - startedAt}ms`);
      return response;
    }

    return next();
  },
]);

// Web Crypto is available in the server runtime; no Node type dependency.
function randomBytes16Base64(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes));
}
