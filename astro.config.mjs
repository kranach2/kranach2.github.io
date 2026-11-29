// @ts-check
import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Absolute URLs (sitemap, canonical links, link previews) are built from
  // this: the GitHub Pages user site.
  site: "https://kranach2.github.io",
  // info.html rather than info/index.html, so GitHub Pages serves /info
  // directly instead of redirecting to /info/.
  build: { format: "file" },
  env: {
    schema: {
      // Kishor's Cloudflare Web Analytics token. Without it, no beacon.
      CLOUDFLARE_ANALYTICS_TOKEN: envField.string({ context: "server", access: "public", optional: true }),
    },
  },
  vite: { plugins: [tailwindcss()] },
});
