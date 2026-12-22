export function sourceFor(query: string) {
  const text = query.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  if (
    /\b(envio|coste|costo|precio|dinero|devolucion|reembolso|garantia|laborales|habiles|pago|descuento)\b/.test(
      text,
    )
  )
    return null;
  const time =
    /\b(plazo|dias|tiempo)\b/.test(text) && /\bcambios?\b/.test(text);
  const documents = /\b(documentos|requisitos|comprobante|etiqueta)\b/.test(
    text,
  );
  if (time === documents) return null;
  return time ? 0 : 1;
}
