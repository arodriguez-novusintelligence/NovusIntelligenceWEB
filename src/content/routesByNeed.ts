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
export const studio = {
  title: "Diseña un vídeo de 15 segundos",
  result: "Guion de ejemplo",
  prepare: "Preparar guion",
  empty: "Elige una campaña y un formato para ver las tres escenas.",
  formats: ["Producto en primer plano", "Presentador virtual"],
  times: ["0–3 s", "3–11 s", "11–15 s"],
  campaigns: [
    {
      name: "Lanzar un café",
      lines: [
        "¿Te gusta el café con notas de cacao?",
        "Conoce nuestro nuevo tueste medio y descubre cómo prepararlo en casa.",
        "Pide una muestra en la tienda.",
      ],
      visuals: [
        "Granos recién tostados",
        "Preparación con filtro",
        "Empaque y tienda",
      ],
    },
    {
      name: "Llenar un taller",
      lines: [
        "¿Tu primera pieza de cerámica?",
        "Este sábado aprenderás a modelar un cuenco paso a paso. Incluimos los materiales.",
        "Reserva tu lugar en el taller.",
      ],
      visuals: [
        "Cuenco terminado",
        "Manos trabajando la arcilla",
        "Fecha y formulario",
      ],
    },
  ],
  avatar: "Presentador virtual junto a la imagen",
  note: "Borrador para revisar antes de producir o publicar.",
};
