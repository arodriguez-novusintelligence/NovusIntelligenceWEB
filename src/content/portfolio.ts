import {
  Activity,
  BarChart3,
  BookOpen,
  Bot,
  Braces,
  Briefcase,
  Clapperboard,
  Cpu,
  FileText,
  Handshake,
  LifeBuoy,
  MessageCircle,
  PenLine,
  PhoneCall,
  Radar,
  ScanFace,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type {
  Demo, DemoId, Division, Product, ProductBase, ProductId, ProductStatus,
} from "../types/portfolio";

// Segmentos de audiencia usados por los filtros del catálogo.
export const SEGMENTS = [
  "Empresas",
  "Tiendas virtuales",
  "Creadores",
  "Equipos de tecnología",
] as const;
export type Segment = typeof SEGMENTS[number];

export interface DivisionInfo {
  id: Division;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
}

export const DIVISIONS: DivisionInfo[] = [
  {
    id: "Business",
    name: "Business",
    tagline: "Operación y gestión",
    description: "Facturas, procesos, indicadores, conocimiento interno y atención telefónica con apoyo de IA.",
    icon: Briefcase,
  },
  {
    id: "Commerce",
    name: "Commerce",
    tagline: "Ventas y atención",
    description: "Tienda, ventas por chat, captación de clientes y servicio posventa conectados.",
    icon: ShoppingCart,
  },
  {
    id: "Creators",
    name: "Creators",
    tagline: "Contenido y marca",
    description: "Ideas, guiones, producción y gestión de colaboraciones para creadores y marcas.",
    icon: Sparkles,
  },
  {
    id: "Technology",
    name: "Technology",
    tagline: "Plataforma e integración",
    description: "APIs, monitorización y centro de ventas asistido para equipos técnicos y comerciales.",
    icon: Cpu,
  },
];

export const statusLabel: Record<ProductStatus, string> = {
  conceptual: "Demo conceptual",
  pilot: "Piloto",
  verified: "Disponible",
};

const CONTACT_CTA = "Hablar con un especialista";

type ProductDetails = Omit<Product, keyof ProductBase | "cta"> & { demoCta: string };

function product<Id extends ProductId>(
  id: Id,
  division: Division,
  demoId: DemoId,
  name: string,
  { demoCta, ...details }: ProductDetails,
) {
  return {
    id, slug: id, division, demoId, name, status: "conceptual",
    ...details,
    cta: { demo: demoCta, contact: CONTACT_CTA },
  } satisfies Product;
}

export const productMap = {
  "invoice-ai": product("invoice-ai", "Business", "D02", "NOVUS Invoice AI", {
    icon: FileText,
    short: "Facturas leídas, validadas y listas para tu ERP.",
    description:
      "Lee facturas en PDF, XML o imagen, extrae los datos clave, detecta duplicados y errores, y las deja listas para aprobar y registrar en tu sistema contable.",
    problem:
      "Capturar facturas a mano consume horas, genera errores de digitación y retrasa los cierres contables.",
    features: [
      "Lectura de PDF, XML e imagen con OCR",
      "Extracción de proveedor, NIT, fecha, impuestos y total",
      "Validación de reglas y detección de duplicados",
      "Clasificación por centro de costo o categoría",
      "Flujo de aprobación con historial",
      "Exportación o integración con el ERP",
    ],
    outcomes: [
      "Menos digitación manual",
      "Errores y duplicados detectados antes de pagar",
      "Trazabilidad de cada aprobación",
    ],
    audience: ["Empresas"],
    integrations: ["ERP contable", "Correo electrónico", "Almacenamiento de documentos", "Facturación electrónica"],
    useCases: [
      "Recepción de facturas de proveedores por correo",
      "Revisión previa al pago",
      "Conciliación con órdenes de compra",
    ],
    demoCta: "Probar la demo de facturación",
    seo: {
      title: "NOVUS Invoice AI — Lectura y validación de facturas con IA",
      description:
        "Extrae datos de facturas PDF, XML o imagen, detecta duplicados y prepara la aprobación y el registro en tu ERP.",
    },
  }),
  "voice-ai": product("voice-ai", "Business", "D03", "NOVUS Voice AI", {
    icon: PhoneCall,
    short: "Recepción telefónica con IA y paso a una persona.",
    description:
      "Atiende llamadas, responde preguntas frecuentes, consulta disponibilidad y agenda citas, y transfiere a una persona cuando el caso lo requiere.",
    problem:
      "Las llamadas fuera de horario o en horas pico quedan sin atender y se pierden citas y oportunidades.",
    features: [
      "Recepción por voz con respuestas a preguntas frecuentes",
      "Consulta de horarios y disponibilidad",
      "Agenda y reprogramación de citas",
      "Transferencia a una persona con contexto",
      "Resumen de la llamada, con autorización",
    ],
    outcomes: [
      "Llamadas atendidas también fuera de horario",
      "Menos carga repetitiva para recepción",
      "Contexto completo al transferir",
    ],
    audience: ["Empresas"],
    integrations: ["Telefonía IP", "Calendario", "CRM"],
    useCases: [
      "Consultorios y centros de servicio",
      "Agendamiento de visitas técnicas",
      "Primer filtro de llamadas comerciales",
    ],
    demoCta: "Probar la demo de recepción",
    seo: {
      title: "NOVUS Voice AI — Recepción telefónica con IA",
      description:
        "Responde llamadas, agenda citas y transfiere a una persona cuando hace falta. Demostración con datos ficticios.",
    },
  }),
  "business-intelligence": product("business-intelligence", "Business", "D04", "NOVUS Business Intelligence", {
    icon: BarChart3,
    short: "Indicadores claros y preguntas en lenguaje natural.",
    description:
      "Reúne tus datos en paneles con los indicadores que importan, permite hacer preguntas en lenguaje natural y envía reportes y alertas.",
    problem:
      "Los datos están repartidos en hojas de cálculo y sistemas distintos, y cada reporte tarda días en prepararse.",
    features: [
      "Paneles con KPIs por área",
      "Consultas en lenguaje natural sobre tus datos",
      "Reportes programados",
      "Alertas por umbrales",
      "Comparación entre periodos",
    ],
    outcomes: [
      "Información para decidir sin esperar reportes manuales",
      "Una sola versión de los indicadores",
      "Alertas oportunas ante desviaciones",
    ],
    audience: ["Empresas", "Tiendas virtuales"],
    integrations: ["ERP", "CRM", "Hojas de cálculo", "Bases de datos"],
    useCases: [
      "Seguimiento de ventas y márgenes",
      "Indicadores operativos semanales",
      "Preguntas ad hoc de la gerencia",
    ],
    demoCta: "Probar la demo de indicadores",
    seo: {
      title: "NOVUS Business Intelligence — Paneles y consultas con IA",
      description:
        "Paneles de KPIs, preguntas en lenguaje natural, reportes y alertas sobre los datos de tu negocio.",
    },
  }),
  "knowledge-ai": product("knowledge-ai", "Business", "D05", "NOVUS Knowledge AI", {
    icon: BookOpen,
    short: "Respuestas con fuentes sobre tus documentos internos.",
    description:
      "Asistente que responde preguntas sobre tus políticas, manuales y procedimientos citando el fragmento de origen, respetando permisos y absteniéndose cuando no hay evidencia.",
    problem:
      "El conocimiento interno está disperso y los equipos pierden tiempo buscando o preguntando lo mismo.",
    features: [
      "Búsqueda y respuestas sobre documentos propios (RAG)",
      "Citas con el fragmento de origen",
      "Abstención cuando no hay evidencia suficiente",
      "Control de permisos por documento",
      "Retroalimentación de los usuarios",
    ],
    outcomes: [
      "Respuestas verificables con su fuente",
      "Menos consultas repetidas a expertos",
      "Incorporación más rápida de personal nuevo",
    ],
    audience: ["Empresas", "Equipos de tecnología"],
    integrations: ["Repositorios de documentos", "Intranet", "Herramientas de chat corporativo"],
    useCases: [
      "Consultas sobre políticas de recursos humanos",
      "Soporte interno con manuales técnicos",
      "Preguntas sobre procedimientos de calidad",
    ],
    demoCta: "Probar la demo de consulta documental",
    seo: {
      title: "NOVUS Knowledge AI — Asistente documental con fuentes",
      description:
        "Responde preguntas sobre tus documentos internos con citas, permisos y abstención si no hay evidencia.",
    },
  }),
  "process-optimizer": product("process-optimizer", "Business", "D06", "NOVUS Process Optimizer", {
    icon: Workflow,
    short: "Procesos orquestados, con aprobaciones y auditoría.",
    description:
      "Orquesta procesos de principio a fin: recibe solicitudes, valida, enruta aprobaciones, ejecuta acciones en tus sistemas y registra cada paso y excepción.",
    problem:
      "Los procesos dependen de correos y seguimientos manuales, y nadie sabe en qué estado está cada solicitud.",
    features: [
      "Flujos con validaciones y bifurcaciones",
      "Aprobación o rechazo con responsables definidos",
      "Integración con ERP y CRM",
      "Gestión de excepciones",
      "Evidencias y línea de tiempo de auditoría",
    ],
    outcomes: [
      "Estado visible de cada solicitud",
      "Menos reprocesos y seguimientos manuales",
      "Auditoría completa de decisiones",
    ],
    audience: ["Empresas"],
    integrations: ["ERP", "CRM", "Correo electrónico", "Gestión documental"],
    useCases: [
      "Solicitudes de compra",
      "Altas de clientes y proveedores",
      "Gestión de reembolsos",
    ],
    demoCta: "Probar la demo de procesos",
    seo: {
      title: "NOVUS Process Optimizer — Orquestación de procesos con IA",
      description:
        "Solicitudes, validaciones, aprobaciones, integración con ERP/CRM y auditoría de cada paso.",
    },
  }),
  "opportunity-ai": product("opportunity-ai", "Business", "D09", "NOVUS Opportunity AI", {
    icon: Radar,
    short: "Convocatorias y oportunidades filtradas para ti.",
    description:
      "Encuentra convocatorias y oportunidades de negocio, las filtra según tus criterios, resume sus requisitos y te avisa para hacer seguimiento.",
    problem:
      "Revisar portales de convocatorias consume tiempo y es fácil perder plazos o pasar por alto requisitos.",
    features: [
      "Filtros por sector, monto y ubicación",
      "Resumen de requisitos y fechas",
      "Alertas de nuevas oportunidades",
      "Seguimiento de oportunidades guardadas",
    ],
    outcomes: [
      "Menos tiempo revisando portales",
      "Plazos y requisitos a la vista",
      "Seguimiento ordenado de cada oportunidad",
    ],
    audience: ["Empresas"],
    integrations: ["Portales de convocatorias", "Correo electrónico", "CRM"],
    useCases: [
      "Licitaciones y contratación pública",
      "Convocatorias de financiación",
      "Oportunidades comerciales sectoriales",
    ],
    demoCta: "Probar la demo de oportunidades",
    seo: {
      title: "NOVUS Opportunity AI — Convocatorias y oportunidades con IA",
      description:
        "Filtra convocatorias, resume requisitos y envía alertas para hacer seguimiento a cada oportunidad.",
    },
  }),
  "whatsapp-ai": product("whatsapp-ai", "Commerce", "D01", "NOVUS WhatsApp AI", {
    icon: MessageCircle,
    short: "Atiende y vende por chat, con paso a una persona.",
    description:
      "Responde preguntas frecuentes, muestra el catálogo, consulta disponibilidad y recomienda productos por chat, y escala a una persona cuando el cliente lo necesita.",
    problem:
      "Los mensajes de clientes se acumulan, las respuestas tardan y se pierden ventas fuera del horario de atención.",
    features: [
      "Respuestas a preguntas frecuentes",
      "Catálogo y disponibilidad en la conversación",
      "Recomendaciones de productos",
      "Escalamiento a una persona con el contexto",
      "Historial de conversaciones",
    ],
    outcomes: [
      "Respuestas inmediatas a consultas repetidas",
      "Más conversaciones atendidas",
      "Paso fluido a tu equipo de ventas",
    ],
    audience: ["Tiendas virtuales", "Empresas"],
    integrations: ["Mensajería empresarial", "Tienda en línea", "Inventario", "CRM"],
    useCases: [
      "Consultas de talla y stock",
      "Seguimiento de pedidos",
      "Atención fuera de horario",
    ],
    demoCta: "Probar la demo de comercio por chat",
    seo: {
      title: "NOVUS WhatsApp AI — Atención y ventas por chat con IA",
      description:
        "Preguntas frecuentes, catálogo, disponibilidad y recomendaciones por chat, con escalamiento a una persona.",
    },
  }),
  "smart-store": product("smart-store", "Commerce", "D01", "NOVUS Smart Store", {
    icon: ShoppingBag,
    short: "Tienda en línea con inventario, pedidos y despachos.",
    description:
      "Tienda en línea con catálogo, variantes e inventario, carrito, pedidos, pagos y despachos, y un panel para que el comercio siga cada venta.",
    problem:
      "Vender por varios canales sin un inventario común provoca sobreventas, pedidos perdidos y clientes sin información.",
    features: [
      "Catálogo con variantes de talla y color",
      "Inventario sincronizado",
      "Carrito, pedidos y pagos",
      "Despachos y seguimiento",
      "Panel del comercio",
    ],
    outcomes: [
      "Inventario coherente entre canales",
      "Pedidos visibles de principio a fin",
      "Clientes informados del estado de su compra",
    ],
    audience: ["Tiendas virtuales"],
    integrations: ["Pasarelas de pago", "Transportadoras", "Mensajería empresarial", "ERP"],
    useCases: [
      "Tiendas de ropa, calzado y accesorios",
      "Venta combinada en tienda física y en línea",
      "Catálogo compartido con el chat de ventas",
    ],
    demoCta: "Probar la demo de comercio",
    seo: {
      title: "NOVUS Smart Store — Tienda en línea con IA",
      description:
        "Catálogo, inventario, carrito, pedidos, pagos, despachos y panel del comercio en una sola solución.",
    },
  }),
  "sales-agent-ai": product("sales-agent-ai", "Commerce", "D11", "NOVUS Sales Agent AI", {
    icon: Handshake,
    short: "Capta, califica y da seguimiento a tus clientes potenciales.",
    description:
      "Capta y califica clientes potenciales, recomienda la oferta adecuada, registra cada contacto en el CRM, agenda reuniones y hace seguimiento autorizado.",
    problem:
      "Los contactos comerciales llegan por varios canales y muchos se enfrían antes de recibir respuesta.",
    features: [
      "Captación y calificación de leads",
      "Recomendación de productos o servicios",
      "Registro en el CRM",
      "Agenda de reuniones",
      "Seguimiento con autorización del cliente",
    ],
    outcomes: [
      "Respuesta rápida a cada contacto",
      "Leads priorizados para el equipo comercial",
      "Seguimiento constante sin tareas manuales",
    ],
    audience: ["Empresas", "Tiendas virtuales"],
    integrations: ["CRM", "Calendario", "Formularios web", "Mensajería empresarial"],
    useCases: [
      "Calificación de contactos del sitio web",
      "Seguimiento de cotizaciones",
      "Reactivación de clientes",
    ],
    demoCta: "Simular la calificación de un contacto",
    seo: {
      title: "NOVUS Sales Agent AI — Captación y calificación de leads con IA",
      description:
        "Capta y califica clientes potenciales, registra en el CRM, agenda reuniones y da seguimiento autorizado.",
    },
  }),
  "customer-care-ai": product("customer-care-ai", "Commerce", "D12", "NOVUS Customer Care AI", {
    icon: LifeBuoy,
    short: "PQR, tickets y devoluciones con seguimiento claro.",
    description:
      "Gestiona peticiones, quejas y reclamos, crea tickets, tramita cambios y devoluciones, informa el estado al cliente y escala a una persona cuando hace falta.",
    problem:
      "Las solicitudes posventa se pierden entre canales y el cliente no sabe en qué va su caso.",
    features: [
      "Registro de PQR y tickets",
      "Cambios y devoluciones",
      "Estado del caso para el cliente",
      "Escalamiento a una persona",
      "Historial por cliente y pedido",
    ],
    outcomes: [
      "Casos ordenados y con responsable",
      "Clientes informados del estado",
      "Escalamiento a tiempo de los casos complejos",
    ],
    audience: ["Tiendas virtuales", "Empresas"],
    integrations: ["Mesa de ayuda", "Tienda en línea", "Mensajería empresarial", "CRM"],
    useCases: [
      "Devoluciones de compras en línea",
      "Reclamos por garantía",
      "Consulta del estado de un caso",
    ],
    demoCta: "Probar la demo de atención al cliente",
    seo: {
      title: "NOVUS Customer Care AI — PQR y servicio posventa con IA",
      description:
        "PQR, tickets, cambios y devoluciones con estado visible para el cliente y escalamiento humano.",
    },
  }),
  "creator-assistant": product("creator-assistant", "Creators", "D07", "NOVUS Creator Assistant", {
    icon: PenLine,
    short: "Ideas, guiones y calendario editorial en un solo lugar.",
    description:
      "Propone ideas para tu nicho, redacta guiones y textos, organiza el calendario editorial y te ayuda a revisar antes de publicar.",
    problem:
      "Mantener un ritmo constante de publicaciones con calidad consume tiempo que el creador necesita para producir.",
    features: [
      "Ideas según tu nicho y audiencia",
      "Guiones y textos para cada red",
      "Calendario editorial",
      "Revisión de tono y estilo",
    ],
    outcomes: [
      "Menos bloqueo creativo",
      "Calendario de publicaciones organizado",
      "Textos coherentes con tu voz",
    ],
    audience: ["Creadores"],
    integrations: ["Redes sociales", "Calendario", "Gestores de contenido"],
    useCases: [
      "Planificación mensual de contenido",
      "Guiones para vídeos cortos",
      "Textos para lanzamientos",
    ],
    demoCta: "Probar la demo de creación de contenido",
    seo: {
      title: "NOVUS Creator Assistant — Ideas, guiones y calendario con IA",
      description:
        "Ideas, guiones, textos y calendario editorial para creadores de contenido, con revisión antes de publicar.",
    },
  }),
  "creative-studio": product("creative-studio", "Creators", "D08", "NOVUS Creative Studio", {
    icon: Clapperboard,
    short: "Del brief al vídeo: storyboard, locución y subtítulos.",
    description:
      "Convierte un brief en storyboard y guion, apoya la producción de vídeos y sus adaptaciones por canal, con locución y subtítulos.",
    problem:
      "Producir piezas para cada canal y formato multiplica el trabajo y los tiempos de entrega.",
    features: [
      "Brief guiado de producto, audiencia y tono",
      "Storyboard y guion",
      "Apoyo en la producción de vídeos",
      "Adaptaciones por canal y formato",
      "Locución y subtítulos",
    ],
    outcomes: [
      "Briefs claros desde el inicio",
      "Menos tiempo en adaptaciones",
      "Piezas consistentes entre canales",
    ],
    audience: ["Creadores", "Empresas"],
    integrations: ["Herramientas de edición", "Bancos de recursos autorizados", "Redes sociales"],
    useCases: [
      "Campañas de lanzamiento de producto",
      "Versiones de un vídeo para varias redes",
      "Subtitulado de piezas existentes",
    ],
    demoCta: "Probar la demo de estudio creativo",
    seo: {
      title: "NOVUS Creative Studio — Producción de contenido con IA",
      description:
        "Brief, storyboard, guion, adaptaciones, locución y subtítulos para producir contenido por canal.",
    },
  }),
  "influencer-manager": product("influencer-manager", "Creators", "D07", "NOVUS Influencer Manager", {
    icon: Users,
    short: "Colaboraciones ordenadas, del primer mensaje al cierre.",
    description:
      "Clasifica las propuestas de colaboración, organiza el pipeline con recordatorios, prepara borradores de respuesta y mantiene tu media kit actualizado.",
    problem:
      "Las propuestas de marcas llegan por varios canales y se pierden oportunidades o fechas de entrega.",
    features: [
      "Clasificación de propuestas de colaboración",
      "Pipeline con estados y recordatorios",
      "Borradores de respuesta",
      "Media kit actualizado",
    ],
    outcomes: [
      "Ninguna propuesta sin responder",
      "Entregas y fechas bajo control",
      "Respuestas profesionales en menos tiempo",
    ],
    audience: ["Creadores"],
    integrations: ["Correo electrónico", "Redes sociales", "Calendario"],
    useCases: [
      "Gestión de propuestas de marcas",
      "Seguimiento de entregables",
      "Preparación del media kit",
    ],
    demoCta: "Probar la demo de creación de contenido",
    seo: {
      title: "NOVUS Influencer Manager — Gestión de colaboraciones con IA",
      description:
        "Clasifica propuestas, organiza el pipeline, prepara respuestas y mantiene tu media kit al día.",
    },
  }),
  "digital-avatar": product("digital-avatar", "Creators", "D08", "NOVUS Digital Avatar", {
    icon: ScanFace,
    short: "Presentadores y voces autorizadas en varios idiomas.",
    description:
      "Crea piezas con presentadores y voces digitales autorizadas, a partir de un guion, en varios idiomas y con subtítulos.",
    problem:
      "Grabar cada versión de un vídeo, idioma o actualización con una persona es costoso y lento.",
    features: [
      "Presentadores y voces con autorización expresa",
      "Generación a partir de guion",
      "Versiones en varios idiomas",
      "Subtítulos",
    ],
    outcomes: [
      "Versiones nuevas sin volver a grabar",
      "Contenido en varios idiomas",
      "Uso de imagen y voz siempre autorizado",
    ],
    audience: ["Creadores", "Empresas"],
    integrations: ["Herramientas de edición", "Plataformas de formación", "Redes sociales"],
    useCases: [
      "Vídeos de formación interna",
      "Presentaciones de producto",
      "Contenido multilingüe",
    ],
    demoCta: "Probar la demo de estudio creativo",
    seo: {
      title: "NOVUS Digital Avatar — Presentadores y voces digitales autorizadas",
      description:
        "Piezas con presentadores y voces autorizadas, a partir de un guion, en varios idiomas y con subtítulos.",
    },
  }),
  "api-intelligence": product("api-intelligence", "Technology", "D13", "NOVUS API Intelligence", {
    icon: Braces,
    short: "APIs de IA documentadas, versionadas y con cuotas.",
    description:
      "APIs de extracción, lenguaje natural y clasificación para integrar en tus aplicaciones, con documentación, cuotas y versionado.",
    problem:
      "Integrar capacidades de IA en productos propios exige infraestructura, mantenimiento y control de consumo.",
    features: [
      "Extracción de datos de documentos",
      "Procesamiento de lenguaje natural",
      "Clasificación de textos",
      "Documentación y entorno de pruebas",
      "Cuotas y versionado",
    ],
    outcomes: [
      "Integración más rápida en tus aplicaciones",
      "Consumo controlado con cuotas",
      "Cambios sin romper integraciones gracias al versionado",
    ],
    audience: ["Equipos de tecnología"],
    integrations: ["REST", "Webhooks", "Aplicaciones propias"],
    useCases: [
      "Extracción de documentos en una app propia",
      "Clasificación automática de solicitudes",
      "Enriquecimiento de datos",
    ],
    demoCta: "Probar el laboratorio de API",
    seo: {
      title: "NOVUS API Intelligence — APIs de IA para tus aplicaciones",
      description:
        "APIs de extracción, lenguaje natural y clasificación con documentación, cuotas y versionado.",
    },
  }),
  "observability": product("observability", "Technology", "D10", "NOVUS Observability", {
    icon: Activity,
    short: "Disponibilidad, latencia y certificados bajo control.",
    description:
      "Monitoriza la disponibilidad y la latencia de tus servicios y el vencimiento de certificados, con alertas e historial de incidencias.",
    problem:
      "Las caídas y los certificados vencidos se detectan cuando los clientes ya están afectados.",
    features: [
      "Monitorización de disponibilidad",
      "Medición de latencia",
      "Vencimiento de certificados",
      "Alertas",
      "Historial de incidencias",
    ],
    outcomes: [
      "Incidencias detectadas antes que los clientes",
      "Renovaciones de certificados a tiempo",
      "Historial para analizar cada incidencia",
    ],
    audience: ["Equipos de tecnología"],
    integrations: ["Herramientas de chat corporativo", "Correo electrónico", "Servicios en la nube"],
    useCases: [
      "Monitorización de sitios y APIs",
      "Control de certificados",
      "Revisión posterior a incidencias",
    ],
    demoCta: "Probar la demo de observabilidad",
    seo: {
      title: "NOVUS Observability — Monitorización de servicios",
      description:
        "Disponibilidad, latencia, certificados, alertas e historial de incidencias de tus servicios.",
    },
  }),
  "ai-sales-center": product("ai-sales-center", "Technology", "D11", "NOVUS AI Sales Center", {
    icon: Bot,
    short: "Diagnóstico, recomendación y propuesta asistida.",
    description:
      "Centro de ventas asistido: conversa con el cliente, hace un diagnóstico, recomienda soluciones, prepara una propuesta para revisión humana y agenda reuniones.",
    problem:
      "Preparar diagnósticos y propuestas para cada cliente potencial retrasa la respuesta comercial.",
    features: [
      "Chat comercial",
      "Diagnóstico progresivo de necesidades",
      "Recomendación de soluciones",
      "Propuesta asistida con revisión humana",
      "Reuniones y contacto con una persona",
      "Seguimiento",
    ],
    outcomes: [
      "Diagnósticos estructurados desde el primer contacto",
      "Propuestas preparadas en menos tiempo",
      "Decisión final siempre en manos del equipo",
    ],
    audience: ["Empresas", "Equipos de tecnología"],
    integrations: ["CRM", "Calendario", "Sitio web", "Mensajería empresarial"],
    useCases: [
      "Preventa de servicios tecnológicos",
      "Diagnóstico inicial en el sitio web",
      "Preparación de propuestas",
    ],
    demoCta: "Probar el diagnóstico de preventa",
    seo: {
      title: "NOVUS AI Sales Center — Preventa asistida con IA",
      description:
        "Chat, diagnóstico, recomendación y propuesta asistida con revisión humana y agenda de reuniones.",
    },
  }),
} satisfies Record<ProductId, Product>;

export const products: Product[] = Object.values(productMap);

export function productsByDivision(division: Division): Product[] {
  return products.filter((p) => p.division === division);
}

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
  D11: demo("D11", "Diagnóstico comercial", "Responde cinco preguntas, compara hasta tres soluciones y simula una cita con el equipo comercial."),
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
