import { useEffect, useRef } from "react";
import { BriefcaseBusiness, Github, GraduationCap, MapPin, School } from "lucide-react";
import Oneko from "react-cursor-cat";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import Explore from "../components/Explore.jsx";
import Footer from "../components/Footer.jsx";
import GitHubContributions from "../components/GitHubContributions.jsx";
import Navbar from "../components/Navbar.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { personalInfo, stack, experienceItems, educationItems } from "../data/portfolioData.js";
import { Icon } from "@iconify/react";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import { SectionTitle } from "../components/Visuals.jsx";
import PageFrame from "../components/PageFrame.jsx";
import TechBadge from "@/components/TechBadge.jsx";
import AchievementsSection from "../components/AchievementsSection.jsx";
import { usePageSeo } from "../lib/seo.js";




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

  // Merge experience + education sorted by START year DESC
  // "Jul 2025 — ..." → extract first 4-digit number as start year
  // This gives: Devplex (2025) > GitHub (2024) > BE (2022) > HSC (2020)
  const allItems = [
    ...experienceItems.map((i) => ({ ...i, _type: "experience" })),
    ...educationItems.map((i) => ({ ...i, _type: "education" })),
  ].sort((a, b) => {
    const startYear = (str) => {
      const m = str.match(/\d{4}/);
      return m ? parseInt(m[0]) : 0;
    };
    return startYear(b.period) - startYear(a.period);
  });

  return (
    <section
      id="work"
      className="border-y border-line py-12 sm:py-[clamp(72px,9vw,120px)]"
    >
      <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="My Path">
          Milestones that defined my{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            craft
          </span>
        </SectionTitle>
        <div ref={timelineRef} className="relative mx-auto max-w-[1180px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[16px] z-0 w-[3px] -translate-x-1/2 bg-line2 sm:left-[11px] md:left-[324px]"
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
            className="pointer-events-none absolute left-[16px] top-0 z-[2] will-change-transform sm:left-[11px] md:left-[324px]"
            style={{ transform: "translate3d(-50%, 0, 0)" }}
          >
            <img
              src={personalInfo.profileImage}
              alt=""
              className="h-8 w-8 rounded-full border-2 border-page object-cover shadow-[0_0_18px_var(--glow)] sm:h-10 sm:w-10"
            />
          </div>
          {allItems.map((item, index) => (
            <ScrollReveal
              as="article"
              key={`${item.organization}-${index}`}
              delay={index * 100}
              className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-x-3.5 pb-8 last:pb-0 sm:grid-cols-[24px_minmax(0,1fr)] sm:gap-x-5 sm:pb-12 md:grid-cols-[280px_24px_minmax(0,1fr)] md:gap-x-8"
            >
              {/* ── Left column (desktop) ── */}
              <div className="hidden min-w-0 pt-1.5 md:block">
                <p className="font-mono text-[.68rem] uppercase tracking-[.12em] text-muted">
                  {item.period}
                </p>
                {/* Type badge */}
                {item._type === "education" && (
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-line2 bg-surface px-2.5 py-0.5 font-mono text-[.6rem] uppercase tracking-[.12em] text-muted">
                    <GraduationCap size={10} aria-hidden="true" />
                    Education
                  </span>
                )}
                <div className="mt-5 flex items-center gap-3">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-[#111] ${
                      item._type === "education"
                        ? "bg-gradient-to-br from-electric to-[#0B2A8A] text-white"
                        : "bg-white"
                    }`}
                  >
                    {item._type === "education" ? (
                      <GraduationCap size={22} className="text-white" aria-hidden="true" />
                    ) : item.mark === "github" ? (
                      <Github size={23} aria-hidden="true" />
                    ) : (
                      <span className="font-serif text-2xl font-semibold">{item.mark}</span>
                    )}
                  </span>
                  <h3 className="font-serif text-[1.35rem] leading-tight text-ink">
                    {item.organization}
                  </h3>
                </div>
                <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                  <MapPin size={14} aria-hidden="true" />
                  {item.location}
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  {item._type === "education" ? (
                    <School size={14} aria-hidden="true" />
                  ) : (
                    <BriefcaseBusiness size={14} aria-hidden="true" />
                  )}
                  {item.arrangement}
                </p>
                {item.grade && (
                  <p className="mt-2 font-mono text-[.7rem] text-electric">{item.grade}</p>
                )}
              </div>

              {/* ── Timeline dot ── (mobile: col 1, desktop: col 2 implicit via grid) */}

              {/* ── Right column ── */}
              <div className="col-start-2 min-w-0 border-b border-line pb-6 last:border-0 sm:pb-8 md:col-start-3">
                {/* Mobile header */}
                <div className="mb-3 sm:mb-4 md:hidden">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[.68rem] uppercase tracking-[.12em] text-muted">
                      {item.period}
                    </p>
                    {item._type === "education" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-line2 bg-surface px-2 py-0.5 font-mono text-[.58rem] uppercase tracking-[.1em] text-muted">
                        <GraduationCap size={9} aria-hidden="true" />
                        Education
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                        item._type === "education"
                          ? "bg-gradient-to-br from-electric to-[#0B2A8A] text-white"
                          : "bg-white text-[#111]"
                      }`}
                    >
                      {item._type === "education" ? (
                        <GraduationCap size={20} className="text-white" aria-hidden="true" />
                      ) : item.mark === "github" ? (
                        <Github size={21} aria-hidden="true" />
                      ) : (
                        <span className="font-serif text-xl font-semibold">{item.mark}</span>
                      )}
                    </span>
                    <h3 className="font-serif text-xl leading-tight text-ink">
                      {item.organization}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {item.location} · {item.arrangement}
                  </p>
                  {item.grade && (
                    <p className="mt-1 font-mono text-[.7rem] text-electric">{item.grade}</p>
                  )}
                </div>

                {/* Role / degree title */}
                <h3 className="font-serif text-[1.35rem] leading-tight text-ink sm:text-[1.65rem]">
                  {item.role}
                </h3>

                {/* Grade badge — education only, shown prominently */}
                {item._type === "education" && item.grade && (
                  <div className="mt-3 inline-flex items-center gap-2 rounded-[9px] border border-line2 bg-white px-3 py-1 dark:bg-black/50">
                    <GraduationCap size={12} className="text-muted" aria-hidden="true" />
                    <span className="font-mono text-[.72rem] font-medium text-ink">
                      {item.grade}
                    </span>
                  </div>
                )}

                {/* Bullet points */}
                <ul className="mt-3.5 space-y-2.5 text-[.9rem] sm:mt-5 sm:space-y-4 sm:text-base">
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

                {/* Subjects — education only */}
                {item._type === "education" && item.subjects?.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-2.5 font-mono text-[.63rem] uppercase tracking-[.14em] text-muted">
                      Subjects
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.subjects.map((s) => (
                        <span
                          key={s}
                          className="inline-flex h-8 items-center rounded-[9px] border border-line2 bg-white px-3 font-mono text-[.68rem] font-medium text-ink dark:bg-black/50"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Extra-curricular activities — education only */}
                {item._type === "education" && item.activities?.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-2.5 font-mono text-[.63rem] uppercase tracking-[.14em] text-muted">
                      Activities
                    </p>
                    <ul className="space-y-2">
                      {item.activities.map((act) => (
                        <li key={act.label} className="flex gap-2.5 text-[.86rem] text-muted">
                          <span className="mt-[.55em] h-1 w-1 shrink-0 rounded-full bg-faint" />
                          <span>
                            <strong className="font-medium text-ink">{act.label}:</strong>{" "}
                            {act.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech badges — experience only */}
                {item.technologies && item.technologies.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((technology) => (
                      <TechBadge
                        key={technology}
                        name={technology}
                        iconClassName="h-4 w-4"
                        labelClassName="text-[12px]"
                      />
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StackShowcase() {
  const half = Math.ceil(stack.length / 2);
  const topRow = stack.slice(0, half);
  const bottomRow = stack.slice(half);

  const renderPill = (item, key) => (
    <div
      key={key}
      className="group flex shrink-0 cursor-default items-center gap-2 rounded-full border border-line bg-page/50 px-3.5 py-2 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface hover:shadow-[0_4px_20px_rgba(251,100,182,0.12)] sm:px-4 sm:py-2.5"
    >
      <Icon
        icon={item.icon}
        aria-hidden="true"
        color="currentColor"
        className="h-4 w-4 shrink-0 object-contain text-muted transition-all duration-300 group-hover:scale-110 group-hover:text-ink"
      />
      <span className="whitespace-nowrap text-[.8rem] font-medium text-ink transition-colors duration-300 group-hover:text-accent sm:text-[.85rem]">
        {item.name}
      </span>
    </div>
  );

  return (
    <section className="py-12 sm:py-[clamp(72px,9vw,120px)]">
      <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Arsenal">
          Powering the{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            craft
          </span>
        </SectionTitle>
        <div className="rounded-portfolio">
          {/* Mobile (< 640px): 2-row horizontal marquee instead of a tall vertical stack */}
          <div className="space-y-2.5 sm:hidden">
            {[
              { items: topRow, duration: "36s", reverse: false },
              { items: bottomRow, duration: "40s", reverse: true },
            ].map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
              >
                <div
                  className={`flex w-max gap-2.5 animate-scroll motion-reduce:animate-none ${row.reverse ? "[animation-direction:reverse]" : ""}`}
                  style={{ "--dur": row.duration }}
                >
                  {[...row.items, ...row.items].map((item, idx) =>
                    renderPill(item, `${rowIdx}-${item.name}-${idx}`),
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop (>= 640px): centered wrap */}
          <div className="hidden sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
            {stack.map((item) => renderPill(item, item.name))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  usePageSeo({
    title: "About Yash Tupkar — Experience, Skills & Achievements",
    description:
      "Learn about Yash Tupkar's journey as a Full Stack Engineer, experience at Devplex Technologies, open-source contributions, awards, and core tech stack.",
    path: "/about",
  });
  const [theme, setTheme] = usePortfolioTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen pt-10 md:pt-0 overflow-x-clip bg-page font-sans text-ink antialiased selection:bg-pink selection:text-[#0D0D0F]">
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
      <PageFrame>
        <main className="relative z-10">
          <About />
          <ExperienceTimeline />
          <GitHubContributions />
          <AchievementsSection />
          <StackShowcase />
          <Explore />
          <Contact />
        </main>
        <Footer />
      </PageFrame>
    </div>
  );
}
