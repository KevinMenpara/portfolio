/**
 * Site content: loaded from the JSON files in content/site/, which the CMS
 * (https://kevinmenpara.com/admin/) edits. This module checks them, fills in
 * defaults and exposes typed data to the pages; no component changes are
 * needed to update the site.
 *
 * A mistake in the data (a missing title, an unknown colour, a case study that
 * doesn't exist) fails the build with a message saying which file and field.
 */
import type { StaticImageData } from "next/image";
import srs from "@/assets/projects/srs.webp";
import placebook from "@/assets/projects/placebook.webp";
import payme from "@/assets/projects/payme.webp";
import ocos from "@/assets/projects/ocos.webp";
import profileData from "../../content/site/profile.json";
import journeyData from "../../content/site/journey.json";
import projectsData from "../../content/site/projects.json";
import servicesData from "../../content/site/services.json";
import educationData from "../../content/site/education.json";
import skillsData from "../../content/site/skills.json";
import testimonialsData from "../../content/site/testimonials.json";

/* ───────────────────────── Types ───────────────────────── */

export type Change = {
  kind: "added" | "faster" | "safer" | "steadier" | "led";
  text: string;
};

export type Chapter = {
  id: string;
  /** Big pinned label in the journey: a year, or "Now". */
  year: string;
  /** Exact dates shown in the chapter. */
  when: string;
  title: string;
  place: string;
  /** One line shown before the chapter is expanded. */
  summary: string;
  story: string;
  changes: Change[];
  /** One standout figure for the chapter. */
  metric?: { value: string; label: string };
  /** Case studies for the work done in this chapter ("work" project slugs). */
  caseStudies?: string[];
  /** Slugs of personal projects built during this chapter; drawn as branches. */
  projects?: string[];
  /** External links shown as buttons with the chapter, e.g. a live product. */
  links?: { label: string; href: string }[];
};

/** Each project's branch colour, used everywhere the project appears. */
export type BranchColor = "main" | "blue" | "green" | "amber" | "violet" | "rose";

export type Project = {
  slug: string;
  /** "work" projects happened at a company and sit on the main line; "personal" ones are branches. */
  kind: "work" | "personal";
  /** For work projects: the company. */
  company?: string;
  /** For team projects: the team and your part in it, shown on the case study. */
  team?: string;
  /** Demo login shown on the case study, for live apps with a demo account. */
  demo?: { email: string; password: string; note?: string };
  /** Hidden projects stay in the data but don't appear anywhere on the site. */
  hidden?: boolean;
  color: BranchColor;
  title: string;
  year: string;
  summary: string;
  stack: string[];
  image?: StaticImageData;
  live?: string;
  /** Short label for buttons when the title is long. */
  short?: string;
  source?: string;
  /** Optional architecture diagram on the case-study page. */
  diagram?: { title: string; steps: { name: string; detail: string; assumed?: boolean }[] };
  /** Case-study page. */
  problem: string;
  approach: string[];
  /** Short bullets for the résumé when this is a chapter's only project (else `approach`). Keeps the PDF to one page. */
  resume?: string[];
  outcome: string;
};

export type Service = { title: string; body: string; stack: string[] };
export type Note = { title: string; href: string; date: string; summary: string };
export type Testimonial = { quote: string; name: string; role: string; company: string };
export type Education = { title: string; place: string; when: string; detail: string };

/* ───────────────────────── Checking the data ───────────────────────── */

/** Screenshots the CMS can choose for a project (src/assets/projects/<name>.webp). */
const IMAGES: Record<string, StaticImageData> = { srs, placebook, payme, ocos };

const COLORS: BranchColor[] = ["main", "blue", "green", "amber", "violet", "rose"];
const CHANGE_KINDS: Change["kind"][] = ["added", "faster", "safer", "steadier", "led"];

type Raw = Record<string, unknown>;

function fail(where: string, message: string): never {
  throw new Error(`content/site/${where}: ${message}`);
}

/** A required, non-empty string. */
function str(o: Raw, key: string, where: string): string {
  const v = o[key];
  if (typeof v !== "string" || !v.trim()) fail(where, `"${key}" is required.`);
  return v;
}

/** An optional string: missing or empty becomes undefined (the CMS saves empty fields as ""). */
function opt(o: Raw, key: string): string | undefined {
  const v = o[key];
  return typeof v === "string" && v.trim() ? v : undefined;
}

/** A list of non-empty strings; missing becomes []. */
function strList(o: Raw, key: string, where: string): string[] {
  const v = o[key] ?? [];
  if (!Array.isArray(v)) fail(where, `"${key}" must be a list.`);
  return v.map((x, i) => {
    if (typeof x !== "string" || !x.trim()) fail(where, `"${key}" item ${i + 1} is empty.`);
    return x;
  });
}

