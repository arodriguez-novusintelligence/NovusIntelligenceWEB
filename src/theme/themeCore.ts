/**
 * Lógica pura del tema claro/oscuro (sin React ni DOM) para poder probarla con node:test.
 *
 * Reglas:
 * - Preferencia del visitante: "auto" | "light" | "dark". Por defecto "auto".
 * - La elección manual (light/dark) prevalece sobre el horario hasta volver a "auto".
 * - En "auto": claro de DAY_START (incluido) a DAY_END (excluido) según la hora LOCAL
 *   del navegador; oscuro el resto. Por defecto 07:00–18:59 claro, 19:00–06:59 oscuro.
 *
 * IMPORTANTE: el script inline de index.html replica esta regla para evitar el parpadeo
 * antes de que cargue React. Si cambias la clave o la franja, actualiza también ese
 * script (tests/theme.test.mjs comprueba que ambos coinciden).
 */

export type ThemePreference = "auto" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

/** Clave de localStorage. Solo guarda la preferencia de tema, nunca datos personales. */
export const THEME_STORAGE_KEY = "novus-theme";

export const THEME_PREFERENCES: readonly ThemePreference[] = ["auto", "light", "dark"];

/** Franja diurna en minutos desde medianoche: [start, end). */
export interface DayWindow {
  start: number;
  end: number;
}

export const DAY_START_MINUTES = 7 * 60; // 07:00
export const DAY_END_MINUTES = 19 * 60; // 19:00 (excluido)

export const DEFAULT_DAY_WINDOW: DayWindow = {
  start: DAY_START_MINUTES,
  end: DAY_END_MINUTES,
};

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "auto" || value === "light" || value === "dark";
}

/** Cualquier valor desconocido (null, basura, versiones antiguas) se trata como "auto". */
export function parsePreference(raw: unknown): ThemePreference {
  return isThemePreference(raw) ? raw : "auto";
}

function minutesOfDay(date: Date): number {
  return date.getHours() * 60 + date.getMinutes();
}

/** Tema que corresponde a una hora local concreta. */
export function themeForTime(now: Date, window: DayWindow = DEFAULT_DAY_WINDOW): ResolvedTheme {
  const t = minutesOfDay(now);
  if (Number.isNaN(t)) return "light";
  return t >= window.start && t < window.end ? "light" : "dark";
}

/** Precedencia: elección manual > horario automático. */
export function resolveTheme(
  preference: ThemePreference,
  now: Date,
  window: DayWindow = DEFAULT_DAY_WINDOW,
): ResolvedTheme {
  return preference === "auto" ? themeForTime(now, window) : preference;
}

/** Próximo instante (hora local) en que cambia la franja automática. */
export function nextBoundary(now: Date, window: DayWindow = DEFAULT_DAY_WINDOW): Date {
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  const candidates = [
    new Date(y, m, d, 0, window.start),
    new Date(y, m, d, 0, window.end),
    new Date(y, m, d + 1, 0, window.start),
    new Date(y, m, d + 1, 0, window.end),
  ];
  return candidates.find((c) => c.getTime() > now.getTime()) ?? candidates[candidates.length - 1];
}

/** Milisegundos hasta el próximo cambio de franja (siempre > 0). */
export function msUntilNextBoundary(now: Date, window: DayWindow = DEFAULT_DAY_WINDOW): number {
  return Math.max(1, nextBoundary(now, window).getTime() - now.getTime());
}

/** Subconjunto de Storage que usamos (permite inyectar dobles en pruebas). */
export interface PreferenceStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Lee la preferencia guardada; si el almacenamiento falla o no existe, "auto". */
export function readPreference(storage: PreferenceStorage | null | undefined): ThemePreference {
  if (!storage) return "auto";
  try {
    return parsePreference(storage.getItem(THEME_STORAGE_KEY));
  } catch {
    return "auto";
  }
}

/** Guarda la preferencia. Devuelve false si el almacenamiento no está disponible. */
export function writePreference(
  storage: PreferenceStorage | null | undefined,
  preference: ThemePreference,
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(THEME_STORAGE_KEY, preference);
    return true;
  } catch {
    return false;
  }
}
