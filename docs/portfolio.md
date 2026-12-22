# Contrato de catálogo y demos · #15

P0 define datos y tipos. Desde P1 la web muestra las 17 fichas de `src/content/portfolio.ts`; `solutions.ts` se eliminó. Las 13 entradas de `demoMap` describen escenarios previstos. Solo se puede lanzar una demo si existe su módulo. Ningún producto tiene disponibilidad verificada.

## Integración

- Codex mantiene `src/types/portfolio.ts`. En P1 Claude completa `src/content/portfolio.ts` con los campos de `Product` y valida las fichas con TypeScript. Mantener el ID estable aunque cambie el slug. Las integraciones son potenciales. Para cambiar el estado inicial se necesita evidencia y ajustar la prueba correspondiente.
- Claude controla `src/router.tsx`, layout y secciones. En P1 migrar SolutionsPage, SolutionDetailPage, SolutionsGrid, Footer y el selector de ContactPage. Actualizar el contador de site.ts y el texto de SolutionsGrid. Conservar los pilares de services.ts, MultiAgentDemo de la ficha ai-agents. (La simulación NovusDevFrameworkDemo del Hero y Header se retiró junto con el framework NADF.)
- Para `/solutions/:slug` y `?interest=`, usar `resolveProductId`. Un ID identifica una ficha. Para los alias de legacySlugMap redirigir con reemplazo al slug canónico y conservar la consulta. El valor null lleva al catálogo sin preselección y undefined indica una ruta desconocida. Mantener acceso a MultiAgentDemo desde el catálogo.
- En P3 Claude monta `/experience` y `/experience/:demoId`. Usar `demoPath` para el enlace desde una ficha. Aceptar el parámetro from solo si pertenece a productIds de esa demo. Antes de P3 evitar enlaces a rutas inexistentes.
- Cada `src/demos/Dxx/index.tsx` exporta por defecto un componente con DemoProps. El centro carga los módulos con `import.meta.glob`, muestra las experiencias pendientes sin acción de inicio, mantiene el aviso de simulación y reinicia por key al cambiar de escenario, origen o intento. Emitir onComplete una vez por intento al alcanzar el resultado. Datos ficticios, estado local determinista, sin red, persistencia, pagos ni reservas reales. D01 y D02 son de Codex, D07 de Claude. P4 y P5 completan los demás escenarios.
- En P6 ContactPage pasa a Codex. Conservar el contrato ContactRequest de `src/types/index.ts` y POST /api/v1/contact de `src/services/contact.ts`. Exigir consentimiento y respuesta positiva para confirmar el envío. No hay agenda verificada. Mantener VITE_DEMO_MODE=false en producción. Conservar UTMs sin enviar datos de contacto ni conversaciones a analítica.

## Carga de datos en P1

Cambiar la comprobación del mapa a `satisfies Record<ProductId, Product>` al completar las fichas. Usar `audience` para los filtros de segmento. Las pruebas importan los archivos TypeScript directamente con Node. Usar `import type` para tipos, rutas relativas con extensión para módulos locales en tiempo de ejecución y paquetes resolubles por Node. Evitar el alias `@/`, los enums y los namespaces con código ejecutable.

## Verificación

Las pruebas de contrato son manuales. La CI comprueba lint y build. Revisar la automatización en P7 sin modificar el pipeline de despliegue.

Con Node 22.6 o posterior ejecutar `node --experimental-strip-types --test tests/portfolio.test.mjs`, `npm run lint` y `npm run build`. En P7 comprobar los 13 módulos, casos de error y reinicio, navegación y atribución, SEO y sitemap, teclado, móvil y escritorio. Los tests del contrato no validan la interfaz.

## Estado tras P1

- `/solutions` filtra por división (`?division=`) y segmento (`?segment=`, valores de `SEGMENTS`) y conserva el resto de la consulta, incluidos los UTM.
- Las fichas siguen el orden problema → solución → características → casos de uso → beneficios → integraciones posibles → demo → CTA. El estado se muestra con `statusLabel`.
- Los slugs históricos redirigen con reemplazo: `ai-agents` al catálogo (donde sigue MultiAgentDemo) y el resto a su ficha canónica.
- Mientras no exista `/experience`, el bloque de demo de cada ficha no enlaza a esa ruta: ofrece una demostración guiada por contacto. P3 debe sustituirlo por `demoPath(product.id)`.
- `ContactPage` resuelve `?interest=` con `resolveProductId` y agrupa el selector por división.
