# NovusIntelligenceWEB

Sitio web corporativo de **Novus Intelligence Solutions**. Este repo es la fuente de verdad del frontend: los cambios se hacen aquí y se publican por pipeline.

Frontend **React + TypeScript + Tailwind + Vite + React Router**.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Variables de entorno

Copia `.env.example` a `.env.local` y configura:

| Variable | Descripción |
|----------|-------------|
| `VITE_NOVUS_API_URL` | URL base de la API (ej. `https://api-dev.novusintelligence.com`) |
| `VITE_DEMO_MODE` | Debe ser `false` en builds productivos |

## Rutas

| Ruta | Página |
|------|--------|
| `/` | Landing |
| `/services` | Servicios |
| `/solutions` | Catálogo soluciones |
| `/solutions/:slug` | Detalle solución (6 slugs) |
| `/about` | Nosotros |
| `/cases` | Casos de éxito |
| `/contact` | Formulario contacto |
| `/privacy` | Privacidad |
| `/data-treatment` | Tratamiento datos |
| `/terms` | Términos |

## Despliegue (CI/CD)

Workflow: `.github/workflows/deploy-dev.yml`

| Evento | Qué hace |
|--------|----------|
| Pull request a `main` | `lint` + `build` (no despliega) |
| Push / merge a `main` | `lint` + `build` → sync a S3 → invalidación CloudFront → smoke test |
| Manual (`workflow_dispatch`) | Igual que push a `main` |

Infraestructura DEV (AWS `sa-east-1`):

- S3: `novus-intelligence-web-dev-519010577666`
- CloudFront: `E8IN00J3MFCNO` → https://d1bfu6klutpp8m.cloudfront.net
- API: ver repo `NovusIntelligenceBack`

Configuración en GitHub (environment `dev`): secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`; variables `WEB_S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`, `VITE_NOVUS_API_URL`, `WEB_PUBLIC_URL` (opcional).

> Historia: el sitio nació de un diseño en Lovable (repo `NovusIntelligenceLandingPage`, ex `novus-nexus`) traducido por el pipeline NADF. Desde 2026-12 ese flujo está desconectado; ya no se sincroniza nada desde Lovable.
