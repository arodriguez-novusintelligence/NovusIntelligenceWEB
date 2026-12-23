import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
    variant === "primary" &&
      "bg-gradient-brand text-primary-foreground shadow-glow hover:opacity-90",
    variant === "secondary" &&
      "border border-secondary/50 bg-secondary/10 text-secondary hover:bg-secondary/20",
    variant === "outline" &&
      "border border-border bg-card text-foreground hover:border-primary hover:text-primary",
    variant === "ghost" && "text-foreground hover:bg-muted",
    size === "sm" && "px-4 py-2 text-xs",
    size === "md" && "px-6 py-2.5 text-sm",
    size === "lg" && "px-8 py-3 text-base",
    className,
  );
}
