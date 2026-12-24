import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

const origin = new URL(`http://127.0.0.1:${process.env.QA_PORT || 49139}`).origin;
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
const capture = process.argv.includes("--capturas");

const output = capture ? await mkdtemp(join(tmpdir(), "novus-tema-")) : null;
if (output) console.log(output);

async function open(width, timezoneId = "Europe/Madrid") {
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 960 },
    timezoneId,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  page.on("pageerror", e => errors.push(e.message));
  await context.route("**/*", route => {
    const { origin: host } = new URL(route.request().url());
    return host === origin && route.request().method() === "GET"
      ? route.continue() : route.abort();
  });
  await page.addInitScript(() => {
    window.starts = 0;
    window.addEventListener("novus:demo-start", () => window.starts++);
  });
  return page;
}

async function theme(page, value) {
  await page.locator(`html[data-theme="${value}"]`).waitFor({ state: "attached" });
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("dark")), value === "dark");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), page.viewportSize().width);
}

async function load(page, id) {
  await page.goto(origin + "/experience/" + id);
  await page.locator("main section h2").first().waitFor();
  assert.equal(await page.evaluate(() => window.starts), 1);
}

// El mismo instante local en fechas sin cambio de horario estacional.
async function hours(zone, offset) {
  const page = await open(1440, zone);
  const local = time => new Date("2026-01-15T" + time + ":00" + offset);
  for (const [time, expected] of [["00:00","dark"], ["06:59","dark"], ["07:00","light"], ["18:59","light"], ["19:00","dark"]]) {
    await page.clock.setFixedTime(local(time));
    await load(page, "D02");
    await theme(page, expected);
  }
  for (const [time, label, expected] of [["19:00","Claro","light"], ["07:00","Oscuro","dark"]]) {
    await page.clock.setFixedTime(local(time));
    await page.getByRole("radio", { name: label, exact: true }).click();
    await page.reload();
    await theme(page, expected);
    await load(page, "D01");
    await theme(page, expected);
    await page.getByRole("radio", { name: /Automático/ }).click();
    await theme(page, expected === "dark" ? "light" : "dark");
  }
  await page.context().close();
  console.log(zone, "OK");
}

async function snapshot(root) {
  return root.evaluate(el => ({
    text: el.innerText,
    fields: [...el.querySelectorAll("input,textarea,select")].map(f => [f.value, f.checked, f.selectionStart]),
    pressed: [...el.querySelectorAll("[aria-pressed]")].map(b => b.ariaPressed),
    scroll: [scrollY, el.scrollTop],
    starts: window.starts,
    url: location.href,
  }));
}

async function preserve(page, root, control, change, next) {
  await control.focus();
  const node = await control.elementHandle();
  const before = await snapshot(root);
  await change();
  await theme(page, next);
  assert.ok(await node.evaluate(el => el.isConnected && document.activeElement === el));
  assert.deepEqual(await snapshot(root), before);
}

async function timerCleanup() {
  const page = await open(1440);
  await page.clock.setFixedTime(new Date("2026-01-15T12:00:00Z"));
  await page.addInitScript(() => {
    const schedule = window.setTimeout;
    const cancel = window.clearTimeout;
    const timers = new Set();
    window.longTimers = () => timers.size;
    window.setTimeout = (fn, delay, ...args) => {
      const id = schedule(fn, delay, ...args);
      if (delay > 3600000) timers.add(id);
      return id;
    };
    window.clearTimeout = id => {
      timers.delete(id);
      cancel(id);
    };
  });
  await load(page, "D02");
  await page.waitForFunction(() => window.longTimers() === 1);
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  assert.equal(await page.evaluate(() => window.longTimers()), 1);
  await page.getByRole("radio", { name: "Oscuro", exact: true }).click();
  await page.waitForFunction(() => window.longTimers() === 0);
  await page.context().close();
}

async function clockTransition() {
  const page = await open(1440);
  await page.clock.install({ time: new Date("2026-01-15T05:58:00Z") });
  await page.clock.pauseAt(new Date("2026-01-15T05:59:00Z"));
  await load(page, "D02");
  const input = page.locator("main input");
  await input.fill("238000");
  await theme(page, "dark");
  await preserve(page, page.locator("main"), input, () => page.clock.fastForward(61000), "light");
  await preserve(page, page.locator("main"), input, async () => {
    await page.clock.setSystemTime(new Date("2026-01-15T18:05:00Z"));
    await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  }, "dark");
  await page.context().close();
}

