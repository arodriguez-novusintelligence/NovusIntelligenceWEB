import type { Demo, DemoId, Division, ProductBase, ProductId } from "../types/portfolio";

function product<Id extends ProductId>(id: Id, division: Division, demoId: DemoId, name: string) {
  return { id, slug: id, division, demoId, name, status: "conceptual" } satisfies ProductBase;
}

export const productMap = {
  "invoice-ai": product("invoice-ai", "Business", "D02", "NOVUS Invoice AI"),
  "voice-ai": product("voice-ai", "Business", "D03", "NOVUS Voice AI"),
  "business-intelligence": product("business-intelligence", "Business", "D04", "NOVUS Business Intelligence"),
  "knowledge-ai": product("knowledge-ai", "Business", "D05", "NOVUS Knowledge AI"),
  "process-optimizer": product("process-optimizer", "Business", "D06", "NOVUS Process Optimizer"),
  "opportunity-ai": product("opportunity-ai", "Business", "D09", "NOVUS Opportunity AI"),
  "whatsapp-ai": product("whatsapp-ai", "Commerce", "D01", "NOVUS WhatsApp AI"),
  "smart-store": product("smart-store", "Commerce", "D01", "NOVUS Smart Store"),
  "sales-agent-ai": product("sales-agent-ai", "Commerce", "D11", "NOVUS Sales Agent AI"),
  "customer-care-ai": product("customer-care-ai", "Commerce", "D12", "NOVUS Customer Care AI"),
  "creator-assistant": product("creator-assistant", "Creators", "D07", "NOVUS Creator Assistant"),
  "creative-studio": product("creative-studio", "Creators", "D08", "NOVUS Creative Studio"),
  "influencer-manager": product("influencer-manager", "Creators", "D07", "NOVUS Influencer Manager"),
  "digital-avatar": product("digital-avatar", "Creators", "D08", "NOVUS Digital Avatar"),
  "api-intelligence": product("api-intelligence", "Technology", "D13", "NOVUS API Intelligence"),
  "observability": product("observability", "Technology", "D10", "NOVUS Observability"),
  "ai-sales-center": product("ai-sales-center", "Technology", "D11", "NOVUS AI Sales Center"),
} satisfies Record<ProductId, ProductBase>;

export const products = Object.values(productMap);

function demo(id: DemoId, title: string, summary: string): Demo {
  return {
    id, title, summary,
    productIds: products.filter((p) => p.demoId === id).map((p) => p.id),
    priority: id === "D01" || id === "D02" || id === "D07",
  };
}

export const demoMap = {
  D01: demo("D01", "Comercio por chat", "Elige una talla y sigue un pedido desde el carrito hasta el despacho."),
  D02: demo("D02", "Facturación", "Revisa los datos extraídos y valida una factura antes de aprobarla."),
  D03: demo("D03", "Recepción", "Consulta horarios y reserva una cita ficticia."),
  D04: demo("D04", "Indicadores de negocio", "Compara periodos y consulta las cifras del panel."),
  D05: demo("D05", "Consulta documental", "Busca respuestas con citas de una política de ejemplo."),
  D06: demo("D06", "Procesos", "Sigue la validación y aprobación de una solicitud."),
  D07: demo("D07", "Creación de contenido", "Organiza ideas, guiones y propuestas de colaboración."),
  D08: demo("D08", "Estudio creativo", "Prepara un guion y una secuencia de escenas para tu audiencia."),
  D09: demo("D09", "Oportunidades", "Filtra convocatorias y guarda las que cumplan tus requisitos."),
  D10: demo("D10", "Observabilidad", "Simula una incidencia y comprueba la recuperación del servicio."),
  D11: demo("D11", "Diagnóstico comercial", "Describe tu necesidad y explora soluciones relacionadas."),
  D12: demo("D12", "Atención al cliente", "Registra una solicitud ficticia y consulta su estado."),
  D13: demo("D13", "Laboratorio de API", "Edita una entrada de ejemplo y revisa la respuesta JSON."),
} satisfies Record<DemoId, Demo>;

// null indica el catálogo general cuando no hay sustituto único.
export const legacySlugMap = {
  "ai-agents": null,
  automation: "process-optimizer",
  integrations: "api-intelligence",
  analytics: "business-intelligence",
  "documents-ai": "invoice-ai",
  "customer-ai": "customer-care-ai",
} satisfies Record<string, ProductId | null>;

export function resolveProductId(value: string): ProductId | null | undefined {
  const match = products.find((p) => p.slug === value || p.id === value);
  if (match) return match.id;
  if (Object.prototype.hasOwnProperty.call(legacySlugMap, value)) {
    return legacySlugMap[value as keyof typeof legacySlugMap];
  }
  return undefined;
}

export function demoPath(productId: ProductId) {
  return `/experience/${productMap[productId].demoId}?from=${productId}`;
}
