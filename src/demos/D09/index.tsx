import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { opportunities as t } from "@/content/scenarios";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, option } from "../_shared/presentation";

export default function D09({ onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [region, setRegion] = useState("");
  const [area, setArea] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const items = t.items.filter(
    (item) =>
      (!region || item.region === region) && (!area || item.area === area),
  );
  return (
    <Scenario
      title={t.title}
      result={t.result}
      output={
        items.length ? (
          items.map((item) => (
            <article
              key={item.name}
              className="space-y-2 border-b border-border pb-3"
            >
              <h3 className="font-bold">
                {item.name} · {item.region}
              </h3>
              <p>{item.summary}</p>
              <p>
                <strong>{t.requirements}</strong> · {item.needs}
              </p>
              <button
                type="button"
                className={action}
                aria-pressed={saved.includes(item.name)}
                onClick={() => {
                  if (saved.includes(item.name))
                    setSaved(saved.filter((s) => s !== item.name));
                  else {
                    setSaved([...saved, item.name]);
                    finish();
                  }
                }}
              >
                {saved.includes(item.name) ? "✓ " + t.saved : t.save} ·{" "}
                {item.name}
              </button>
            </article>
          ))
        ) : (
          <p>{t.empty}</p>
        )
      }
    >
      {[t.regions, t.areas].map((group, i) => (
        <label className="block" key={group[0]}>
          {t.filters[i]}
          <select
            className={option + " mt-2 w-full bg-background"}
            value={i ? area : region}
            onChange={(e) => (i ? setArea : setRegion)(e.target.value)}
          >
            {group.map((name, j) => (
              <option key={name} value={j ? name : ""}>
                {name}
              </option>
            ))}
          </select>
        </label>
      ))}
      <p>
        {t.list} · {saved.length}
      </p>
      <ul>
        {saved.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </Scenario>
  );
}
