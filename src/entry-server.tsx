// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

export default createHandler(
  () => (
    <StartServer
      document={({ assets, children, scripts }) => (
        <html lang="en">
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <link rel="icon" href="/mnou-original-logo.png" />
            {assets}
          </head>
          <body>
            <div id="app">{children}</div>
            {scripts}
          </body>
        </html>
      )}
    />
  ),
  // Per-request CSP nonce generated in src/middleware/index.ts. SolidStart
  // stamps it onto every script it emits (inline `_$HY`/`$R` hydration
  // scripts, the entry-client module, assets, and redirect scripts) so the
  // strict `script-src 'self' 'nonce-…'` CSP lets hydration run.
  (context) => ({ nonce: context.nativeEvent.context.solidNonce as string | undefined }),
);