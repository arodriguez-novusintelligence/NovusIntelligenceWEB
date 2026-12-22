const formatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});
export const pesos = (value: number) => formatter.format(value);
export const columns = "grid gap-4 text-foreground md:grid-cols-2 text-sm";
export const panel =
  "min-w-0 space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6";
export const heading = "flex items-center gap-2 text-lg font-semibold";
export const row = "flex flex-wrap items-center justify-between gap-2";
export const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";
export const option =
  "min-h-11 rounded-xl border border-border px-3 py-2 font-medium hover:underline aria-pressed:border-foreground aria-pressed:bg-muted " +
  focus;
export const action =
  "min-h-11 rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground hover:underline disabled:bg-muted disabled:text-muted-foreground " +
  focus;
