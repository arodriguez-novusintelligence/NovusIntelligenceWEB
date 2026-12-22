export const creator = {
  steps: {
    niche: "1 · Elige tu nicho",
    ideas: "2 · Ideas y guion",
    calendar: "3 · Calendario editorial",
    proposals: "4 · Propuestas de colaboración",
  },
  nicheHint: "Las ideas, el guion y la recomendación de propuestas se ajustan al nicho.",
  pickNiche: "Elige un nicho para ver ideas de ejemplo.",
  pickIdea: "Elige una idea para ver su guion.",
  script: "Guion sugerido",
  hook: "Gancho",
  body: "Desarrollo",
  close: "Cierre",
  calendarHint: "Elige una idea y asígnale un día. Una idea ocupa un solo día; si ya estaba programada, se mueve.",
  free: "Libre",
  remove: "Quitar",
  errors: {
    "no-idea": "Primero elige una idea.",
    "day-taken": "Ese día ya tiene otra publicación. Quítala o elige otro día.",
  },
  proposalsHint:
    "Propuestas ficticias de marcas. La recomendación se calcula con reglas fijas: encaje con tu nicho, tarifa por pieza y plazo.",
  deliverables: (n: number) => (n === 1 ? "1 pieza" : `${n} piezas`),
  deadline: (d: number) => `Entrega en ${d} días`,
  suggestion: "Recomendación",
  reasons: {
    fit: "No encaja con tu nicho.",
    rate: "La tarifa por pieza está por debajo de tu mínimo de ejemplo.",
    deadline: "El plazo de entrega es muy corto.",
    ok: "Encaja con tu nicho, la tarifa y el plazo.",
  },
  decisions: { accept: "Aceptar", negotiate: "Negociar", decline: "Rechazar" },
  pipeline: "Pipeline de colaboraciones",
  stages: { new: "Nueva", negotiation: "En negociación", accepted: "Aceptada", declined: "Rechazada" },
  draft: "Borrador de respuesta",
  draftNote: "Borrador para revisar. En esta demostración no se envía ningún mensaje.",
  drafts: {
    accept: (brand: string) =>
      `Hola, equipo de ${brand}. Gracias por pensar en mí. Me interesa la colaboración en las condiciones propuestas. ¿Me comparten el brief y las fechas de revisión?`,
    negotiate: (brand: string, reason: string) =>
      `Hola, equipo de ${brand}. Gracias por la propuesta, me interesa. ${reason} ¿Podemos revisar las condiciones antes de confirmar?`,
    decline: (brand: string) =>
      `Hola, equipo de ${brand}. Gracias por contactarme. Por ahora no puedo aceptar esta colaboración porque no encaja con mi contenido. Quedo pendiente de futuras oportunidades.`,
  },
  negotiateReasons: {
    rate: "Para este número de piezas necesitaría ajustar la tarifa.",
    deadline: "Para mantener la calidad necesitaría un plazo de entrega más amplio.",
    other: "Me gustaría revisar algunos detalles de la propuesta.",
  },
  progress: (scheduled: number, decided: number, total: number) =>
    `${scheduled} publicación(es) programada(s) · ${decided} de ${total} propuestas clasificadas`,
  goal: "Para completar la demostración, programa al menos una publicación y clasifica las tres propuestas.",
};
