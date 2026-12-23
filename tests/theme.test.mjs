import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import {
  THEME_STORAGE_KEY,
  nextBoundary,
  msUntilNextBoundary,
  parsePreference,
  readPreference,
  resolveTheme,
  themeForTime,
  writePreference,
} from "../src/theme/themeCore.ts";

const at = (h, m = 0, day = 23) => new Date(2026, 11, day, h, m);

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = String(v);
    },
  };
}

test("franja automática: límites exactos 06:59, 07:00, 18:59, 19:00 y medianoche", () => {
  assert.equal(themeForTime(at(6, 59)), "dark");
  assert.equal(themeForTime(at(7, 0)), "light");
  assert.equal(themeForTime(at(12, 30)), "light");
  assert.equal(themeForTime(at(18, 59)), "light");
  assert.equal(themeForTime(at(19, 0)), "dark");
  assert.equal(themeForTime(at(0, 0)), "dark");
  assert.equal(themeForTime(at(23, 59)), "dark");
});

test("la franja es configurable sin tocar componentes", () => {
  const window = { start: 6 * 60 + 30, end: 20 * 60 };
  assert.equal(themeForTime(at(6, 29), window), "dark");
  assert.equal(themeForTime(at(6, 30), window), "light");
  assert.equal(themeForTime(at(19, 59), window), "light");
  assert.equal(themeForTime(at(20, 0), window), "dark");
});

test("precedencia: la elección manual prevalece sobre el horario", () => {
  assert.equal(resolveTheme("light", at(23, 0)), "light");
  assert.equal(resolveTheme("dark", at(10, 0)), "dark");
  assert.equal(resolveTheme("auto", at(10, 0)), "light");
  assert.equal(resolveTheme("auto", at(22, 0)), "dark");
});

test("usa la hora local del navegador en cualquier zona horaria", () => {
  const original = process.env.TZ;
  try {
    for (const tz of ["America/Bogota", "Europe/Madrid", "Asia/Tokyo"]) {
      process.env.TZ = tz;
      assert.equal(themeForTime(at(6, 59)), "dark", tz);
      assert.equal(themeForTime(at(7, 0)), "light", tz);
      assert.equal(themeForTime(at(19, 0)), "dark", tz);
    }
  } finally {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  }
});

test("próxima frontera: timer hasta el siguiente cambio de franja", () => {
  assert.deepEqual(nextBoundary(at(3, 0)), at(7, 0));
  assert.deepEqual(nextBoundary(at(7, 0)), at(19, 0));
  assert.deepEqual(nextBoundary(at(18, 59)), at(19, 0));
  assert.deepEqual(nextBoundary(at(19, 0)), at(7, 0, 24));
  assert.deepEqual(nextBoundary(at(23, 59)), at(7, 0, 24));
  assert.equal(msUntilNextBoundary(at(18, 59)), 60_000);
  assert.ok(msUntilNextBoundary(at(7, 0)) > 0);
});

test("la próxima frontera respeta el cambio de horario (DST)", () => {
  const original = process.env.TZ;
  try {
    process.env.TZ = "Europe/Madrid";
    // 29/03/2026 se adelanta la hora: de 19:30 a 07:00 hay 10,5 h reales, no 11,5.
    const now = new Date(2026, 2, 28, 19, 30);
    assert.equal(nextBoundary(now).getHours(), 7);
    assert.equal(msUntilNextBoundary(now), 10.5 * 3_600_000);
  } finally {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  }
});

test("valores inválidos o ausentes en localStorage se tratan como automático", () => {
  for (const raw of [null, undefined, "", "Dark", "sepia", "{}", 1]) {
    assert.equal(parsePreference(raw), "auto");
  }
  assert.equal(readPreference(memoryStorage()), "auto");
  assert.equal(readPreference(memoryStorage({ [THEME_STORAGE_KEY]: "noche" })), "auto");
  assert.equal(readPreference(memoryStorage({ [THEME_STORAGE_KEY]: "dark" })), "dark");
  assert.equal(readPreference(null), "auto");
});

test("persistencia: guarda solo la preferencia con clave estable y degrada sin almacenamiento", () => {
  const storage = memoryStorage();
  assert.equal(writePreference(storage, "light"), true);
  assert.deepEqual(storage.data, { "novus-theme": "light" });
  assert.equal(readPreference(storage), "light");
  assert.equal(writePreference(storage, "auto"), true);
  assert.equal(readPreference(storage), "auto");

  const broken = {
    getItem: () => {
      throw new Error("SecurityError");
    },
    setItem: () => {
      throw new Error("QuotaExceededError");
    },
  };
  assert.equal(readPreference(broken), "auto");
  assert.equal(writePreference(broken, "dark"), false);
  assert.equal(writePreference(undefined, "dark"), false);
});

// El script inline de index.html evita el parpadeo antes de React: debe dar el mismo
// resultado que themeCore para que no haya salto al montar la aplicación.
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const inline = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];

function runInline(stored, date) {
  const classes = new Set();
  const attrs = {};
  const root = {
    classList: { add: (c) => classes.add(c) },
    setAttribute: (k, v) => (attrs[k] = v),
    style: {},
  };
  const RealDate = Date;
  const FakeDate = function () {
    return new RealDate(date.getTime());
  };
  const context = {
    document: { documentElement: root },
    localStorage:
      stored === "throw"
        ? {
            getItem: () => {
              throw new Error("bloqueado");
            },
          }
        : memoryStorage(stored == null ? {} : { [THEME_STORAGE_KEY]: stored }),
    Date: FakeDate,
  };
  vm.runInNewContext(inline, context);
  return { dark: classes.has("dark"), theme: attrs["data-theme"], scheme: root.style.colorScheme };
}

test("el script anti-parpadeo de index.html coincide con themeCore", () => {
  assert.ok(inline, "index.html debe incluir el script inline de tema");
  const cases = [
    [null, at(6, 59)],
    [null, at(7, 0)],
    [null, at(18, 59)],
    [null, at(19, 0)],
    [null, at(0, 0)],
    ["light", at(23, 0)],
    ["dark", at(12, 0)],
    ["basura", at(12, 0)],
    ["basura", at(2, 0)],
    ["throw", at(12, 0)],
  ];
  for (const [stored, date] of cases) {
    const expected = resolveTheme(parsePreference(stored === "throw" ? null : stored), date);
    const got = runInline(stored, date);
    assert.equal(got.theme, expected, `${stored} @ ${date.toTimeString()}`);
    assert.equal(got.dark, expected === "dark");
    assert.equal(got.scheme, expected);
  }
});
