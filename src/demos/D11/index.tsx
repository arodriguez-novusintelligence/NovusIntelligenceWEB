import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { advisor, questions } from "@/content/advisor";
import { presales as t, proposals } from "@/content/presales";
import type { DemoProps } from "@/types/portfolio";
import { Scenario } from "../_shared/Scenario";
import { action, focus, option } from "../_shared/presentation";
import { useCompletion } from "../_shared/useCompletion";

const link = "inline-block underline underline-offset-4 font-medium " + focus;

export default function D11({ productId, onComplete }: DemoProps) {
  const finish = useCompletion(onComplete);
  const [answers, setAnswers] = useState<number[]>([]);
  const [slot, setSlot] = useState<string>();
  const [booked, setBooked] = useState(false);
  const prompt = useRef<HTMLHeadingElement>(null);
  const confirmation = useRef<HTMLParagraphElement>(null);
  const advancing = useRef(false);
  const question = questions[answers.length];
  const stage = booked ? 3 : !question ? 2 : answers.length ? 1 : 0;

  useLayoutEffect(() => {
    if (!advancing.current && !booked) return;
    advancing.current = false;
    const target = booked ? confirmation.current : prompt.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start" });
  }, [answers, booked]);

  function changeAnswers(next: number[]) {
    setAnswers(next);
    setSlot(undefined);
    advancing.current = true;
  }

  return (
    <Scenario
      title={t.title}
      result={t.funnel}
      output={
        <>
          <ol className="flex flex-wrap gap-2">
            {t.stages.map((label, i) => (
              <li
                key={label}
                aria-current={i === stage ? "step" : undefined}
                className={
                  i === stage ? "font-bold underline underline-offset-4" : ""
                }
              >
                {i < stage ? "✓" : i + 1} {label}
              </li>
            ))}
          </ol>
          <h3 className="font-semibold">{t.brief}</h3>
          {!answers.length && <p>{t.empty}</p>}
          <dl className="space-y-2">
            {answers.map((value, i) => (
              <div key={questions[i].label}>
                <dt className="text-muted-foreground">{questions[i].label}</dt>
                <dd className="font-medium">{questions[i].options[value]}</dd>
              </div>
            ))}
          </dl>
          {booked && (
            <p
              ref={confirmation}
              tabIndex={-1}
              className={
                "scroll-mt-72 sm:scroll-mt-56 rounded-xl bg-muted p-3 font-semibold " +
                focus
              }
            >
              {t.booked} · {slot}
            </p>
          )}
        </>
      }
    >
      <p>{t.simulated}</p>
      <Link
        className={link}
        to={"/contact?interest=" + (productId ?? "sales-agent-ai")}
      >
        {t.human}
      </Link>
      <h3
        ref={prompt}
        tabIndex={-1}
        className={"scroll-mt-72 sm:scroll-mt-56 font-semibold " + focus}
      >
        {question
          ? `${answers.length + 1}/${questions.length} · ${question.label}`
          : advisor.results}
      </h3>
      {question ? (
        <div className="flex flex-wrap gap-2">
          {question.options.map((label, i) => (
            <button
              type="button"
              className={option}
              key={label}
              onClick={() => changeAnswers([...answers, i])}
            >
              {label}
            </button>
          ))}
        </div>
      ) : (
        <>
          <p>{t.links}</p>
          <ul className="space-y-3">
            {proposals(answers).map(({ product, detail, demo }) => (
              <li
                className="space-y-1 rounded-xl border border-border p-3"
                key={product.id}
              >
                <Link
                  className={link}
                  target="_blank"
                  rel="noopener"
                  to={detail}
                >
                  {product.name}
                </Link>
                <p>{product.short}</p>
                {demo && (
                  <Link
                    className={link}
                    target="_blank"
                    rel="noopener"
                    to={demo}
                    aria-label={advisor.demo + " · " + product.name}
                  >
                    {advisor.demo}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          {!booked && (
            <fieldset className="space-y-3">
              <legend>{t.meeting}</legend>
              {t.slots.map((time) => (
                <label
                  key={time}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="presales-slot"
                    checked={slot === time}
                    onChange={() => setSlot(time)}
                  />
                  {time}
                </label>
              ))}
              <button
                type="button"
                className={action}
                disabled={!slot}
                onClick={() => {
                  setBooked(true);
                  finish();
                }}
              >
                {t.confirm}
              </button>
            </fieldset>
          )}
        </>
      )}
      {answers.length > 0 && !booked && (
        <button
          type="button"
          className={option}
          onClick={() => changeAnswers(answers.slice(0, -1))}
        >
          {advisor.back}
        </button>
      )}
    </Scenario>
  );
}
