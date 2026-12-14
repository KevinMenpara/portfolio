/**
 * All site content lives here. Edit this file to update the site; no
 * component changes are needed.
 *
 * Anything marked `ASSUMED` was written as a sensible placeholder during the
 * redesign. Search for "ASSUMED" and replace it with the real story.
 */
import type { StaticImageData } from "next/image";
import srs from "@/assets/projects/srs.webp";
import placebook from "@/assets/projects/placebook.webp";
import payme from "@/assets/projects/payme.webp";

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
  /** Hidden projects stay in this file but don't appear anywhere on the site. */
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

/* ───────────────────────── Profile ───────────────────────── */

export const profile = {
  name: "Kevin Menpara",
  role: "Software engineer",
  promise:
    "I build and measure AI systems in real operations, to prove how people and intelligent systems do their best work together.",
  location: "Rajkot, Gujarat, India",
  email: "kevinmenpara2208@gmail.com",
  phone: "+91 91068 02005",
  /** Set to false to hide the phone number on the site. */
  showPhone: true,
  resumeUrl: "https://drive.google.com/file/d/1J0x_aiWE7SiEJq6S8lv_Ck1W_UPVqhhT/view?usp=sharing",
  socials: {
    github: "https://github.com/KevinMenpara",
    linkedin: "https://www.linkedin.com/in/kevin-menpara-b7379322a/",
  },
  /**
   * Optional form backend (e.g. a Formspree or Web3Forms endpoint URL).
   * Left empty, the contact form opens the visitor's email app instead.
   */
  contactEndpoint: "https://formspree.io/f/mljnbnjb",
  /** Résumé PDF in /public. The download button appears once the file exists. */
  resumePdf: "resume.pdf",
  /** Privacy-friendly analytics. Set your GoatCounter code (e.g. "kmenpara") to switch it on. */
  analytics: { goatcounter: "kevinmenpara" },
  /** Buttondown username for the notes newsletter signup. Empty hides the form. */
  newsletter: { buttondown: "KevinMenpara" },
};

/* ───────────────────────── Journey ───────────────────────── */

