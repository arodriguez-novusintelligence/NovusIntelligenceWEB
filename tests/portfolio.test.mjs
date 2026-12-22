import assert from "node:assert/strict";
import test from "node:test";
import { PRODUCT_IDS } from "../src/types/portfolio.ts";
import {
  demoMap, demoPath, legacySlugMap, productMap, products, resolveProductId,
} from "../src/content/portfolio.ts";

test("los identificadores estables coinciden con el catálogo", () => {
  assert.equal(PRODUCT_IDS.length, 17);
  assert.deepEqual(new Set(PRODUCT_IDS), new Set(Object.keys(productMap)));
});

test("17 productos únicos distribuidos en las cuatro divisiones", () => {
  assert.equal(products.length, 17);
  assert.equal(new Set(products.map(p => p.slug)).size, 17);
  assert.equal(new Set(products.map(p => p.name)).size, 17);
  const counts = {};
  for (const [id, product] of Object.entries(productMap)) {
    assert.equal(product.id, id);
    assert.match(product.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(resolveProductId(product.slug), id);
    assert.equal(product.status, "conceptual");
    counts[product.division] = (counts[product.division] ?? 0) + 1;
  }
  assert.deepEqual(counts, { Business: 6, Commerce: 4, Creators: 4, Technology: 3 });
});

test("cada enlace conserva el origen y corresponde al escenario del issue #15", () => {
  const groups = [
    ["whatsapp-ai", "smart-store"], ["invoice-ai"], ["voice-ai"],
    ["business-intelligence"], ["knowledge-ai"], ["process-optimizer"],
    ["creator-assistant", "influencer-manager"], ["creative-studio", "digital-avatar"],
    ["opportunity-ai"], ["observability"], ["sales-agent-ai", "ai-sales-center"],
    ["customer-care-ai"], ["api-intelligence"],
  ];
  assert.equal(Object.keys(demoMap).length, groups.length);
  groups.forEach((ids, i) => {
    const id = "D" + String(i + 1).padStart(2, "0");
    assert.equal(demoMap[id].id, id);
    assert.deepEqual(new Set(demoMap[id].productIds), new Set(ids));
    assert.equal(demoMap[id].priority, ["D01", "D02", "D07"].includes(id));
    for (const origin of ids) assert.equal(demoPath(origin), "/experience/" + id + "?from=" + origin);
  });
});

test("los seis enlaces históricos se distinguen de una ruta desconocida", () => {
  assert.deepEqual(legacySlugMap, {
    "ai-agents": null, automation: "process-optimizer", integrations: "api-intelligence",
    analytics: "business-intelligence", "documents-ai": "invoice-ai", "customer-ai": "customer-care-ai",
  });
  for (const [slug, id] of Object.entries(legacySlugMap)) {
    assert.equal(resolveProductId(slug), id);
    if (id) assert.ok(productMap[id]);
  }
  for (const slug of ["", "desconocido", "__proto__", "constructor"]) {
    assert.equal(resolveProductId(slug), undefined);
  }
});
