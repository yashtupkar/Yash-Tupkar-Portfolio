import { useEffect, useRef } from "react";
import { BriefcaseBusiness, Github, MapPin } from "lucide-react";
import Oneko from "react-cursor-cat";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import Explore from "../components/Explore.jsx";
import Footer from "../components/Footer.jsx";
import GitHubContributions from "../components/GitHubContributions.jsx";
import Navbar from "../components/Navbar.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { personalInfo, stack } from "../data/portfolioData.js";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import { SectionTitle } from "../components/Visuals.jsx";

const experienceItems = [
  {
    period: "Jan 2025 — Present",
    organization: "Roboto Studio",
    role: "Frontend Engineer",
    location: "London Area, United Kingdom",
    arrangement: "Full-time · Remote",
    mark: "R",
    points: [
      {
        title: "Architected headless systems",
        detail:
          "Designed reusable Sanity and Contentful page-builder blocks and data models. Optimized GROQ queries, improving content delivery speed by 25% across 7+ production sites.",
      },
      {
        title: "AI-native development and AEO",
        detail:
          "Accelerated delivery with agentic tools including Claude Code and MCP. Implemented Next.js SSG/ISR with a focus on answer engine optimization and SEO, boosting user engagement by 25%.",
      },
      {
        title: "Scalable infrastructure",
        detail:
          "Managed multi-repository environments with Turborepo and TypeScript. Established type-safe standards and CLI automation to reduce production defects by 15%.",
      },
      {
        title: "Accessibility and engineering standards",
        detail:
          "Shipped WCAG 2.1 AA interfaces for UK and US clients while maintaining 99% compliance across accessibility reviews.",
      },
    ],
    technologies: [
      "Next.js",
      "Sanity CMS",
      "TypeScript",
      "Model Context Protocol",
      "Data Modeling",
      "Agentic Workflows",
      "Contentful CMS",
      "TanStack Query",
      "Monorepos and Turborepo",
      "Tailwind CSS",
      "SSG and ISR",
      "Answer Engine Optimization",
      "SEO",
      "WCAG 2.1",
      "Agile",
    ],
  },
  {
    period: "Nov 2024 — Present",
    organization: "GitHub",
    role: "Open Source Developer",
    location: "Self-employed",
    arrangement: "Remote",
    mark: "github",
    points: [
      {
        title: "Open-source infrastructure",
        detail:
          "Develop and maintain repositories focused on modern web infrastructure and developer productivity, with 70+ stars across flagship projects.",
      },
      {
        title: "Reusable React tooling",
        detail:
          "Built UI components and technical documentation for the React ecosystem, improving accessibility and developer experience for downstream users.",
      },
      {
        title: "Engineering with the community",
        detail:
          "Collaborate with maintainers on typed APIs, rendering patterns, documentation, and performance-focused architecture.",
      },
    ],
    technologies: [
      "Open Source",
      "React",
      "TypeScript",
      "Accessibility",
      "Documentation",
      "Web Infrastructure",
    ],
  },
];