/** A list of objects; missing becomes []. */
function objList(o: Raw, key: string, where: string): Raw[] {
  const v = o[key] ?? [];
  if (!Array.isArray(v)) fail(where, `"${key}" must be a list.`);
  return v as Raw[];
}

function oneOf<T extends string>(o: Raw, key: string, allowed: readonly T[], where: string): T {
  const v = o[key];
  if (!allowed.includes(v as T)) fail(where, `"${key}" must be one of ${allowed.join(", ")} (got ${JSON.stringify(v)}).`);
  return v as T;
}

function toProject(r: Raw, i: number): Project {
  const where = `projects.json, project ${i + 1}${typeof r.slug === "string" ? ` (${r.slug})` : ""}`;
  const slug = str(r, "slug", where);
  if (!/^[a-z0-9-]+$/.test(slug)) fail(where, `"slug" may only use lowercase letters, digits and hyphens.`);
  const imageKey = opt(r, "image");
  if (imageKey && !IMAGES[imageKey]) fail(where, `"image" must be one of ${Object.keys(IMAGES).join(", ")}.`);

  const demoRaw = (r.demo ?? {}) as Raw;
  const demo = opt(demoRaw, "email")
    ? { email: str(demoRaw, "email", `${where}, demo`), password: str(demoRaw, "password", `${where}, demo`), ...(opt(demoRaw, "note") ? { note: opt(demoRaw, "note")! } : {}) }
    : undefined;

  const diagramRaw = (r.diagram ?? {}) as Raw;
  const steps = objList(diagramRaw, "steps", `${where}, diagram`).map((s, n) => ({
    name: str(s, "name", `${where}, diagram step ${n + 1}`),
    detail: str(s, "detail", `${where}, diagram step ${n + 1}`),
    ...(s.assumed === true ? { assumed: true } : {}),
  }));
  const diagram = steps.length ? { title: str(diagramRaw, "title", `${where}, diagram`), steps } : undefined;

  const resume = strList(r, "resume", where);
  const kind = oneOf(r, "kind", ["work", "personal"] as const, where);

  return {
    slug,
    kind,
    ...(opt(r, "company") ? { company: opt(r, "company") } : {}),
    ...(opt(r, "team") ? { team: opt(r, "team") } : {}),
    ...(demo ? { demo } : {}),
    ...(r.hidden === true ? { hidden: true } : {}),
    color: oneOf(r, "color", COLORS, where),
    title: str(r, "title", where),
    year: str(r, "year", where),
    summary: str(r, "summary", where),
    stack: strList(r, "stack", where),
    ...(imageKey ? { image: IMAGES[imageKey] } : {}),
    ...(opt(r, "live") ? { live: opt(r, "live") } : {}),
    ...(opt(r, "short") ? { short: opt(r, "short") } : {}),
    ...(opt(r, "source") ? { source: opt(r, "source") } : {}),
    ...(diagram ? { diagram } : {}),
    problem: str(r, "problem", where),
    approach: strList(r, "approach", where),
    ...(resume.length ? { resume } : {}),
    outcome: str(r, "outcome", where),
  };
}

function toChapter(r: Raw, i: number): Chapter {
  const where = `journey.json, chapter ${i + 1}${typeof r.id === "string" ? ` (${r.id})` : ""}`;
  const metricRaw = (r.metric ?? {}) as Raw;
  const caseStudies = strList(r, "caseStudies", where);
  const projectSlugs = strList(r, "projects", where);
  const links = objList(r, "links", where).map((l, n) => ({ label: str(l, "label", `${where}, link ${n + 1}`), href: str(l, "href", `${where}, link ${n + 1}`) }));
  return {
    id: str(r, "id", where),
    year: str(r, "year", where),
    when: str(r, "when", where),
    title: str(r, "title", where),
    place: str(r, "place", where),
    summary: str(r, "summary", where),
    story: str(r, "story", where),
    changes: objList(r, "changes", where).map((c, n) => ({ kind: oneOf(c, "kind", CHANGE_KINDS, `${where}, change ${n + 1}`), text: str(c, "text", `${where}, change ${n + 1}`) })),
    ...(opt(metricRaw, "value") ? { metric: { value: str(metricRaw, "value", `${where}, metric`), label: str(metricRaw, "label", `${where}, metric`) } } : {}),
    ...(caseStudies.length ? { caseStudies } : {}),
    ...(projectSlugs.length ? { projects: projectSlugs } : {}),
    ...(links.length ? { links } : {}),
  };
}

/* ───────────────────────── Profile ───────────────────────── */

const p = profileData as Raw;
const socials = (p.socials ?? {}) as Raw;

