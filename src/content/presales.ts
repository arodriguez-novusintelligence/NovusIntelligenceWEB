import { questions, recommend } from "./advisor.ts";
import { demoPath, productMap } from "./portfolio.ts";

export const presales = {
  title: "Diagnóstico de preventa",
  funnel: "Embudo comercial",
  stages: ["Necesidad", "Calificación", "Propuesta", "Cita ficticia"],
  brief: "Resumen para el equipo comercial",
  empty:
    "Elige un objetivo para empezar. El resumen se completa con tus respuestas.",
  simulated:
    "Este caso solo existe en la demo. No se envían datos al CRM ni se reserva tiempo en una agenda.",
  links:
    "Las fichas y las demos se abren en otra pestaña para conservar tu diagnóstico.",
  meeting: "Elige una hora para simular una reunión de 30 minutos.",
  slots: ["Martes a las 10:00", "Jueves a las 16:00"],
  confirm: "Simular cita",
  booked: "Cita ficticia",
  human: "Hablar con una persona (formulario real)",
};

export function proposals(answers: number[]) {
  if (answers.length !== questions.length) return [];
  return recommend(answers)
    .slice(0, 3)
    .map((id) => {
      const product = productMap[id];
      return {
        product,
        detail: "/solutions/" + product.slug,
        // Evita reiniciar el diagnóstico o lanzar el estudio reservado al piloto.
        demo:
          product.demoId === "D11" || product.demoId === "D08"
            ? null
            : demoPath(id),
      };
    });
}
