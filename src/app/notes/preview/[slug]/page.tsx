import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/content/profile";
import { formatDate, getNotes, today, unpublishedNoteBySlug, getUnpublishedNotes } from "@/lib/notes";

/**
 * Unlisted previews of drafts and scheduled notes, at /notes/preview/<slug>/.
 * Not in the notes list, sitemap or RSS feed, and marked noindex. The Markdown
 * itself is in the (public) repository, so this is for checking, not secrecy.
 */
export const dynamicParams = false;

// A static export needs at least one path; "_" renders a 404 when there's nothing to preview.
export function generateStaticParams() {
  const notes = getUnpublishedNotes();
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: "_" }];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const note = unpublishedNoteBySlug((await params).slug);
  return { title: note ? `Preview: ${note.title}` : "Preview", robots: { index: false, follow: false } };
}

export default async function NotePreview({ params }: Params) {
  const note = unpublishedNoteBySlug((await params).slug);
  if (!note) notFound();
  const status = note.draft
    ? "Draft: not published. Untick “Draft” in the CMS to publish it."
    : `Scheduled: goes live on ${formatDate(note.date)} (the site rebuilds every morning). Today is ${formatDate(today())}.`;

  return (
    <>
      <SiteHeader name={profile.name} onHome={false} showNotes={getNotes().length > 0} />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
        <p role="status" className="rounded-xl border border-amber/40 bg-lift px-4 py-3 text-[15px] font-medium">
          Preview only. {status}
        </p>
        <Link href="/notes/" className="mt-8 inline-block text-muted underline decoration-rule underline-offset-4 hover:decoration-ink">
          All notes
        </Link>
        <h1 className="display mt-6 text-[clamp(2.25rem,6vw,4rem)]">{note.title}</h1>
        <p className="mt-5 text-muted">
          {formatDate(note.date)}, {note.readingMinutes} min read
        </p>
        {note.summary && <p className="mt-3 text-muted">Summary: {note.summary}</p>}
        <article className="note mt-12" dangerouslySetInnerHTML={{ __html: note.html }} />
      </main>
      <SiteFooter />
    </>
  );
}
