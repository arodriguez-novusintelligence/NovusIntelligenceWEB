import type { LucideIcon } from "lucide-react";
import type { PageMeta } from "./index";
import type { productMap } from "../content/portfolio";

export type Division = "Business" | "Commerce" | "Creators" | "Technology";
export type DemoId = `D0${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}` | `D1${0 | 1 | 2 | 3}`;
export type ProductId = keyof typeof productMap;
export type ProductStatus = "conceptual" | "pilot" | "verified";

export interface ProductBase {
  id: string;
  slug: string;
  division: Division;
  demoId: DemoId;
  name: string;
  status: ProductStatus;
}

export interface Product extends ProductBase {
  id: ProductId;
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
