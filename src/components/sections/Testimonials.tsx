import { useState } from "react";
import { cases } from "@/content/cases";
import { Globe, MapPin, Building2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const logos: Record<string, { src: string; alt: string; website?: string }> = {
  "banco-santa-cruz": {
    src: "/assets/logos/banco-santa-cruz.png",
    alt: "Logo Banco Santa Cruz",
    website: "bancosantacruz.com.do",
  },
  doevents: {
    src: "/assets/logos/doevents.jpg",
    alt: "Logo doevents",
    website: "doevents.com",
  },
};

/** Placa del logotipo del cliente: muestra un icono hasta que la imagen carga (o si falla). */
function ClientLogo({ logo }: { logo?: { src: string; alt: string } }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const showImage = logo && !failed;
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-border bg-accent p-2">
      {!loaded && <Building2 className="h-7 w-7 text-accent-foreground" aria-hidden />}
      {showImage && (
        <img
          src={logo.src}
          alt={logo.alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={loaded ? "h-full w-full object-contain" : "absolute h-px w-px opacity-0"}
        />
      )}
    </div>
  );
}

/** Clientes con proyectos reales (src/content/cases.ts). Solo tokens de tema. */
export function Testimonials() {
  return (
    <section className="border-y border-border/60 bg-navy-deep py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Clientes que confían"
          title="Proyectos con organizaciones reales"
          intro="Organizaciones que entienden que la inteligencia aplicada es la próxima ventaja competitiva."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {cases.map((caseStudy) => {
            const logo = logos[caseStudy.id];
            return (
              <article key={caseStudy.id} className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
                <header className="flex items-start gap-4 border-b border-border pb-6">
                  <ClientLogo logo={logo} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{caseStudy.industry}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-foreground">
                      {caseStudy.client}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" aria-hidden />
                        {caseStudy.country}
                      </span>
                      {logo?.website && (
                        <span className="inline-flex items-center gap-1.5">
                          <Globe className="h-3.5 w-3.5" aria-hidden />
                          {logo.website}
                        </span>
                      )}
                    </div>
                  </div>
                </header>

                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{caseStudy.solution}</p>
                <ul className="mt-4 space-y-2">
                  {caseStudy.impact.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                      <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
