export const stock = [
  { item: "Camiseta de lino", size: "S", units: 0, price: 48000 },
  { item: "Camiseta de lino", size: "M", units: 2, price: 48000 },
  { item: "Tenis urbanos", size: "38", units: 1, price: 135000 },
  { item: "Tenis urbanos", size: "39", units: 3, price: 135000 },
  { item: "Gorra de algodón", size: "Única", units: 2, price: 32000 },
] as const;

export type Stage = "cart" | "pending" | "paid" | "sent" | "cancelled";
type Order = { stage: Stage; cart: number[] };
export type Action =
  | { type: "add" | "remove"; index: number }
  | { type: "order" | "payment" | "ship" | "cancel" };
export function initialOrder(): Order {
  return { stage: "cart", cart: stock.map(() => 0) };
}
export function available(order: Order, i: number) {
  return stock[i].units - (order.stage === "cart" ? 0 : order.cart[i]);
}
export function total(order: Order) {
  return order.cart.reduce((sum, n, i) => sum + n * stock[i].price, 0);
}
export function transition(order: Order, event: Action): Order {
  const { stage, cart } = order;
  switch (event.type) {
    case "add":
    case "remove": {
      const i = event.index;
      if (stage !== "cart" || !Number.isInteger(i) || !stock[i]) return order;
      const n = cart[i] + (event.type === "add" ? 1 : -1);
      if (n < 0 || n > stock[i].units) return order;
      return { ...order, cart: cart.map((x, j) => (i === j ? n : x)) };
    }
    case "order":
      return stage === "cart" && total(order) > 0
        ? { ...order, stage: "pending" }
        : order;
    case "payment":
      return stage === "pending" ? { ...order, stage: "paid" } : order;
    case "ship":
      return stage === "paid" ? { ...order, stage: "sent" } : order;
    case "cancel":
      return stage === "pending"
        ? { ...initialOrder(), stage: "cancelled" }
        : order;
  }
}
