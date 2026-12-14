---
title: The AI fixed the incident. Did it?
date: 2026-12-14
summary: In 2024 I built a system that let AI fix production errors on its own. It was faster than our engineers. Then I learned that "fixed" can mean "quiet for two hours".
---

Fifty errors a day, per project. That was the load when I started working on infrastructure reliability at Improwised. And the worst part wasn't the number. It was that fixing one error often created five more.

## The problem

When a deployed system fails, the error comes from one of two places: the application code or the infrastructure underneath it. Telling them apart, finding the root cause and recovering in time is what keeps a company inside its SLAs and its contracts.

Our team handled many projects at once. Each produced around 50 alerts a day through Robusta, an open-source observability tool that sends Kubernetes alerts to Slack. On a bad day, 20 services would fail together, each with long, tangled logs. Even an experienced DevOps engineer could spend anywhere from three hours to a few days just working out which failure caused the others.

This was 2024. Generative AI was everywhere, but mostly writing emails and summaries. Almost nobody was letting it act on production.

## What we built

The idea behind ERS, the error-resolving system, was simple to say and hard to do: let an AI take the first pass at every incoming error.

1. **Sort the flood.** Split incoming alerts by project and group the ones that shared a cause.
2. **Find the root cause.** Give the model the key lines from the logs and cluster context, plus examples of past errors and how they were solved.
3. **Decide who acts.** Each error was flagged one of two ways:
   - **Solvable:** the AI applied the recovery itself, running commands against production through connectors that let it act on real systems, much like what MCP standardises today.
   - **Needs a human:** anything riskier, such as increasing allocated resources or restarting or destroying a cluster, went to DevOps on Slack with the AI's findings and proposed approach.

Under the hood: retrieval (RAG) over past incidents and community-written cheat sheets for fixing errors, few-shot prompts for each class of error, and guardrails that stopped disruptive commands before they reached production. A message queue sat between alert intake and analysis, so bursts of alerts weren't dropped.

We started on Mistral and moved to Llama during 2024, finally fine-tuning a quantised Llama 3 8B and running it in-house. Cloud providers' rate limits had become our biggest bottleneck: at 50 errors a day per project, we were waiting on API quotas rather than on the model. And retrieving from those cheat sheets used a lot of tokens on every call. We also shared what we learned as contributions to Robusta's open-source project.

## The two hardest parts

**Guardrails.** Giving a model the power to run commands in production is only acceptable if you can prove what it won't do. We put an allow list and a deny list of commands in the connector layer, working like permissions and hooks: every command the model proposed was checked there, and anything not explicitly allowed never reached production. The model could suggest whatever it liked. It could only *do* what we had decided in advance was safe.

**Context.** Llama 3 8B had an 8,000-token window, and a single failing service could produce far more log than that, let alone twenty. So we built a templated library of Python scripts and prompts whose job was to pull the few lines that mattered out of long logs from many services. The model never saw the raw flood. It saw the signal.

## How we knew it worked

We didn't trust demos. We built a test suite of around 3,000 failing sandbox environments and measured every version of ERS against DevOps engineers on the same failures.

- **Speed:** the time from incident to solved, or to a clear report for a human, was 34% faster than DevOps engineers.
- **Reliability:** we tracked around ten measures, including how accurately it sorted errors, how often it found the real root cause, how often its fixes were correct, its speed, how accurate its findings were when it escalated to DevOps, and what share of errors it solved without a human. The combined score improved 70%.

The scoring itself was simple. Every sandbox environment came with an exhaustive list of the valid ways to solve it. At each stage (sorting, root cause, fix or escalation) ERS was either right or wrong, and we counted. A business analyst then combined the stage results into one final score.

I'll be honest about one thing: I knew how each stage was scored, but I never saw how those results were weighted into the final number. I trusted it because I trusted the team. But the more I think about it, the more it bothers me. If the people who built a system can't fully explain how it was judged, how is anyone else supposed to trust the number?

## One incident, start to finish

It was a Thursday evening, during a release week for a client's ERP. Within five minutes, 23 services started failing and Slack filled with over 140 alerts: pods restarting in a loop, database connection timeouts, failed health checks. Every service looked broken. Most of them were only victims.

**Finding the cause.** The logs ran to tens of thousands of lines across services. ERS's extraction scripts cut them down to about 100 lines that mattered, and it grouped the 140 alerts into three clusters. Its diagnosis: one service deployed that afternoon was leaking memory. As it grew, Kubernetes evicted pods on the same nodes, and the services that lost their pods started timing out on the database. That took six minutes. For a failure like this, an engineer typically needed three to five hours.

**The guardrail.** ERS's first proposal included raising the memory available to the whole node pool. That command was on the deny list: it changes resources for every service on the cluster, so it never reached production.

**Split between AI and human.** ERS fixed what it was allowed to. It restarted the leaking service's pods, and the evicted services recovered within minutes. The rest went to DevOps on Slack: the root cause, the key findings, the blocked command and why it was blocked, and a recommendation to roll back the afternoon's deploy. The on-call engineer confirmed the diagnosis in ten minutes and scheduled the rollback.

**Fixed, or not.** The alerts stopped. By our numbers, the incident was solved. But two hours later the leak had grown back, and the same cascade started again. The restart had treated the symptom, not the cause. The real fix was the rollback, followed by a code fix from the application team and a redeployment.

**What we changed.** We added recurring incidents like this one to the sandbox test suite.

That night is the whole essay in miniature. The AI was fast, it found the real cause, the guardrails held, and the handoff to a human worked. And still, "fixed" turned out to mean "quiet for two hours".

## The question that stayed with me

Here is what ERS taught me. "The AI fixed it" is not one claim. It's three:

1. **Did the error stop?** That's the easy part to measure.
2. **Did the fix hold, and did it create new errors?** Remember: one fix could cause five more. A fix that silences an alert and breaks something downstream isn't a fix.
3. **Who owned the outcome?** When the AI acted and something went wrong, who was accountable: the engineer, the team, the vendor of the model?

Our sandbox suite answered the first question well. The other two are much harder, and they get harder as AI agents take on more real work alongside people.

That's the problem I'm working on now. I'm building OCOS (Operational Cognition OS) to show who owns each piece of work across people and AI agents, where it's stuck, and whether it's actually improving. And I'm writing an open method for measuring that, honestly and neutrally, whoever built the system, with every formula in the open.

Because the AI fixing the incident was never the finish line. Knowing that it did is.
