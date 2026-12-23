import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { buttonVariants } from "@/components/ui/buttonVariants";
import { hero } from "@/content/home";
import { HeroDemoPreview } from "./HeroDemoPreview";

/**
 * Hero de Inicio (DISEÑO-B). Misma estructura en claro y oscuro: solo cambian los tokens,
 * de modo que alternar el tema no remonta nada ni mueve el foco.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-hero">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-primary">{hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
            {hero.titleStart} <span className="text-primary">{hero.titleEmphasis}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{hero.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/experience" className={buttonVariants({ size: "lg" })}>
              <Play className="h-4 w-4" aria-hidden />
              {hero.primary}
            </Link>
            <Link to="/contact" className={buttonVariants({ size: "lg", variant: "outline" })}>
              {hero.secondary}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            <Link
              to="/solutions"
              className="font-medium text-foreground underline decoration-primary/50 underline-offset-4 hover:decoration-primary focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {hero.catalog}
            </Link>
          </p>
        </div>

        <HeroDemoPreview />
      </div>
    </section>
  );
}
