import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { monitoring as t } from "@/content/scenarios";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, option } from "../_shared/presentation";

export default function D10({ onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [history, setHistory] = useState([0]);
  const latest = history[history.length - 1];
  const active = latest > 0 && latest < 4;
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
      <p className="rounded-xl bg-muted p-4 font-semibold" role="status">
        {t.events[latest]}
      </p>
      <div className="flex flex-wrap gap-2">
        {t.actions.map((label, i) => (
          <button
            type="button"
            className={option}
            key={label}
            aria-pressed={latest === i + 1}
            disabled={active}
            onClick={() => setHistory([...history, i + 1])}
          >
            {label}
          </button>
        ))}
      </div>
      {active && <p>{t.hint}</p>}
      <button
        type="button"
        className={action}
        disabled={!active}
        onClick={() => {
          setHistory([...history, 4]);
          finish();
        }}
      >
        {t.recover}
      </button>
    </Scenario>
  );
}
