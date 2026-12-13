import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";
import type { BranchColor } from "@/content/profile";
import { profile, projectBySlug, projects } from "@/content/profile";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Light-theme branch colours (images can't read CSS variables).
const HEX: Record<BranchColor, string> = {
  main: "#1a1c21",
  blue: "#2f62e6",
  green: "#0e7a50",
  amber: "#9a5306",
  violet: "#7d4ad6",
  rose: "#b8335f",
};

/** Social preview for one case study: its branch, title and summary. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const p = projectBySlug((await params).slug)!;
  const colour = HEX[p.color];
  const label = p.kind === "work" ? `main, at ${p.company}` : `feature/${p.slug}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f3f3ef", color: "#1a1c21", fontFamily: "Bricolage", padding: "64px 80px 64px 64px" }}>
        {/* The project's branch line, top to bottom. */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 48 }}>
          <div style={{ display: "flex", width: 34, height: 34, borderRadius: 17, border: `7px solid ${colour}`, background: "#f3f3ef" }} />
          <div style={{ display: "flex", width: 7, flexGrow: 1, background: colour }} />
          <div style={{ display: "flex", width: 34, height: 34, borderRadius: 17, background: "#1a1c21" }} />
        </div>
        {/* 1200 wide − 64 + 80 padding − 34 line − 48 gap = 974: keeps long summaries inside the right margin. */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flexGrow: 1, width: 974 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 30, color: colour }}>{label}</div>
            <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, marginTop: 20 }}>{p.title}</div>
            <div style={{ display: "flex", fontSize: 34, lineHeight: 1.35, color: "#62666f", marginTop: 28 }}>{p.summary}</div>
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>{`${profile.name}, ${profile.role.toLowerCase()}`}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: ogFonts() },
  );
}
