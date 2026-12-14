import { profile } from "@/content/profile";

/**
 * Notes newsletter signup. A plain HTML form posting to Buttondown's embed
 * endpoint: it works without JavaScript, and Buttondown's own page handles
 * confirmation, CAPTCHA or a mistyped address (their docs say not to submit
 * it with fetch for that reason).
 */
export function NewsletterForm({ className = "" }: { className?: string }) {
  const username = profile.newsletter.buttondown;
  if (!username) return null;

  return (
    <section aria-labelledby="newsletter-desc" className={`rounded-2xl border border-rule bg-lift p-6 sm:p-8 ${className}`}>
      <p id="newsletter-desc" className="max-w-[52ch] text-lg font-semibold tracking-tight">
        Get new notes by email, about one every two weeks. No spam; unsubscribe anytime.
      </p>
      <form
        action={`https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(username)}`}
        method="post"
        className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="grid flex-1 gap-2">
          <label htmlFor="newsletter-email" className="font-semibold">
            Your email
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            aria-describedby="newsletter-desc"
            className="w-full rounded-lg border border-rule bg-paper px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
          />
        </div>
        <input type="hidden" name="embed" value="1" />
        <button type="submit" className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:opacity-85">
          Subscribe
        </button>
      </form>
    </section>
  );
}
