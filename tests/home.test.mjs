import test from "node:test";
import assert from "node:assert/strict";
import { heroScenarios, heroSteps } from "../src/content/home.ts";
import { demoMap, demoPath, productMap } from "../src/content/portfolio.ts";
import { amount, initialReview } from "../src/demos/D02/model.ts";
import { stock } from "../src/demos/D01/model.ts";
import { niches } from "../src/demos/D07/model.ts";

test("el hero enlaza tres escenarios a demos reales y destacadas", () => {
  assert.deepEqual(heroScenarios.map((s) => s.demoId), ["D02", "D01", "D07"]);
  for (const s of heroScenarios) {
    assert.ok(demoMap[s.demoId], s.demoId);
    assert.equal(demoMap[s.demoId].priority, true, s.demoId);
    assert.equal(productMap[s.productId].demoId, s.demoId, s.productId);
    assert.equal(demoPath(s.productId), `/experience/${s.demoId}?from=${s.productId}`);
  }
  assert.equal(new Set(heroScenarios.map((s) => s.key)).size, heroScenarios.length);
  for (const s of heroScenarios) assert.equal(heroSteps[s.key].length, 3, s.key);
});

test("la vista previa usa los datos de los modelos de demo", () => {
  // Factura: la extracción inicial difiere del total y la revisión lo corrige.
  assert.notEqual(Number(initialReview().value), amount);
  // Tienda: el producto mostrado (índice 3) existe y tiene stock.
  assert.equal(stock[3].item, "Tenis urbanos");
  assert.ok(stock[3].units > 0);
  // Creadores: el nicho y la idea mostrados existen.
  assert.ok(niches.moda.ideas[0].title);
});
