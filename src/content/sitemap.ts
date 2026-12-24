import { demoMap, legacySlugMap, products } from "./portfolio.ts";

// Rutas públicas indexables (las de router.tsx sin parámetros). Las páginas de
// error no entran: solo existen como respuesta de la SPA.
export const staticRoutes = [
  "/",
  "/services",
  "/solutions",
  "/experience",
  "/about",
  "/cases",
  "/contact",
  "/privacy",
  "/data-treatment",
  "/terms",
] as const;

/**
 * Rutas del sitemap: estáticas, una ficha por producto y una página por demo
 * disponible. Las demos sin módulo (p. ej. una reservada o en preparación) se
 * omiten para no indexar estados de espera.
 */
export function sitemapPaths(availableDemos: readonly string[]): string[] {
  const demos = [...new Set(availableDemos)]
    .filter((id) => Object.prototype.hasOwnProperty.call(demoMap, id))
    .sort();
  return [
    ...staticRoutes,
    ...products.map((p) => `/solutions/${p.slug}`),
    ...demos.map((id) => `/experience/${id}`),
  ];
}

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function sitemapXml(siteUrl: string, availableDemos: readonly string[]): string {
  const base = siteUrl.replace(/\/+$/, "");
  const urls = sitemapPaths(availableDemos)
    .map((path) => `  <url><loc>${escapeXml(base + path)}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// El dominio de DEV ya responde con X-Robots-Tag: noindex desde CloudFront, por
// lo que el mismo robots.txt sirve para ambos entornos.
export function robotsTxt(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl.replace(/\/+$/, "")}/sitemap.xml\n`;
}

/**
 * Rutas que la SPA resuelve con contenido (HTTP 200): las del sitemap con todas
 * las demos del catálogo (D08 muestra su estado de espera) y los alias heredados
 * de /solutions que redirigen en el cliente. Cualquier otra ruta responde 404
 * desde CloudFront. Cada una se publica como <ruta>/index.html.
 */
export function spaRoutes(): string[] {
  return [
    ...sitemapPaths(Object.keys(demoMap)),
    ...Object.keys(legacySlugMap).map((slug) => `/solutions/${slug}`),
  ];
}

/** Clave del objeto en S3 que sirve una ruta (la función de CloudFront usa la misma regla). */
export function routeObjectKey(path: string): string {
  const clean = path.replace(/\/+$/, "");
  return clean === "" ? "index.html" : `${clean.slice(1)}/index.html`;
}