export const journey: Chapter[] = [
  {
    id: "school",
    year: "2019",
    when: "2019 – 2021",
    title: "Higher secondary",
    place: "Lotus High School",
    summary: "Finished school (PCM) with distinction and chose to study technology.",
    story:
      "What got me into programming was Google Search: I wanted to know how one search box could connect everything on the web. I finished higher secondary in Physics, Chemistry and Maths with a first-class distinction and chose to study technology.",
    changes: [{ kind: "added", text: "First class with distinction, PCM" }],
  },
  {
    id: "da-iict",
    year: "2021",
    when: "2021 – 2025",
    title: "B.Tech at DA-IICT",
    place: "DA-IICT, Gandhinagar",
    summary: "Computer science foundations, first full-stack apps, and leading my batch.",
    story:
      "Four years of computer science foundations: data structures, operating systems, databases, networks, cloud and cryptography. I built my first Django apps here, took part in Hacktoberfest and a summer school, applied to Google Summer of Code, and learned to lead as well as code: as batch representative I took students' concerns to professors and the administration, and I organised college-fest events.",
    changes: [
      { kind: "led", text: "Batch representative: represented students to professors and the administration" },
      { kind: "led", text: "Organised college-fest events with 10,000+ combined footfall and ₹10 lakh+ in funding" },
      { kind: "added", text: "Hacktoberfest and a summer school" },
      { kind: "added", text: "Owned deployment for our team's Django course project" },
    ],
    projects: ["srs"],
  },
  {
    id: "rovren",
    year: "2023",
    when: "May – Jul 2023",
    title: "Full-stack developer intern",
    place: "Rovren Technology",
    summary: "Shipped two production systems for real clients, including secure registration for 1,000+ users.",
    story:
      "My first production work, on ToolJet, PostgreSQL and AWS S3. The RITAAwards platform handled registrations for an IT industry association's awards, and GeoPanap managed land leases and environmental compliance for a semi-government agency. Real users, real data, and a real need to keep it secure.",
    changes: [
      { kind: "added", text: "RITAAwards: registration and verification, end to end" },
      { kind: "safer", text: "AES-256 encryption cut data-breach risk by 95%" },
      { kind: "added", text: "GeoPanap: lease, customer and compliance tracking with versioned database migrations" },
    ],
    metric: { value: "1,000+", label: "users registered through the platform" },
    caseStudies: ["rita-awards", "geopanap"],
  },
  {
    id: "improwised",
    year: "2024",
    when: "May – Jul 2024",
    title: "Software engineer intern",
    place: "Improwised Technology",
    summary: "Built an LLM system that finds and fixes infrastructure errors, 34% faster than DevOps engineers.",
    story:
      "I built an error-resolving system for Kubernetes alerts. It sorts and groups them, finds the root cause with RAG over past incidents and community cheat sheets, fixes the safe errors itself through guarded connectors, and sends risky ones to DevOps on Slack with its findings. It ran on Mistral, then Llama, and finally a fine-tuned, quantized Llama 3 8B run in-house.",
    changes: [
      { kind: "faster", text: "34% faster than DevOps engineers from incident to fix, on about 3,000 test environments" },
      { kind: "steadier", text: "70% higher on a combined reliability score of about 10 KPIs" },
      { kind: "safer", text: "Only pre-approved commands could reach production" },
    ],
    metric: { value: "34%", label: "faster than DevOps engineers, incident to fix" },
    caseStudies: ["ers"],
    projects: ["placebook", "payme"],
  },
  {
    id: "graduate",
    year: "2025",
    when: "2025",
    title: "Graduated",
    place: "DA-IICT",
    summary: "B.Tech in Information & Technology, first class with distinction.",
    story:
      "Graduated with a B.Tech in Information & Technology, first class with distinction. My final-year project was an internship at Infoanalytica, after two internships: RITAAwards and GeoPanap in 2023, and the error-resolving system in 2024.",
    changes: [
      { kind: "added", text: "B.Tech, first class with distinction" },
      { kind: "added", text: "Final-year internship at Infoanalytica" },
    ],
    projects: ["git-path"],
  },
  {
    id: "now",
    year: "Now",
    when: "2026",
    title: "What's next",
    place: "Rajkot, India",
    summary: "Building OCOS and an open method for measuring how people and AI systems work together.",
    story:
      "At Improwised I built a system that let AI fix infrastructure errors and kept asking the next question: did the fix actually work, and who owned it when it didn't? That question is now my work. I'm building OCOS (Operational Cognition OS), which shows who owns each piece of work across people and AI agents, where it's stuck, and whether it's improving. Alongside it I'm writing an open method for measuring that work, honestly and neutrally, whoever built the system. I publish what I measure, including what doesn't work.",
    changes: [
      { kind: "added", text: "Building OCOS: who owns the work, across people and AI agents" },
      { kind: "added", text: "Writing an open method for measuring human and AI work" },
    ],
    links: [{ label: "Open OCOS", href: "https://ocos.kevinmenpara.com/" }],
  },
];

/* ───────────────────────── Projects ───────────────────────── */

