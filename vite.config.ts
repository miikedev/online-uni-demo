import { defineConfig } from "vite";
import { nitro } from "nitro/vite";
import { solidStart } from "@solidjs/start/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  build: {
    cssMinify: false,
  },
  plugins: [
    solidStart({middleware: "./src/middleware/index.ts"}),
    tailwindcss(),
    nitro({
      routeRules: {
        "/**": {
          headers: {
            "X-Content-Type-Options": "nosniff",
            "X-Frame-Options": "DENY",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
            "Strict-Transport-Security":
              "max-age=63072000; includeSubDomains; preload",
            // Content-Security-Policy is served per-request from
            // src/middleware/index.ts with a request-scoped script nonce.
          },
        },
      },
    }),
  ]
});
