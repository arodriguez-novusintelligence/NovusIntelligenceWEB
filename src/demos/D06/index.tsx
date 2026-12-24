import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { processText as t } from "@/content/scenarios";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, field, option, row } from "../_shared/presentation";
import { advance, type Step } from "./model";
export default function D06({ onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [quantity, setQuantity] = useState("4");
  const [history, setHistory] = useState<Step[]>([0]);
  const [invalid, setInvalid] = useState(false);
  const step = history[history.length - 1];
  function move(reject = false) {
    const next = advance(step, quantity, reject);
    if (next === step) {
      setInvalid(true);
      return;
    }
    setHistory([...history, next]);
    if (next === 4 || next === 5) finish();
  }
  return (
    <Scenario
      title={t.title}
      result={t.result}
      output={
        <ol>
          {history.map((event, i) => (
            <li className="border-b border-border py-3" key={i}>
              {i + 1}. {t.events[event]}
            </li>
          ))}
        </ol>
      }
    >
      <p>{t.stock}</p>
      <label className="block">
        {t.label}
        <input
          inputMode="numeric"
          className={field}
          maxLength={3}
          value={quantity}
          aria-invalid={invalid}
          readOnly={step !== 0}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </label>
      {invalid && <p role="alert" className="font-medium text-destructive">{t.error}</p>}
      <div className={row}>
        {invalid || step === 6 ? (
          <button
            type="button"
            className={option}
            onClick={() => {
              setHistory([0]);
              setInvalid(false);
            }}
          >
            {t.retry}
          </button>
        ) : (
          step < 4 && (
            <button type="button" className={action} onClick={() => move()}>
              {t.actions[step]}
            </button>
          )
        )}
        {step === 2 && (
          <button type="button" className={option} onClick={() => move(true)}>
            {t.reject}
          </button>
        )}
      </div>
    </Scenario>
  );
}
