import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/content/portfolio.ts";
import { robotsTxt, routeObjectKey, sitemapPaths, sitemapXml, spaRoutes, staticRoutes } from "../src/content/sitemap.ts";
import { demoMap, legacySlugMap } from "../src/content/portfolio.ts";

test("el sitemap incluye rutas estáticas, las 17 fichas y solo las demos disponibles", () => {
  const paths = sitemapPaths(["D02", "D01", "D11", "D01", "_shared", "D8", "D99"]);
  for (const route of staticRoutes) assert.ok(paths.includes(route), route);
  assert.equal(products.length, 17);
  for (const p of products) assert.ok(paths.includes(`/solutions/${p.slug}`), p.slug);
  assert.deepEqual(
    paths.filter((p) => p.startsWith("/experience/")),
    ["/experience/D01", "/experience/D02", "/experience/D11"],
  );
  assert.ok(!paths.includes("/experience/D08"));
  assert.equal(new Set(paths).size, paths.length);
});

test("sitemap.xml y robots.txt usan URLs absolutas sin barra doble", () => {
  const xml = sitemapXml("https://example.test/", ["D01"]);
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
  assert.ok(xml.includes("<loc>https://example.test/</loc>"));
  assert.ok(xml.includes("<loc>https://example.test/experience/D01</loc>"));
  assert.ok(!xml.includes("test//"));
  assert.equal(robotsTxt("https://example.test/"), "User-agent: *\nAllow: /\n\nSitemap: https://example.test/sitemap.xml\n");
});

test("las rutas de la SPA cubren todas las demos, los alias heredados y nada más", () => {
  const routes = spaRoutes();
  assert.equal(new Set(routes).size, routes.length);
  for (const id of Object.keys(demoMap)) assert.ok(routes.includes(`/experience/${id}`), id);
  for (const slug of Object.keys(legacySlugMap)) assert.ok(routes.includes(`/solutions/${slug}`), slug);
  assert.equal(routes.length, staticRoutes.length + products.length + Object.keys(demoMap).length + Object.keys(legacySlugMap).length);
  assert.ok(!routes.some((r) => r.includes("404")));
});

test("la clave de objeto coincide con la regla de la función de CloudFront", () => {
  assert.equal(routeObjectKey("/"), "index.html");
  assert.equal(routeObjectKey("/services"), "services/index.html");
  assert.equal(routeObjectKey("/services/"), "services/index.html");
  assert.equal(routeObjectKey("/solutions/invoice-ai"), "solutions/invoice-ai/index.html");
});
