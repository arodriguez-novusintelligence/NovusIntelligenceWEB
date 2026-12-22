import test from "node:test";
import assert from "node:assert/strict";
import {
  initialOrder,
  transition as shop,
  available,
  total,
} from "../src/demos/D01/model.ts";
import { initialReview, transition as bill } from "../src/demos/D02/model.ts";

test("carrito vacío, agotado, límite y retirada por variante", () => {
  const start = initialOrder();
  assert.equal(shop(start, { type: "order" }), start);
  assert.equal(shop(start, { type: "add", index: 0 }), start);
  const add = { type: "add", index: 2 };
  const one = shop(start, add);
  assert.equal(shop(one, add), one);
  const two = shop(one, { ...add, index: 4 });
  assert.equal(total(two), 167000);
  assert.deepEqual(shop(two, { type: "remove", index: 4 }), one);
  assert.equal(total(start), 0);
});
test("reserva única, cancelación, evento ficticio y despacho en orden", () => {
  const cart = shop(initialOrder(), { type: "add", index: 1 });
  const pending = shop(cart, { type: "order" });
  assert.equal(available(cart, 1), 2);
  assert.equal(available(pending, 1), 1);
  assert.equal(shop(pending, { type: "ship" }), pending);
  const cancelled = shop(pending, { type: "cancel" });
  assert.equal(available(cancelled, 1), 2);
  assert.equal(shop(cancelled, { type: "payment" }), cancelled);
  const paid = shop(pending, { type: "payment" });
  assert.equal(paid.stage, "paid");
  assert.equal(shop(paid, { type: "payment" }), paid);
  const sent = shop(paid, { type: "ship" });
  assert.equal(sent.stage, "sent");
  assert.equal(available(sent, 1), 1);
  assert.equal(available(initialOrder(), 1), 2);
});
test("un duplicado no se puede aprobar ni registrar", () => {
  const dup = bill(initialReview(true), { type: "validate" });
  assert.deepEqual(dup.history, ["read", "duplicate"]);
  for (const type of ["approve", "register"])
    assert.equal(bill(dup, { type }), dup);
});
test("corrección, historial, aprobación y registro único", () => {
  const start = initialReview();
  const invalid = bill(start, { type: "validate" });
  assert.equal(bill(invalid, { type: "approve" }), invalid);
  for (const value of ["", "238e3", "-238000", "238.000"])
    assert.equal(
      bill(bill(start, { type: "edit", value }), { type: "validate" }).stage,
      "review",
    );
  const good = bill(bill(invalid, { type: "edit", value: "238000" }), {
    type: "validate",
  });
  assert.equal(bill(good, { type: "register" }), good);
  assert.equal(bill(good, { type: "edit", value: "1" }), good);
  const end = bill(bill(good, { type: "approve" }), { type: "register" });
  assert.deepEqual(end.history, [
    "read",
    "invalid",
    "edited",
    "validated",
    "approved",
    "registered",
  ]);
  assert.equal(bill(end, { type: "register" }), end);
  assert.deepEqual(initialReview(), start);
});
