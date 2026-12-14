import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";
import { profile } from "@/content/profile";
import { formatDate, getNotes, noteBySlug } from "@/lib/notes";

export const dynamic = "force-static";
export const dynamicParams = false;

// Matches the note pages: "_" stands in until the first note exists.
export function generateStaticParams() {
  const notes = getNotes();
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: "_" }];
}

const INK = "#1a1c21";
const MUTED = "#62666f";

/** Social preview for one note: date and reading time, title and summary. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const note = noteBySlug((await params).slug);
  const label = note ? `Note · ${formatDate(note.date)} · ${note.readingMinutes} min read` : "Notes";
  const title = note?.title ?? `${profile.name}: notes`;
  const summary = note?.summary ?? "";
  // Long titles step down so they stay within three lines.
  const titleSize = title.length > 60 ? 64 : 76;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f3f3ef", color: INK, fontFamily: "Bricolage", padding: "64px 80px 64px 64px" }}>
        {/* The main line, top to bottom, as on the journey. */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 48 }}>
          <div style={{ display: "flex", width: 34, height: 34, borderRadius: 17, border: `7px solid ${INK}`, background: "#f3f3ef" }} />
          <div style={{ display: "flex", width: 7, flexGrow: 1, background: INK }} />
          <div style={{ display: "flex", width: 34, height: 34, borderRadius: 17, background: INK }} />
        </div>
        {/* 1200 wide − 64 + 80 padding − 34 line − 48 gap = 974: keeps text inside the right margin. */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flexGrow: 1, width: 974 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 28, color: MUTED }}>{label}</div>
            <div style={{ display: "flex", fontSize: titleSize, fontWeight: 700, letterSpacing: -2, lineHeight: 1.04, marginTop: 20 }}>{title}</div>
            {summary && <div style={{ display: "flex", fontSize: 30, lineHeight: 1.35, color: MUTED, marginTop: 26 }}>{summary}</div>}
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>{`${profile.name}, ${profile.role.toLowerCase()}`}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: ogFonts() },
  );
}
