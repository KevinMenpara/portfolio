import Link from "next/link";
import { ChapterDetails } from "./ChapterDetails";
import { MainLine } from "./MainLine";
import type { Chapter, Change, Project } from "@/content/profile";
import { branch, shortHash } from "@/lib/branch";

const changeLabel: Record<Change["kind"], string> = {
  added: "Added",
  faster: "Faster",
  safer: "Safer",
  steadier: "Steadier",
  led: "Led",
};

type Props = { chapters: Chapter[]; projects: Project[] };

/**
 * Geometry (px): the main line sits at x = MAIN, branches run in a lane at
 * x = LANE. Text starts after the lane.
 */
const MAIN = 15;
const LANE = 47;

export function Journey({ chapters, projects }: Props) {
  return (
    <div className="relative">
      <MainLine left={MAIN} />

      <ol>
        {chapters.map((c, i) => {
          const isHead = i === chapters.length - 1;
          const built = (c.projects ?? [])
            .map((slug) => projects.find((p) => p.slug === slug))
            .filter((p): p is Project => Boolean(p));

          return (
            <li key={c.id} id={c.id} className="relative pb-16 sm:pb-20">
              {/* Commit dot */}
              <span
                aria-hidden="true"
                className={`absolute top-[0.9rem] size-[18px] rounded-full border-[3px] border-ink sm:top-[1.35rem] ${
                  isHead ? "bg-ink ring-4 ring-ink/15" : "bg-paper"
                }`}
                style={{ left: MAIN - 9 }}
              />

              <div className="pl-12 sm:pl-16 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-x-12">
                <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="display text-5xl sm:text-7xl">{c.year}</span>
                  <span className="font-mono text-sm text-muted">{shortHash(c.id)}</span>
                  {isHead && (
                    <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-xs font-semibold text-paper">HEAD</span>
                  )}
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {c.title}
                  <span className="font-normal text-muted"> at {c.place}</span>
                </h3>
                <p className="mt-2 max-w-[56ch] text-lg text-ink/85">{c.summary}</p>

                {c.metric && (
                  <p className="mt-5 flex flex-wrap items-baseline gap-x-3 lg:hidden">
                    <span className="display text-4xl sm:text-5xl">{c.metric.value}</span>
                    <span className="text-muted">{c.metric.label}</span>
                  </p>
                )}

                <ChapterDetails
                  id={c.id}
                  actions={[
                    ...(c.caseStudies ?? []).map((slug, _, all) => (
                      <Link
                        key={slug}
                        href={`/work/${slug}/`}
                        className="inline-flex items-center rounded-full bg-ink px-4 py-1.5 text-[15px] font-medium text-paper transition hover:opacity-85"
                      >
                        {all.length === 1 ? "Read the case study" : `Case study: ${projects.find((p) => p.slug === slug)?.title ?? slug}`}
                      </Link>
                    )),
                    ...(c.links ?? []).map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full border border-ink/25 px-4 py-1.5 text-[15px] font-medium transition hover:border-ink"
                      >
                        {l.label}
                      </a>
                    )),
                  ]}
                >
                      <p className="text-lg leading-relaxed text-ink/85">{c.story}</p>
                      {c.changes.length > 0 && (
                        <dl className="mt-5 grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 gap-y-2">
                          {c.changes.map((ch) => (
                            <div key={ch.text} className="contents">
                              <dt className="font-mono text-sm leading-7 text-muted">{changeLabel[ch.kind]}</dt>
                              <dd>{ch.text}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      <p className="mt-4 text-[15px] text-muted">{c.when}</p>
                </ChapterDetails>
                </div>

                {c.metric && (
                  <p className="hidden self-start border-l-2 border-ink pl-6 pt-1 lg:mt-4 lg:block">
                    <span className="display block text-7xl">{c.metric.value}</span>
                    <span className="mt-3 block text-muted">{c.metric.label}</span>
                  </p>
                )}
              </div>

              {/* Branches: each project forks off this commit and merges back. */}
              {built.map((p) => (
                <BranchBlock key={p.slug} project={p} />
              ))}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function BranchBlock({ project: p }: { project: Project }) {
  const c = branch[p.color];
  const curve = (down: boolean) => (
    <svg
      aria-hidden="true"
      width={LANE + 2}
      height="32"
      className="absolute left-0"
      style={down ? { top: 0 } : { bottom: 0 }}
      fill="none"
    >
      <path
        d={down ? `M${MAIN} 0 C ${MAIN} 20, ${LANE} 12, ${LANE} 32` : `M${LANE} 0 C ${LANE} 20, ${MAIN} 12, ${MAIN} 32`}
        stroke={c.stroke}
        strokeWidth="2"
      />
    </svg>
  );

  return (
    <div id={`project-${p.slug}`} className="relative mt-8 scroll-mt-28 py-10">
      {curve(true)}
      <span aria-hidden="true" className={`absolute bottom-8 top-8 w-[2px] ${c.bg}`} style={{ left: LANE - 1 }} />
      <span
        aria-hidden="true"
        className={`absolute top-[2.85rem] size-3.5 rounded-full border-[3px] bg-paper ${c.border}`}
        style={{ left: LANE - 7 }}
      />
      {curve(false)}

      <div className="pl-20 sm:pl-24">
        <p className={`font-mono text-sm ${c.text}`}>feature/{p.slug}</p>
        <h4 className="mt-1 text-xl font-semibold sm:text-2xl">{p.title}</h4>
        <p className="mt-1 max-w-[52ch] text-muted">{p.summary}</p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-medium">
          <Link href={`/work/${p.slug}/`} className="underline decoration-rule underline-offset-4 hover:decoration-ink">
            Case study
          </Link>
          {p.live && p.demo && (
            <Link href={`/work/${p.slug}/#demo`} className="underline decoration-rule underline-offset-4 hover:decoration-ink">
              Try the demo
            </Link>
          )}
          {p.live && !p.demo && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-ink">
              Live app
            </a>
          )}
          {p.source && (
            <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-ink">
              Source
            </a>
          )}
        </p>
      </div>
    </div>
  );
}
