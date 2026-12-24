import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { site } from "./src/content/site";
import { robotsTxt, sitemapXml } from "./src/content/sitemap";

// sitemap.xml y robots.txt generados en cada build desde el catálogo (portfolio.ts)
// y las demos con módulo en src/demos, para que no se desincronicen.
function seoFiles(): Plugin {
  return {
    name: "novus-seo-files",
    apply: "build",
    generateBundle() {
      const demosDir = fileURLToPath(new URL("./src/demos", import.meta.url));
      const demos = readdirSync(demosDir, { withFileTypes: true })
        // Mismo criterio que src/demos/registry.ts: carpeta Dxx con index.tsx.
        .filter((entry) => entry.isDirectory() && existsSync(join(demosDir, entry.name, "index.tsx")))
        .map((entry) => entry.name);
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemapXml(site.url, demos) });
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robotsTxt(site.url) });
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
