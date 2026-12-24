import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { site } from "./src/content/site";
import { robotsTxt, routeObjectKey, sitemapXml, spaRoutes } from "./src/content/sitemap";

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

// HTTP 404 real: una copia de index.html por ruta válida (<ruta>/index.html) y
// 404.html para el resto. La función viewer-request de CloudFront reescribe las
// rutas sin extensión a <ruta>/index.html; si el objeto no existe, CloudFront
// sirve 404.html con estado 404 y la SPA pinta la página de error.
function routeFiles(): Plugin {
  let outDir = "dist";
  return {
    name: "novus-route-files",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    writeBundle() {
      const index = join(outDir, "index.html");
      for (const route of spaRoutes()) {
        const key = routeObjectKey(route);
        if (key === "index.html") continue;
        const target = join(outDir, key);
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(index, target);
      }
      copyFileSync(index, join(outDir, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles(), routeFiles()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
