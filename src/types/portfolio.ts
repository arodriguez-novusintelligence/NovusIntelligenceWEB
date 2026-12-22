import type { LucideIcon } from "lucide-react";
import type { PageMeta } from "./index";

export type Division = "Business" | "Commerce" | "Creators" | "Technology";
export type DemoId = `D0${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}` | `D1${0 | 1 | 2 | 3}`;
export const PRODUCT_IDS = [
  "invoice-ai",
  "voice-ai",
  "business-intelligence",
  "knowledge-ai",
  "process-optimizer",
  "opportunity-ai",
  "whatsapp-ai",
  "smart-store",
  "sales-agent-ai",
  "customer-care-ai",
  "creator-assistant",
  "creative-studio",
  "influencer-manager",
  "digital-avatar",
  "api-intelligence",
  "observability",
  "ai-sales-center",
] as const;
export type ProductId = typeof PRODUCT_IDS[number];
export type ProductStatus = "conceptual" | "pilot" | "verified";

export interface ProductBase {
  id: ProductId;
  slug: string;
  division: Division;
  demoId: DemoId;
  name: string;
  status: ProductStatus;
}

export interface Product extends ProductBase {
  short: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  outcomes: string[];
  problem: string;
  audience: string[];
  integrations: string[];
  useCases: string[];
  cta: { demo: string; contact: string };
  seo: PageMeta;
}

export interface Demo {
  id: DemoId;
  title: string;
  summary: string;
  productIds: ProductId[];
  priority: boolean;
}

export interface DemoProps {
  onComplete: () => void;
  productId?: ProductId;
}
