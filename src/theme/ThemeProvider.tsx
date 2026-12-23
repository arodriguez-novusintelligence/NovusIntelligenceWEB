import { useCallback, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import {
  THEME_STORAGE_KEY,
  msUntilNextBoundary,
  parsePreference,
  readPreference,
  resolveTheme,
  writePreference,
  type ResolvedTheme,
  type ThemePreference,
} from "./themeCore";
import { ThemeContext, type ThemeContextValue } from "./themeContext";

/** setTimeout no admite esperas mayores de ~24,8 días. */
const MAX_TIMEOUT = 2 ** 31 - 1;
/** Margen para no despertar unos ms antes de la frontera. */
const BOUNDARY_SLACK_MS = 250;

function safeStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

/**
 * Único punto que toca el DOM: solo cambia clase/atributos de <html>.
 * Nunca remonta el árbol, así que demos, formularios, foco y scroll se conservan.
 */
function applyTheme(theme: ResolvedTheme, preference: ThemePreference) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
  root.dataset.themePreference = preference;
  root.style.colorScheme = theme;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(() =>
    readPreference(safeStorage()),
  );
  // Marca de tiempo que fuerza recalcular el tema automático al cruzar una frontera.
  const [clock, setClock] = useState(() => Date.now());
  const theme = resolveTheme(preference, new Date(clock));

  useLayoutEffect(() => {
    applyTheme(theme, preference);
  }, [theme, preference]);

  // En automático: un timer hasta la próxima frontera (07:00 / 19:00) y recálculo al
  // volver a la pestaña o recuperar el foco (cubre suspensión y cambios de hora/zona).
  useEffect(() => {
    if (preference !== "auto") return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      clearTimeout(timer);
      const wait = Math.min(msUntilNextBoundary(new Date()) + BOUNDARY_SLACK_MS, MAX_TIMEOUT);
      timer = setTimeout(refresh, wait);
    };
    const refresh = () => {
      setClock(Date.now());
      schedule();
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") refresh();
    };

    refresh();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", refresh);
    };
  }, [preference]);

  // Sincroniza la elección entre pestañas.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) setPreferenceState(parsePreference(event.newValue));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    const value = parsePreference(next);
    setPreferenceState(value);
    setClock(Date.now());
    // Si no hay almacenamiento la elección vale para la sesión actual.
    writePreference(safeStorage(), value);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, theme, setPreference }),
    [preference, theme, setPreference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
