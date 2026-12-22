import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { DIVISIONS, products, productsByDivision } from "@/content/portfolio";
import { buttonVariants } from "@/components/ui/buttonVariants";

export function SolutionsGrid() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Nuestras soluciones
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Cuatro divisiones para{" "}
              <span className="text-gradient-brand">cada parte de tu negocio</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {products.length} soluciones de IA para operar, vender, crear contenido e integrar tecnología, cada una
            con su demostración.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {DIVISIONS.map((division) => {
            const Icon = division.icon;
            const items = productsByDivision(division.id);
            return (
              <div
                key={division.id}
                className="flex flex-col rounded-2xl border border-border/60 bg-gradient-card p-6 shadow-card"
              >
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{division.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">{division.tagline}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{division.description}</p>
                <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
                  {items.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/solutions/${p.slug}`}
                        className="inline-block rounded-full border border-border/60 px-3 py-1 text-xs text-foreground transition hover:border-primary/60 hover:text-primary"
                      >
                        {p.name.replace(/^NOVUS /, "")}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/solutions?division=${division.id}`}
                  className="mt-5 inline-flex items-center text-xs font-semibold uppercase tracking-widest text-primary"
                >
                  Ver {items.length} soluciones →
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link to="/solutions" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Ver el catálogo completo
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
