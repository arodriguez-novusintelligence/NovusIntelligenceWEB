import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { studio as t } from "@/content/routesByNeed";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, option } from "../_shared/presentation";
export default function D08({ onComplete, productId }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [campaign, choose] = useState(0);
  const [format, select] = useState(productId === "digital-avatar" ? 1 : 0);
  const [ready, show] = useState(false);
  const current = t.campaigns[campaign];
  return (
    <Scenario
      title={t.title}
      result={t.result}
      output={
        ready ? (
          <>
            {current.lines.map((line, i) => (
              <div className="mb-4" key={line}>
                <strong>
                  {t.times[i]} · {format === 1 ? t.avatar + " · " : ""}
                  {current.visuals[i]}
                </strong>
                <p>«{line}»</p>
              </div>
            ))}
            <small>{t.note}</small>
          </>
        ) : (
          <p>{t.empty}</p>
        )
      }
    >
      <div className="flex flex-wrap gap-2">
        {t.campaigns.map(({ name }, i) => (
          <button
            className={option}
            key={name}
            aria-pressed={campaign === i}
            onClick={() => {
              choose(i);
              show(false);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="my-5 flex flex-wrap gap-2">
        {t.formats.map((name, i) => (
          <button
            className={option}
            key={name}
            aria-pressed={format === i}
            onClick={() => {
              select(i);
              show(false);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <button
        className={action}
        onClick={() => {
          show(true);
          finish();
        }}
      >
        {t.prepare}
      </button>
    </Scenario>
  );
}
