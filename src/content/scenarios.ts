export const reception = {
  title: "Recepción por texto",
  result: "Agenda del martes · Bogotá",
  schedule:
    "Atendemos de lunes a viernes de 08:00 a 17:00. Elige un turno de 30 minutos.",
  slots: ["09:00", "10:30", "15:00"],
  busy: "Ocupado",
  book: "Reservar turno ficticio",
  taken: "Ese horario ya está ocupado. Prueba otro turno.",
  select: "Turno disponible. Confirma la reserva para continuar.",
  reserved: "Reserva simulada para las",
  human: "Solicitar atención humana",
  queued:
    "Derivación simulada a recepción. No se ha enviado ninguna solicitud.",
};
export const analytics = {
  title: "Ventas de la tienda",
  result: "Informe del periodo",
  periods: ["Enero", "Febrero", "Ambos meses"],
  questions: [
    "¿Cuánto vendimos?",
    "¿Cuántos pedidos recibimos?",
    "¿Cuál fue el valor medio por pedido?",
  ],
  ask: "Calcular",
  units: "pedidos",
  empty: "Selecciona una pregunta y calcula la respuesta.",
  weeks: ["Semana 1", "Semana 2", "Semana 3", "Semana 4"],
};
export const knowledge = {
  title: "Consulta documental",
  result: "Política ficticia de cambios · v1",
  label: "Pregunta por el plazo o los requisitos para un cambio",
  examples: [
    "¿Cuántos días tengo para un cambio?",
    "¿Qué documentos necesito?",
    "¿Cuánto cuesta el envío?",
  ],
  ask: "Consultar política",
  none: "No hay evidencia suficiente en esta política para responder.",
  intro: "El buscador compara palabras clave con dos apartados de ejemplo.",
  sources: [
    {
      answer: "Tienes diez días desde la entrega.",
      quote:
        "Se admiten cambios durante los diez días posteriores a la entrega.",
    },
    {
      answer: "Presenta el comprobante y la etiqueta.",
      quote:
        "Para solicitar un cambio se exige el comprobante de compra y la etiqueta original.",
    },
  ],
};
export const processText = {
  title: "Compra de material",
  result: "Registro de auditoría",
  label: "Unidades solicitadas (1 a 10)",
  stock:
    "Hay 6 unidades en el almacén ficticio. Una cantidad superior genera una excepción al ejecutar.",
  actions: [
    "Enviar solicitud",
    "Validar cantidad",
    "Aprobar",
    "Ejecutar en almacén",
  ],
  reject: "Rechazar",
  error: "Introduce un número entero de 1 a 10.",
  events: [
    "Borrador",
    "Solicitud recibida",
    "Cantidad validada",
    "Compra aprobada",
    "Salida de almacén simulada",
    "Solicitud rechazada",
    "Excepción por existencias insuficientes. Sin salida de almacén.",
  ],
  retry: "Volver a editar",
};
export const opportunities = {
  title: "Buscar convocatorias",
  result: "Convocatorias ficticias",
  filters: ["Región", "Sector"],
  regions: ["Todas las regiones", "Antioquia", "Bogotá", "Caldas"],
  areas: ["Todos los sectores", "Comercio", "Tecnología"],
  items: [
    {
      name: "Vitrina digital",
      region: "Antioquia",
      area: "Comercio",
      summary: "Apoyo para digitalizar un catálogo local.",
      needs: "Tienda registrada y catálogo de ejemplo.",
    },
    {
      name: "Laboratorio abierto",
      region: "Bogotá",
      area: "Tecnología",
      summary: "Espacio de prueba para prototipos de software.",
      needs: "Equipo técnico y prototipo funcional.",
    },
    {
      name: "Red de comercios",
      region: "Caldas",
      area: "Comercio",
      summary: "Formación en ventas por canales digitales.",
      needs: "Comercio local y plan de participación.",
    },
  ],
  empty: "Sin coincidencias. Cambia la región o el sector.",
  save: "Guardar",
  saved: "Guardada",
  list: "Guardadas en esta sesión",
  requirements: "Requisitos",
};
export const monitoring = {
  title: "Servicio de pedidos",
  result: "Historial de incidentes",
  events: [
    "Servicio disponible · 84 ms · Certificado vigente",
    "Alerta de caída · HTTP 503",
    "Alerta de latencia · 1.850 ms",
    "Alerta de certificado · Vence en 24 horas",
    "Recuperación verificada · 84 ms · Certificado vigente",
  ],
  actions: ["Simular caída", "Elevar latencia", "Acortar vigencia"],
  recover: "Restablecer servicio",
  hint: "Resuelve la alerta antes de simular otro incidente.",
};
export const care = {
  title: "Atención de pedidos",
  result: "Seguimiento del caso",
  label: "Código de pedido ficticio",
  hint: "Usa PED-104 para el pedido de tenis urbanos entregado.",
  reasons: ["Cambio de talla", "Devolución", "Reclamo por entrega"],
  create: "Crear ticket",
  unknown: "Pedido no encontrado. Comprueba el código de ejemplo.",
  empty: "Todavía no hay solicitudes.",
  ticket: "Ticket PQR-104",
  states: [
    "Recibido",
    "En revisión",
    "Derivado a una persona (simulación)",
    "Resuelto en la simulación",
  ],
  review: "Iniciar revisión",
  human: "Escalar a una persona",
  close: "Simular resolución",
};
export const apiText = {
  title: "POST /clasificar · Sandbox local",
  result: "Respuesta JSON",
  label: "Entrada sintética editable",
  hint: "Usa un objeto JSON con el campo texto. La regla busca factura, facturas o facturación. No introduzcas datos reales.",
  sample: '{"texto":"Revisar factura de ejemplo"}',
  broken: "Probar JSON inválido",
  restore: "Restaurar ejemplo",
  run: "Ejecutar localmente",
  quota: "Consultas restantes",
  latency: "Latencia ficticia",
  empty: "Ejecuta una consulta para ver la respuesta.",
  exhausted: "Cuota agotada. Reinicia la demo para recuperar las consultas.",
};
