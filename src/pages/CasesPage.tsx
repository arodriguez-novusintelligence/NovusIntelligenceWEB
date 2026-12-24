import { PageMetaTags } from "@/components/seo/PageMetaTags";
import { cases } from "@/content/cases";
import { Card } from "@/components/ui/Card";
import { CTA } from "@/components/sections/CTA";
import { PageHeader } from "@/components/sections/PageHeader";

export function CasesPage() {
  return (
    <>
      <PageMetaTags
        title="Casos de éxito — Novus Intelligence Solutions"
        description="Proyectos reales de IA y automatización: Banco Santa Cruz y doevents.com."
      />
      <PageHeader
        eyebrow="Casos"
        title={
          <>
            Proyectos en <span className="text-primary">industrias reales</span>
          </>
        }
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8">
            {cases.map((caseStudy) => (
              <Card key={caseStudy.id} className="p-6 hover:border-border sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {caseStudy.industry} · {caseStudy.country}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-foreground">{caseStudy.client}</h2>
                  </div>
                </div>
                <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-3">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Reto</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{caseStudy.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Solución</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{caseStudy.solution}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Impacto</h3>
                    <ul className="mt-2 space-y-2">
                      {caseStudy.impact.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
