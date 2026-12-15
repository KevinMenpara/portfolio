# Daily rebuild trigger (Cloudflare Worker)

GitHub pauses scheduled workflows in a public repository after 60 days without
commits. That would stop scheduled notes from publishing and the weekly
live-site checks. This Worker starts both through GitHub's API instead, which
GitHub never pauses:

| Cron (UTC) | India time | Starts |
| --- | --- | --- |
| `35 0 * * *` | every day 06:05 | `deploy.yml`: rebuilds the site, publishing notes dated today |
| `37 2 * * 1` | Mondays 08:07 | `live-checks.yml`: Lighthouse on the live sites |

The workflows keep their own GitHub schedules as a backup, an hour or two later.

## Setup (about 10 minutes, once)

### 1. GitHub token

GitHub → Settings → Developer settings → **Fine-grained tokens** → Generate new token:

- **Name:** `kevinmenpara daily rebuild`
- **Expiration:** the longest your account allows (note the date: see step 4)
- **Repository access:** Only select repositories → **KevinMenpara/portfolio**
- **Permissions → Repository → Actions:** **Read and write** (nothing else)

Copy the token. It can only start and read this repository's workflows.

### 2. Worker

Cloudflare dashboard → **Workers & Pages** → **Create** → **Create Worker** (start from "Hello World"):

1. Name it `kevinmenpara-daily-rebuild` and deploy.
2. **Edit code**: replace everything with the contents of [`worker.js`](worker.js), then **Deploy**.
3. **Settings → Variables and secrets → Add**: type **Secret**, name `GITHUB_TOKEN`, value = the token. Save.
4. **Settings → Trigger events → Add → Cron Triggers**: add `35 0 * * *` and `37 2 * * 1`.

The two cron expressions must match `WORKFLOWS` in `worker.js` exactly.

### 3. Check it

Cloudflare has no "run now" button for cron triggers, so wait for the first scheduled run (06:05 India time) and look at the portfolio's **Actions** tab: a "Deploy to GitHub Pages" run started by `workflow_dispatch` means it works. If none appears, the Worker's **Logs** show why: 401 means a wrong or revoked token; 403 or 404 means the token lacks Actions write on this repository; nothing logged means the cron triggers aren't saved.

### 4. Token renewal

If the token has an expiry date: when it expires, the Worker's runs fail with HTTP 401 and only the GitHub backup schedules remain. Before the expiry date, generate a new token (step 1) and replace the `GITHUB_TOKEN` secret (step 2.3).

## Command-line alternative

From this folder: `npx wrangler deploy`, then `npx wrangler secret put GITHUB_TOKEN`. `wrangler.toml` already holds the name and both crons.
