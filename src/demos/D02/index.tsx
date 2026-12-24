import { useState, useRef, useLayoutEffect } from "react";
import { FileText, ScanLine } from "lucide-react";
import type { DemoProps } from "@/types/portfolio";
import { bill as t } from "@/content/invoiceDemo";
import {
  amount,
  invoice,
  invoiceNumber,
  initialReview,
  transition,
  type Action,
} from "./model";
import {
  pesos,
  columns,
  panel,
  heading,
  row,
  option,
  action,
  field,
} from "../_shared/presentation";

export default function Invoice({ onComplete }: DemoProps) {
  const [review, setReview] = useState(() => initialReview());
  const completed = useRef(false);
  const { stage, duplicate, history, value } = review;
  const last = history[history.length - 1];
  const fields = [
    [t.supplier, invoice.supplier],
    [t.nit, invoice.nit],
    [t.date, invoice.date],
    [t.base, pesos(invoice.base)],
    [t.tax, pesos(invoice.tax)],
  ];
  const details = (
    <dl>
      {fields.map(([label, text]) => (
        <div key={label} className={row + " py-2"}>
          <dt>{label}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
  const nextButton = useRef<HTMLButtonElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    if (last === "duplicate" || last === "registered") status.current?.focus();
    if (last === "validated" || last === "approved")
      nextButton.current?.focus();
  }, [last]);

  function send(event: Action) {
    const next = transition(review, event);
    setReview(next);
    if (!completed.current && next.stage === "registered") {
      completed.current = true;
      onComplete();
    }
  }
  return (
    <div className="space-y-4">
      <fieldset className="min-w-0 text-sm">
        <legend className="mb-2 font-semibold">{t.scenario}</legend>
        <div className="flex flex-wrap gap-2">
          {[t.normal, t.duplicate].map((label, i) => (
            <button
              type="button"
              key={label}
              className={option}
              aria-pressed={duplicate === Boolean(i)}
              onClick={() => {
                if (duplicate !== Boolean(i))
                  setReview(initialReview(Boolean(i)));
              }}
            >
              {duplicate === Boolean(i) ? "✓ " : ""}
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className={columns}>
        <section className={panel}>
          <h2 className={heading}>
            <FileText aria-hidden />
            {t.original}
          </h2>
          <div className="space-y-5 rounded-xl border border-dashed border-border bg-background p-4">
            <strong className="font-mono text-lg">
              {invoiceNumber(duplicate)}
            </strong>
            {details}
            <p
              className={row + " border-t border-border pt-4 text-lg font-bold"}
            >
              {t.total}
              <span>{pesos(amount)}</span>
            </p>
          </div>
        </section>
        <section className={panel}>
          <h2 className={heading}>
            <ScanLine aria-hidden />
            {t.extracted} · {invoiceNumber(duplicate)}
          </h2>
          {details}
          <label className="block font-medium">
            {t.input}
            <input
              inputMode="numeric"
              className={field}
              readOnly={stage !== "review" || duplicate}
              aria-invalid={last === "invalid"}
              maxLength={10}
              value={value}
              onChange={(e) => send({ type: "edit", value: e.target.value })}
            />
          </label>
          {stage === "review" && !duplicate && <p>{t.hint}</p>}
          {stage === "review" && (
            <button
              type="button"
              ref={nextButton}
              className={action}
              disabled={last === "duplicate"}
              onClick={() => send({ type: "validate" })}
            >
              {t.validate}
            </button>
          )}
          {stage === "validated" && (
            <button
              type="button"
              ref={nextButton}
              className={action}
              onClick={() => send({ type: "approve" })}
            >
              {t.approve}
            </button>
          )}
          {stage === "approved" && (
            <button
              type="button"
              ref={nextButton}
              className={action}
              onClick={() => send({ type: "register" })}
            >
              {t.register}
            </button>
          )}
          <p
            tabIndex={-1}
            ref={status}
            role="status"
            className={
              "rounded-xl bg-muted p-3 font-semibold " +
              (last === "invalid" || last === "duplicate"
                ? "text-destructive"
                : stage === "review" ? "text-foreground" : "text-success")
            }
          >
            {t.entries[last]}
          </p>
        </section>
      </div>
      <section className={panel}>
        <h3 className="font-semibold">{t.history}</h3>
        <ol className="flex flex-wrap gap-3 text-sm">
          {history.map((entry, i) => (
            <li key={i}>
              {i + 1}. {t.entries[entry]}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
