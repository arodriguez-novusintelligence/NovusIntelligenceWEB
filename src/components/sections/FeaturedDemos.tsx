import { Link } from "react-router-dom";
import { ArrowRight, FileText, ShoppingBag, Sparkles, type LucideIcon } from "lucide-react";
import { demoMap, productMap } from "@/content/portfolio";
import { featuredSection as t } from "@/content/home";
import type { DemoId } from "@/types/portfolio";
import { buttonVariants } from "@/components/ui/buttonVariants";
import { SectionHeading } from "./SectionHeading";

const FEATURED: { id: DemoId; icon: LucideIcon }[] = [
  { id: "D01", icon: ShoppingBag },
  { id: "D02", icon: FileText },
  { id: "D07", icon: Sparkles },
];

export function FeaturedDemos() {
  return (
    <section className="border-y border-border/60 bg-navy-deep py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {FEATURED.map(({ id, icon: Icon }) => {
            const demo = demoMap[id];
            return (
              <li key={id} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{id}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{demo.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{demo.summary}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {demo.productIds.map((p) => productMap[p].name).join(" · ")}
                </p>
                <Link to={`/experience/${id}`} className={buttonVariants({ size: "sm", className: "mt-5 self-start" })}>
                  {t.start}: {demo.title}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-10">
          <Link to="/experience" className={buttonVariants({ variant: "outline" })}>
            {t.all}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
