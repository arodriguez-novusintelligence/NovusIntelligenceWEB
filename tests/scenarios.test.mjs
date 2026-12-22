import test from "node:test";
import assert from "node:assert/strict";
import { report } from "../src/demos/D04/model.ts";
import { sourceFor } from "../src/demos/D05/model.ts";
import { advance } from "../src/demos/D06/model.ts";
import { classify } from "../src/demos/D13/model.ts";
test("BI calcula el promedio ponderado de los dos meses", () => {
  const both = report(2);
  assert.equal(both.orders, 110);
  assert.equal(both.value, report(0).value + report(1).value);
  assert.equal(both.average, Math.round(8655000 / 110));
});
test("la consulta se abstiene ante temas sin fuente", () => {
  assert.equal(sourceFor("¿Cuántos días tengo para el cambio?"), 0);
  assert.equal(sourceFor("¿Qué documentos necesito?"), 1);
  for (const q of [
    "",
    "¿Cuánto cuesta?",
    "¿Plazo de envío?",
    "¿Hay días hábiles para el cambio?",
  ])
    assert.equal(sourceFor(q), null);
});
test("el almacén exige validación y permite rechazo o excepción", () => {
  assert.equal(advance(1, "0"), 1);
  assert.equal(advance(1, "10"), 2);
  assert.equal(advance(2, "4", true), 5);
  assert.equal(advance(3, "7"), 6);
  assert.equal(advance(3, "6"), 4);
  assert.equal(advance(5, "4"), 5);
});
test("el sandbox consume cuota también en errores y no permite saldos negativos", () => {
  const broken = classify("{", 3);
  assert.equal(broken.json.status, 400);
  const missing = classify("{}", broken.remaining);
  assert.equal(missing.json.status, 422);
  const ok = classify('{"texto":"Factura"}', missing.remaining);
  assert.equal(ok.json.category, "facturacion");
  assert.equal(ok.remaining, 0);
  const over = classify("{}", ok.remaining);
  assert.equal(over.json.status, 429);
  assert.equal(over.remaining, 0);
});
