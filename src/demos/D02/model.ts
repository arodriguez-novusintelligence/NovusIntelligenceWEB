export const invoice = {
  supplier: "Textiles Ejemplo SAS",
  nit: "000000000-0",
  date: "2026-03-12",
  base: 200000,
  tax: 38000,
};
export const amount = invoice.base + invoice.tax;
const recorded = new Set([invoice.nit + "/SIM-041"]);
export function invoiceNumber(duplicate: boolean) {
  return duplicate ? "SIM-041" : "SIM-042";
}
type Stage = "review" | "validated" | "approved" | "registered";
type Entry =
  | "read"
  | "edited"
  | "invalid"
  | "duplicate"
  | "validated"
  | "approved"
  | "registered";
type Review = {
  duplicate: boolean;
  value: string;
  stage: Stage;
  history: Entry[];
};
export type Action =
  | { type: "edit"; value: string }
  | { type: "validate" | "approve" | "register" };
export function initialReview(duplicate = false): Review {
  return {
    duplicate,
    value: String(duplicate ? amount : amount - 10000),
    stage: "review",
    history: ["read"],
  };
}
export function transition(state: Review, event: Action): Review {
  const last = state.history[state.history.length - 1];
  function record(entry: Entry, changes: Partial<Review> = {}): Review {
    return {
      ...state,
      ...changes,
      history: last === entry ? state.history : [...state.history, entry],
    };
  }
  switch (event.type) {
    case "edit":
      return state.stage === "review" && event.value !== state.value
        ? record("edited", { value: event.value })
        : state;
    case "validate":
      if (state.stage !== "review") return state;
      if (recorded.has(invoice.nit + "/" + invoiceNumber(state.duplicate)))
        return record("duplicate");
      if (!/^\d+$/.test(state.value) || Number(state.value) !== amount)
        return record("invalid");
      return record("validated", { stage: "validated" });
    case "approve":
      return state.stage === "validated"
        ? record("approved", { stage: "approved" })
        : state;
    case "register":
      return state.stage === "approved"
        ? record("registered", { stage: "registered" })
        : state;
  }
}
