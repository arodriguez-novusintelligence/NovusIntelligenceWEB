import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { care as t } from "@/content/scenarios";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, field, option } from "../_shared/presentation";

export default function D12({ onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [code, setCode] = useState("PED-104");
  const [reason, setReason] = useState(t.reasons[0]);
  const [invalid, setInvalid] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  const step = history[history.length - 1];
  function move(next: number) {
    if (code.trim().toUpperCase() !== "PED-104") {
      setInvalid(true);
      return;
    }
    setHistory([...history, next]);
    if (next === 2 || next === 3) finish();
  }
  return (
    <Scenario
      title={t.title}
      result={t.result}
      output={
        history.length ? (
          <>
            <strong>
              {t.ticket} · {reason}
            </strong>
            <ol>
              {history.map((event, i) => (
                <li className="py-2" key={event}>
                  {i + 1}. {t.states[event]}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p>{t.empty}</p>
        )
      }
    >
      <p>{t.hint}</p>
      <label className="block">
        {t.label}
        <input
          className={field}
          maxLength={14}
          readOnly={history.length > 0}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setInvalid(false);
          }}
          aria-invalid={invalid}
        />
      </label>
      {invalid && <p role="alert" className="font-medium text-destructive">{t.unknown}</p>}
      <div className="flex flex-wrap gap-2">
        {t.reasons.map((r) => (
          <button
            type="button"
            disabled={history.length > 0}
            key={r}
            className={option}
            aria-pressed={reason === r}
            onClick={() => setReason(r)}
          >
            {r === reason ? "✓ " : ""}
            {r}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {step !== 3 && (
          <button
            type="button"
            className={action}
            onClick={() => move(!history.length ? 0 : step === 0 ? 1 : 3)}
          >
            {!history.length ? t.create : step === 0 ? t.review : t.close}
          </button>
        )}
        {(step === 0 || step === 1) && (
          <button type="button" className={option} onClick={() => move(2)}>
            {t.human}
          </button>
        )}
      </div>
    </Scenario>
  );
}
