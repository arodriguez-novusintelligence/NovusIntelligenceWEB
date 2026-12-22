import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ComponentType, type LazyExoticComponent } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, FlaskConical, RotateCcw } from "lucide-react";
import { PageMetaTags } from "@/components/seo/PageMetaTags";
import { experience as t } from "@/content/experience";
import { demoMap, productMap } from "@/content/portfolio";
import type { Demo, DemoId, DemoProps, ProductId } from "@/types/portfolio";
import { demoLoaders } from "@/demos/registry";
import { buttonVariants } from "@/components/ui/buttonVariants";
import { cn } from "@/utils/cn";

const demoComponents: Partial<Record<DemoId, LazyExoticComponent<ComponentType<DemoProps>>>> = {};
for (const [id, load] of Object.entries(demoLoaders)) demoComponents[id as DemoId] = lazy(load);

const demos: Demo[] = Object.values(demoMap);
const isAvailable = (id: DemoId) => Boolean(demoComponents[id]);

const linkPrimary = buttonVariants();
const linkOutline = buttonVariants({ variant: "outline" });

function Notice({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "flex items-start gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-foreground",
        className,
      )}
    >
      <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
      {t.notice}
    </p>
  );
}

function DemoCard({ demo }: { demo: Demo }) {
  const available = isAvailable(demo.id);
  return (
    <li className="flex flex-col rounded-2xl border border-border/60 bg-gradient-card p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-xs text-muted-foreground">{demo.id}</span>
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-[11px]",
            available ? "bg-primary/15 text-primary" : "border border-border/60 text-muted-foreground",
          )}
        >
          {available ? t.available : t.pending}
        </span>
      </div>
      <h3 className="mt-3 font-display text-xl font-bold">{demo.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{demo.summary}</p>
      <p className="mt-4 text-xs text-muted-foreground">
        {demo.productIds.map((id, i) => (
          <span key={id}>
            {i > 0 && " · "}
            <Link to={`/solutions/${productMap[id].slug}`} className="underline-offset-2 hover:text-foreground hover:underline">
              {productMap[id].name}
            </Link>
          </span>
        ))}
      </p>
      {available && (
        <Link to={`/experience/${demo.id}`} className={cn(linkPrimary, "mt-5 self-start")}>
          {t.start}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </li>
  );
}

function ExperienceIndex() {
  const featured = demos.filter((d) => d.priority);
  const others = demos.filter((d) => !d.priority);
  return (
    <>
      <PageMetaTags title={t.seoTitle} description={t.seoDescription} />
      <section className="bg-gradient-hero py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold sm:text-5xl">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t.intro}</p>
          <Notice className="mt-8 max-w-3xl" />
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold">{t.featured}</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {featured.map((d) => (
              <DemoCard key={d.id} demo={d} />
            ))}
          </ul>
          <h2 className="mt-16 font-display text-2xl font-bold">{t.others}</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((d) => (
              <DemoCard key={d.id} demo={d} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

// Este componente se monta dentro de Suspense, una vez cargada la demo.
function Attempt({
  component: Component,
  demoId,
  productId,
  onComplete,
}: DemoProps & { component: ComponentType<DemoProps>; demoId: DemoId }) {
  const started = useRef(false);
  const finished = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    window.dispatchEvent(new CustomEvent("novus:demo-start", { detail: { demoId } }));
  }, [demoId]);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    onComplete();
    window.dispatchEvent(new CustomEvent("novus:demo-complete", { detail: { demoId } }));
  }, [demoId, onComplete]);

  return <Component productId={productId} onComplete={finish} />;
}

function DemoView({ demo, from }: { demo: Demo; from?: ProductId }) {
  const [attempt, setAttempt] = useState(0);
  const [completed, setCompleted] = useState(false);
  const onComplete = useCallback(() => setCompleted(true), []);
  function restart() {
    setCompleted(false);
    setAttempt((n) => n + 1);
  }
  const DemoComponent = demoComponents[demo.id];
  const contactHref = `/contact?interest=${from ?? demo.productIds[0]}`;
  const product = from ? productMap[from] : undefined;

  return (
    <>
      <PageMetaTags title={`${demo.title} · ${t.seoTitle}`} description={demo.summary} />
      <section className="bg-gradient-hero py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to={product ? `/solutions/${product.slug}` : "/experience"}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {product ? `${t.backToProduct}: ${product.name}` : t.backToCenter}
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            {t.eyebrow} · {demo.id}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">{demo.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{demo.summary}</p>
          {demo.productIds.length > 1 && (
            <nav aria-label={t.relatedProducts} className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted-foreground">{t.relatedProducts}:</span>
              {demo.productIds.map((id) => (
                <Link
                  key={id}
                  to={`/experience/${demo.id}?from=${id}`}
                  aria-current={from === id ? "page" : undefined}
                  className={cn(
                    "rounded-full border px-3 py-1",
                    from === id ? "border-primary bg-primary/15" : "border-border/60 hover:border-primary/50",
                  )}
                >
                  {productMap[id].name}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="sticky top-20 z-10 flex flex-col gap-3 bg-background/90 py-3 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            <Notice className="flex-1" />
            {DemoComponent && (
              <button
                type="button"
                onClick={restart}
                className={cn(linkOutline, "shrink-0")}
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                {t.reset}
              </button>
            )}
          </div>

          <div className="mt-6">
            {DemoComponent ? (
              <Suspense fallback={<p className="py-16 text-center text-muted-foreground">{t.loading}</p>}>
                <Attempt
                  key={attempt}
                  component={DemoComponent}
                  demoId={demo.id}
                  productId={from}
                  onComplete={onComplete}
                />
              </Suspense>
            ) : (
              <div className="rounded-2xl border border-border/60 p-8 text-center">
                <p className="font-semibold">{t.pending}</p>
                <p className="mt-2 text-sm text-muted-foreground">{t.pendingHint}</p>
                <Link to={contactHref} className={cn(linkPrimary, "mt-6")}>
                  {t.contact}
                </Link>
              </div>
            )}
          </div>

          {completed && (
            <div role="status" className="mt-8 rounded-2xl border border-primary/40 bg-primary/10 p-6">
              <h2 className="font-display text-xl font-bold">{t.completedTitle}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t.completedText}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to={contactHref} className={linkPrimary}>
                  {t.contact}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <button type="button" onClick={restart} className={linkOutline}>
                  {t.repeat}
                </button>
                <Link to="/experience" className={linkOutline}>
                  {t.backToCenter}
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function ExperiencePage() {
  const { demoId } = useParams<{ demoId?: string }>();
  const [searchParams] = useSearchParams();
  if (!demoId) return <ExperienceIndex />;
  if (!Object.prototype.hasOwnProperty.call(demoMap, demoId)) {
    return (
      <>
        <PageMetaTags title={`${t.notFoundTitle} — Novus`} description={t.notFoundText} />
        <section className="py-32 text-center">
          <h1 className="font-display text-4xl font-bold">{t.notFoundTitle}</h1>
          <p className="mt-4 text-muted-foreground">{t.notFoundText}</p>
          <Link to="/experience" className={cn(linkPrimary, "mt-8")}>
            {t.backToCenter}
          </Link>
        </section>
      </>
    );
  }
  const demo = demoMap[demoId as DemoId];
  // Solo un cambio de demo u origen válido reinicia tanto el flujo como su cierre.
  const from = demo.productIds.find((id) => id === searchParams.get("from"));
  return <DemoView key={demo.id + ":" + (from ?? "")} demo={demo} from={from} />;
}
