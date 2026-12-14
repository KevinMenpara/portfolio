/**
 * Smoke test for the exported site in ./out (build without a base path first).
 *
 *   npm run build && npm run test:smoke
 *
 * Every page must load with status 200, render an <h1>, produce no console
 * errors or failed same-site requests, and not scroll sideways on a phone.
 * Every internal link must point at a page or file that exists.
 * The résumé must print to a single A4 page (it becomes the downloadable PDF).
 */
import { createServer } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import { chromium } from "playwright";

const OUT = new URL("../out/", import.meta.url).pathname;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain", ".xml": "application/xml", ".pdf": "application/pdf" };

async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  for (const candidate of [clean, join(clean, "index.html")]) {
    const file = join(OUT, candidate);
    if (!file.startsWith(OUT)) return null;
    try {
      if ((await stat(file)).isFile()) return file;
    } catch {}
  }
  return null;
}

const server = createServer(async (req, res) => {
  const file = await resolveFile(req.url);
  if (!file) {
    res.writeHead(404, { "Content-Type": "text/html" });
    return res.end(await readFile(join(OUT, "404.html")).catch(() => "Not found"));
  }
  res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
  res.end(await readFile(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;

async function pages(dir = OUT) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    // admin/ is the CMS (loaded from a CDN, no site layout), not a site page.
    if (entry.isDirectory() && !entry.name.startsWith("_") && !(dir === OUT && entry.name === "admin")) found.push(...(await pages(full)));
    else if (entry.name === "index.html") found.push("/" + relative(OUT, dir) + (dir === OUT ? "" : "/"));
  }
  return found.map((p) => p.replace(/\/+/g, "/"));
}

const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {},
);
const failures = [];
const links = new Set();
const paths = await pages();

for (const path of paths) {
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport });
    // Analytics is a third-party script: keep the test independent of it.
    await page.route("https://gc.zgo.at/**", (route) => route.abort());
    const problems = [];
    page.on("pageerror", (e) => problems.push(`script error: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() !== "error") return;
      if (/gc\.zgo\.at/.test(m.location()?.url ?? "")) return; // the blocked analytics script
      problems.push(`console: ${m.text()}`);
    });
    page.on("response", (r) => r.url().startsWith(BASE) && r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    const response = await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (response?.status() !== 200) problems.push(`status ${response?.status()}`);
    if ((await page.locator("h1").count()) === 0) problems.push("no <h1>");
    if (viewport.width < 500 && (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)))
      problems.push("scrolls sideways on a phone");
    for (const href of await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")))) {
      if (href.startsWith("/") && !href.startsWith("//")) links.add(href.split("#")[0]);
    }
    // The home page must be interactive (its scripts loaded and ran):
    // opening a chapter's details has to work.
    if (path === "/" && viewport.width > 500) {
      const toggle = page.locator('button[aria-controls$="-details"]').first();
      await toggle.scrollIntoViewIfNeeded();
      await toggle.click();
      if ((await toggle.getAttribute("aria-expanded")) !== "true") problems.push("chapter details don't open (scripts not running?)");
    }
    if (problems.length) failures.push(`${path} (${viewport.width}px): ${problems.join("; ")}`);
    await page.close();
  }
}

for (const href of links) {
  if (href && !(await resolveFile(href))) failures.push(`broken internal link: ${href}`);
}

// The résumé PDF is printed from /resume/ at deploy (scripts/resume-pdf.mjs): keep it to one page.
{
  const page = await browser.newPage();
  await page.route("https://gc.zgo.at/**", (route) => route.abort());
  await page.goto(BASE + "/resume/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  if (pages !== 1) failures.push(`résumé prints to ${pages} pages; keep it to one A4 page (shorten text or tighten print spacing)`);
  await page.close();
}

await browser.close();
server.close();

console.log(`Checked ${paths.length} pages at 2 sizes, ${links.size} internal links and the one-page résumé.`);
if (failures.length) {
  console.error(failures.map((f) => `✗ ${f}`).join("\n"));
  process.exit(1);
}
console.log("✓ All pages passed.");
