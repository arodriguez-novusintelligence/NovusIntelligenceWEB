import { useState } from "react";
import type { DemoProps } from "@/types/portfolio";
import { reception as t } from "@/content/scenarios";
import { Scenario } from "../_shared/Scenario";
import { useCompletion } from "../_shared/useCompletion";
import { action, option, row } from "../_shared/presentation";

export default function D03({ onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [slot, setSlot] = useState(0);
  const [booked, setBooked] = useState<number | null>(null);
  const [human, setHuman] = useState(false);
  return (
    <Scenario
      title={t.title}
      result={t.result}
      output={
        <>
          <ul>
            {t.slots.map((time, i) => (
              <li className={row + " py-3"} key={time}>
                {time}
                <strong>{i === 1 || booked === i ? t.busy : "✓"}</strong>
              </li>
            ))}
          </ul>
          <p>
            {booked !== null
              ? t.reserved + " " + t.slots[booked]
              : slot === 1
                ? t.taken
                : t.select}
          </p>
          {human && <p>{t.queued}</p>}
        </>
      }
    >
      <p>{t.schedule}</p>
      <div className={row}>
        {t.slots.map((time, i) => (
          <button
            type="button"
            className={option}
            key={time}
            aria-pressed={i === slot}
            disabled={booked !== null}
            onClick={() => setSlot(i)}
          >
            {i === slot ? "✓ " : ""}
            {time}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className={action}
          disabled={slot === 1 || booked !== null}
          onClick={() => {
            setBooked(slot);
            finish();
          }}
        >
          {t.book}
        </button>
        <button
          type="button"
          className={option}
          aria-pressed={human}
          onClick={() => {
            setHuman(true);
            finish();
          }}
        >
          {t.human}
        </button>
      </div>
    </Scenario>
  );
}
