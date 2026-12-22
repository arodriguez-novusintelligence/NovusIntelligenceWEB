import type { ProductId } from "../types/portfolio";
export const advisor = {
  open: "Orientación comercial",
  title: "¿Qué necesitas resolver?",
  description:
    "Elige las opciones que mejor describan tu negocio. Esta guía utiliza reglas locales y datos de catálogo.",
  close: "Cerrar",
  human: "Hablar con una persona",
  reset: "Empezar de nuevo",
  back: "Volver",
  results: "Soluciones sugeridas",
  demo: "Ver demostración",
  guided: "Consultar opciones de demo",
  contact: "Revisar solicitud",
  preference:
    "Permitir estadísticas de uso sin datos de contacto durante esta visita",
  consent:
    "Autorizo el tratamiento de mis datos para responder a esta solicitud.",
  required:
    "Debes autorizar el tratamiento de tus datos antes de enviar el formulario.",
  success: "Hemos recibido tu mensaje.",
  error:
    "No se ha podido confirmar el envío. Inténtalo más tarde o utiliza los datos de contacto.",
  intro: "Solicito orientación sobre estas necesidades.",
  campaign: "Campaña",
  share: "Incluir el origen de la campaña con mi solicitud",
  agenda:
    "Para concertar una reunión, indica tu disponibilidad en el mensaje. El equipo debe confirmar la cita.",
};
export const questions = [
  {
    label: "Objetivo",
    options: [
      "Atender clientes",
      "Vender por internet",
      "Procesar facturas",
      "Automatizar tareas",
      "Crear contenido",
      "Integrar sistemas",
      "Analizar datos",
    ],
  },
  {
    label: "Sector",
    options: [
      "Comercio",
      "Servicios",
      "Industria",
      "Creación de contenido",
      "Tecnología",
      "Otro",
    ],
  },
  {
    label: "Sistemas actuales",
    options: [
      "Tienda virtual",
      "CRM",
      "ERP",
      "Mensajería",
      "Herramientas propias",
      "Ninguno",
    ],
  },
  {
    label: "Volumen mensual de solicitudes",
    options: ["Hasta 100", "101 a 1.000", "Más de 1.000", "Por definir"],
  },
  { label: "Prioridad", options: ["Exploración", "Este trimestre", "Urgente"] },
];
const matches: ProductId[][] = [
  ["customer-care-ai", "voice-ai", "whatsapp-ai"],
  ["smart-store", "sales-agent-ai", "whatsapp-ai"],
  ["invoice-ai", "process-optimizer"],
  ["process-optimizer", "knowledge-ai"],
  ["creator-assistant", "creative-studio", "influencer-manager"],
  ["api-intelligence", "observability"],
  ["business-intelligence", "opportunity-ai"],
];
export function recommend(answers: number[]) {
  const choices = matches[answers[0]] ?? [];
  if (answers[0] === 0 && (answers[1] === 0 || answers[2] === 3))
    return [...choices].reverse();
  return choices;
}
export function summary(answers: unknown) {
  if (!Array.isArray(answers)) return "";
  const lines = questions.flatMap(({ label, options }, i) => {
    const index = answers[i];
    return Number.isInteger(index) && options[index]
      ? [label + " · " + options[index]]
      : [];
  });
  return lines.length ? [advisor.intro, ...lines].join("\n") : "";
}
