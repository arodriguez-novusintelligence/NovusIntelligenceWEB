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
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const option =
  "min-h-11 rounded-xl border border-muted-foreground px-3 py-2 font-medium enabled:hover:bg-muted enabled:hover:underline disabled:cursor-not-allowed disabled:border-dashed aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-primary aria-pressed:ring-1 aria-pressed:ring-primary " +
  focus;
export const action =
  "min-h-11 rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground enabled:hover:underline aria-pressed:underline disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground " +
  focus;
export const field =
  "mt-2 block min-h-11 w-full rounded-xl border border-muted-foreground bg-background p-3 text-base text-foreground placeholder:text-muted-foreground aria-[invalid=true]:border-destructive [&[readonly]]:bg-muted " +
  focus;