async function interact(id, root) {
  const buttons = root.getByRole("button");
  const input = root.locator("input");
  switch (id) {
    case "D01":
      await root.getByText("Añadir al carrito").click();
      await root.getByText("Crear pedido").waitFor();
      break;
    case "D02":
      await input.fill("230000");
      await buttons.last().click();
      await root.locator('[aria-invalid=true]').waitFor();
      return input;
    case "D03": await buttons.nth(1).click(); break;
    case "D04": await buttons.nth(1).click(); await buttons.last().click(); break;
    case "D05": await buttons.first().click(); await buttons.last().click(); return input;
    case "D06": await buttons.first().click(); return input;
    case "D07":
      await buttons.first().click();
      await root.locator("section").nth(1).getByRole("button").first().click();
      break;
    case "D09":
      await root.locator("select").first().selectOption({ index: 1 });
      await buttons.first().click();
      return root.locator("select").first();
    case "D11":
    case "D10": await buttons.first().click(); break;
    case "D12": await buttons.nth(1).click(); await root.locator("button.bg-primary").first().click(); break;
    case "D13": await buttons.last().click(); return root.locator("textarea");
  }
  return root.locator("button:enabled").first();
}

async function painted(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}

async function extra(page, root, name, mode) {
  if (!capture) return;
  await painted(page);
  await root.screenshot({
    path: `${output}/${name}-${page.viewportSize().width}-${mode}.jpg`,
    quality: 85,
    style: "header, button.fixed { opacity: 0 !important }",
  });
}

async function matrix(width) {
  const page = await open(width);
  const peer = await page.context().newPage();
  await peer.goto(origin);
  const set = value => peer.evaluate(v => localStorage.setItem("novus-theme", v), value);
  await set("light");
  await page.bringToFront();
  for (const id of ["D01","D02","D03","D04","D05","D06","D07","D09","D10","D11","D12","D13"]) {
    await load(page, id);
    const root = page.locator("main div:has(> section > h2)").first();
    const demo = id === "D02" ? root.locator("..") : root;
    const control = await interact(id, demo);
    for (const mode of ["light", "dark"]) {
      await theme(page, mode);
      if (capture) {
        await painted(page);
        await page.evaluate(() => window.scrollTo(0, 0));
        const box = await demo.boundingBox();
        await page.screenshot({
          path: `${output}/${id}-${width}-${mode}.jpg`, quality: 85,
          fullPage: true, clip: { x: 0, y: box.y - 8, width, height: box.height + 16 },
          style: "header, button.fixed, .sticky { opacity: 0 !important }",
        });
      }
      const next = mode === "light" ? "dark" : "light";
      await preserve(page, demo, control, () => set(next), next);
    }
    console.log(width, id, "OK");
  }
  await page.getByText("Orientación comercial", { exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.locator("h2 + div button").first().click();
  await extra(page, dialog, "asesor", "light");
  await preserve(page, dialog, dialog.locator("input"), () => set("dark"), "dark");
  await extra(page, dialog, "asesor", "dark");
  await page.goto(origin + "/contact");
  const message = page.locator("form textarea").first();
  await message.fill("Consulta de prueba");
  const form = page.locator("form").first();
  await extra(page, form, "contacto", "dark");
  await preserve(page, form, message, () => set("light"), "light");
  await extra(page, form, "contacto", "light");
  await page.goto(origin + "/solutions");
  await page.getByText("Ver demostración multiagente").click();
  const step = page.getByRole("button", { name: "Paso 2", exact: true });
  await step.click();
  const graph = page.locator("section").filter({ has: step }).last();
  const stop = graph.locator("stop").first();
  const color = () => stop.evaluate(el => getComputedStyle(el).stopColor);
  await extra(page, graph, "agentes", "light");
  const light = await color();
  await preserve(page, graph, step, () => set("dark"), "dark");
  await painted(page);
  assert.notEqual(await color(), light);
  await extra(page, graph, "agentes", "dark");
  assert.equal(await graph.locator("animateMotion").count(), 0);
  assert.equal(await step.getAttribute("aria-pressed"), "true");
  await page.context().close();
}

async function blockedStorage() {
  const page = await open(1440);
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() { throw new DOMException("Bloqueado", "SecurityError"); },
    });
  });
  await page.clock.setFixedTime(new Date("2026-01-15T12:00:00Z"));
  await load(page, "D07");
  await theme(page, "light");
  await page.getByRole("radio", { name: /Automático/ }).press("End");
  await theme(page, "dark");
  await page.reload();
  await theme(page, "light");
  await page.context().close();
}

try {
  await hours("Europe/Madrid", "+01:00");
  await hours("America/Bogota", "-05:00");
  await timerCleanup();
  await clockTransition();
  await blockedStorage();
  for (const width of [390, 1440]) await matrix(width);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
