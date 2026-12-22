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
| Push / merge a `main` | `lint` + `build` → despliegue DEV → **espera aprobación** → despliegue PROD |
| Manual (`workflow_dispatch`) | Igual que push a `main` |

Para publicar en producción: en la ejecución del workflow en GitHub Actions, pulsa *Review deployments* → `prod` → *Approve and deploy*. Si no se aprueba, PROD sigue con la versión anterior.

Cada distribución redirige (301) cualquier otro host, incluido su dominio `*.cloudfront.net`, a su dominio propio.

Infraestructura PROD (AWS `us-west-1`, como DoEvents PROD) → **https://novusintelligencesolutions.com**:

- S3 privado y versionado: `novus-intelligence-web-prod-519010577666` (solo lo lee CloudFront, por OAC)
- CloudFront: `EHYQG1MWGCQ0Q`, función `novus-web-prod-viewer` (host canónico: `www` → dominio raíz; y enrutado SPA)
- Certificado ACM (us-east-1) para el dominio raíz y `www`; DNS en Route 53
- Despliegue por OIDC con el rol `novus-gha-web-prod` (sin claves). Environment `prod` en GitHub: aprobación obligatoria y solo rama `main`; variables `AWS_ROLE_ARN`, `WEB_S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`, `VITE_NOVUS_API_URL`, `WEB_PUBLIC_URL`

Infraestructura DEV (AWS `sa-east-1`) → **https://dev.novusintelligencesolutions.com**:

- S3 privado: `novus-intelligence-web-dev-519010577666` (solo lo lee CloudFront, por OAC)
- CloudFront: `E8IN00J3MFCNO`, función `novus-web-dev-viewer` (host canónico y enrutado SPA). Envía `X-Robots-Tag: noindex` para que los buscadores no indexen DEV
- API: ver repo `NovusIntelligenceBack`

Configuración en GitHub (environment `dev`): secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`; variables `WEB_S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`, `VITE_NOVUS_API_URL`, `WEB_PUBLIC_URL`.

> Historia: el sitio nació de un diseño en Lovable (repo `NovusIntelligenceLandingPage`, ex `novus-nexus`) traducido por un pipeline propio ya retirado. Desde 2026-12 ese flujo está desconectado; ya no se sincroniza nada desde Lovable.
