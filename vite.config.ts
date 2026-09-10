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
    nitro()
  ]
});
