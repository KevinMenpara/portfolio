# Kevin Menpara — Portfolio

Personal portfolio and landing page: **https://kevinmenpara.com**

Software engineer in Rajkot, India. I build and measure AI systems in real operations, to prove how people and intelligent systems do their best work together. The site tells that story as a git history: each chapter is a commit on the main line (school, DA-IICT, internships at Rovren and Improwised, graduation, now), and personal projects branch off and merge back.

Built with **Next.js** (App Router, static export), **TypeScript** and **Tailwind CSS**, deployed to **GitHub Pages** on a custom domain.

## Live apps

| App | Address | Hosting |
| --- | --- | --- |
| Portfolio | https://kevinmenpara.com | GitHub Pages (this repo) |
| OCOS (Operational Cognition OS) | https://ocos.kevinmenpara.com | Render |
| Git & GitHub Path | https://git-github-guide.kevinmenpara.com | GitHub Pages ([source](https://github.com/KevinMenpara/git-github-learning)) |
| Placebook | https://placebook.kevinmenpara.com | Front end on GitHub Pages, API on Render ([source](https://github.com/KevinMenpara/Placebook-public)) |
| Student Registration System | https://srs.kevinmenpara.com | Render ([source](https://github.com/KevinMenpara/Student-Registration-System)) |

Demo logins for Placebook and SRS are on their case-study pages. DNS for kevinmenpara.com is on Hostinger.

## Updating content

The easiest way is the CMS at **https://kevinmenpara.com/admin/** (sign in with GitHub): **Notes** for notes, **Site content** for your details, journey chapters, projects and case studies, services, education, skills and testimonials. Saving commits to `main`, which runs the checks and redeploys (about 2 minutes).

Under the hood the content is plain files you can also edit on GitHub:

```
content/site/*.json   profile, journey, projects, services, education, skills, testimonials
content/notes/*.md    notes (format in content/notes/README.md)
```

`src/content/profile.ts` reads the JSON, fills in defaults and checks it: a missing title, an unknown colour or a case study that doesn't exist fails the build with a message naming the file and field, so a slip can't reach the live site.

Project screenshots go in `src/assets/projects/` (WebP, ~1200px wide); adding a new one means importing it in `profile.ts` (`IMAGES`) and adding its name to the Screenshot options in `public/admin/config.yml`.

### Notes CMS

Notes can be written and edited in [Sveltia CMS](https://sveltiacms.app/) at **https://kevinmenpara.com/admin/** (config: `public/admin/config.yml`). Sign in with GitHub; saving commits to `main`, which runs the checks and redeploys. Images uploaded there go to `public/media/` and are served at `/media/`.

- **Draft** keeps a note off the site; a **future date** schedules it (the site rebuilds every morning: 06:05 IST via the Worker in `ops/daily-rebuild/`, 07:35 at the latest).
- Drafts and scheduled notes can be checked at `/notes/preview/<slug>/` (unlisted, noindex).
- GitHub sign-in goes through the [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) on Cloudflare Workers (`https://sveltia-cms-auth.kevinmenpara2208.workers.dev`, the `base_url` in the config), with a GitHub App installed on this repository only. "Sign In with Token" still works as a fallback.

## Settings

| Setting (CMS: Site content → Profile and settings) | What it does |
| --- | --- |
| `contactEndpoint` | Form backend URL (e.g. Formspree). Empty: the form opens the visitor's email app. |
| `analytics.goatcounter` | GoatCounter code. Empty: no analytics script loads. |
| `resumePdf` | Résumé PDF. Generated from the résumé page on every deploy; a file in `public/` takes priority. |
| `showPhone` | Show or hide the phone number. |
| `testimonials`, `notes` | Their sections appear once they have entries. |
| Chapter `links` | Extra buttons on a journey chapter (e.g. "Open OCOS"). |
| Project `demo`, `short` | Demo login shown on the case study; short label for long titles. |

See `TODO.md` for what's left.

## Development

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # static site in ./out
npm run typecheck   # after a build (types for images come from the build)
npm run test:smoke  # after a build: checks every page in ./out
```

## Structure

```
src/
  app/            layout (metadata, theme), home page, 404, sitemap, robots, icon
  app/work/       one case-study page (and social preview image) per project
  app/resume/     résumé page, built from the same content (prints to one A4 page)
  app/notes/      notes index and one page per note
  app/og.png/     site social preview image, generated at build time
  components/     Journey (git graph), ChapterDetails, ContactForm, JsonLd, header, footer, theme toggle
  content/        profile.ts: loads and checks content/site/*.json
  lib/            branch colours, notes loader, fonts for preview images
  assets/         images imported by the content file
content/notes/    Markdown notes
scripts/          resume-pdf.mjs: prints the résumé page to resume.pdf at deploy
tests/            smoke.mjs: every page at desktop and phone size
```

## Automation

- `.github/workflows/checks.yml` runs on every push and pull request: build, type check, smoke test (`tests/smoke.mjs`) and Lighthouse minimums (`lighthouserc.json`).
- `.github/workflows/deploy.yml` builds on every push to `main` and every morning at 06:05 IST (to publish scheduled notes; started by the Cloudflare Worker in `ops/daily-rebuild/`, which GitHub never pauses, with a GitHub schedule at 07:35 IST as backup), generates the résumé PDF and publishes `out/` to GitHub Pages. The base path and site address come from the Pages settings, so the custom domain needs no code change.
- `.github/workflows/links.yml` checks every link on the site weekly.
- `.github/workflows/live-checks.yml` runs Lighthouse on every live site (portfolio, guide, Placebook, SRS, OCOS) every Monday and on demand (`lighthouserc.live.json`): the portfolio and guide fail on accessibility, best-practice or SEO drops; the others warn. Scores show as a table on each run's page (Actions → Live site checks); full reports are in the run's artifact.
- `.github/dependabot.yml` opens one grouped update PR a month for npm (minor and patch) and one for GitHub Actions. Actions are pinned to exact commits.
