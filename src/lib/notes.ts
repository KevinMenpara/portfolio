import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/** A note written as Markdown in content/notes/ (see the README there). */
export type SiteNote = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  html: string;
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content", "notes");

/** Split a "---" header block from the Markdown body. */
function parse(source: string) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {} as Record<string, string>, body: source };
  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  return { meta, body: match[2] };
}

/** Published notes, newest first. Read once per build. */
export function getNotes(): SiteNote[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
    .map((file) => {
      const { meta, body } = parse(fs.readFileSync(path.join(DIR, file), "utf8"));
      if (!meta.title || !meta.date) throw new Error(`content/notes/${file} needs a title and a date in its header.`);
      return {
        meta,
        note: {
          slug: file.replace(/\.md$/, ""),
          title: meta.title,
          date: meta.date,
          summary: meta.summary ?? "",
          html: marked.parse(body, { async: false }) as string,
          readingMinutes: Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220)),
        },
      };
    })
    .filter(({ meta }) => meta.draft !== "true")
    .map(({ note }) => note)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const noteBySlug = (slug: string) => getNotes().find((n) => n.slug === slug);

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
