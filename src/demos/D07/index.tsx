import { useRef, useState } from "react";
import { CalendarDays, Handshake, Lightbulb, Target } from "lucide-react";
import type { DemoProps } from "@/types/portfolio";
import { creator as t } from "@/content/creatorDemo";
import {
  DAYS,
  findIdea,
  ideasFor,
  initialState,
  isComplete,
  niches,
  proposals,
  scheduledCount,
  stageOf,
  suggest,
  suggestionReason,
  transition,
  type Action,
  type Decision,
  type NicheId,
  type Proposal,
} from "./model";
import { action, heading, option, panel, pesos, row } from "../_shared/presentation";

const NICHE_IDS = Object.keys(niches) as NicheId[];
const DECISIONS: Decision[] = ["accept", "negotiate", "decline"];

function draftFor(p: Proposal, decision: Decision, niche: NicheId | null) {
  if (decision === "accept") return t.drafts.accept(p.brand);
  if (decision === "decline") return t.drafts.decline(p.brand);
  const reason = suggestionReason(p, niche);
  const text = reason === "rate" || reason === "deadline" ? t.negotiateReasons[reason] : t.negotiateReasons.other;
  return t.drafts.negotiate(p.brand, text);
}

export default function CreatorDemo({ onComplete }: DemoProps) {
  const [state, setState] = useState(initialState);
  const completed = useRef(false);
  const idea = findIdea(state, state.ideaId);
  const decided = proposals.filter((p) => state.decisions[p.id]).length;

  function send(event: Action) {
    const next = transition(state, event);
    setState(next);
    if (!completed.current && isComplete(next)) {
      completed.current = true;
      onComplete();
    }
  }

  return (
    <div className="space-y-4 text-sm text-foreground">
      <p className="text-muted-foreground">{t.goal}</p>
      <p className="font-medium" aria-live="polite">
        {t.progress(scheduledCount(state), decided, proposals.length)}
      </p>

      <section className={panel}>
        <h2 className={heading}>
          <Target aria-hidden />
          {t.steps.niche}
        </h2>
        <p className="text-muted-foreground">{t.nicheHint}</p>
        <div className="flex flex-wrap gap-2">
          {NICHE_IDS.map((id) => (
            <button
              type="button"
              key={id}
              className={option}
              aria-pressed={state.niche === id}
              onClick={() => send({ type: "niche", niche: id })}
            >
              {state.niche === id ? "✓ " : ""}
              {niches[id].label}
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={panel}>
          <h2 className={heading}>
            <Lightbulb aria-hidden />
            {t.steps.ideas}
          </h2>
          {!state.niche && <p className="text-muted-foreground">{t.pickNiche}</p>}
          {state.niche && (
            <div className="flex flex-col gap-2">
              {ideasFor(state.niche).map((i) => (
                <button
                  type="button"
                  key={i.id}
                  className={option + " text-left"}
                  aria-pressed={state.ideaId === i.id}
                  onClick={() => send({ type: "idea", ideaId: i.id })}
                >
                  {state.ideaId === i.id ? "✓ " : ""}
                  {i.title} <span className="font-normal text-muted-foreground">· {i.format}</span>
                </button>
              ))}
            </div>
          )}
          {state.niche && !idea && <p className="text-muted-foreground">{t.pickIdea}</p>}
          {idea && (
            <div className="rounded-xl bg-muted p-4">
              <h3 className="font-semibold">{t.script}</h3>
              <dl className="mt-2 space-y-2">
                <div>
                  <dt className="font-medium">{t.hook}</dt>
                  <dd className="text-muted-foreground">{idea.hook}</dd>
                </div>
                <div>
                  <dt className="font-medium">{t.body}</dt>
                  <dd className="text-muted-foreground">{idea.body}</dd>
                </div>
                <div>
                  <dt className="font-medium">{t.close}</dt>
                  <dd className="text-muted-foreground">{idea.close}</dd>
                </div>
              </dl>
            </div>
          )}
        </section>

        <section className={panel}>
          <h2 className={heading}>
            <CalendarDays aria-hidden />
            {t.steps.calendar}
          </h2>
          <p className="text-muted-foreground">{t.calendarHint}</p>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DAYS.map((day) => {
              const planned = findIdea(state, state.schedule[day]);
              return (
                <li key={day} className="flex items-center justify-between gap-2 rounded-xl border border-border p-2">
                  <span className="w-10 font-semibold">{day}</span>
                  {planned ? (
                    <>
                      <span className="min-w-0 flex-1 truncate" title={planned.title}>
                        {planned.title}
                      </span>
                      <button
                        type="button"
                        className={option + " min-h-9 px-2 py-1 text-xs"}
                        aria-label={`${t.remove} ${planned.title} del ${day}`}
                        onClick={() => send({ type: "unschedule", day })}
                      >
                        {t.remove}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className={option + " min-h-9 flex-1 px-2 py-1 text-xs"}
                      aria-label={idea ? `Programar «${idea.title}» el ${day}` : `${day} libre`}
                      onClick={() => send({ type: "schedule", day })}
                    >
                      {t.free}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          {state.error && (
            <p role="alert" className="rounded-xl border border-destructive bg-muted p-3 font-medium text-destructive">
              {t.errors[state.error]}
            </p>
          )}
        </section>
      </div>

      <section className={panel}>
        <h2 className={heading}>
          <Handshake aria-hidden />
          {t.steps.proposals}
        </h2>
        <p className="text-muted-foreground">{t.proposalsHint}</p>
        {!state.niche && <p className="text-muted-foreground">{t.pickNiche}</p>}
        {state.niche && (
          <ul className="space-y-3">
            {proposals.map((p) => {
              const recommended = suggest(p, state.niche);
              const decision = state.decisions[p.id];
              return (
                <li key={p.id} className="space-y-3 rounded-xl border border-border p-4">
                  <div className={row}>
                    <h3 className="font-semibold">{p.brand}</h3>
                    <span className="rounded-full bg-muted px-3 py-1 text-xs">{t.stages[stageOf(decision)]}</span>
                  </div>
                  <p className="text-muted-foreground">
                    {niches[p.niche].label} · {t.deliverables(p.deliverables)} · {pesos(p.fee)} ·{" "}
                    {t.deadline(p.deadlineDays)}
                  </p>
                  <p>
                    <span className="font-medium">{t.suggestion}: </span>
                    {t.decisions[recommended]}. {t.reasons[suggestionReason(p, state.niche)]}
                  </p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label={`Decisión para ${p.brand}`}>
                    {DECISIONS.map((d) => (
                      <button
                        type="button"
                        key={d}
                        className={d === recommended ? action : option}
                        aria-pressed={decision === d}
                        onClick={() => send({ type: "decide", proposalId: p.id, decision: d })}
                      >
                        {decision === d ? "✓ " : ""}
                        {t.decisions[d]}
                      </button>
                    ))}
                  </div>
                  {decision && (
                    <div className="rounded-xl bg-muted p-3">
                      <p className="font-medium">{t.draft}</p>
                      <p className="mt-1 text-muted-foreground">{draftFor(p, decision, state.niche)}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{t.draftNote}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {state.niche && (
          <div>
            <h3 className="font-semibold">{t.pipeline}</h3>
            <ul className="mt-2 grid gap-2 sm:grid-cols-4">
              {(["new", "negotiation", "accepted", "declined"] as const).map((stage) => {
                const items = proposals.filter((p) => stageOf(state.decisions[p.id]) === stage);
                return (
                  <li key={stage} className="rounded-xl border border-border p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t.stages[stage]} · {items.length}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {items.map((p) => (
                        <li key={p.id}>{p.brand}</li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