export const allProjects: Project[] = [
  {
    slug: "ers",
    kind: "work",
    company: "Improwised Technology",
    color: "main",
    title: "Error-resolving system",
    year: "2024",
    summary: "Finds the root cause of Kubernetes errors and fixes the safe ones itself: 34% faster than DevOps engineers on a 3,000-environment test suite.",
    stack: ["Python", "Llama 3", "Mistral", "RAG", "Outlines", "Robusta", "Slack", "Message queue", "Kubernetes"],
    diagram: {
      title: "How an error gets resolved",
      steps: [
        { name: "Robusta alerts", detail: "Kubernetes errors from many projects, about 50 a day each, sent to Slack." },
        { name: "Message queue", detail: "Decouples alert intake from analysis, so bursts don't drop errors." },
        { name: "Sort and group", detail: "Alerts are sorted across projects, and ones with a shared cause are grouped." },
        { name: "Extract key lines", detail: "Templated Python scripts and prompts pull the key lines from long multi-service logs." },
        { name: "Find the root cause", detail: "RAG over past incidents and community error-fixing cheat sheets, with few-shot prompts per error class." },
        { name: "Flag the error", detail: "Each error is marked solvable by the AI, or risky." },
        { name: "Fix through connectors", detail: "Solvable errors are fixed with recovery commands on production; only pre-approved commands get through." },
        { name: "Escalate on Slack", detail: "Risky errors go to DevOps with the AI's findings and proposed approach." },
      ],
    },
    problem:
      "Teams at Improwised ran many projects, each producing around 50 error alerts a day through Robusta into Slack. Errors came from application code or infrastructure, often 20 services failed at once with long, complex logs, and fixing one error often created five more. Root-cause analysis by a DevOps engineer took from 3 hours to a few days, and getting it right on time mattered for SLAs and contracts.",
    approach: [
      "Sorted incoming alerts across projects and grouped the ones with a shared cause, so one root cause meant one investigation.",
      "Found the root cause with retrieval-augmented generation (RAG) over past incidents and community-written error-fixing cheat sheets, plus few-shot prompts for each error class.",
      "Flagged every error. Solvable ones the AI fixed itself, running recovery commands on production through connectors (similar to MCP today). Risky ones, such as scaling resources or restarting or destroying clusters, went to DevOps on Slack with the AI's findings and proposed approach.",
      "Guardrails in the connector layer: allow and deny lists of commands, like permissions and hooks, so only pre-approved commands could reach production.",
      "Managed context for Llama 3 8B's 8k-token window with a templated library of Python scripts and prompts that extracted the key lines from long multi-service logs.",
      "In 2024 it started on Mistral, then moved to Llama, and later to a fine-tuned, quantized Llama 3 8B run in-house, because cloud providers' rate limits capped throughput and RAG over the cheat sheets used many tokens per call.",
      "Model traffic went through an LLM proxy, and Outlines kept the model's answers in a predictable, structured shape.",
      "Put a message queue between alert intake and analysis, so bursts of alerts were never dropped.",
    ],
    resume: [
      "Built an LLM system for Kubernetes alerts: groups related alerts, finds root causes with RAG over past incidents and cheat sheets, fixes safe errors through allow-listed connectors, and escalates risky ones to DevOps on Slack.",
      "Moved from Mistral to Llama, then a fine-tuned, quantized Llama 3 8B in-house to beat cloud rate limits and RAG token costs.",
      "On about 3,000 failing test environments: 34% faster than DevOps engineers, and 70% higher on a combined reliability score of about 10 KPIs.",
    ],
    outcome:
      "Measured on a test suite of about 3,000 failing sandbox environments, each with an exhaustive list of valid solutions, and compared with DevOps engineers: ERS was 34% faster from incident to a fix, or to a clear report for a human, and 70% more reliable on a combined score of about 10 KPIs, including sorting accuracy, root-cause identification, fix accuracy, speed, accuracy of findings on escalation, and the share of errors solved without a human. Each stage was scored right or wrong against the valid solutions, and the stage results were combined into the final score.",
  },
  {
    slug: "rita-awards",
    kind: "work",
    company: "Improwised Technology, with Rovren",
    color: "main",
    title: "RITAAwards registration",
    year: "2023",
    summary: "A secure registration and verification platform for an awards programme, used by 1,000+ people.",
    stack: ["ToolJet", "PostgreSQL", "AWS S3", "SMTP", "AES-256"],
    // A written walkthrough instead of a demo video (the video can't be shown).
    diagram: {
      title: "How a company applies",
      steps: [
        { name: "Sign up", detail: "The company registers with an email and password; the email format is checked." },
        { name: "Verify email", detail: "A verification email goes out over SMTP; login stays blocked until it's confirmed." },
        { name: "Company profile", detail: "Company name, owner, contact number, address, company type and website." },
        { name: "Choose awards", detail: "The company applies for at least five award categories." },
        { name: "Answer questions", detail: "The questions for each chosen award load from PostgreSQL." },
        { name: "Upload documents", detail: "Supporting documents are stored in AWS S3." },
        { name: "Submit", detail: "Answers are saved per award and the company sees a confirmation page." },
        { name: "Admin review", detail: "Admins verify each company, judge whether it fits each award, and manage awards, questions and admin roles." },
      ],
    },
    problem:
      "The Rajkot Information Technology Association (RITA) needed one place for 500+ IT companies across Saurashtra to apply for its 2023 awards: verified sign-ups, company details, answers for each award, supporting documents, and a way for admins to review and judge every entry.",
    approach: [
      "Built the RITAAwards registration system with ToolJet, storing uploads in AWS S3 and sending verification through SMTP.",
      "Encrypted sensitive data with AES-256, reducing data-breach risk by 95%.",
      "Created an admin interface so the organisers could review registrations and handle administrative tasks.",
    ],
    outcome: "A reliable, private registration process that handled 1,000+ users and made the organisers' work faster.",
  },
  {
    slug: "geopanap",
    kind: "work",
    company: "Improwised Technology, with Rovren",
    color: "main",
    title: "GeoPanap",
    year: "2023",
    summary: "A land-lease and environmental-compliance platform for a semi-government agency in the mining sector.",
    stack: ["ToolJet", "PostgreSQL", "PostgREST", "AWS S3", "Docker", "sql-migrate"],
    diagram: {
      title: "What the platform tracks",
      steps: [
        { name: "Customers", detail: "Lease holders and their contact details, linked to their leases." },
        { name: "Leases", detail: "Land lease agreements with survey details and expiry dates." },
        { name: "Minerals", detail: "The minerals each lease covers for exploration and extraction." },
        { name: "Environmental clearance", detail: "Clearance records with status updates and expiry dates." },
        { name: "GPCB records", detail: "Pollution-control-board documentation and approval status." },
        { name: "Documents", detail: "Regulatory files stored securely in AWS S3." },
      ],
    },
    problem:
      "A semi-government agency had to keep track of land leases, lease holders, environmental clearances and pollution-control-board approvals for mineral extraction. Each has its own documents and expiry dates, and a missed renewal has regulatory consequences.",
    approach: [
      "Designed the PostgreSQL schema for customers, leases, minerals, environmental clearance (EC) and GPCB records, with versioned migrations run through sql-migrate in Docker.",
      "Exposed the database through a PostgREST API and built the desktop and mobile interfaces in ToolJet.",
      "Tracked expiry dates and status updates for every lease and compliance record, so renewals are visible before they lapse.",
      "Stored regulatory documents in AWS S3 and protected the app with authentication, access control and encrypted credentials.",
    ],
    outcome: "The agency's team migrated decades of historical records into the platform and still uses it. It replaced their government document forms and xlsx files, so leases and compliance records live in one place, with expiry dates tracked instead of chased.",
  },
  {
    slug: "srs",
    kind: "personal",
    color: "blue",
    title: "Student Registration System",
    year: "2024",
    team: "Team of five, IT314 Software Development course at DA-IICT. I owned deployment.",
    summary: "A team-built Django system for college registration and online-exam verification. I owned deployment.",
    stack: ["Python", "Django", "GitHub Actions", "Heroku"],
    image: srs,
    live: "https://srs.kevinmenpara.com/",
    short: "SRS",
    source: "https://github.com/KevinMenpara/Student-Registration-System",
    demo: {
      email: "student@demo.test",
      password: "DemoStudent2026",
      note: "Hosted on Render's free tier: the first visit can take up to a minute to wake the app.",
    },
    problem:
      "Colleges running online exams need to register applicants, verify who they are, and run the test, without juggling spreadsheets and email threads.",
    approach: [
      "Built by a team of five for the IT314 Software Development course, from requirements and use cases through to a working app.",
      "The app covers registration, email OTP verification, applications, deadlines, exam questions and results.",
      "My part was getting it to production: I set up the GitHub Actions workflow for the Django app, prepared the production settings, and deployed it to Heroku.",
    ],
    outcome: "A working registration and exam system shipped by the team, and my first experience taking a team project to production.",
  },
  {
    slug: "placebook",
    kind: "personal",
    color: "green",
    title: "Placebook",
    year: "2024",
    summary: "A MERN app for sharing photos and locations of places you love: my first end-to-end JavaScript project.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Leaflet", "OpenStreetMap"],
    image: placebook,
    live: "https://placebook.kevinmenpara.com/",
    source: "https://github.com/KevinMenpara/Placebook-public",
    demo: {
      email: "demo@placebook.test",
      password: "DemoPlace2026",
      note: "The API is on Render's free tier: the first visit can take up to a minute to wake it.",
    },
    problem: "Travel recommendations get lost in chat threads. Placebook gives each place a page with a photo, an address and a map.",
    approach: [
      "Started from the Udemy course \"React, NodeJS, Express & MongoDB – The MERN Fullstack Guide\", then took it further: OpenStreetMap instead of Google Maps (no API keys), uploads stored in MongoDB so they survive restarts, a seeded demo account, API tests in CI, and a live deployment.",
      "React front end with sign-up, login and per-user collections of places.",
      "Express and Node.js API with JWT authentication, image uploads and MongoDB storage.",
      "Addresses are turned into coordinates with OpenStreetMap's Nominatim, and each place is shown on a Leaflet map, with no API keys or billing.",
      "The API runs on Render and the front end on GitHub Pages, with a seeded demo account.",
    ],
    outcome: "A complete full-stack JavaScript app, from authentication and file uploads to deployment.",
  },
  {
    slug: "git-path",
    kind: "personal",
    color: "violet",
    title: "Git & GitHub Path",
    year: "2025",
    summary: "A free, step-by-step guide to Git and GitHub: 48 topics in 16 phases plus a command cheat sheet, from first commit to internals.",
    stack: ["Next.js", "React", "Tailwind CSS", "GitHub Pages"],
    live: "https://git-github-guide.kevinmenpara.com/",
    short: "Git guide",
    source: "https://github.com/KevinMenpara/git-github-learning",
    problem:
      "Most Git tutorials stop at add, commit and push, and the advanced material is scattered across man pages and blog posts. Learners need one path that goes from the basics to rebasing, bisect, Actions and Git internals.",
    approach: [
      "Wrote 48 topics in 16 phases, each with explanations, diagrams and commands you can copy.",
      "Built it with Next.js as a static site: every topic has its own page, title and previous/next links, so any topic can be linked to and found in search.",
      "Added topic search, one-click copy on every code block, and a searchable command cheat sheet.",
      "Deployed it to GitHub Pages with pinned GitHub Actions workflows that lint and build every change.",
    ],
    outcome: "A complete, free Git and GitHub curriculum anyone can follow from start to finish, or link to one topic at a time.",
  },
  {
    slug: "payme",
    kind: "personal",
    color: "amber",
    title: "PayMe",
    year: "2024",
    summary: "Django sign-up and login with email two-factor verification and PDF receipts, later hardened in a full security review.",
    stack: ["Python", "Django", "ReportLab"],
    image: payme,
    source: "https://github.com/KevinMenpara/PaymentGateway",
    problem:
      "A payment flow needs a trustworthy account layer first: people sign up, prove they own their email, and get a receipt for what they registered. Getting that layer secure matters more than any feature on top of it.",
    approach: [
      "Built sign-up and login in Django with a 6-digit code emailed for every sign-in, and a PDF receipt generated with ReportLab for each registration.",
      "Reviewed it later as a security exercise and fixed what I found: passwords now use Django's salted PBKDF2 hashing instead of reversible encryption, with old accounts upgraded on their next login.",
      "Receipts are stored privately under unguessable names and served only to their owner; one-time codes are stored only as hashes, expire after 5 minutes and allow 5 attempts.",
      "Login no longer reveals which emails are registered, and every fix is covered by automated tests.",
    ],
    outcome:
      "A small account and receipt service with two-factor sign-in, and a documented before-and-after of finding and fixing real security flaws in my own code.",
  },

];

