import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { analytics as t } from "@/content/scenarios";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, option, row, pesos } from "../_shared/presentation";
import { report } from "./model";
export default function D04({ onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [period, setPeriod] = useState(0);
  const [metric, setMetric] = useState(0);
  const [show, setShow] = useState(false);
  const { rows, orders, value, average } = report(period);
  const values = rows.map(
    (r) => [r.value, r.orders, r.value / r.orders][metric],
  );
  function format(n: number) {
    return metric === 1 ? n + " " + t.units : pesos(n);
  }
  return (
    <Scenario
      title={t.title}
      result={t.result}
      output={
        show ? (
          <>
            <p>
              {t.periods[period]} · {t.questions[metric]}
            </p>
            <strong className="block text-2xl">
              {format([value, orders, average][metric])}
            </strong>
            {rows.map((_, i) => (
              <div key={i}>
                <p className={row}>
                  {t.periods[period === 2 ? Math.floor(i / 4) : period]} ·{" "}
                  {t.weeks[i % 4]} <span>{format(values[i])}</span>
                </p>
                <div
                  aria-hidden
                  className="mt-1 h-2 rounded-full bg-primary"
                  style={{
                    width: (100 * values[i]) / Math.max(...values) + "%",
                  }}
                />
              </div>
            ))}
          </>
        ) : (
          <p>{t.empty}</p>
        )
      }
    >
      <div className={row}>
        {t.periods.map((p, i) => (
          <button
            type="button"
            key={p}
            className={option}
            aria-pressed={period === i}
            onClick={() => {
              setPeriod(i);
              setShow(false);
            }}
          >
            {period === i ? "✓ " : ""}
            {p}
          </button>
        ))}
      </div>
      {t.questions.map((q, i) => (
        <button
          type="button"
          key={q}
          className={option + " block w-full text-left"}
          aria-pressed={metric === i}
          onClick={() => {
            setMetric(i);
            setShow(false);
          }}
        >
          {metric === i ? "✓ " : ""}
          {q}
        </button>
      ))}
      <button
        type="button"
        className={action}
        onClick={() => {
          setShow(true);
          finish();
        }}
      >
        {t.ask}
      </button>
    </Scenario>
  );
}
