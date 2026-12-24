import test from "node:test";
import assert from "node:assert/strict";
import { questions } from "../src/content/advisor.ts";
import { proposals } from "../src/content/presales.ts";
import { resolveProductId } from "../src/content/portfolio.ts";

test("D11 espera el diagnóstico completo y adapta la primera propuesta al canal", () => {
  assert.deepEqual(proposals([0, 1, 3, 0]), []);
  assert.equal(proposals([0, 1, 3, 0, 0])[0].product.id, "whatsapp-ai");
  assert.equal(proposals([0, 1, 1, 0, 0])[0].product.id, "customer-care-ai");
});

test("D11 conserva el origen en P2 y P4 y solo ofrece ficha para D11", () => {
  const destinations = new Set();
  for (const goal of questions[0].options.keys()) {
    const results = proposals([goal, 0, 0, 0, 0]);
    assert.ok(results.length > 0 && results.length <= 3);
    assert.equal(new Set(results.map((r) => r.detail)).size, results.length);
    for (const { product, detail, demo } of results) {
      assert.equal(
        resolveProductId(detail.split("/solutions/")[1]),
        product.id,
      );
      if (["D11"].includes(product.demoId)) {
        assert.equal(demo, null);
      } else {
        assert.equal(demo, `/experience/${product.demoId}?from=${product.id}`);
        destinations.add(product.demoId);
      }
    }
  }
  assert.deepEqual(
    destinations,
    new Set([
      "D01",
      "D02",
      "D03",
      "D04",
      "D05",
      "D06",
      "D07",
      "D08",
      "D09",
      "D10",
      "D12",
      "D13",
    ]),
  );
});

import { routes } from "../src/content/routesByNeed.ts";
import { products } from "../src/content/portfolio.ts";
test("Seis recorridos cubren el catálogo completo", () => {
  assert.equal(routes.length, 6);
  assert.deepEqual(
    routes.flatMap((r) => r[2]).sort(),
    products.map((p) => p.id).sort(),
  );
});
