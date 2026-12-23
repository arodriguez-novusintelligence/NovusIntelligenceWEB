import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { DIVISIONS, products, productsByDivision } from "@/content/portfolio";
import { divisionsSection as t } from "@/content/home";
import { buttonVariants } from "@/components/ui/buttonVariants";
import { SectionHeading } from "./SectionHeading";

export function SolutionsGrid() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro(products.length)} />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {DIVISIONS.map((division) => {
            const Icon = division.icon;
            const items = productsByDivision(division.id);
            return (
              <article
                key={division.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card"
              >
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{division.name}</h3>
                    <p className="text-sm text-muted-foreground">{division.tagline}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{division.description}</p>
                <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
                  {items.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/solutions/${p.slug}`}
                        className="inline-block rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {p.name.replace(/^NOVUS /, "")}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/solutions?division=${division.id}`}
                  className="mt-5 inline-flex items-center gap-1 self-start rounded text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {t.seeAll(items.length)}
                  <span className="sr-only"> de {division.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-10">
          <Link to="/solutions" className={buttonVariants({ variant: "outline" })}>
            {t.catalog}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
