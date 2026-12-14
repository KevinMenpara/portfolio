import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { parse as parseYaml } from "yaml";

/** A note written as Markdown in content/notes/ (see the README there). */
export type SiteNote = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  html: string;
  readingMinutes: number;
  draft: boolean;
};

const DIR = path.join(process.cwd(), "content", "notes");

/** Notes go live on their date in this time zone (the site's daily rebuild publishes them). */
const TIME_ZONE = "Asia/Kolkata";

/** Today's date as YYYY-MM-DD in TIME_ZONE. */
export function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

/** Split the "---" YAML header (written by hand or by the CMS) from the Markdown body. */
function parse(source: string, file: string) {
  const match = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {} as Record<string, unknown>, body: source };
  let meta: unknown;
  try {
    meta = parseYaml(match[1]);
  } catch (e) {
    throw new Error(`content/notes/${file}: the header isn't valid YAML (${(e as Error).message}).`);
  }
  return { meta: (meta ?? {}) as Record<string, unknown>, body: match[2] };
}

/** A YAML date may come back as a string or, if unquoted with a time, a Date. */
function toDate(value: unknown) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "").slice(0, 10);
}

/** Every note in the folder, drafts and future-dated ones included, newest first. */
export function getAllNotes(): SiteNote[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
    .map((file) => {
      const { meta, body } = parse(fs.readFileSync(path.join(DIR, file), "utf8"), file);
      const date = toDate(meta.date);
      if (!meta.title || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`content/notes/${file} needs a title and a date (YYYY-MM-DD) in its header.`);
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(meta.title),
        date,
        summary: meta.summary ? String(meta.summary) : "",
        html: marked.parse(body, { async: false }) as string,
        readingMinutes: Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220)),
        draft: meta.draft === true || meta.draft === "true",
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Live on the site: not a draft, and dated today or earlier. */
export const isPublished = (n: SiteNote) => !n.draft && n.date <= today();

/** Published notes, newest first. */
export function getNotes(): SiteNote[] {
  return getAllNotes().filter(isPublished);
}

/** Drafts and scheduled notes, which get unlisted preview pages. */
export function getUnpublishedNotes(): SiteNote[] {
  return getAllNotes().filter((n) => !isPublished(n));
}

export const noteBySlug = (slug: string) => getNotes().find((n) => n.slug === slug);
export const unpublishedNoteBySlug = (slug: string) => getUnpublishedNotes().find((n) => n.slug === slug);

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
