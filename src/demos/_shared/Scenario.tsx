import type { ReactNode } from "react";
import { columns, heading, panel } from "./presentation";
export function Scenario({
  title,
  result,
  children,
  output,
}: {
  title: string;
  result: string;
  children: ReactNode;
  output: ReactNode;
}) {
  return (
    <div className={columns}>
      <section className={panel}>
        <h2 className={heading}>{title}</h2>
        {children}
      </section>
      <section className={panel}>
        <h2 className={heading}>{result}</h2>
        <div className="space-y-4 break-words" aria-live="polite">
          {output}
        </div>
      </section>
    </div>
  );
}
