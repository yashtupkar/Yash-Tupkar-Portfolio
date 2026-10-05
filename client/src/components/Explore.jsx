import {
  ArrowUpRight,
  BriefcaseBusiness,
  Github,
  Mail,
  PanelsTopLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import { githubUsername, projects } from "../data/portfolioData.js";
import { SectionTitle } from "./Visuals.jsx";

const destinations = [
  {
    label: "01 / Projects",
    title: "Selected work",
    description: "Browse product, web, and mobile case studies.",
    href: "/projects",
    icon: PanelsTopLeft,
    accent: "#46ECD5",
    detail: `${String(projects.length).padStart(2, "0")} case studies`,
  },
  {
    label: "02 / Experience",
    title: "My journey",
    description: "Explore roles, open-source work, and the tools behind it.",
    href: "/about",
    icon: BriefcaseBusiness,
    accent: "#FDA5D5",
    detail: "Timeline & toolkit",
  },
  {
    label: "03 / Open source",
    title: "Code & contributions",
    description: "See repositories and live contribution activity on GitHub.",
    href: `https://github.com/${githubUsername}`,
    icon: Github,
    accent: "#FFBB3D",
    detail: `@${githubUsername}`,
    external: true,
  },
  {
    label: "04 / Contact",
    title: "Start a conversation",
    description:
      "Have an idea, a role, or a problem worth solving? Let’s talk.",
    href: "/contact",
    icon: Mail,
    accent: "#FB64B6",
    detail: "Open the contact form",
  },
];

function ExploreCard({ item }) {
  const Icon = item.icon;
  const className =
    "explore-card group relative isolate flex min-h-[220px] min-w-0 flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--card-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--card-accent)] sm:min-h-[240px] sm:p-6";
  const cardContents = (
    <>
      <div className="flex items-center justify-between">
        <span
          className="grid h-11 w-11 place-items-center rounded-lg border border-line2 bg-surface2"
          style={{ color: item.accent }}
        >
          <Icon size={19} aria-hidden="true" />
        </span>
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
        />
      </div>
      <div className="mt-8">
        <span className="font-mono text-[.65rem] uppercase tracking-[.12em] text-faint">
          {item.label}
        </span>
        <h3 className="mt-2 font-serif text-2xl leading-tight text-ink">
          {item.title}
        </h3>
        <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted">
          {item.description}
        </p>
      </div>
      <span className="mt-5 text-xs text-muted">{item.detail}</span>
    </>
  );

  return item.external ? (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className={className}
      style={{ "--card-accent": item.accent }}
    >
      {cardContents}
    </a>
  ) : (
    <Link
      to={item.href}
      className={className}
      style={{ "--card-accent": item.accent }}
    >
      {cardContents}
    </Link>
  );
}

export default function Explore() {
  return (
    <section id="explore" className="py-[clamp(70px,10vw,130px)]">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Explore">
          Find your way{" "}
          <span className="font-serif italic text-transparent bg-accent bg-clip-text">
            around
          </span>
        </SectionTitle>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {destinations.map((item) => (
            <ExploreCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
