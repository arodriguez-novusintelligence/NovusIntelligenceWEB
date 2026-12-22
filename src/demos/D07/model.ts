// D07 · Creadores: estado local determinista, sin red ni persistencia.

export type NicheId = "moda" | "cocina" | "tecnologia";
export type Decision = "accept" | "negotiate" | "decline";
export type Stage = "new" | "negotiation" | "accepted" | "declined";

export interface Idea {
  id: string;
  title: string;
  format: string;
  hook: string;
  body: string;
  close: string;
}

export interface Proposal {
  id: string;
  brand: string;
  niche: NicheId;
  deliverables: number;
  fee: number;
  deadlineDays: number;
}

export const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"] as const;
export type Day = typeof DAYS[number];

// Tarifa mínima de ejemplo por pieza y plazo mínimo para aceptar sin negociar.
export const MIN_FEE_PER_DELIVERABLE = 400000;
export const MIN_DEADLINE_DAYS = 5;

export const niches: Record<NicheId, { label: string; ideas: Idea[] }> = {
  moda: {
    label: "Moda sostenible",
    ideas: [
      {
        id: "moda-1",
        title: "Tres looks con cinco prendas",
        format: "Vídeo corto",
        hook: "¿Cinco prendas alcanzan para toda la semana?",
        body: "Combina una camisa, un jean, una chaqueta, un vestido y unos tenis en tres looks distintos.",
        close: "Cuéntame en comentarios cuál repetirías.",
      },
      {
        id: "moda-2",
        title: "Cómo leer una etiqueta de ropa",
        format: "Carrusel",
        hook: "La etiqueta dice más de lo que crees.",
        body: "Explica composición, cuidados y origen con una prenda de ejemplo.",
        close: "Guarda este carrusel para tu próxima compra.",
      },
      {
        id: "moda-3",
        title: "Arreglos fáciles en casa",
        format: "Vídeo corto",
        hook: "No la botes: esta prenda tiene arreglo.",
        body: "Muestra cómo coser un botón y recoger un dobladillo sin máquina.",
        close: "Sígueme para más ideas de ropa que dura.",
      },
    ],
  },
  cocina: {
    label: "Cocina saludable",
    ideas: [
      {
        id: "cocina-1",
        title: "Almuerzos de la semana en una hora",
        format: "Vídeo corto",
        hook: "Una hora el domingo, cinco almuerzos listos.",
        body: "Prepara una base de arroz integral, dos proteínas y tres acompañamientos.",
        close: "¿Qué receta quieres ver completa?",
      },
      {
        id: "cocina-2",
        title: "Snacks con frutas de temporada",
        format: "Carrusel",
        hook: "Antojo dulce sin azúcar añadida.",
        body: "Tres ideas con mango, banano y piña, con su tiempo de preparación.",
        close: "Guárdalo para tu próxima compra en la plaza.",
      },
      {
        id: "cocina-3",
        title: "Errores al cocinar verduras",
        format: "Vídeo corto",
        hook: "Así es como las verduras pierden su sabor.",
        body: "Compara verduras hervidas de más con salteadas a fuego alto.",
        close: "Comparte este vídeo con quien cocina en casa.",
      },
    ],
  },
  tecnologia: {
    label: "Tecnología para principiantes",
    ideas: [
      {
        id: "tecnologia-1",
        title: "Tres ajustes para cuidar tu batería",
        format: "Vídeo corto",
        hook: "Tu celular puede durar más con tres cambios.",
        body: "Muestra brillo automático, apps en segundo plano y modo ahorro.",
        close: "¿Qué celular tienes? Te respondo en comentarios.",
      },
      {
        id: "tecnologia-2",
        title: "Contraseñas seguras sin complicarte",
        format: "Carrusel",
        hook: "Tu contraseña favorita no es tan segura.",
        body: "Explica frases de contraseña y gestores de contraseñas con ejemplos ficticios.",
        close: "Guárdalo y revisa tus cuentas hoy.",
      },
      {
        id: "tecnologia-3",
        title: "Organiza tus fotos en diez minutos",
        format: "Vídeo corto",
        hook: "Miles de fotos y no encuentras ninguna.",
        body: "Crea álbumes, borra duplicados y activa una copia de seguridad.",
        close: "Sígueme para más trucos sencillos.",
      },
    ],
  },
};

