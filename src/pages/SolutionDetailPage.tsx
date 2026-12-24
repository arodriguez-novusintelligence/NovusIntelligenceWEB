import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, FlaskConical } from "lucide-react";
import { PageMetaTags } from "@/components/seo/PageMetaTags";
import { DIVISIONS, demoMap, demoPath, productMap, products, resolveProductId, statusLabel } from "@/content/portfolio";
import { hasDemo } from "@/demos/registry";
import { buttonVariants } from "@/components/ui/buttonVariants";
import { Card } from "@/components/ui/Card";
import { CTA } from "@/components/sections/CTA";

export function SolutionDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { search } = useLocation();
  const productId = resolveProductId(slug);

  // Slugs históricos: redirigir al canónico (o al catálogo) conservando la consulta.
  if (productId === null) return <Navigate to={`/solutions${search}`} replace />;
  if (productId && productMap[productId].slug !== slug) {
    return <Navigate to={`/solutions/${productMap[productId].slug}${search}`} replace />;
  }

  if (!productId) {
    return (
      <>
        <PageMetaTags noIndex title="Solución no encontrada — Novus" description="La solución solicitada no existe." />
        <section className="py-32 text-center">
          <h1 className="font-display text-4xl font-bold">Solución no encontrada</h1>
          <p className="mt-4 text-muted-foreground">El enlace &quot;{slug}&quot; no corresponde a ninguna solución.</p>
          <Link to="/solutions" className={buttonVariants({ className: "mt-8" })}>
            Volver al catálogo
          </Link>
        </section>
      </>
    );
  }

  const product = productMap[productId];
  const division = DIVISIONS.find((d) => d.id === product.division);
  const demo = demoMap[product.demoId];
  const Icon = product.icon;
  const related = products.filter((p) => p.division === product.division && p.id !== product.id).slice(0, 3);
  const contactHref = `/contact?interest=${product.id}`;
  const demoReady = hasDemo(product.demoId);

  return (
    <>
      <PageMetaTags title={product.seo.title} description={product.seo.description} />

      <section className="border-b border-border/60 bg-gradient-hero py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground">
            <Link to="/solutions" className="underline-offset-4 hover:text-foreground hover:underline">Soluciones</Link>
            <span aria-hidden> / </span>
            <Link to={`/solutions?division=${product.division}`} className="underline-offset-4 hover:text-foreground hover:underline">
              {division?.name}
            </Link>
          </nav>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
              <Icon className="h-7 w-7" aria-hidden />
            </div>
            <div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-accent px-3 py-1 font-semibold text-accent-foreground">
                  {division?.name} · {division?.tagline}
                </span>
                <span className="rounded-full border border-border bg-card px-3 py-1 text-muted-foreground">
                  {statusLabel[product.status]}
                </span>
              </div>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{product.name}</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{product.short}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {demoReady ? (
                  <Link to={demoPath(product.id)} className={buttonVariants({ size: "lg" })}>
                    {product.cta.demo}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                ) : (
                  <a href="#demo" className={buttonVariants({ size: "lg" })}>
                    {product.cta.demo}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                )}
                <Link to={contactHref} className={buttonVariants({ size: "lg", variant: "outline" })}>
                  {product.cta.contact}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">El problema</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{product.problem}</p>
            <h2 className="mt-10 font-display text-2xl font-bold text-foreground">La solución</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>
            <h3 className="mt-10 font-display text-xl font-bold text-foreground">Características</h3>
            <ul className="mt-4 space-y-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Casos de uso</h2>
              <ul className="mt-4 space-y-3">
                {product.useCases.map((u) => (
                  <li key={u} className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
                    {u}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Beneficios esperados</h2>
              <ul className="mt-4 space-y-2">
                {product.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Integraciones posibles</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.integrations.map((i) => (
                  <li key={i} className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground">
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Integraciones potenciales: se confirman en el diagnóstico de cada proyecto.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Pensado para</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.audience.map((a) => (
                  <li key={a}>
                    <Link
                      to={`/solutions?segment=${encodeURIComponent(a)}`}
                      className="inline-block rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {a}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="scroll-mt-24 border-t border-border/60 bg-navy-deep py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card className="hover:border-border">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <FlaskConical className="h-4 w-4" aria-hidden />
                  Demostración · Datos ficticios
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold">{demo.title}</h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{demo.summary}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {demoReady
                    ? "Recorre el escenario interactivo en el Experience Center y reinícialo cuando quieras."
                    : "Consulta con el equipo las opciones de demostración para esta solución."}
                </p>
              </div>
              <Link
                to={demoReady ? demoPath(product.id) : contactHref}
                className={buttonVariants({ size: "lg", className: "shrink-0" })}
              >
                {demoReady ? product.cta.demo : "Consultar opciones de demostración"}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border/60 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-foreground">Más soluciones de {division?.name}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {related.map((rel) => {
                const RelIcon = rel.icon;
                return (
                  <Link
                    key={rel.id}
                    to={`/solutions/${rel.slug}`}
                    className="group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Card className="h-full group-hover:border-primary/60">
                      <RelIcon className="h-6 w-6 text-primary" aria-hidden />
                      <h3 className="mt-3 font-display font-bold text-foreground">{rel.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{rel.short}</p>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CTA />
    </>
  );
}
