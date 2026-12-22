import { demoMap, resolveProductId } from "../content/portfolio.ts";

const keys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];
export function campaign(search: string) {
  const source = new URLSearchParams(search);
  const params = new URLSearchParams();
  for (const key of keys) {
    const value = source.get(key);
    if (
      value &&
      /^[\p{L}\p{N}_. -]{1,80}$/u.test(value) &&
      !/[0-9]{7,}/.test(value)
    )
      params.set(key, value);
  }
  return params;
}
type EventName =
  | "solution_view"
  | "demo_start"
  | "demo_complete"
  | "cta"
  | "chat_open"
  | "lead_confirmed"
  | "human_request"
  | "booking_confirmed";
let allowed = false;
export function consent(value?: boolean) {
  if (value !== undefined) allowed = value;
  return allowed;
}
export function track(event: EventName, context?: string) {
  if (!allowed) return;
  const productId = context ? resolveProductId(context) : undefined;
  const demoId =
    context && Object.prototype.hasOwnProperty.call(demoMap, context)
      ? context
      : undefined;
  const detail = productId
    ? { event, productId }
    : demoId
      ? { event, demoId }
      : { event };
  window.dispatchEvent(new CustomEvent("novus:analytics", { detail }));
}