export const proposals: Proposal[] = [
  { id: "p1", brand: "Marca Ejemplo Textil", niche: "moda", deliverables: 2, fee: 1200000, deadlineDays: 10 },
  { id: "p2", brand: "Café Ficticio", niche: "cocina", deliverables: 3, fee: 900000, deadlineDays: 7 },
  { id: "p3", brand: "Gadgets Demo", niche: "tecnologia", deliverables: 1, fee: 600000, deadlineDays: 2 },
];

export interface CreatorState {
  niche: NicheId | null;
  ideaId: string | null;
  schedule: Partial<Record<Day, string>>;
  decisions: Partial<Record<string, Decision>>;
  error: "no-idea" | "day-taken" | null;
}

export type Action =
  | { type: "niche"; niche: NicheId }
  | { type: "idea"; ideaId: string }
  | { type: "schedule"; day: Day }
  | { type: "unschedule"; day: Day }
  | { type: "decide"; proposalId: string; decision: Decision };

export function initialState(): CreatorState {
  return { niche: null, ideaId: null, schedule: {}, decisions: {}, error: null };
}

export function ideasFor(niche: NicheId | null): Idea[] {
  return niche ? niches[niche].ideas : [];
}

export function findIdea(state: CreatorState, ideaId: string | null | undefined): Idea | undefined {
  return ideasFor(state.niche).find((i) => i.id === ideaId);
}

// Recomendación por reglas: encaje con el nicho, tarifa por pieza y plazo.
export function suggest(proposal: Proposal, niche: NicheId | null): Decision {
  if (!niche || proposal.niche !== niche) return "decline";
  const perPiece = proposal.fee / proposal.deliverables;
  if (perPiece < MIN_FEE_PER_DELIVERABLE || proposal.deadlineDays < MIN_DEADLINE_DAYS) return "negotiate";
  return "accept";
}

export function suggestionReason(proposal: Proposal, niche: NicheId | null): "fit" | "rate" | "deadline" | "ok" {
  if (!niche || proposal.niche !== niche) return "fit";
  if (proposal.fee / proposal.deliverables < MIN_FEE_PER_DELIVERABLE) return "rate";
  if (proposal.deadlineDays < MIN_DEADLINE_DAYS) return "deadline";
  return "ok";
}

export function stageOf(decision: Decision | undefined): Stage {
  if (decision === "accept") return "accepted";
  if (decision === "negotiate") return "negotiation";
  if (decision === "decline") return "declined";
  return "new";
}

export function transition(state: CreatorState, action: Action): CreatorState {
  switch (action.type) {
    case "niche":
      // Cambiar de nicho reinicia ideas, calendario y decisiones: dependen del nicho.
      return state.niche === action.niche ? state : { ...initialState(), niche: action.niche };
    case "idea":
      if (!findIdea(state, action.ideaId) || state.ideaId === action.ideaId) return state;
      return { ...state, ideaId: action.ideaId, error: null };
    case "schedule": {
      if (!state.ideaId) return { ...state, error: "no-idea" };
      const current = state.schedule[action.day];
      if (current === state.ideaId) return state;
      if (current) return { ...state, error: "day-taken" };
      // Una idea ocupa un único día: si ya estaba programada, se mueve.
      const schedule: CreatorState["schedule"] = {};
      for (const day of DAYS) {
        const id = state.schedule[day];
        if (id && id !== state.ideaId) schedule[day] = id;
      }
      schedule[action.day] = state.ideaId;
      return { ...state, schedule, error: null };
    }
    case "unschedule": {
      if (!state.schedule[action.day]) return state;
      const schedule = { ...state.schedule };
      delete schedule[action.day];
      return { ...state, schedule, error: null };
    }
    case "decide":
      if (!state.niche || !proposals.some((p) => p.id === action.proposalId)) return state;
      if (state.decisions[action.proposalId] === action.decision) return state;
      return { ...state, decisions: { ...state.decisions, [action.proposalId]: action.decision }, error: null };
  }
}

export function scheduledCount(state: CreatorState): number {
  return DAYS.filter((d) => state.schedule[d]).length;
}

export function isComplete(state: CreatorState): boolean {
  return scheduledCount(state) > 0 && proposals.every((p) => state.decisions[p.id]);
}
