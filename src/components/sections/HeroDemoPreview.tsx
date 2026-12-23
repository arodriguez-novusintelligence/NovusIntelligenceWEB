import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2, FlaskConical } from "lucide-react";
import { heroPreview, heroScenarios, heroShopPick, heroSteps as s } from "@/content/home";
import { bill } from "@/content/invoiceDemo";
import { shop } from "@/content/commerceDemo";
import { demoPath } from "@/content/portfolio";
// Datos de los modelos reales de las demos (solo lectura): la vista previa refleja
// exactamente lo que el visitante encontrará al abrir cada demo.
import { amount, invoice, invoiceNumber, initialReview } from "@/demos/D02/model";
import { stock } from "@/demos/D01/model";
import { DAYS, niches } from "@/demos/D07/model";
import { cn } from "@/utils/cn";

const pesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format;

function Steps({ titles, children }: { titles: string[]; children: ReactNode[] }) {
  return (
    <ol className="relative space-y-4">
      {titles.map((title, i) => (
        <li key={title} className="relative flex gap-3">
          {i < titles.length - 1 && (
            <span className="absolute left-[0.8rem] top-8 h-[calc(100%-1.25rem)] w-px bg-border" aria-hidden />
          )}
          <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-accent text-xs font-semibold text-accent-foreground">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
            <div className="mt-1.5">{children[i]}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

const box = "rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground";
const line = "flex items-baseline justify-between gap-3";

function InvoiceFlow() {
  const read = Number(initialReview().value);
  return (
    <Steps titles={s.invoice}>
      {[
        <div key="doc" className={box}>
          <div className={line}>
            <span className="font-semibold">
              {s.invoiceNumber} {invoiceNumber(false)}
            </span>
            <span className="text-xs text-muted-foreground">{invoice.date}</span>
          </div>
          <p className="mt-1 text-muted-foreground">
            {invoice.supplier} · {bill.nit} {invoice.nit}
          </p>
        </div>,
        <div key="fields" className={cn(box, "space-y-1")}>
          <dl className="space-y-1">
          <div className={line}>
            <dt className="text-muted-foreground">{bill.base}</dt>
            <dd className="tabular-nums">{pesos(invoice.base)}</dd>
          </div>
          <div className={line}>
            <dt className="text-muted-foreground">{bill.tax}</dt>
            <dd className="tabular-nums">{pesos(invoice.tax)}</dd>
          </div>
          <div className={line}>
            <dt className="text-muted-foreground">{s.readTotal}</dt>
            <dd className="inline-flex items-center gap-1.5 font-semibold tabular-nums text-destructive">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
              {pesos(read)}
            </dd>
          </div>
          </dl>
          <p className="text-xs text-muted-foreground">{s.mismatch}</p>
        </div>,
        <div key="review" className={cn(box, "space-y-1")}>
          <div className={line}>
            <span>{bill.total}</span>
            <span className="font-semibold tabular-nums">{pesos(amount)}</span>
          </div>
          <p className="inline-flex items-center gap-1.5 text-success">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
            {bill.entries.validated} · {bill.entries.approved}
          </p>
        </div>,
      ]}
    </Steps>
  );
}

function CommerceFlow() {
  // Variante y recomendación por nombre, no por posición en las listas de la demo.
  const category = shop.categories.indexOf(heroShopPick.category);
  const shoe = stock.find((v) => v.item === heroShopPick.item && v.size === heroShopPick.size)!;
  return (
    <Steps titles={s.commerce}>
      {[
        <div key="ask" className="space-y-2 text-sm">
          <p className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-primary px-3 py-2 text-primary-foreground">
            {shop.categories[category]}
          </p>
          <p className="w-fit max-w-[85%] rounded-xl rounded-bl-sm border border-border bg-background px-3 py-2 text-foreground">
            {shop.recommend[category]}
          </p>
        </div>,
        <div key="product" className={box}>
          <div className={line}>
            <span className="font-semibold">{shoe.item}</span>
            <span className="tabular-nums">{pesos(shoe.price)}</span>
          </div>
          <p className="mt-1 text-muted-foreground">
            {shop.size} {shoe.size} · {shoe.units} {s.inStock}
          </p>
        </div>,
        <div key="order" className={cn(box, "space-y-1")}>
          <p className="text-muted-foreground">{shop.stages.pending}</p>
          <p className="inline-flex items-center gap-1.5 text-success">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
            {shop.stages.paid}
          </p>
        </div>,
      ]}
    </Steps>
  );
}

function CreatorFlow() {
  const niche = niches.moda;
  const idea = niche.ideas[0];
  return (
    <Steps titles={s.creators}>
      {[
        <p key="niche" className={box}>
          {niche.label}
        </p>,
        <div key="idea" className={box}>
          <div className={line}>
            <span className="font-semibold">{idea.title}</span>
            <span className="shrink-0 text-xs text-muted-foreground">{idea.format}</span>
          </div>
          <p className="mt-1 text-muted-foreground">«{idea.hook}»</p>
        </div>,
        <div key="calendar" className={cn(box, "grid grid-cols-7 gap-1 text-center text-xs")}>
          {DAYS.map((day, i) => (
            <span
              key={day}
              className={cn(
                "rounded-md py-1.5",
                i === 1 ? "bg-primary font-semibold text-primary-foreground" : "text-muted-foreground",
              )}
            >
              {day}
              {i === 1 && <span className="sr-only">: {s.scheduled}, {idea.title}</span>}
            </span>
          ))}
        </div>,
      ]}
    </Steps>
  );
}

const flows: Record<string, () => JSX.Element> = {
  invoice: InvoiceFlow,
  commerce: CommerceFlow,
  creators: CreatorFlow,
};

/**
 * Vista previa estática y fiel de tres demos reales del Experience Center, con un selector
 * de escenarios accesible (patrón de pestañas WAI-ARIA). Enlaza a la demo interactiva.
 */
export function HeroDemoPreview() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const scenario = heroScenarios[active];
  const Flow = flows[scenario.key];

  function select(index: number) {
    const next = (index + heroScenarios.length) % heroScenarios.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: heroScenarios.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key]);
    }
  }

  return (
    <div className="relative min-w-0">
      <div className="relative rounded-2xl border border-border bg-card p-4 shadow-elevated sm:p-6 dark:shadow-glow">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden />
            {heroPreview.label}
          </p>
          <span className="font-mono text-xs text-muted-foreground">{scenario.demoId}</span>
        </div>

        <div
          role="tablist"
          aria-label={heroPreview.tabsLabel}
          className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-border bg-muted p-1"
        >
          {heroScenarios.map((sc, i) => (
            <button
              key={sc.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${sc.key}`}
              aria-selected={i === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "min-h-10 rounded-lg px-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                i === active
                  ? "bg-card font-semibold text-foreground shadow-[inset_0_-3px_0_0_hsl(var(--primary))] ring-1 ring-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {sc.tab}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${scenario.key}`}
          tabIndex={0}
          className="mt-5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <Flow />
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <Link
            to={demoPath(scenario.productId)}
            className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            {heroPreview.open}
            <span className="sr-only">: {scenario.tab}</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
