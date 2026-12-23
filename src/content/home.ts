import type { DemoId, ProductId } from "../types/portfolio";

// Textos de la página de Inicio (DISEÑO-B). Los datos de cada escenario del hero
// salen de los modelos y textos reales de las demos D01, D02 y D07.

export const hero = {
  eyebrow: "Automatiza tu empresa. Atiende mejor. Vende más.",
  titleStart: "Inteligencia artificial para",
  titleEmphasis: "hacer crecer tu negocio.",
  description:
    "Integramos la IA con tus procesos, canales de venta y sistemas de negocio, siempre con apoyo humano. Pruébalo antes de decidir.",
  primary: "Probar una demo",
  secondary: "Hablar con un especialista",
  catalog: "Ver las soluciones",
};

export const heroPreview = {
  label: "Demostración · Datos ficticios",
  tabsLabel: "Escenarios de demostración",
  open: "Abrir la demo interactiva",
};

export interface HeroScenario {
  key: string;
  tab: string;
  demoId: DemoId;
  productId: ProductId;
}

export const heroScenarios: HeroScenario[] = [
  { key: "invoice", tab: "Facturas", demoId: "D02", productId: "invoice-ai" },
  { key: "commerce", tab: "Tienda", demoId: "D01", productId: "smart-store" },
  { key: "creators", tab: "Creadores", demoId: "D07", productId: "creator-assistant" },
];

export const heroSteps = {
  invoice: ["Documento", "Extracción", "Revisión"],
  commerce: ["Pregunta", "Producto", "Pedido"],
  creators: ["Nicho", "Idea y guion", "Calendario"],
  invoiceNumber: "Factura",
  readTotal: "Total leído",
  mismatch: "No coincide con subtotal + IVA",
  inStock: "disponibles",
  scheduled: "Programado",
};

export const divisionsSection = {
  eyebrow: "Cuatro divisiones",
  title: "Una solución para cada parte de tu negocio",
  intro: (count: number) =>
    `${count} soluciones para operar, vender, crear contenido e integrar tecnología. Cada una con su demostración.`,
  seeAll: (count: number) => `Ver ${count} soluciones`,
  catalog: "Ver el catálogo completo",
};

export const featuredSection = {
  eyebrow: "Experience Center",
  title: "Empieza por estas tres demostraciones",
  intro:
    "Escenarios interactivos con datos ficticios. No se envían mensajes ni se ejecutan operaciones reales.",
  start: "Probar",
  all: "Ver las 13 demostraciones",
};

export const methodSection = {
  eyebrow: "Cómo trabajamos",
  title: "De la demostración a tu operación",
  intro: "Un proceso por etapas, con revisión humana en cada decisión.",
  steps: [
    {
      title: "Diagnóstico",
      body: "Revisamos tu proceso, tus canales y los sistemas que ya usas para elegir por dónde empezar.",
    },
    {
      title: "Piloto",
      body: "Probamos la solución en un caso acotado antes de extenderla al resto del equipo.",
    },
    {
      title: "Integración",
      body: "Conectamos la solución con tus herramientas cuando la integración se ha verificado.",
    },
    {
      title: "Operación",
      body: "Acompañamos la puesta en marcha y ajustamos con tu equipo a partir del uso real.",
    },
  ],
  services: "Ver servicios",
};

/** Producto de la tienda (D01) que muestra la vista previa del hero, por nombre y talla. */
export const heroShopPick = { category: "Calzado", item: "Tenis urbanos", size: "39" } as const;
