import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { SectionHeading } from "./SectionHeading";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** Cabecera de página interior: fondo de tema (plano en claro, halo discreto en oscuro). */
export function PageHeader({ eyebrow, title, intro, children, className }: PageHeaderProps) {
  return (
    <section className={cn("border-b border-border/60 bg-gradient-hero py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}
