import { profile, siteUrl } from "@/content/profile";
import { getNotes } from "@/lib/notes";

export const dynamic = "force-static";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** RSS 2.0 feed of the notes: title, link, date and summary for each. */
export function GET() {
  const notes = getNotes();
  const feedUrl = `${siteUrl}/notes/rss.xml`;
  const items = notes
    .map((n) => {
      const url = `${siteUrl}/notes/${n.slug}/`;
      return `    <item>
      <title>${escape(n.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${n.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(n.summary)}</description>
    </item>`;
    })
    .join("\n");
  const updated = notes[0] ? new Date(`${notes[0].date}T00:00:00Z`).toUTCString() : new Date(0).toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`Notes by ${profile.name}`)}</title>
    <link>${siteUrl}/notes/</link>
    <description>${escape("What I'm building and learning, written up as I go.")}</description>
    <language>en-gb</language>
    <lastBuildDate>${updated}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
