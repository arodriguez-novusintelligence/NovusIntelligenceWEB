import test from "node:test";
import assert from "node:assert/strict";
import {
  initialState, transition as step, suggest, suggestionReason, stageOf, isComplete,
  scheduledCount, proposals, niches, DAYS,
} from "../src/demos/D07/model.ts";

const run = (actions, s = initialState()) => actions.reduce(step, s);

test("ideas y guion dependen del nicho; idea ajena se ignora", () => {
  const s = run([{ type: "niche", niche: "cocina" }]);
  assert.equal(s.niche, "cocina");
  assert.equal(step(s, { type: "idea", ideaId: "moda-1" }), s);
  const picked = step(s, { type: "idea", ideaId: "cocina-2" });
  assert.equal(picked.ideaId, "cocina-2");
  for (const n of Object.values(niches)) assert.equal(n.ideas.length, 3);
});

test("calendario: sin idea da error, día ocupado, mover y quitar", () => {
  const base = run([{ type: "niche", niche: "moda" }]);
  assert.equal(step(base, { type: "schedule", day: "Lun" }).error, "no-idea");
  const a = run([{ type: "idea", ideaId: "moda-1" }, { type: "schedule", day: "Lun" }], base);
  assert.equal(a.schedule.Lun, "moda-1");
  assert.equal(step(a, { type: "schedule", day: "Lun" }), a);
  const b = run([{ type: "idea", ideaId: "moda-2" }, { type: "schedule", day: "Lun" }], a);
  assert.equal(b.error, "day-taken");
  assert.equal(b.schedule.Lun, "moda-1");
  const moved = run([{ type: "idea", ideaId: "moda-1" }, { type: "schedule", day: "Vie" }], a);
  assert.deepEqual(moved.schedule, { Vie: "moda-1" });
  assert.equal(scheduledCount(step(moved, { type: "unschedule", day: "Vie" })), 0);
  assert.equal(DAYS.length, 7);
});

test("recomendación por reglas: encaje, tarifa y plazo", () => {
  const [textil, cafe, gadgets] = proposals;
  assert.equal(suggest(textil, "moda"), "accept");
  assert.equal(suggestionReason(textil, "moda"), "ok");
  assert.equal(suggest(textil, "cocina"), "decline");
  assert.equal(suggest(cafe, "cocina"), "negotiate");
  assert.equal(suggestionReason(cafe, "cocina"), "rate");
  assert.equal(suggest(gadgets, "tecnologia"), "negotiate");
  assert.equal(suggestionReason(gadgets, "tecnologia"), "deadline");
  assert.equal(suggest(textil, null), "decline");
});

test("pipeline, completitud y reinicio al cambiar de nicho", () => {
  assert.equal(stageOf(undefined), "new");
  assert.equal(stageOf("negotiate"), "negotiation");
  let s = run([{ type: "decide", proposalId: "p1", decision: "accept" }]);
  assert.deepEqual(s.decisions, {}, "sin nicho no se decide");
  s = run([
    { type: "niche", niche: "tecnologia" }, { type: "idea", ideaId: "tecnologia-1" },
    { type: "schedule", day: "Mar" },
    ...proposals.map((p) => ({ type: "decide", proposalId: p.id, decision: "decline" })),
  ]);
  assert.equal(isComplete(s), true);
  assert.equal(isComplete(step(s, { type: "unschedule", day: "Mar" })), false);
  assert.equal(step(s, { type: "decide", proposalId: "zz", decision: "accept" }), s);
  const reset = step(s, { type: "niche", niche: "moda" });
  assert.deepEqual(reset, { ...initialState(), niche: "moda" });
  assert.equal(step(reset, { type: "niche", niche: "moda" }), reset);
});
