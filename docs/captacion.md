# Orientación comercial y contacto

La guía local pregunta por objetivo, sector, sistemas, volumen y prioridad. El objetivo determina una lista de hasta tres productos. Para atención en comercio o mensajería se prioriza WhatsApp AI. Sector, sistemas, volumen y prioridad quedan en el resumen editable. Se pasan índices de opciones mediante estado de navegación. La persona puede abrir contacto en cualquier paso. Las demos con módulo y ruta disponibles reciben el ID del producto como origen. Las demás remiten al bloque de información de la ficha.

## Datos y confirmaciones

- Solo el formulario envía información mediante el contrato existente de POST /api/v1/contact. El tratamiento de datos requiere una casilla específica. Solo una respuesta HTTP correcta con `ok` booleano verdadero habilita la confirmación. Sin respuesta válida se conserva el formulario.
- Los parámetros utm_source, utm_medium, utm_campaign, utm_content y utm_term se conservan en la navegación interna como parámetros de campaña, con un límite de 80 caracteres y filtrado de caracteres. No usar datos de personas en enlaces de campaña. Solo se añade ese origen al mensaje si la persona acepta la opción independiente que muestra los valores.
- Las estadísticas son opcionales y se desactivan al recargar la página. El permiso se cambia en la guía. El evento local `novus:analytics` solo contiene el nombre del evento y, cuando corresponda, un ID de producto o demo válido. No incorpora consultas de URL, datos del formulario ni respuestas. No se conecta un proveedor de analítica.
- Se registran solution_view, cta, chat_open, human_request y lead_confirmed. Para demo_start y demo_complete se esperan eventos `novus:demo-start` y `novus:demo-complete` del centro de P3 con `detail.demoId`. Validar su emisión en la integración. La reserva de D03 es ficticia. Se reserva booking_confirmed para un futuro proveedor con respuesta verificada. Hoy las reuniones se solicitan por mensaje y requieren confirmación humana.

## Comprobación local

Ejecutar `node --experimental-strip-types --test tests/*.test.mjs`, lint y build. En Chrome a 390 y 1440 px, usar un servidor local con interceptación del formulario. Comprobar el recorrido de facturas con ERP, la preselección, las casillas independientes, el rechazo de una respuesta con ok de tipo cadena y la confirmación única al recibir el booleano verdadero. No enviar datos de prueba al servicio real.
