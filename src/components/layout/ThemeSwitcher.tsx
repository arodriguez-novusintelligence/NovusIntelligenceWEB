import { useRef, type KeyboardEvent } from "react";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTheme } from "@/theme/themeContext";
import { DAY_END_MINUTES, DAY_START_MINUTES, themeForTime, type ThemePreference } from "@/theme/themeCore";
import { cn } from "@/utils/cn";

const OPTIONS: { value: ThemePreference; label: string; icon: LucideIcon }[] = [
  { value: "auto", label: "Automático", icon: Monitor },
  { value: "light", label: "Claro", icon: Sun },
  { value: "dark", label: "Oscuro", icon: Moon },
];

const hhmm = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

interface ThemeSwitcherProps {
  /** compact: solo iconos (cabecera escritorio). full: iconos + etiquetas (menú móvil). */
  variant?: "compact" | "full";
  className?: string;
}

/**
 * Selector Automático / Claro / Oscuro como grupo de radio (patrón WAI-ARIA):
 * Tab entra en la opción marcada; flechas, Inicio y Fin cambian la selección.
 */
export function ThemeSwitcher({ variant = "compact", className }: ThemeSwitcherProps) {
  const { preference, theme, setPreference } = useTheme();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const compact = variant === "compact";
  // Con selección manual, el aviso describe lo que haría el modo automático, no el tema elegido.
  const autoTheme = preference === "auto" ? theme : themeForTime(new Date());
  const autoHint = `ahora ${autoTheme === "dark" ? "oscuro" : "claro"} según la hora`;

  const select = (index: number) => {
    const option = OPTIONS[(index + OPTIONS.length) % OPTIONS.length];
    setPreference(option.value);
    refs.current[OPTIONS.indexOf(option)]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: OPTIONS.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key]);
    }
  };

  return (
    <div className={cn(!compact && "space-y-2", className)}>
      {!compact && (
        <p id="theme-switcher-label" className="text-xs font-semibold uppercase tracking-widest text-header-muted">
          Tema de color
        </p>
      )}
      <div
        role="radiogroup"
        aria-label={compact ? "Tema de color" : undefined}
        aria-labelledby={compact ? undefined : "theme-switcher-label"}
        className={cn(
          "inline-flex items-center gap-0.5 rounded-full border border-border bg-header-muted-bg/60 p-0.5",
          !compact && "w-full",
        )}
      >
        {OPTIONS.map((option, index) => {
          const checked = preference === option.value;
          const Icon = option.icon;
          const description = option.value === "auto" ? `${option.label} (${autoHint})` : option.label;
          return (
            <button
              key={option.value}
              ref={(el) => {
                refs.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={compact ? description : undefined}
              title={compact ? description : undefined}
              tabIndex={checked ? 0 : -1}
              onClick={() => setPreference(option.value)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 rounded-full border text-xs font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-header-surface",
                compact ? "h-8 w-8" : "h-9 flex-1 px-3",
                checked
                  ? "border-border bg-header-surface font-semibold text-header-foreground shadow-sm"
                  : "border-transparent text-header-muted hover:text-header-muted-hover",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {!compact && <span>{option.label}</span>}
            </button>
          );
        })}
      </div>
      {!compact && preference === "auto" && (
        <p className="text-xs text-header-muted">
          Automático: claro de {hhmm(DAY_START_MINUTES)} a {hhmm(DAY_END_MINUTES)} y oscuro el resto ({autoHint}).
        </p>
      )}
    </div>
  );
}
