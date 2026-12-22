export const limit = 3;
export function classify(input: string, remaining: number) {
  if (remaining <= 0)
    return {
      remaining: 0,
      ms: 0,
      json: { status: 429, error: "cuota_agotada" },
    };
  const meta = { remaining: remaining - 1, ms: 30 + input.length };
  try {
    const text = JSON.parse(input)?.texto;
    if (typeof text === "string" && text.trim())
      return {
        ...meta,
        json: {
          status: 200,
          category: /\bfactura(s|ci[óo]n)?\b/i.test(text)
            ? "facturacion"
            : "general",
        },
      };
  } catch {
    return { ...meta, json: { status: 400, error: "json_invalido" } };
  }
  return { ...meta, json: { status: 422, error: "texto_requerido" } };
}
