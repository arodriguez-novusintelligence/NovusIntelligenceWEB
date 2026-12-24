import { createContext, useContext } from "react";
import type { ResolvedTheme, ThemePreference } from "./themeCore";

export interface ThemeContextValue {
  /** Lo que eligió el visitante: "auto" (por horario), "light" o "dark". */
  preference: ThemePreference;
  /** Tema aplicado ahora mismo en <html>. */
  theme: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme debe usarse dentro de <ThemeProvider>");
  return ctx;
}
