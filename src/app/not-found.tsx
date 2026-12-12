import type { Metadata } from "next";
import Link from "next/link";
import { MissingPath } from "@/components/MissingPath";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/content/profile";
import { getNotes } from "@/lib/notes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader name={profile.name} onHome={false} showNotes={getNotes().length > 0} />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
        {/* A commit on main, then a dashed branch that leads nowhere. */}
        <svg viewBox="0 0 360 90" className="h-auto w-full max-w-[360px]" aria-hidden="true">
          <line x1="10" y1="60" x2="150" y2="60" stroke="var(--ink)" strokeWidth="2" />
          <circle cx="40" cy="60" r="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="120" cy="60" r="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
          <path d="M150 60 C 180 60, 175 25, 205 25 L 300 25" fill="none" stroke="var(--muted)" strokeWidth="2" strokeDasharray="6 7" />
          <text x="318" y="33" fill="var(--muted)" className="font-mono text-[22px]">?</text>
        </svg>

        <h1 className="display mt-10 text-[clamp(2.75rem,8vw,5.5rem)]">This page isn&apos;t on any branch</h1>
        <div className="mt-6 grid gap-3">
          <MissingPath />
          <p className="max-w-[48ch] text-xl text-muted">
            The link may be old, or the address mistyped. Everything on the site is reachable from here:
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:opacity-85">
            Back to the journey
          </Link>
          <Link href="/#work" className="rounded-full border border-ink/25 px-6 py-3 font-semibold transition hover:border-ink">
            Projects
          </Link>
          <Link href="/resume/" className="rounded-full border border-ink/25 px-6 py-3 font-semibold transition hover:border-ink">
            Résumé
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