function ExperienceTimeline() {
  const timelineRef = useRef(null);
  const progressFillRef = useRef(null);
  const avatarRef = useRef(null);

  useEffect(() => {
    let animationFrame = 0;

    function updateProgress() {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        const timeline = timelineRef.current;
        if (!timeline) return;

        const bounds = timeline.getBoundingClientRect();
        const centerY = window.innerHeight * 0.5;
        const avatarOffset = Math.max(0, Math.min(bounds.height, centerY - bounds.top));
        const progress = avatarOffset / bounds.height;
        
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleY(${progress})`;
        }
        if (avatarRef.current) {
          avatarRef.current.style.transform = `translate3d(-50%, ${avatarOffset}px, 0)`;
        }
        animationFrame = 0;
      });
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section
      id="work"
      className="border-y border-line py-[clamp(72px,9vw,120px)]"
    >
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="The experience">
          Experience that brings{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            ideas to life
          </span>
        </SectionTitle>
        <div ref={timelineRef} className="relative mx-auto max-w-[1180px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[11px] z-0 w-[3px] -translate-x-1/2 bg-line2 md:left-[324px]"
          >
            <span
              ref={progressFillRef}
              className="absolute inset-x-0 top-0 block h-full origin-top bg-accent will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />
          </div>
          <div
            ref={avatarRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[11px] top-0 z-[2] will-change-transform md:left-[324px]"
            style={{ transform: "translate3d(-50%, 0, 0)" }}
          >
            <img
              src={personalInfo.profileImage}
              alt=""
              className="h-10 w-10 rounded-full border-2 border-page object-cover shadow-[0_0_18px_var(--glow)]"
            />
          </div>
          {experienceItems.map((item, index) => (
            <ScrollReveal
              as="article"
              key={item.organization}
              delay={index * 100}
              className="relative grid grid-cols-[24px_minmax(0,1fr)] gap-x-5 pb-12 last:pb-0 md:grid-cols-[280px_24px_minmax(0,1fr)] md:gap-x-8"
            >
              <div className="hidden min-w-0 pt-1.5 md:block">
                <p className="font-mono text-[.68rem] uppercase tracking-[.12em] text-muted">
                  {item.period}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-[#111]">
                    {item.mark === "github" ? (
                      <Github size={23} aria-hidden="true" />
                    ) : (
                      <span className="font-serif text-2xl font-semibold">
                        R
                      </span>
                    )}
                  </span>
                  <h3 className="font-serif text-[1.35rem] leading-tight text-ink">
                    {item.organization}
                  </h3>
                </div>
                <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                  {item.organization === "Roboto Studio" ? (
                    <MapPin size={14} aria-hidden="true" />
                  ) : (
                    <Github size={14} aria-hidden="true" />
                  )}
                  {item.location}
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <BriefcaseBusiness size={14} aria-hidden="true" />
                  {item.arrangement}
                </p>
              </div>
              <div className="col-start-2 min-w-0 border-b border-line pb-8 last:border-0 md:col-start-3">
                <div className="mb-4 md:hidden">
                  <p className="font-mono text-[.68rem] uppercase tracking-[.12em] text-muted">
                    {item.period}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-[#111]">
                      {item.mark === "github" ? (
                        <Github size={21} aria-hidden="true" />
                      ) : (
                        <span className="font-serif text-xl font-semibold">
                          R
                        </span>
                      )}
                    </span>
                    <h3 className="font-serif text-xl leading-tight text-ink">
                      {item.organization}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {item.location} · {item.arrangement}
                  </p>
                </div>
                <h3 className="font-serif text-[1.65rem] leading-tight text-ink">
                  {item.role}
                </h3>
                <ul className="mt-5 space-y-4">
                  {item.points.map((point) => (
                    <li
                      key={point.title}
                      className="flex gap-3 text-[.94rem] leading-[1.65] text-muted"
                    >
                      <span className="mt-[.68em] h-1.5 w-1.5 shrink-0 rounded-full bg-faint" />
                      <span>
                        <strong className="font-medium text-ink">
                          {point.title}:
                        </strong>{" "}
                        {point.detail}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-[.63rem] uppercase leading-relaxed text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StackShowcase() {
  return (
    <section className="py-[clamp(72px,9vw,120px)]">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Code & toolkit">
          The stack behind{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            the work
          </span>
        </SectionTitle>
        <div className="rounded-portfolio border border-line bg-surface p-5 sm:p-8">
          <p className="mb-6 max-w-[58ch] text-sm leading-relaxed text-muted">
            A practical toolkit for building polished interfaces, dependable
            products, and the systems behind them.
          </p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {stack.map((item) => (
              <li
                key={item.name}
                className="flex min-h-12 items-center gap-2.5 rounded-lg border border-line px-3 py-2 text-sm text-ink"
              >
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span className="min-w-0 truncate">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const [theme, setTheme] = usePortfolioTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-page font-sans text-ink antialiased selection:bg-pink selection:text-[#0D0D0F]">
      <Oneko />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-70 [background-image:radial-gradient(1000px_520px_at_50%_-8%,rgba(251,100,182,.12),transparent_70%),linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:auto,72px_72px,72px_72px] [mask-image:radial-gradient(ellipse_at_50%_20%,#000_20%,transparent_75%)]"
      />
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) => (current === "light" ? "dark" : "light"))
        }
        activeSection="about"
      />
      <div className="relative mx-auto w-[min(100%-24px,1320px)] border-x-0 border-line2 sm:w-[min(100%-48px,1320px)] sm:border-x">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[10px] -translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[10px] translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
        />
        <main className="relative z-10">
          <About />
          <ExperienceTimeline />
          <GitHubContributions />
          <StackShowcase />
          <Explore />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
