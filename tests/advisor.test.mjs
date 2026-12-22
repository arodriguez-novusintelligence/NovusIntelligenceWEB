import test from "node:test";
import assert from "node:assert/strict";
import { questions, recommend, summary } from "../src/content/advisor.ts";
import { campaign, consent, track } from "../src/services/attribution.ts";
import { productMap } from "../src/content/portfolio.ts";
test("cada necesidad recomienda de una a tres fichas válidas", () => {
  questions[0].options.forEach((_, i) => {
    const ids = recommend([i]);
    assert.ok(ids.length > 0 && ids.length <= 3);
    assert.equal(new Set(ids).size, ids.length);
    ids.forEach((id) => assert.ok(productMap[id]));
  });
  assert.equal(recommend([0, 0])[0], "whatsapp-ai");
});
test("el resumen solo incorpora opciones del cuestionario", () => {
  assert.equal(summary(["texto privado", 99]), "");
  assert.equal(summary([0, 1, 2, 1, 2]).split("\n").length, 6);
});
test("solo pasan identificadores de campaña y parámetros permitidos", () => {
  assert.equal(
    campaign(
      "?utm_source=web&email=test&phone=222&utm_term=a%40b.com&utm_campaign=12345678",
    ).toString(),
    "utm_source=web",
  );
});
test("los eventos se bloquean por defecto y no copian texto libre", () => {
  const log = [];
  globalThis.window = { dispatchEvent: (e) => log.push(e.detail) };
  try {
    track("cta");
    consent(true);
    track("solution_view", "invoice-ai");
    track("demo_complete", "D01");
    track("lead_confirmed", "texto privado");
    consent(false);
    track("cta");
    assert.deepEqual(log, [
      { event: "solution_view", productId: "invoice-ai" },
      { event: "demo_complete", demoId: "D01" },
      { event: "lead_confirmed" },
    ]);
  } finally {
    delete globalThis.window;
    consent(false);
  }
});
