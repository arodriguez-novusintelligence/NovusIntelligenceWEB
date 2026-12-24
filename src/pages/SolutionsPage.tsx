import { lazy, Suspense, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageMetaTags } from "@/components/seo/PageMetaTags";
import { DIVISIONS, SEGMENTS, products, statusLabel, type Segment } from "@/content/portfolio";
import type { Division } from "@/types/portfolio";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CTA } from "@/components/sections/CTA";
import { PageHeader } from "@/components/sections/PageHeader";
import { cn } from "@/utils/cn";

const MultiAgentDemo = lazy(() =>
  import("@/components/sections/MultiAgentDemo").then((m) => ({ default: m.MultiAgentDemo })),
);

function isDivision(value: string | null): value is Division {
  return DIVISIONS.some((d) => d.id === value);
}

function isSegment(value: string | null): value is Segment {
  return (SEGMENTS as readonly string[]).includes(value ?? "");
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

export function SolutionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showMultiAgent, setShowMultiAgent] = useState(false);
  const divisionParam = searchParams.get("division");
  const segmentParam = searchParams.get("segment");
  const division = isDivision(divisionParam) ? divisionParam : null;
  const segment = isSegment(segmentParam) ? segmentParam : null;

  // Conserva los demás parámetros (p. ej. UTM) al cambiar los filtros.
  function setFilters(changes: Partial<Record<"division" | "segment", string | null>>) {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setSearchParams(next, { replace: true });
  }

  const visible = products.filter(
    (p) => (!division || p.division === division) && (!segment || p.audience.includes(segment)),
  );
  const visibleDivisions = DIVISIONS.filter((d) => visible.some((p) => p.division === d.id));

  return (
    <>
      <PageMetaTags
        title="Soluciones — Novus Intelligence Solutions"
        description="Catálogo de 17 soluciones de IA en cuatro divisiones: Business, Commerce, Creators y Technology. Explora cada producto y su demostración."
      />
      <PageHeader
        eyebrow="Soluciones"
        title={
          <>
            Inteligencia artificial para <span className="text-primary">hacer crecer tu negocio</span>
          </>
        }
        intro={`${products.length} soluciones en cuatro divisiones. Integramos la IA con tus procesos, canales de venta y sistemas, siempre con apoyo humano.`}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4" role="group" aria-label="Filtros del catálogo">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 w-full text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:w-auto">
                División
              </span>
              <FilterChip active={!division} onClick={() => setFilters({ division: null })}>
                Todas
              </FilterChip>
              {DIVISIONS.map((d) => (
                <FilterChip key={d.id} active={division === d.id} onClick={() => setFilters({ division: d.id })}>
                  {d.name}
                </FilterChip>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 w-full text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:w-auto">
                Para
              </span>
              <FilterChip active={!segment} onClick={() => setFilters({ segment: null })}>
                Todos
              </FilterChip>
              {SEGMENTS.map((s) => (
                <FilterChip key={s} active={segment === s} onClick={() => setFilters({ segment: s })}>
                  {s}
                </FilterChip>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
            {visible.length === 1 ? "1 solución" : `${visible.length} soluciones`}
          </p>

          {visible.length === 0 && (
            <div className="mt-8 rounded-2xl border border-border bg-card p-8 text-center">
              <p className="text-muted-foreground">No hay soluciones con esta combinación de filtros.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => setFilters({ division: null, segment: null })}
              >
                Ver todas las soluciones
              </Button>
            </div>
          )}

          {visibleDivisions.map((d) => {
            const DivIcon = d.icon;
            return (
              <div key={d.id} className="mt-12">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <DivIcon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="font-display text-2xl font-bold text-foreground">{d.name}</h2>
                  <span className="text-sm text-muted-foreground">· {d.tagline}</span>
                </div>
                <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{d.description}</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visible
                    .filter((p) => p.division === d.id)
                    .map((p) => {
                      const Icon = p.icon;
                      return (
                        <Link
                          key={p.id}
                          to={`/solutions/${p.slug}`}
                          className="group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                          <Card className="flex h-full flex-col group-hover:border-primary/60">
                            <div className="flex items-start justify-between gap-3">
                              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                                <Icon className="h-5 w-5" aria-hidden />
                              </span>
                              <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                                {statusLabel[p.status]}
                              </span>
                            </div>
                            <h3 className="mt-4 font-display text-xl font-bold text-foreground">{p.name}</h3>
                            <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.short}</p>
                            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                              Ver solución
                              <ArrowRight className="h-4 w-4" aria-hidden />
                            </span>
                          </Card>
                        </Link>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border/60 bg-navy-deep py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-foreground">Cómo colaboran varios agentes de IA</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Una demostración animada de agentes que se reparten una tarea y la coordinan con supervisión humana.
          </p>
          {!showMultiAgent && (
            <Button variant="outline" className="mt-6" onClick={() => setShowMultiAgent(true)}>
              Ver demostración multiagente
            </Button>
          )}
        </div>
        {showMultiAgent && (
          <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Cargando demostración…</div>}>
            <MultiAgentDemo />
          </Suspense>
        )}
      </section>

      <CTA />
    </>
  );
}
