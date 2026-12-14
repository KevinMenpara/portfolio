import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SiteHeader } from "@/components/SiteHeader";
import { profile, siteUrl } from "@/content/profile";
import { formatDate, getNotes, noteBySlug } from "@/lib/notes";

export const dynamicParams = false;

// A static export needs at least one path; "_" renders a 404 until a note exists.
export function generateStaticParams() {
  const notes = getNotes();
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: "_" }];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const note = noteBySlug((await params).slug);
  if (!note) return {};
  const image = { url: `notes/${note.slug}/og.png`, width: 1200, height: 630, alt: note.title };
  return {
    title: note.title,
    description: note.summary,
    openGraph: { title: note.title, description: note.summary, type: "article", publishedTime: note.date, images: [image] },
    twitter: { card: "summary_large_image", title: note.title, description: note.summary, images: [image.url] },
  };
}

export default async function Note({ params }: Params) {
  const note = noteBySlug((await params).slug);
  if (!note) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: note.title,
          description: note.summary,
          datePublished: note.date,
          url: `${siteUrl}/notes/${note.slug}/`,
          image: `${siteUrl}/notes/${note.slug}/og.png`,
          author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name },
        }}
      />
      <SiteHeader name={profile.name} onHome={false} showNotes={getNotes().length > 0} />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
        <Link href="/notes/" className="text-muted underline decoration-rule underline-offset-4 hover:decoration-ink">
          All notes
        </Link>
        <h1 className="display mt-6 text-[clamp(2.25rem,6vw,4rem)]">{note.title}</h1>
        <p className="mt-5 text-muted">
          {formatDate(note.date)}, {note.readingMinutes} min read
        </p>
        <article className="note mt-12" dangerouslySetInnerHTML={{ __html: note.html }} />
        <p className="mt-16 border-t border-rule pt-6 text-muted">
          Thoughts or questions?{" "}
          <Link href="/#contact" className="font-semibold text-ink underline underline-offset-4">
            Get in touch
          </Link>
          .
        </p>
        <NewsletterForm className="mt-10" />
      </main>
      <SiteFooter />
    </>
  );
}
