import { useEffect, useRef, useState } from "react";
import { MessagesSquare } from "lucide-react";
import { matchRoutes } from "react-router-dom";
import { router } from "@/router";
import { advisor as t, questions, recommend } from "@/content/advisor";
import { productMap, demoPath, resolveProductId } from "@/content/portfolio";
import { campaign, consent, track } from "@/services/attribution";

const modules = import.meta.glob("/src/demos/D*/index.tsx");
const focus =
  " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const button =
  "min-h-11 rounded-xl border border-muted-foreground px-4 py-2 font-semibold hover:bg-accent" + focus;
const primary =
  "min-h-11 rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground hover:underline" + focus;
export function Advisor() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [path, setPath] = useState(router.state.location.pathname);
  const [allowed, setAllowed] = useState(() => consent());
  const step = questions[answers.length];
  const ids = recommend(answers);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (dialog.current?.open) title.current?.focus();
  }, [answers]);
  useEffect(() => {
    let lastPath = "";
    let params = campaign(router.state.location.search);
    function sync() {
      const { location, navigation } = router.state;
      if (navigation.state !== "idle") return;
      const { pathname, search, hash, state } = location;
      const incoming = campaign(search);
      if (incoming.size) params = incoming;
      if (pathname !== lastPath) {
        lastPath = pathname;
        setPath(pathname);
        const match = pathname.match(/^\/solutions\/([^/]+)\/?$/);
        if (match && resolveProductId(match[1]) === match[1])
          track("solution_view", match[1]);
      }
      if (
        params.size &&
        !incoming.size &&
        [...new URLSearchParams(search).keys()].every(
          (key) => !key.startsWith("utm_"),
        )
      ) {
        const next = new URLSearchParams(search);
        params.forEach((v, k) => next.set(k, v));
        void router.navigate(
          { pathname, search: next.toString(), hash },
          { replace: true, state, preventScrollReset: true },
        );
      }
    }
    function demo(e: Event) {
      const id = (e as CustomEvent).detail?.demoId;
      if (typeof id === "string" && /^D(0[1-9]|1[0-3])$/.test(id))
        track(
          e.type === "novus:demo-start" ? "demo_start" : "demo_complete",
          id,
        );
    }
    function click(e: MouseEvent) {
      const anchor = e.target instanceof Element ? e.target.closest("a") : null;
      if (!anchor) return;
      if (
        anchor.pathname === "/contact" ||
        anchor.hash === "#demo" ||
        anchor.pathname.startsWith("/experience/")
      )
        track("cta");
      if (["tel:", "mailto:"].includes(anchor.protocol)) track("human_request");
    }
    const unsubscribe = router.subscribe(sync);
    sync();
    document.addEventListener("click", click);
    window.addEventListener("novus:demo-start", demo);
    window.addEventListener("novus:demo-complete", demo);
    return () => {
      unsubscribe();
      document.removeEventListener("click", click);
      window.removeEventListener("novus:demo-start", demo);
      window.removeEventListener("novus:demo-complete", demo);
    };
  }, []);
  function go(url: string, handoff = false) {
    dialog.current?.close();
    track("cta");
    if (handoff) track("human_request");
    void router.navigate(url, { state: handoff ? { advisor: answers } : null });
  }
  function human() {
    const id = ids[0] ?? resolveProductId(path.split("/")[2] ?? "");
    go(id ? "/contact?interest=" + id : "/contact", true);
  }
  return (
    <>
      {path !== "/contact" && (
        <button
          type="button"
          className={
            primary +
            " fixed bottom-4 right-4 z-30 flex items-center gap-2 shadow-card"
          }
          onClick={() => {
            dialog.current?.showModal();
            track("chat_open");
          }}
        >
          <MessagesSquare size={20} aria-hidden />
          {t.open}
        </button>
      )}
      <dialog
        ref={dialog}
        aria-labelledby="advisor-title"
        className="m-auto max-h-[85dvh] w-[min(94vw,32rem)] rounded-2xl border border-border bg-card p-0 text-foreground backdrop:bg-background/80"
      >
        <div className="sticky top-0 flex flex-wrap justify-between gap-2 border-b border-border bg-card p-3">
          <button className={primary} type="button" onClick={human}>
            {t.human}
          </button>
          <button
            className={button}
            type="button"
            onClick={() => dialog.current?.close()}
          >
            {t.close}
          </button>
        </div>
        <div className="space-y-4 p-5">
          <p className="text-sm text-muted-foreground">{t.description}</p>
          <h2
            tabIndex={-1}
            ref={title}
            id="advisor-title"
            className="text-xl font-bold"
          >
            {step
              ? answers.length +
                1 +
                " / " +
                questions.length +
                " · " +
                (answers.length ? step.label : t.title)
              : t.results}
          </h2>
          {step ? (
            <div className="grid gap-2">
              {step.options.map((label, i) => (
                <button
                  type="button"
                  key={label}
                  className={button + " text-left"}
                  onClick={() => setAnswers([...answers, i])}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : (
            ids.map((id) => {
              const product = productMap[id];
              const link = demoPath(id);
              const hasRoute =
                Boolean(
                  modules["/src/demos/" + product.demoId + "/index.tsx"],
                ) &&
                matchRoutes(router.routes, link)?.some((m) =>
                  m.route.path?.includes("experience"),
                );
              return (
                <article
                  key={id}
                  className="space-y-2 rounded-xl border border-border p-3"
                >
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm">{product.short}</p>
                  <button
                    type="button"
                    className={button}
                    onClick={() =>
                      go(
                        hasRoute
                          ? link
                          : "/solutions/" + product.slug + "#demo",
                      )
                    }
                  >
                    {hasRoute ? t.demo : t.guided}
                  </button>
                </article>
              );
            })
          )}
          <div className="flex flex-wrap gap-2">
            {!step && (
              <button className={primary} type="button" onClick={human}>
                {t.contact}
              </button>
            )}
            {answers.length > 0 && (
              <>
                <button
                  className={button}
                  type="button"
                  onClick={() => setAnswers(answers.slice(0, -1))}
                >
                  {t.back}
                </button>
                <button
                  type="button"
                  className={button}
                  onClick={() => setAnswers([])}
                >
                  {t.reset}
                </button>
              </>
            )}
          </div>
          <p className="text-sm">{t.agenda}</p>
          <label className="flex gap-2 text-sm">
            <input
              type="checkbox"
              className={"h-5 w-5 shrink-0 accent-primary" + focus}
              checked={allowed}
              onChange={(e) => setAllowed(consent(e.target.checked))}
            />
            {t.preference}
          </label>
        </div>
      </dialog>
    </>
  );
}