export const profile = {
  name: str(p, "name", "profile.json"),
  role: str(p, "role", "profile.json"),
  promise: str(p, "promise", "profile.json"),
  location: str(p, "location", "profile.json"),
  email: str(p, "email", "profile.json"),
  phone: opt(p, "phone") ?? "",
  /** False hides the phone number on the site. */
  showPhone: p.showPhone === true,
  resumeUrl: opt(p, "resumeUrl") ?? "",
  socials: { github: str(socials, "github", "profile.json, socials"), linkedin: str(socials, "linkedin", "profile.json, socials") },
  /** Form backend URL (e.g. Formspree). Empty: the contact form opens the visitor's email app. */
  contactEndpoint: opt(p, "contactEndpoint") ?? "",
  /** Résumé PDF in /public. The download button appears once the file exists. */
  resumePdf: opt(p, "resumePdf") ?? "resume.pdf",
  /** GoatCounter code. Empty: no analytics script loads. */
  analytics: { goatcounter: opt((p.analytics ?? {}) as Raw, "goatcounter") ?? "" },
  /** Buttondown username for the notes newsletter signup. Empty hides the form. */
  newsletter: { buttondown: opt((p.newsletter ?? {}) as Raw, "buttondown") ?? "" },
};

/* ───────────────────────── Journey and projects ───────────────────────── */

export const journey: Chapter[] = objList(journeyData as Raw, "chapters", "journey.json").map(toChapter);

export const allProjects: Project[] = objList(projectsData as Raw, "projects", "projects.json").map(toProject);

/** Only the projects shown on the site. */
export const projects: Project[] = allProjects.filter((pr) => !pr.hidden);

// Cross-checks: unique slugs and ids, and chapters only point at projects that exist.
{
  const seen = new Set<string>();
  for (const pr of allProjects) {
    if (seen.has(pr.slug)) fail("projects.json", `two projects use the slug "${pr.slug}".`);
    seen.add(pr.slug);
  }
  const ids = new Set<string>();
  for (const c of journey) {
    if (ids.has(c.id)) fail("journey.json", `two chapters use the id "${c.id}".`);
    ids.add(c.id);
    for (const s of c.caseStudies ?? []) {
      const pr = allProjects.find((x) => x.slug === s);
      if (!pr || pr.kind !== "work") fail("journey.json", `chapter "${c.id}" lists case study "${s}", which isn't a work project in projects.json.`);
    }
    for (const s of c.projects ?? []) {
      const pr = allProjects.find((x) => x.slug === s);
      if (!pr || pr.kind !== "personal") fail("journey.json", `chapter "${c.id}" lists project "${s}", which isn't a personal project in projects.json.`);
    }
  }
}

/* ───────────────────────── Services, education, skills ───────────────────────── */

export const services: Service[] = objList(servicesData as Raw, "services", "services.json").map((s, i) => ({
  title: str(s, "title", `services.json, service ${i + 1}`),
  body: str(s, "body", `services.json, service ${i + 1}`),
  stack: strList(s, "stack", `services.json, service ${i + 1}`),
}));

/** Quotes from people you've worked with. The section appears once there is at least one. */
export const testimonials: Testimonial[] = objList(testimonialsData as Raw, "testimonials", "testimonials.json").map((t, i) => {
  const where = `testimonials.json, testimonial ${i + 1}`;
  return { quote: str(t, "quote", where), name: str(t, "name", where), role: str(t, "role", where), company: str(t, "company", where) };
});

/** External notes linked from the home page (on-site notes live in content/notes/). */
export const notes: Note[] = [];

export const education: Education[] = objList(educationData as Raw, "education", "education.json").map((e, i) => {
  const where = `education.json, entry ${i + 1}`;
  return { title: str(e, "title", where), place: str(e, "place", where), when: str(e, "when", where), detail: str(e, "detail", where) };
});

export const skills: Record<string, string[]> = Object.fromEntries(
  objList(skillsData as Raw, "groups", "skills.json").map((g, i) => [str(g, "group", `skills.json, group ${i + 1}`), strList(g, "items", `skills.json, group ${i + 1}`)]),
);

/* ───────────────────────── Helpers ───────────────────────── */

/** Where the site is published; used for sitemap and social previews. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kevinmenpara.com").replace(/\/$/, "");

/** schema.org Person for structured data (no phone number). */
export function personSchema() {
  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    jobTitle: profile.role,
    description: profile.promise,
    url: `${siteUrl}/`,
    image: `${siteUrl}/og.png`,
    address: { "@type": "PostalAddress", addressLocality: "Rajkot", addressRegion: "Gujarat", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "DA-IICT" },
    knowsAbout: Object.values(skills).flat(),
    sameAs: [profile.socials.github, profile.socials.linkedin],
  };
}

export const projectBySlug = (slug: string) => projects.find((pr) => pr.slug === slug);
