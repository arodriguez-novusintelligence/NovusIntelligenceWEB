const sales = [
  { orders: 12, value: 840000 },
  { orders: 9, value: 720000 },
  { orders: 16, value: 1280000 },
  { orders: 13, value: 910000 },
  { orders: 10, value: 810000 },
  { orders: 15, value: 1200000 },
  { orders: 18, value: 1620000 },
  { orders: 17, value: 1275000 },
];
export function report(period: number) {
  const rows = period === 2 ? sales : sales.slice(period * 4, period * 4 + 4);
  const orders = rows.reduce((s, r) => s + r.orders, 0);
  const value = rows.reduce((s, r) => s + r.value, 0);
  return {
    rows,
    orders,
    value,
    average: orders ? Math.round(value / orders) : 0,
  };
}
