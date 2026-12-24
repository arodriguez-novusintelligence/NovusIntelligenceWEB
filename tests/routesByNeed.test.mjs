import test from "node:test";
import assert from "node:assert/strict";
import { productMap, products } from "../src/content/portfolio.ts";
import { needPath, routes } from "../src/content/routesByNeed.ts";
import { spaRoutes } from "../src/content/sitemap.ts";

test("Seis recorridos cubren el catálogo completo", () => {
  assert.equal(routes.length, 6);
  assert.deepEqual(
    routes.flatMap((r) => r[2]).sort(),
    products.map((p) => p.id).sort(),
  );
});

test("Todos los enlaces de los recorridos tienen ruta pública y D08 solo ofrece fichas", () => {
  const published = new Set(spaRoutes());
  for (const [label, , ids] of routes) {
    for (const id of ids) {
      const [path] = needPath(id).split("?");
      assert.ok(published.has(path), `${label} · ${id} → ${path}`);
      const product = productMap[id];
      if (product.demoId === "D08") {
        assert.equal(path, `/solutions/${product.slug}`);
      }
    }
  }
});
