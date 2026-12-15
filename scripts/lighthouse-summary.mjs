/**
 * Turn a Lighthouse CI report folder into a Markdown score table, for the
 * Actions run page (GitHub step summary) of the live-site checks.
 *
 *   node scripts/lighthouse-summary.mjs lighthouse-live-report >> "$GITHUB_STEP_SUMMARY"
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? "lighthouse-live-report";
const runs = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")).filter((r) => r.isRepresentativeRun);
const CATEGORIES = [["performance", "Performance"], ["accessibility", "Accessibility"], ["best-practices", "Best practices"], ["seo", "SEO"]];

const cell = (score) => {
  if (typeof score !== "number") return "–";
  const n = Math.round(score * 100);
  return `${n >= 90 ? "🟢" : n >= 50 ? "🟠" : "🔴"} ${n}`;
};

const lines = [
  "## Lighthouse on the live sites",
  "",
  `| Page | ${CATEGORIES.map(([, label]) => label).join(" | ")} |`,
  `| --- | ${CATEGORIES.map(() => "---:").join(" | ")} |`,
  ...runs.map((r) => `| ${r.url.replace(/^https:\/\//, "")} | ${CATEGORIES.map(([key]) => cell(r.summary?.[key])).join(" | ")} |`),
  "",
  "Median of 3 runs on a shared GitHub machine, which scores performance lower than a real device. Full reports (what to fix, page by page): the **lighthouse-live-report** artifact below.",
];
console.log(lines.join("\n"));
