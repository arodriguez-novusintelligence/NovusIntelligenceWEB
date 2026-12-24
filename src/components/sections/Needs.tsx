import { useState } from "react";
import { Link } from "react-router-dom";
import { needPath, routes, guide as t } from "@/content/routesByNeed";
import { productMap } from "@/content/portfolio";
export function Needs() {
  const [active, set] = useState(0);
  const [, example, [id, ...others]] = routes[active];
  return (
    <section className="bg-muted py-16" aria-labelledby="needs">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="needs" className="text-3xl font-bold tracking-tight">
          {t.title}
        </h2>
        <p className="mt-2 text-muted-foreground">{t.subtitle}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            {routes.map(([label], i) => (
              <button
                key={label}
                aria-pressed={i === active}
                onClick={() => set(i)}
                className="rounded-xl border bg-background px-4 py-3 text-left font-medium hover:underline aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {label}
              </button>
            ))}
          </div>
          <div
            aria-live="polite"
            className="rounded-3xl border bg-background p-7 md:col-span-2 sm:p-10"
          >
            <h3 className="text-2xl font-semibold">{productMap[id].name}</h3>
            <p className="my-5 max-w-lg text-lg">{example}</p>
            <Link
              className="inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
              to={needPath(id)}
            >
              {t.demo} →
            </Link>
            <h4 className="mb-2 mt-7 text-sm text-muted-foreground">
              {t.more}
            </h4>
            <div className="flex flex-wrap gap-4">
              {others.map((key) => (
                <Link
                  className="underline underline-offset-4"
                  key={key}
                  to={needPath(key)}
                >
                  {productMap[key].name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
