import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import axe from "axe-core";
import { chromium } from "playwright-core";
import { products, productMap, demoMap, legacySlugMap, demoPath } from "../src/content/portfolio.ts";
import { experience } from "../src/content/experience.ts";

const dev = process.argv.includes("--dev");
const origin = dev ? "https://dev.novusintelligencesolutions.com"
  : new URL(`http://127.0.0.1:${process.env.QA_PORT || 49139}`).origin;
const output = await mkdtemp(join(tmpdir(), "novus-p7-"));
console.log(origin, output);
const errors = ["/qa-404", "/solutions/qa-404", "/experience/D99"];
const routes = [
  "/", "/services", "/solutions", "/experience", "/about", "/cases", "/contact",
  "/privacy", "/data-treatment", "/terms",
  ...products.map(p => "/solutions/" + p.slug),
  ...Object.keys(demoMap).map(id => "/experience/" + id),
  ...errors,
];
const browser = await chromium.launch({ channel: "chrome" });
const results = [];

// axe deja algunos fondos con degradados para revisión. Medimos también los
// pares sólidos de diseño usando los valores que Chrome resuelve en cada tema.
function contrast() {
  const probe = document.createElement("span");
  probe.style.setProperty("transition", "none", "important");
  document.body.append(probe);
  function luminance(token) {
    probe.style.color = `hsl(var(--${token}))`;
    const channels = getComputedStyle(probe).color.match(/\d+/g).map(value => {
      const c = Number(value) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }
  const pairs = [
    ["foreground", "background"], ["muted-foreground", "background"],
    ["muted-foreground", "card"], ["primary", "background"],
    ["primary-foreground", "primary"], ["primary-foreground", "secondary"],
    ["header-muted", "header-surface"], ["accent-foreground", "accent"],
  ];
  const ratios = {};
  for (const [text, bg] of pairs) {
    const a = luminance(text), b = luminance(bg);
    ratios[text + "/" + bg] = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }
  probe.remove();
  return ratios;
}

async function inspect(page, path, row) {
  const missing = errors.includes(path);
  const response = await page.goto(origin + path);
  row.status = response.status();
  assert.ok(response.ok() || (missing && row.status === 404));
  const main = page.locator("main");
  await main.locator("h1").first().waitFor();
  await page.locator('meta[property="og:title"]').waitFor({ state: "attached" });
  const demo = demoMap[path.split("/").pop()];
  if (demo) {
    await main.getByText(experience.notice).waitFor();
    if (demo.id === "D08") await main.getByText(experience.pendingHint).waitFor();
    else await main.locator("section h2").first().waitFor();
  }
  await page.evaluate(() => document.fonts.ready);
  row.seo = await page.evaluate(() => {
    const content = selector => document.querySelector(selector)?.content;
    return {
      title: document.title,
      description: content('meta[name="description"]'),
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      robots: content('meta[name="robots"]'),
      ...Object.fromEntries(["title","description","image","type","url"].map(key =>
        ["og:" + key, content(`meta[property="og:${key}"]`)])),
    };
  });
  const seo = row.seo;
  const canonical = "https://novusintelligencesolutions.com" + path;
  const check = (ok, reason) => { if (!ok) row.failures.push(reason); };
  check(seo.title && seo.title === seo["og:title"], "title");
  check(seo.description && seo.description === seo["og:description"], "description");
  check(seo["og:type"] === "website" && seo["og:image"]?.startsWith("https://"), "OG");
  if (missing) {
    check(/no encontrada/i.test(await main.locator("h1").innerText()), "404");
    check(seo.robots === "noindex" && !seo.canonical, "noindex");
  } else {
    check(seo.canonical === canonical && seo["og:url"] === canonical, "canonical/og:url");
  }
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "overflow");
  check(await page.evaluate(() => document.documentElement.dataset.theme) === row.theme, "tema");
  check(new URL(page.url()).pathname === path, "ruta");
  check(await page.evaluate(() => window.firstTheme) === row.theme, "tema inicial");
  if (path === "/") {
    row.contrast = await page.evaluate(contrast);
    check(Object.values(row.contrast).every(ratio => ratio >= 4.5), "contraste AA");
  }
  const links = await main.locator("a").evaluateAll(nodes => nodes.map(n => n.getAttribute("href")));
  if (path === "/experience") {
    for (const id of Object.keys(demoMap)) {
      check(links.includes("/experience/" + id) === (id !== "D08"), id);
    }
  }
  if (path === "/solutions") {
    for (const p of products) check(links.includes("/solutions/" + p.slug), p.slug);
  }
  const product = products.find(p => path === "/solutions/" + p.slug);
  if (product) {
    const target = product.demoId === "D08" ? "/contact?interest=" + product.id : demoPath(product.id);
    check(links.includes(target), target);
  }
  row.file = (path.slice(1).replaceAll("/", "-") || "inicio") + `-${row.width}-${row.theme}.jpg`;
  await page.screenshot({ fullPage: true, path: join(output, row.file), quality: 72, animations: "disabled" });
  await page.evaluate(axe.source);
  const audit = await page.evaluate(async () => {
    const { violations, incomplete } = await window.axe.run({
      runOnly: { type: "tag", values: ["wcag2a","wcag2aa","wcag21a","wcag21aa"] },
      resultTypes: ["violations","incomplete"],
    });
    const details = list => list.map(({ id, nodes }) =>
      ({ id, nodes: nodes.map(n => [n.target, n.failureSummary]) }));
    return { violations: details(violations), review: details(incomplete) };
  });
  Object.assign(row, audit);
  row.failures.push(...audit.violations.map(v => v.id));
  await page.keyboard.press("Tab");
  check(await page.evaluate(() => {
    const el = document.activeElement;
    const css = getComputedStyle(el);
    return el.matches("header a:focus-visible") && (css.outlineStyle !== "none" || css.boxShadow !== "none");
  }), "foco inicial");
  if (demo && demo.id !== "D08") {
    const reset = main.getByRole("button", { name: experience.reset });
    await reset.press("Enter");
    await page.waitForFunction(() => window.starts === 2);
  }
}

async function flows(page, row) {
  const { width } = row;
  // Retener el módulo diferido hasta comprobar el fallback del build de Vite.
  if (!dev) {
    const gate = Promise.withResolvers();
    const pattern = "**/assets/SolutionsPage-*.js";
    await page.route(pattern, async route => {
      await gate.promise;
      await route.fallback();
    });
    try {
      await page.goto(origin + "/solutions", { waitUntil: "domcontentloaded" });
      await page.getByText("Cargando…", { exact: true }).waitFor();
    } finally {
      gate.resolve();
      await page.unroute(pattern);
    }
    await page.locator("main h1").waitFor();
  }
  for (const [slug, id] of Object.entries(legacySlugMap)) {
    await page.goto(origin + "/solutions/" + slug + "?utm_source=qa");
    await page.waitForURL(origin + "/solutions" + (id ? "/" + productMap[id].slug : "") + "?utm_source=qa");
  }
  await page.goto(origin + "/solutions?utm_source=qa");
  if (width === 390) {
    const menu = page.locator("header button[aria-expanded]");
    await menu.press("Enter");
    await page.keyboard.press("Tab");
    await page.locator('nav[aria-label="Menú móvil"] a:focus').waitFor();
    await page.keyboard.press("Escape");
    if (await menu.getAttribute("aria-expanded") !== "false") {
      row.failures.push("Escape no cierra el menú");
      await menu.press("Enter");
    }
    assert.ok(await menu.evaluate(el => el.matches(":focus")));
  }
  const filters = page.getByRole("group", { name: "Filtros del catálogo" });
  for (const name of ["Business", "Creadores"]) await filters.getByRole("button", { name, exact: true }).press("Enter");
  await page.getByText(/No hay soluciones/).waitFor();
  assert.equal(new URL(page.url()).searchParams.get("utm_source"), "qa");
  const selected = filters.getByRole("button", { name: "Business", exact: true });
  const switcher = page.getByRole("radio", { name: row.theme === "light" ? "Oscuro" : "Claro", exact: true });
  const menuButton = page.locator("header button[aria-expanded]");
  if (width === 390) await menuButton.press("Enter");
  await switcher.press("Space");
  await page.locator(`html[data-theme="${row.theme === "light" ? "dark" : "light"}"]`).waitFor();
  assert.equal(await selected.getAttribute("aria-pressed"), "true");
  await page.getByText(/No hay soluciones/).waitFor();
  await page.getByRole("radio", { name: row.theme === "light" ? "Claro" : "Oscuro", exact: true }).press("Space");
  if (width === 390) await menuButton.press("Enter");
  const opener = page.getByRole("button", { name: "Orientación comercial" });
  await opener.press("Enter");
  await page.locator("dialog :focus").waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  assert.ok(await opener.evaluate(el => el.matches(":focus")));
  await page.goto(origin + "/contact");
  const form = page.locator("main form").first();
  const submit = form.locator('[type="submit"]');
  assert.ok(await submit.isDisabled());
  await form.locator('[type="checkbox"]').last().check();
  await submit.press("Enter");
  await form.locator("#name:invalid:focus").waitFor();
  await form.locator("#name").fill("   ");
  await form.locator("#email").fill("qa@example.invalid");
  await form.locator("textarea").fill("   ");
  await submit.press("Enter");
  await form.locator('#name[aria-invalid="true"]').waitFor();
}

async function matrix(width, theme) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 960 },
    reducedMotion: "reduce", serviceWorkers: "block",
  });
  page.setDefaultTimeout(dev ? 15000 : 5000);
  await page.addInitScript(value => {
    localStorage.setItem("novus-theme", value);
    const observer = new MutationObserver(() => {
      const theme = document.documentElement?.dataset.theme;
      if (theme) {
        window.firstTheme = theme;
        observer.disconnect();
      }
    });
    observer.observe(document, { subtree: true, attributes: true, attributeFilter: ["data-theme"] });
    window.starts = 0;
    window.addEventListener("novus:demo-start", () => window.starts++);
  }, theme);
  let row;
  page.on("pageerror", e => row.failures.push(e.message));
  await page.route("**/*", route => {
    const request = route.request();
    if (request.method() !== "GET") row.failures.push(request.method());
    return request.method() === "GET" && new URL(request.url()).origin === origin
      ? route.continue() : route.abort();
  });
  for (const path of process.argv.includes("--flujos") ? ["flujos"] : [...routes, "flujos"]) {
    row = { path, width, theme, failures: [] };
    results.push(row);
    try {
      if (path === "flujos") await flows(page, row);
      else await inspect(page, path, row);
    } catch (e) {
      row.failures.push(e.message);
    }
    if (row.failures.length) console.error(width, theme, path, row.failures);
    if (path === "/" && !row.file) break;
  }
  await page.close();
  console.log(width, theme, "fin");
}

try {
  for (const theme of ["light", "dark"]) {
    await Promise.all([390, 1440].map(width => matrix(width, theme)));
  }
} finally {
  await browser.close();
  const gallery = routes.map(path => {
    const links = results.filter(r => r.path === path && r.file)
      .map(r => `<a href="${r.file}">${r.width} · ${r.theme}</a>`).join(" | ");
    return `<li><strong>${path}</strong> · ${links}</li>`;
  });
  await writeFile(join(output, "index.html"), `<!doctype html><html lang="es"><meta charset="utf-8">
    <title>P7 · Novus</title><style>body{font:16px/2 system-ui;margin:3vw}</style>
    <h1>Capturas P7 · ${origin}</h1><a href="resultados.json">Resultados</a><ul>${gallery.join("")}</ul></html>`);
  await writeFile(join(output, "resultados.json"), JSON.stringify({ origin, results }, null, 2));
}
assert.equal(results.filter(r => r.failures.length).length, 0, "Revisar resultados.json");
