import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/content/profile";
import { formatDate, getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes",
  description: `Notes by ${profile.name} on what he's building and learning.`,
};

export default function Notes() {
  const notes = getNotes();
  return (
    <>
      <SiteHeader name={profile.name} onHome={false} showNotes={getNotes().length > 0} />
      <main className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
        <h1 className="display text-[clamp(2.75rem,8vw,5.25rem)]">Notes</h1>
        <p className="mt-5 max-w-[48ch] text-xl text-muted">What I&apos;m building and learning, written up as I go.</p>
        <p className="mt-4 text-muted">
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/notes/rss.xml`} className="underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink">
            RSS feed
          </a>
        </p>

        {notes.length === 0 ? (
          <p className="mt-14 border-t border-rule pt-8 text-muted">The first note is on its way.</p>
        ) : (
          <ol className="mt-14 border-t-2 border-ink">
            {notes.map((n) => (
              <li key={n.slug} className="border-b border-rule">
                <Link href={`/notes/${n.slug}/`} className="group block py-7">
                  <span className="text-[15px] text-muted">
                    {formatDate(n.date)}, {n.readingMinutes} min read
                  </span>
                  <span className="mt-1 block text-2xl font-semibold tracking-tight group-hover:underline">{n.title}</span>
                  {n.summary && <span className="mt-2 block max-w-[60ch] text-muted">{n.summary}</span>}
                </Link>
              </li>
            ))}
          </ol>
        )}

        <NewsletterForm className="mt-16" />
      </main>
      <SiteFooter />
    </>
  );
}
