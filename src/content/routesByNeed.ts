import { demoPath, productMap } from "./portfolio.ts";
import type { ProductId } from "../types/portfolio";
export const guide = {
  title: "¿Qué necesitas resolver hoy?",
  subtitle: "Elige un reto y prueba una solución con datos de ejemplo.",
  demo: "Probar la demo",
  more: "También puedes explorar",
};
export const routes = [
  [
    "Vender por chat",
    "Un cliente pregunta por una talla fuera de horario. Acompáñalo desde la consulta hasta el pedido.",
    ["whatsapp-ai", "smart-store", "sales-agent-ai"],
  ],
  [
    "Agilizar la contabilidad",
    "Revisa una factura, identifica duplicados y decide si está lista para aprobar.",
    ["invoice-ai", "process-optimizer"],
  ],
  [
    "Crear contenido",
    "Organiza una semana de publicaciones y evalúa una propuesta de marca.",
    [
      "creator-assistant",
      "influencer-manager",
      "creative-studio",
      "digital-avatar",
    ],
  ],
  [
    "Atender llamadas",
    "Recibe una llamada mientras tu equipo está ocupado y ayuda a reservar una cita.",
    ["voice-ai", "customer-care-ai"],
  ],
  [
    "Conectar sistemas",
    "Prueba una solicitud a una API y descubre qué ocurre si se supera el límite.",
    [
      "api-intelligence",
      "observability",
      "business-intelligence",
      "knowledge-ai",
    ],
  ],
  [
    "Preparar una venta consultiva",
    "Identifica las necesidades de un prospecto y prepara la primera propuesta para la reunión.",
    ["ai-sales-center", "opportunity-ai"],
  ],
] as const satisfies readonly (readonly [
  string,
  string,
  readonly ProductId[],
])[];

export function needPath(id: ProductId) {
  const product = productMap[id];
  return product.demoId === "D08" ? `/solutions/${product.slug}` : demoPath(id);
}
