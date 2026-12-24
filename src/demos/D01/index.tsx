import { useState, useRef, useLayoutEffect } from "react";
import { MessagesSquare, Store, Minus } from "lucide-react";
import type { DemoProps } from "@/types/portfolio";
import { shop as t } from "@/content/commerceDemo";
import {
  initialOrder,
  transition,
  stock,
  available,
  total,
  type Action,
} from "./model";
import {
  pesos,
  columns,
  panel,
  heading,
  row,
  option,
  action,
} from "../_shared/presentation";

export default function Commerce({ onComplete }: DemoProps) {
  const [order, setOrder] = useState(initialOrder);
  const [selected, setSelected] = useState(1);
  const category = Math.floor(selected / 2);
  const product = stock[selected];
  const shopping = order.stage === "cart";
  const full = order.cart[selected] >= product.units;
  const completed = useRef(false);
  const nextButton = useRef<HTMLButtonElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const cartTitle = useRef<HTMLHeadingElement>(null);
  const previous = useRef(order);
  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = order;
    if (before.stage !== order.stage) {
      const button = nextButton.current;
      (button && !button.disabled ? button : status.current)?.focus();
    } else if (
      before.cart !== order.cart &&
      document.activeElement === document.body
    ) {
      cartTitle.current?.focus();
    }
  }, [order]);

  function send(event: Action) {
    const next = transition(order, event);
    setOrder(next);
    if (!completed.current && next.stage === "sent") {
      completed.current = true;
      onComplete();
    }
  }
  return (
    <div className={columns}>
      <section className={panel}>
        <h2 className={heading}>
          <MessagesSquare aria-hidden />
          {t.buyer}
        </h2>
        {shopping && (
          <>
            <p className="rounded-2xl rounded-tl-none bg-muted p-3">
              {t.intro}
            </p>
            <div className="flex flex-wrap gap-2">
              {t.categories.map((name, i) => (
                <button
                  type="button"
                  className={option}
                  key={name}
                  aria-pressed={i === category}
                  onClick={() => setSelected([1, 2, 4][i])}
                >
                  {i === category ? "✓ " : ""}
                  {name}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="space-y-2">
              <p>{t.recommend[category]}</p>
              <p className={row}>
                <strong>{product.item}</strong>
                {pesos(product.price)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {t.size}
              {stock.map(
                (s, i) =>
                  s.item === product.item && (
                    <button
                      type="button"
                      className={option}
                      key={s.size}
                      aria-pressed={selected === i}
                      onClick={() => setSelected(i)}
                    >
                      {selected === i ? "✓ " : ""}
                      {s.size}
                    </button>
                  ),
              )}
            </div>
            <button
              type="button"
              className={action}
              ref={nextButton}
              disabled={full}
              onClick={() => send({ type: "add", index: selected })}
            >
              {t.add}
            </button>
            <p role="status" className="text-destructive">
              {full ? (product.units ? t.limit : t.sold) : null}
            </p>
          </>
        )}
        <h3
          ref={cartTitle}
          tabIndex={-1}
          className="border-t border-border pt-3 font-semibold"
        >
          {t.cart}
        </h3>
        <div aria-live="polite">
          {order.cart.map(
            (n, i) =>
              n > 0 && (
                <div className={row} key={i}>
                  <span>
                    {n} × {stock[i].item} · {stock[i].size}
                  </span>
                  {shopping && (
                    <button
                      type="button"
                      className={option}
                      aria-label={
                        t.remove + " " + stock[i].item + " " + stock[i].size
                      }
                      onClick={() => send({ type: "remove", index: i })}
                    >
                      <Minus size={16} aria-hidden />
                    </button>
                  )}
                </div>
              ),
          )}
          {total(order) ? (
            <strong className={row}>
              {t.total}
              <span>{pesos(total(order))}</span>
            </strong>
          ) : (
            <p>{t.empty}</p>
          )}
        </div>
        {shopping && (
          <button
            type="button"
            className={action}
            disabled={!total(order)}
            onClick={() => send({ type: "order" })}
          >
            {t.order}
          </button>
        )}
        {order.stage === "pending" && (
          <button
            type="button"
            className={option}
            onClick={() => send({ type: "cancel" })}
          >
            {t.cancel}
          </button>
        )}
        {order.stage === "cancelled" && (
          <button
            type="button"
            className={option}
            ref={nextButton}
            onClick={() => setOrder(initialOrder())}
          >
            {t.restart}
          </button>
        )}
      </section>
      <section className={panel}>
        <h2 className={heading}>
          <Store aria-hidden />
          {t.merchant}
        </h2>
        <p
          tabIndex={-1}
          ref={status}
          role="status"
          className={
            "rounded-xl bg-muted p-4 font-semibold " +
            (order.stage === "paid" || order.stage === "sent" ? "text-success" : "text-foreground")
          }
        >
          {t.stages[order.stage]}
        </p>
        {order.stage === "pending" && (
          <button
            type="button"
            className={action}
            ref={nextButton}
            onClick={() => send({ type: "payment" })}
          >
            {t.pay}
          </button>
        )}
        {order.stage === "paid" && (
          <button
            type="button"
            className={action}
            ref={nextButton}
            onClick={() => send({ type: "ship" })}
          >
            {t.ship}
          </button>
        )}
        <h3 className="font-semibold">{t.stock}</h3>
        <ul className="divide-y divide-border">
          {stock.map((s, i) => (
            <li className={row + " py-3"} key={i}>
              {s.item} · {s.size}
              <strong>
                {available(order, i)
                  ? available(order, i) + " " + t.units
                  : t.sold}
              </strong>
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground">{t.reserved}</p>
      </section>
    </div>
  );
}
