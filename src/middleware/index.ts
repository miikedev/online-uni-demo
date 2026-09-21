import { createMiddleware } from "@solidjs/start/middleware";

const isDev = import.meta.env.DEV;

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
    "img-src 'self' data:",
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

    if (isDev) {
      // Strip control characters (e.g. CR/LF) before logging to prevent log
      // injection/forging via crafted request URLs.
      const safeUrl = event.req.url.replace(/[\r\n]+/g, "");
      console.log("Request received:", safeUrl);
      const startedAt = Date.now();
      const response = (await next()) as Response;
      console.log(`Request took ${Date.now() - startedAt}ms`);
      return withCsp(response, nonce);
    }

    return withCsp((await next()) as Response, nonce);
  },
]);

// Web Crypto is available in the server runtime; no Node type dependency.
function randomBytes16Base64(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes));
}

function withCsp(response: Response, nonce: string): Response {
  const headers = new Headers(response.headers);
  headers.set("Content-Security-Policy", contentSecurityPolicy(nonce));
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}