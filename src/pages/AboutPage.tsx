import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { PageMetaTags } from "@/components/seo/PageMetaTags";
import { site } from "@/content/site";
import { CTA } from "@/components/sections/CTA";
import { buttonVariants } from "@/components/ui/buttonVariants";

const VALUES = [
  {
    title: "Nuestra misión",
    body: "Construir inteligencia autónoma que genere ventaja competitiva real para nuestros clientes.",
  },
  {
    title: "Nuestra visión",
    body: "Ser el partner de IA de referencia para empresas de Latinoamérica que operan a nivel global.",
  },
  {
    title: "Nuestros valores",
    body: "Excelencia técnica, ética en IA, foco en resultados y acompañamiento de largo plazo.",
  },
] as const;

export function AboutPage() {
  return (
    <>
      <PageMetaTags
        title="Nosotros — Novus Intelligence Solutions"
        description="Somos Novus Intelligence Solutions. Diseñamos e implementamos soluciones basadas en IA, sistemas multiagente y automatización avanzada."
      />

      <section className="border-b border-border/60 bg-gradient-hero py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold text-primary">Sobre nosotros</p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Somos <span className="text-primary">Novus Intelligence Solutions</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Diseñamos e implementamos soluciones basadas en Inteligencia Artificial, sistemas
              multiagénticos y automatización avanzada para transformar procesos, potenciar equipos
              y acelerar el crecimiento de tu empresa.
            </p>
            <p className="mt-4 text-base text-muted-foreground">
              Más inteligencia · más automatización · mejores resultados.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
            <p className="text-sm font-semibold text-primary">Liderazgo</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-foreground">{site.founder.name}</h2>
            <p className="mt-1 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              {site.founder.role}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Ingeniero y emprendedor con foco en arquitecturas inteligentes a escala enterprise.
              Lidera la visión técnica y comercial de Novus desde Bogotá, Colombia.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                <a href={`mailto:${site.email}`} className="break-all hover:text-foreground">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                <a href={site.phoneHref} className="hover:text-foreground">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                {site.city}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {VALUES.map((block) => (
            <div key={block.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-xl font-bold text-foreground">{block.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{block.body}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-center gap-3 px-4">
          <Link to="/solutions" className={buttonVariants()}>
            Ver soluciones
          </Link>
          <Link to="/contact" className={buttonVariants({ variant: "outline" })}>
            Hablemos
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}
