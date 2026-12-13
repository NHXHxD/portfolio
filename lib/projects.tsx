import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import coderecallLogo from "@/coderecall.png";

export type ProjectLink = {
  label: "Website" | "Source" | "Demo";
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  dateRange: string;
  /** Short tech line shown on the home page timeline. */
  subtitle: string;
  /** One or two sentences for the projects page card. */
  summary: string;
  tags: string[];
  /** Detailed points shown when a home page card is expanded. */
  bullets: ReactNode[];
  links: ProjectLink[];
  /** Cover image for the projects page card. Without one, the card shows a gradient cover. */
  image?: StaticImageData;
  /** Small round logo for the home page timeline. */
  logo?: StaticImageData;
  initials: string;
  /** Tailwind gradient classes for the fallback cover and logo. */
  gradient: string;
  /** Featured projects appear on the home page. */
  featured?: boolean;
};

function H({ children }: { children: ReactNode }) {
  return <span className="font-medium text-neutral-800 dark:text-neutral-200">{children}</span>;
}

// Newest first. Add a project here and it appears on /projects.
// Set `featured: true` to also show it on the home page.
export const projects: Project[] = [
  {
    slug: "prime",
    title: "PRIME",
    dateRange: "Sep 2026 – Present",
    subtitle: "Next.js, TypeScript, Three.js, Supabase, PWA",
    summary:
      "A single-player life-simulation web game where you compete with an autonomous ideal version of yourself, with a Three.js home scene, focus timer, and reward shop.",
    tags: ["Next.js", "TypeScript", "Three.js", "Supabase", "PWA"],
    bullets: [
      <>Building a <H>single-player life-simulation web game</H> where users compete with an autonomous ideal version of themselves, rendered in a <H>Three.js</H> home scene with a live timeline, duel score, and focus timer.</>,
      <>Designed a <H>deterministic simulation</H> with offline-first persistence, an idempotent sync outbox, and <H>Supabase</H>-backed profiles, rewards, and schedules, shipped as an installable <H>PWA</H>.</>,
    ],
    links: [],
    initials: "P",
    gradient: "from-violet-500 to-fuchsia-600",
  },
  {
    slug: "speech-to-text-video-player",
    title: "Speech-to-Text Server and Subtitled Video Player",
    dateRange: "Sep 2026 – Nov 2026",
    subtitle: "Java, Spring Boot, Concurrency, OpenAI API",
    summary:
      "A Spring Boot speech-to-text service, extended to burn live subtitles into a Java video player by transcribing audio chunks concurrently.",
    tags: ["Java", "Spring Boot", "Concurrency", "REST API", "OpenAI API"],
    bullets: [
      <>Built a <H>Spring Boot speech-to-text service</H> that records audio in the browser and transcribes it server-side, with admin REST endpoints and <H>thread-safe runtime statistics</H>.</>,
      <>Extended a Java video player to <H>burn live subtitles into playback</H>, cutting audio into chunks and transcribing them concurrently through the same server.</>,
    ],
    links: [],
    initials: "CC",
    gradient: "from-rose-500 to-red-600",
  },
  {
    slug: "coderecall",
    title: "CodeRecall",
    dateRange: "Jan 2026 – Present",
    subtitle: "Next.js, TypeScript, PostgreSQL",
    summary:
      "A full-stack spaced repetition platform for coding problems, using a modified FSRS algorithm and confidence-based grading to schedule reviews.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
    bullets: [
      <>Built a <H>full-stack spaced repetition platform</H> with a <H>modified FSRS algorithm</H> and confidence-based grading to dynamically optimize review intervals.</>,
      <>Designed the review workflow around <H>200+ coding problems</H>, balancing retrieval practice, retention targets, and usability for consistent long-term study.</>,
    ],
    links: [
      { label: "Website", href: "https://coderecall-web.vercel.app/" },
      { label: "Source", href: "https://github.com/NHXHxD/code-recall" },
    ],
    logo: coderecallLogo,
    initials: "CR",
    gradient: "from-emerald-500 to-cyan-600",
    featured: true,
  },
  {
    slug: "cinesphere",
    title: "Cinesphere",
    dateRange: "Mar 2025 – Jun 2025",
    subtitle: "Vue.js, Node.js, Express, REST API",
    summary:
      "A full-stack movie app to search films, build playlists, and rate movies, with Google OAuth, an admin dashboard, and a MySQL repository layer.",
    tags: ["Vue.js", "Node.js", "Express", "MySQL", "OAuth"],
    bullets: [
      <>Architected a <H>production-ready web application</H>, implementing a <H>modular MVC architecture</H> to decouple business logic, API routes, and data access layers.</>,
      <>Designed a <H>scalable relational database schema (MySQL)</H> and a custom <H>Repository Pattern abstraction layer</H>, optimizing complex join queries for real-time aggregation.</>,
    ],
    links: [{ label: "Source", href: "https://github.com/NHXHxD/cinesphere" }],
    initials: "CS",
    gradient: "from-cyan-500 to-blue-600",
    featured: true,
  },
  {
    slug: "task-scheduler",
    title: "Task Scheduler Bot",
    dateRange: "Feb 2025 – Mar 2025",
    subtitle: "Python, Telegram Bot API, SQLite",
    summary:
      "A Telegram personal-assistant bot that manages to-do tasks and sends scheduled reminders in your local time zone.",
    tags: ["Python", "Telegram Bot API", "SQLite"],
    bullets: [
      <>Built a <H>Telegram personal-assistant bot</H> that adds, lists, and deletes to-do tasks through multi-step conversation flows.</>,
      <>Implemented <H>scheduled reminders with a job queue</H> and stored tasks in <H>SQLite</H>, saving times in UTC and converting them to local time zones.</>,
    ],
    links: [{ label: "Source", href: "https://github.com/NHXHxD/task-scheduler" }],
    initials: "TS",
    gradient: "from-sky-500 to-indigo-600",
  },
  {
    slug: "exercise-assist",
    title: "ExerciseAssist",
    dateRange: "Sep 2024 – Oct 2024",
    subtitle: "C++, Object-Oriented Design, Make",
    summary:
      "A command-line learning app that turns study material into multiple-choice, timed, true/false, and fill-in-the-blank exercises, with achievements.",
    tags: ["C++", "OOP", "Make"],
    bullets: [
      <>Built a <H>command-line learning app</H> that turns study material into multiple-choice, timed multiple-choice, true/false, and fill-in-the-blank exercises.</>,
      <>Designed an <H>object-oriented class hierarchy</H> with an abstract Exercise base class and polymorphic exercise types, plus achievements and save/load of user progress.</>,
    ],
    links: [{ label: "Source", href: "https://github.com/NHXHxD/exercise-assist" }],
    initials: "EA",
    gradient: "from-emerald-500 to-teal-600",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
