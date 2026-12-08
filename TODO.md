# Portfolio to-do

Two lists: what Claude is building, and what only Kevin can do. Most of
Claude's work is built so it switches on the moment Kevin fills in the
matching item. Those pairs share a letter (A, B, C…).

## Claude's list

- [x] **Pin GitHub Actions to exact commits.** The deploy workflow can't be altered by someone moving a version tag.
- [x] **Weekly broken-link check.** A workflow checks every link on the site, including your live apps, and fails if any are dead.
- [x] **On-site résumé page (A).** `/resume/` is built from `profile.ts`, so it never drifts from the site. It has a PDF download that appears once the file exists, and the Résumé buttons point here instead of Google Drive.
- [x] **Contact form ready for a real backend (B).** It sends messages directly once `contactEndpoint` is set; until then it opens the visitor's email app.
- [x] **Analytics, ready to switch on (C).** GoatCounter loads only when `analytics.goatcounter` is set, and every main button reports its clicks.
- [x] **Testimonials section (D).** It appears once at least one quote is added to `testimonials`.
- [x] **Deep dive on the Improwised error-resolving system (E).** `/work/ers/` has an 8-step architecture diagram and write-up built from the facts on your résumé. The RITAAwards work at Rovren got a case study too (`/work/rita-awards/`). Both are linked from their journey chapters. The parts Claude had to infer are marked `ASSUMED`.
- [x] **Social preview image.** A generated card for links shared on LinkedIn, X and Slack.
- [x] **Safer placeholder text.** The "Now" chapter no longer claims a job you may not have. It holds neutral wording until you replace it.
- [ ] **Notes on the site (F).** Write posts as Markdown files in the repo. Builds after your first post exists.
- [x] **Project line-up from the repo review (G).** Removed the "Version Control System" (the repo is a file organiser) and Learning Log. SRS is now described as a team course project where you owned deployment, Placebook's write-up is factual, and PayMe is hidden until its security fixes land. Added a GeoPanap case study.
- [x] **Rewrite the GitHub profile README.** Merged and live.
- [x] **Remove secrets from five repos.** Pull requests open for Green-lens, Placebook, Student-Registration-System, PaymentGateway and Learning-Log: secrets moved to environment variables, `.env` and the SQLite database untracked, `.env.example` added, DEBUG off by default.
- [x] **Turn git-github-learning into a product.** Every topic has its own page, two crashing topics are fixed, and it deploys to GitHub Pages. Added to the portfolio (2025 chapter), hidden until the site is live.

## Kevin's list

### Done
- [x] Pages source set to GitHub Actions.
- [x] Security PRs merged (Green-lens, Placebook, SRS, PaymentGateway, Learning-Log); GitHub token in `PAT.txt` revoked; old Google Maps keys deleted.
- [x] SRS deployed on Render: https://kmenpara-srs.onrender.com (demo: `student@demo.test` / `DemoStudent2026`).
- [x] Placebook switched to OpenStreetMap (no Google keys needed).

### Finish what's in flight
- [ ] **Placebook on Render:** reset the Atlas password for user `KevinMenpara`, allow Render's outbound IPs (or `0.0.0.0/0`) in Atlas Network Access, then deploy via https://render.com/deploy?repo=https://github.com/KevinMenpara/Placebook-public with `MONGO_URI`. Send Claude the URL to re-add the live link.
- [ ] **Merge [Placebook#23](https://github.com/KevinMenpara/Placebook/pull/23)** (ignores token files).
- [ ] **Git & GitHub Path:** make the repo **public**, set Settings → Pages → Source to **GitHub Actions**, re-run the deploy, then ask Claude to unhide `git-path`.

### Credentials still to rotate (old values remain in git history)
- [ ] **Green-lens:** teammate's MongoDB Atlas password; QR Code Generator API token.
- [ ] **Placebook:** JWT secret (Render generates a new one automatically on deploy).
- [ ] **SRS:** if the 4 accounts in the old committed database were real people, have them change their passwords.
- [ ] **PaymentGateway, Learning-Log:** new `SECRET_KEY` wherever they're deployed (if anywhere).

### Content (biggest impact on the portfolio)
- [ ] **Replace every `ASSUMED` line** in `src/content/profile.ts`, starting with the "Now" chapter.
- [ ] **Confirm GeoPanap** was Rovren client work from 2023.
- [ ] **Review the error-resolving system deep dive** (the last diagram step is a guess).
- [ ] **Testimonials** from your Improwised and Rovren leads.
- [ ] **Ask Rovren** about showing the RITAAwards demo video.
- [ ] **First note** (400–800 words), e.g. on the error-resolving system.

### Accounts that switch on built features
- [ ] **Résumé PDF** as `public/resume.pdf` (download button appears).
- [ ] **Formspree** endpoint → `contactEndpoint` (contact form sends directly).
- [ ] **GoatCounter** code → `analytics.goatcounter` (analytics on).

### Bigger moves
- [ ] **Custom domain** (renew kmmenpara.xyz, CNAME to `kevinmenpara.github.io`, set in Pages settings).
- [ ] **PayMe:** fix password hashing and receipt access, or leave it hidden.
- [ ] **Build one product of your own** and build in public.
