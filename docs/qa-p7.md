# P7 · Validación integrada de #15

Prueba del 24 de diciembre de 2026 sobre la rama de la tarea 8, con base en `1475de0`. [Muestra comparativa de 28 vistas](p7-muestra.jpg). La muestra recorta la zona superior de las páginas. Los originales incluyen la página completa.

## Cómo repetirla

Usa Chrome instalado, Node con soporte de importación de TypeScript (probado en 26.13.1) y un worktree limpio. Desde la raíz ejecuta en una terminal

```sh
npm ci
npm run lint
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 49138 --strictPort
```

En otra terminal, desde la misma raíz

```sh
QA_PORT=49138 npm run qa:tema -- --capturas
QA_PORT=49138 npm run qa:p7
npm run qa:p7 -- --dev
```

El puerto local predeterminado es 49139. Usa el mismo puerto en preview y en ambas pruebas. El modo DEV consulta únicamente el dominio de desarrollo. Se bloquean orígenes externos, incluidas las fuentes de Google, y los métodos distintos de GET. Las pruebas no envían consultas comerciales. Para repetir solo las interacciones usa `npm run qa:p7 -- --dev --flujos`.

Cada ejecución imprime una carpeta temporal. En P7 abre `index.html` para comparar los JPEG y `resultados.json` para consultar estados HTTP, metadatos, fallos, selectores de axe y casos de revisión manual. Un fallo hace que el comando termine con código distinto de cero. La suite de tema produce otros 60 recortes con `--capturas`.

## Índice de las capturas

Cada fila incluye 390 × 844 y 1440 × 960 en claro y oscuro, con movimiento reducido. Los nombres sustituyen las barras internas por guiones y terminan en `-{ancho}-{light|dark}.jpg`. Inicio se guarda como `inicio`.

| Grupo | Rutas | Capturas por entorno |
| --- | --- | ---: |
| Generales | `/`, `/services`, `/solutions`, `/experience`, `/about`, `/cases`, `/contact` | 28 |
| Legales | `/privacy`, `/data-treatment`, `/terms` | 12 |
| Fichas | `/solutions/{slug}` de los 17 productos de portfolio.ts | 68 |
| Experiencias | `/experience/D01` a `/experience/D13`, incluida D08 en preparación | 52 |
| Errores | `/qa-404`, `/solutions/qa-404`, `/experience/D99` | 12 |

## Resultados y límites

- Pasaron las 172 vistas locales y los cuatro recorridos adicionales. Se comprobaron los seis alias con UTM, la carga diferida local, el catálogo vacío, los enlaces de ficha a demo o contacto, el aviso de simulación y el reinicio por teclado de las 12 demos disponibles. D08 sigue reservada. Se validó su estado público de espera.
- Se comprobó el foco inicial con Tab, la apertura y el cierre del menú y del asesor, la devolución del foco con Escape y el consentimiento en contacto. Con los campos vacíos Chrome enfoca el primer obligatorio. Con espacios se activa la validación de React.
- El horario local se configura en `src/theme/themeCore.ts` y se replica en `index.html`. Claro desde las 07:00 hasta antes de las 19:00. El selector guarda `auto`, `light` o `dark` en `novus-theme`. Madrid y Bogotá pasaron los cinco límites, la preferencia manual, la vuelta a automático y la navegación. También se probaron el cambio con la página abierta, recuperación de visibilidad, limpieza del temporizador al pasar a manual, almacenamiento bloqueado y conservación de estado y foco entre pestañas. Se observa el primer atributo de tema, sin medición fotograma a fotograma.
- Chrome no detectó desbordamiento horizontal. Axe no encontró infracciones automáticas WCAG 2.1 A/AA tras los ajustes. Ocho pares sólidos tuvieron mínimos de 5,58:1 en claro y 7,62:1 en oscuro, por encima de 4,5:1. Revisar visualmente los fondos compuestos y degradados que axe deja como indeterminados en cada vista. La emulación de tamaño y el análisis automático no certifican conformidad completa ni sustituyen un lector de pantalla o un móvil físico.
- En DEV se abrieron las 172 vistas. Se reprodujeron el nombre accesible incompleto de la marca, el correo sin subrayado en privacidad oscura y el menú que seguía abierto tras Escape. Se corrigieron en la rama. En la repetición de flujos de DEV solo falló Escape en móvil en ambos temas.
- Los 43 títulos locales son distintos. Se contrastaron título y descripción con Open Graph. En DEV faltaban canonical y og:url en las 40 rutas válidas y noindex en los tres errores. La rama los añade en el DOM tras ejecutar JavaScript, sin consultas ni fragmentos en la URL canónica. Los rastreadores sin JavaScript pueden recibir solo el HTML base. DEV devuelve HTTP 200 para los tres errores de la SPA y HTML para `/sitemap.xml`. Quedan pendientes el estado HTTP real y un sitemap XML.
- Pasaron las 33 pruebas de Node y el build. Lint terminó sin errores y mantiene el aviso de Fast Refresh en `src/router.tsx:38`. Vite midió 381,34 kB de JS principal (119,85 kB gzip) y 34,34 kB de CSS (6,65 kB gzip). El logo JPEG pesa unos 964 KiB y merece una variante optimizada. Estas medidas de tamaño no evalúan tiempos de carga reales.
