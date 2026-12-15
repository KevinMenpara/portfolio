/**
 * Daily rebuild trigger for kevinmenpara.com (a Cloudflare Worker with Cron Triggers).
 *
 * GitHub pauses *scheduled* workflows in a public repository after 60 days
 * without commits. Runs started through the API (workflow_dispatch) are never
 * paused, so this Worker starts them instead:
 *
 *   35 0 * * *   every day, 06:05 India time  → deploy.yml (publishes scheduled notes)
 *   37 2 * * 1   Mondays, 08:07 India time    → live-checks.yml (Lighthouse on the live sites)
 *
 * Needs one secret, GITHUB_TOKEN: a fine-grained token limited to
 * KevinMenpara/portfolio with "Actions: Read and write". Setup: README.md.
 */

const REPO = "KevinMenpara/portfolio";

/** Which workflow each cron expression (as set in the Worker's triggers) starts. */
const WORKFLOWS = {
  "35 0 * * *": "deploy.yml",
  "37 2 * * 1": "live-checks.yml",
};

export async function dispatch(workflow, token) {
  const res = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${workflow}/dispatches`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "kevinmenpara-daily-rebuild",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ref: "main" }),
  });
  // 204 No Content means GitHub accepted it (200 if run details are returned).
  if (res.status !== 204 && res.status !== 200) {
    throw new Error(`GitHub refused to start ${workflow}: HTTP ${res.status} ${await res.text()}`);
  }
  return res.status;
}

export default {
  /** Cron Triggers call this; a thrown error shows as a failed invocation in the Worker's logs. */
  async scheduled(controller, env, ctx) {
    const workflow = WORKFLOWS[controller.cron];
    if (!workflow) throw new Error(`No workflow for cron "${controller.cron}"`);
    if (!env.GITHUB_TOKEN) throw new Error("GITHUB_TOKEN secret is not set");
    ctx.waitUntil(dispatch(workflow, env.GITHUB_TOKEN));
  },

  /** Visiting the Worker's URL only explains it; it never starts anything. */
  async fetch() {
    return new Response("Daily rebuild trigger for kevinmenpara.com. Runs on a schedule only.\n", {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  },
};
