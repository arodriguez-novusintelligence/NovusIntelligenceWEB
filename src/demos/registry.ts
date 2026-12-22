import type { ComponentType } from "react";
import type { DemoId, DemoProps } from "@/types/portfolio";
import { demoMap } from "@/content/portfolio";

// Módulos de demo disponibles: src/demos/Dxx/index.tsx con export default (DemoProps).
// Solo registra cargadores diferidos; el código de cada demo se descarga al abrirla.
type DemoModule = { default: ComponentType<DemoProps> };
const loaders = import.meta.glob<DemoModule>("./D*/index.tsx");

export const demoLoaders: Partial<Record<DemoId, () => Promise<DemoModule>>> = {};
for (const [path, load] of Object.entries(loaders)) {
  const id = path.split("/")[1];
  if (Object.prototype.hasOwnProperty.call(demoMap, id)) demoLoaders[id as DemoId] = load;
}

export function hasDemo(id: DemoId): boolean {
  return Boolean(demoLoaders[id]);
}
