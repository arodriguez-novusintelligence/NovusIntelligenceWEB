import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { apiText as t } from "@/content/scenarios";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, option, field } from "../_shared/presentation";
import { classify, limit } from "./model";
export default function D13({ onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [input, setInput] = useState(t.sample);
  const [response, setResponse] = useState<ReturnType<typeof classify>>();
  const remaining = response?.remaining ?? limit;
  function run() {
    const result = classify(input, remaining);
    setResponse(result);
    if (result.json.status === 200) finish();
  }
  return (
    <Scenario
      title={t.title}
      result={t.result}
      output={
        <>
          <p>
            {t.quota} · {remaining} / {limit}
          </p>
          {response ? (
            <>
              <p>
                {t.latency} · {response.ms} ms
              </p>
              <pre
                className={
                  "whitespace-pre-wrap break-all rounded-xl bg-muted p-4 " +
                  (response.json.status === 200 ? "text-success" : "text-destructive")
                }
              >
                {JSON.stringify(response.json, null, 2)}
              </pre>
            </>
          ) : (
            <p>{t.empty}</p>
          )}
          {remaining === 0 && <p>{t.exhausted}</p>}
        </>
      }
    >
      <p>{t.hint}</p>
      <label className="block">
        {t.label}
        <textarea
          rows={4}
          maxLength={300}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className={field + " font-mono"}
        />
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={option} onClick={() => setInput("{")}>
          {t.broken}
        </button>
        <button
          type="button"
          className={option}
          onClick={() => setInput(t.sample)}
        >
          {t.restore}
        </button>
      </div>
      <button type="button" className={action} onClick={run}>
        {t.run}
      </button>
    </Scenario>
  );
}
