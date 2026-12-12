/**
 * Print the built résumé page (out/resume/) to out/<resumePdf> so the
 * "Download PDF" button always matches the site. Run after `npm run build`
 * with the same NEXT_PUBLIC_BASE_PATH. If public/resume.pdf exists (a PDF
 * you made yourself), the build already copied it and this script keeps it.
 *
 *   NEXT_PUBLIC_BASE_PATH=/portfolio node scripts/resume-pdf.mjs
 */
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "playwright";

const OUT = new URL("../out/", import.meta.url).pathname;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const TARGET = join(OUT, process.env.RESUME_PDF_NAME ?? "resume.pdf");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp" };

if (existsSync(join(OUT, "..", "public", "resume.pdf"))) {
  console.log("Using public/resume.pdf as provided; not generating one.");
  process.exit(0);
}

// Serve out/ under the base path, as GitHub Pages does.
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length) || "/";
  for (const candidate of [p, join(p, "index.html")]) {
    const file = join(OUT, candidate);
    try {
      if (file.startsWith(OUT) && (await stat(file)).isFile()) {
        res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
        return res.end(await readFile(file));
      }
    } catch {}
  }
  res.writeHead(404).end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));

const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {},
);
const page = await browser.newPage();
await page.goto(`http://127.0.0.1:${server.address().port}${BASE}/resume/`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: "print", colorScheme: "light" });
await page.pdf({ path: TARGET, format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
server.close();
console.log(`Wrote ${TARGET}`);