/** Only the projects shown on the site. */
export const projects: Project[] = allProjects.filter((p) => !p.hidden);

/* ───────────────────────── Routes at the end ───────────────────────── */

// The services offered for freelance work.
export const services: Service[] = [
  {
    title: "Backends and APIs",
    body: "Django or Node.js services with a clean API, a sensible database design and tests.",
    stack: ["Django", "Node.js", "PostgreSQL"],
  },
  {
    title: "Measuring AI in your operations",
    body: "Find out whether the AI in your operations is actually working: who owns each step, where work gets stuck, and what changed, measured honestly against the work before it.",
    stack: ["Evaluation", "KPIs", "LLMs"],
  },
  {
    title: "Containers and deployment",
    body: "Docker, CI pipelines and Kubernetes setups that a small team can run.",
    stack: ["Docker", "Kubernetes", "AWS", "Jenkins"],
  },
];

/**
 * Quotes from people you've worked with. The section appears once there is at
 * least one. Example:
 * { quote: "…", name: "Jane Doe", role: "Engineering lead", company: "Improwised Technology" }
 */
export const testimonials: Testimonial[] = [];

/** Add posts here; the notes section appears once there is at least one. */
export const notes: Note[] = [];

export const education = [
  {
    title: "B.Tech in Information & Technology",
    place: "DA-IICT, Gandhinagar",
    when: "2021 – 2025",
    detail: "First class with distinction. Batch representative and event coordinator.",
  },
  { title: "Higher secondary", place: "Lotus High School", when: "2019 – 2021", detail: "First class with distinction." },
];

export const skills = {
  Languages: ["Python", "C/C++", "JavaScript", "SQL"],
  Frameworks: ["Django", "React", "Node.js", "NumPy"],
  Infrastructure: ["Docker", "Kubernetes", "AWS", "EKS", "Jenkins"],
  Data: ["PostgreSQL", "MongoDB"],
};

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

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
