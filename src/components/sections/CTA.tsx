import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/buttonVariants";

export function CTA() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-accent px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="text-sm font-semibold text-primary">Empieza hoy</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Hablemos sobre cómo la IA puede hacer crecer tu negocio
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Te acompañamos en el diagnóstico, el diseño y la operación. Una sesión inicial, sin compromiso.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className={buttonVariants({ size: "lg" })}>
              Hablar con un especialista
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link to="/solutions" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Explorar soluciones
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
