import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  center?: boolean;
}

/** Encabezado de sección común: antetítulo azul, título navy y entradilla secundaria. */
export function SectionHeading({ eyebrow, title, intro, as: Tag = "h2", className, center }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <Tag
        className={cn(
          "mt-3 font-display font-bold tracking-tight text-foreground",
          Tag === "h1" ? "text-4xl leading-[1.1] sm:text-5xl" : "text-3xl leading-tight sm:text-4xl",
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p className={cn("mt-4 leading-relaxed text-muted-foreground", Tag === "h1" ? "text-lg" : "text-base")}>
          {intro}
        </p>
      )}
    </div>
  );
}
