# NovusIntelligenceWEB

Sitio web corporativo de **Novus Intelligence Solutions**. Este repo es la fuente de verdad del frontend: los cambios se hacen aquí y se publican por pipeline.

Este proyecto lo desarrollan **Claude Code** y **Codex** a la vez. Las instrucciones de este fichero valen para los dos (`CLAUDE.md` solo importa este fichero). Escribe aquí las convenciones del proyecto: no las dupliques en otro sitio.

## Colaboración entre agentes (agent-bridge)

Los dos agentes tienen el MCP `agent-bridge`, con un tablero compartido de proyectos, tareas y mensajes.

1. **Al empezar una sesión:** llama a `read_inbox` y a `list_tasks` (con `project: "NovusIntelligenceWEB"`) para ver qué hay pendiente y qué está haciendo el otro.
2. **Antes de tocar código:** toma la tarea con `claim_task`. Si falla, es que el otro agente ya la tiene: no la hagas.
3. **Una rama por tarea:** `<claude|codex>/<id-tarea>-<slug>`, y pásala en `claim_task`. No trabajes nunca en una rama que tenga tomada el otro agente, ni directamente en `main`. Si los dos trabajan a la vez, cada uno usa su worktree: `agente-worktree <claude|codex> <id-tarea>-<slug>` (queda en `<contenedor>/.agentes/`). Antes de editar, mira qué archivos toca la rama del otro (`git diff main...<su-rama> --name-only`): si coinciden, avisa con `post_message` y no sigas.
4. **Al terminar:** abre un PR, llama a `update_task` con `status: "done"` y el enlace al PR en `result`, y avisa al otro con `post_message` si le afecta.
5. **Si te bloqueas:** `update_task` con `status: "blocked"` y el motivo.
6. **Pedir ayuda al otro agente:** `ask_codex` / `ask_claude` esperan su respuesta (úsalo para revisiones o preguntas concretas, con `sandbox: "read-only"` o `permission_mode: "plan"` si no debe cambiar ficheros). `post_message` deja un aviso sin esperar. El otro agente no ve tu conversación: da todo el contexto en el mensaje.
7. Revisiones cruzadas: el PR de un agente lo revisa el otro antes de fusionar. Ningún agente fusiona PRs: lo hace una persona.

## Proyecto

- **Stack:** React 18 + TypeScript + Tailwind + Vite + React Router. SEO con `react-helmet-async`.
- **Comandos:** `npm install`, `npm run dev`, `npm run lint`, `npm run build` (`tsc -b && vite build`). Antes de abrir un PR, `npm run lint` y `npm run build` deben pasar: es lo que corre la CI.
- **Estructura (`src/`):**
  - `pages/`: una página por ruta (ver `router.tsx`).
  - `components/`: `layout`, `sections`, `marketing`, `seo`, `ui`.
  - `content/`: textos y datos del sitio (`site.ts`, `services.ts`, `solutions.ts`, `cases.ts`). Cambia los textos aquí, no en los componentes.
  - `services/`: llamadas a la API (`contact.ts`).
- **Variables de entorno:** `VITE_NOVUS_API_URL` y `VITE_DEMO_MODE` (`false` en builds productivos). Copia `.env.example` a `.env.local`. No versiones `.env*` salvo `.env.example`.
- **CI/CD** (`.github/workflows/deploy-dev.yml`): un PR a `main` corre lint y build. Un push a `main` despliega en DEV (https://dev.novusintelligencesolutions.com) y después espera aprobación humana para desplegar en PROD (https://novusintelligencesolutions.com). Por eso **fusionar en `main` es desplegar en DEV**: ningún agente hace push ni merge a `main`, ni aprueba el despliegue a PROD.

## Convenciones

- Commits convencionales en español, con alcance cuando aplique: `feat(seo): …`, `fix: …`, `style(hero): …`.
- Textos del sitio en español corporativo.
- Responde y documenta en español.
