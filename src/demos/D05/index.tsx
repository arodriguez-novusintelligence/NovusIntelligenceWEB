import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { knowledge as t } from "@/content/scenarios";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, option } from "../_shared/presentation";
import { sourceFor } from "./model";
export default function D05({ onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [query, setQuery] = useState(t.examples[0]);
  const [source, setSource] = useState<number | null>();
  function edit(text: string) {
    setQuery(text);
    setSource(undefined);
  }
  return (
    <Scenario
      title={t.title}
      result={t.result}
      output={
        source === undefined ? (
          <p>{t.intro}</p>
        ) : source === null ? (
          <p>{t.none}</p>
        ) : (
          <>
            <strong>{t.sources[source].answer}</strong>
            <blockquote className="rounded-xl bg-muted p-4">
              § {source + 1} · «{t.sources[source].quote}»
            </blockquote>
          </>
        )
      }
    >
      {t.examples.map((q) => (
        <button
          type="button"
          className={option + " block"}
          key={q}
          onClick={() => edit(q)}
        >
          {q}
        </button>
      ))}
      <label className="block">
        {t.label}
        <input
          className={option + " mt-2 w-full bg-background"}
          value={query}
          maxLength={140}
          onChange={(e) => edit(e.target.value)}
        />
      </label>
      <button
        type="button"
        className={action}
        onClick={() => {
          const match = sourceFor(query);
          setSource(match);
          if (match !== null) finish();
        }}
      >
        {t.ask}
      </button>
    </Scenario>
  );
}
