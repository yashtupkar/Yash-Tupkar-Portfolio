import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../data/portfolioData.js";
import TechBadge from "./TechBadge.jsx";
import { ArrowLink, SectionTitle } from "./Visuals.jsx";

function BrowserFrame({ children, className = "" }) {
  return (
    <div
      className={`absolute bottom-0 left-1/2 h-full w-[min(100%,780px)] -translate-x-1/2 overflow-hidden rounded-t-[14px] border border-b-0 border-white/15 bg-[#0A0A0A] shadow-[0_-20px_60px_rgba(0,0,0,.35)] transition-transform duration-500 group-hover:-translate-y-[10px] ${className}`}
    >
      <div className="flex gap-1.5 border-b border-white/[.06] bg-white/[.04] px-3 py-[9px]">
        <i className="h-2 w-2 rounded-full bg-white/20" />
        <i className="h-2 w-2 rounded-full bg-white/20" />
        <i className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      {children}
    </div>
  );
}

function ProjectMock({ project, activeKey }) {
  if (project.type === "keys") {
    return (
      <BrowserFrame>
        <div className="px-5 py-4 text-center text-white">
          <p className="mx-auto max-w-[520px] py-1 text-left font-mono text-[.78rem] text-white/50">
            the quick brown fox jumps over the lazy dog
            <span className="ml-1 inline-block h-[14px] w-[7px] animate-blink bg-pink align-[-2px]" />
          </p>
          <div className="mx-auto mt-[18px] grid max-w-[520px] grid-cols-14 gap-[5px]">
            {Array.from({ length: 42 }, (_, index) => (
              <span
                key={index}
                className={`aspect-square rounded-[5px] border-b-[3px] border-[#0D0D0F] bg-[#262626] transition-colors ${activeKey === index ? "translate-y-0.5 bg-pink shadow-[0_0_16px_#FB64B6]" : ""} ${index === 34 ? "col-span-2 aspect-auto" : ""}`}
              />
            ))}
          </div>
        </div>
      </BrowserFrame>
    );
  }
  if (project.type === "learn" || project.type === "pitch") {
    const learn = project.type === "learn";
    return (
      <BrowserFrame>
        <div className="px-5 py-6 text-center text-white">
          <h4 className="text-[clamp(1.3rem,3.2vw,2.4rem)] font-medium leading-[1.1]">
            {learn ? (
              <>
                Unlock Your Potential
                <br />
                with In-Demand{" "}
                <span className="font-serif italic text-amber">
                  Coding Skills
                </span>
              </>
            ) : (
              <>
                Where Great
                <br />
                Startups Get
                <br />
                Discovered
              </>
            )}
          </h4>
          <p className="mt-2.5 text-[.78rem] text-white/55">
            {learn
              ? "Learn from real projects with guided paths, live code and community reviews."
              : "Pitch in minutes. Get instant AI feedback. Meet investors."}
          </p>
          <div className="mt-[14px] flex justify-center gap-2">
            <span className="rounded-lg bg-pink px-[14px] py-[7px] text-[.72rem] text-[#0D0D0F]">
              {learn ? "Start learning" : "Submit a pitch"}
            </span>
            <span className="rounded-lg bg-white/10 px-[14px] py-[7px] text-[.72rem]">
              {learn ? "Browse courses" : "Explore startups"}
            </span>
          </div>
        </div>
      </BrowserFrame>
    );
  }
  if (project.type === "wallet") {
    return (
      <div className="flex h-full items-end justify-center gap-[14px]">
        <div className="h-[78%] w-[150px] rounded-t-[24px] border-x-[5px] border-t-[5px] border-[#27272A] bg-gradient-to-b from-[#262626] to-[#0D0D0F] p-3 text-left text-white">
          <small className="text-[.58rem] text-white/60">Wallets</small>
          <MiniRow left="Main" right="$512" />
          <MiniRow left="Savings" right="$2.1k" />
        </div>
        <div className="h-[92%] w-[170px] rounded-t-[24px] border-x-[5px] border-t-[5px] border-[#27272A] bg-gradient-to-b from-[#262626] to-[#0D0D0F] p-3 text-left text-white">
          <small className="text-[.58rem] text-white/60">Total balance</small>
          <div className="text-[1.15rem] font-semibold">$ 883.00</div>
          <div className="mt-3 flex h-[70px] items-end gap-1.5">
            {[40, 70, 55, 90, 60, 80, 50].map((height, index) => (
              <i
                key={index}
                className="flex-1 origin-bottom animate-bar rounded-t bg-pink"
                style={{
                  height: `${height}%`,
                  animationDelay: `${index * 0.18}s`,
                }}
              />
            ))}
          </div>
          <MiniRow left="Income" right="+ $320" color="#46ECD5" />
          <MiniRow left="Expense" right="− $145" color="#FB64B6" />
        </div>
        <div className="h-[78%] w-[150px] rounded-t-[24px] border-x-[5px] border-t-[5px] border-[#27272A] bg-gradient-to-b from-[#262626] to-[#0D0D0F] p-3 text-left text-white">
          <small className="text-[.58rem] text-white/60">Cards</small>
          <MiniRow left="Visa" right="•• 4021" />
        </div>
      </div>
    );
  }
  return (
    <BrowserFrame>
      <div className="grid h-[calc(100%-34px)] grid-cols-2 items-center gap-[14px] p-[22px] text-left text-white">
        <div>
          <h4 className="text-[clamp(1rem,2.2vw,1.6rem)] font-medium">
            Generative AI made for creators
          </h4>
          <p className="mt-2.5 text-[.78rem] text-white/55">
            Draft, design and ship in one canvas.
          </p>
          <div className="mt-3">
            <span className="rounded-lg bg-pink px-[14px] py-[7px] text-[.72rem] text-[#0D0D0F]">
              Try free
            </span>
          </div>
        </div>
        <div className="h-[130px] rounded-xl bg-[radial-gradient(circle_at_30%_30%,#FDA5D5,transparent_50%),radial-gradient(circle_at_70%_70%,#1447E6,transparent_55%),#171717]" />
      </div>
    </BrowserFrame>
  );
}

function MiniRow({ left, right, color }) {
  return (
    <div className="mt-1.5 flex justify-between rounded-lg bg-white/[.07] px-2 py-[7px] text-[.58rem]">
      <span>{left}</span>
      <span style={{ color }}>{right}</span>
    </div>
  );
}

function GalleryProjectCard({ project, index, activeKey }) {
  const category = project.type === "wallet" ? "Mobile app" : "Web app";

  return (
    <article className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3 border-b border-line pb-2 font-mono text-[.62rem] uppercase tracking-[.12em] text-muted">
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>{category}</span>
        </div>
        <span className="shrink-0 rounded-full border border-line2 px-2 py-1 text-[.56rem] tracking-normal">
          {project.tags[0]}
        </span>
      </div>
      <h3 className="mb-3 font-serif text-[1.35rem] leading-tight text-ink">
        <Link
          to={`/project/${project.slug}`}
          className="transition-colors hover:text-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
        >
          {project.name}
        </Link>
      </h3>
      <Link
        to={`/project/${project.slug}`}
        aria-label={`Read the ${project.name} case study`}
        className="group/project relative flex h-[clamp(280px,34vw,360px)] flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[linear-gradient(145deg,var(--project-shade)_0%,var(--project-color)_78%,var(--project-color))] px-4 pt-4 shadow-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink sm:px-5 sm:pt-5"
        style={{
          "--project-shade": project.shade,
          "--project-color": project.color,
        }}
      >
        <p className="relative z-[2] max-w-[42ch] pr-8 text-[.82rem] leading-relaxed text-white/90 sm:text-[.9rem]">
          {project.title}
        </p>
        <span className="absolute right-4 top-4 z-[2] text-white/80 transition-transform group-hover/project:translate-x-1">
          <ArrowRight aria-hidden="true" size={15} />
        </span>
        <div className="relative mt-4 min-h-0 flex-1">
          <ProjectMock project={project} activeKey={activeKey} />
        </div>
      </Link>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <TechBadge
            key={tag}
            name={tag}
            className="rounded-full border border-line2 bg-surface2 px-2.5 py-1 font-mono text-[.58rem] uppercase text-muted"
          />
        ))}
      </div>
    </article>
  );
}

function ProjectGallery({ activeKey }) {
  return (
    <section id="work" className="py-[clamp(70px,10vw,130px)]">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Case studies">
          Curated{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            work
          </span>
        </SectionTitle>
        <div className="flex flex-col gap-12 min-[900px]:hidden">
          {projects.map((project, index) => (
            <GalleryProjectCard
              key={project.name}
              project={project}
              index={index}
              activeKey={activeKey}
            />
          ))}
        </div>
        <div className="hidden grid-cols-2 items-start gap-6 min-[900px]:grid">
          {[0, 1].map((column) => (
            <div
              key={column}
              className={`flex flex-col gap-20 ${column ? "pt-28" : ""}`}
            >
              {projects.map((project, index) =>
                index % 2 === column ? (
                  <GalleryProjectCard
                    key={project.name}
                    project={project}
                    index={index}
                    activeKey={activeKey}
                  />
                ) : null,
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  activeIndex,
  activeKey,
  onSelect,
  compact = false,
}) {
  const [point, setPoint] = useState({ x: "50%", y: "0%" });
  const distance = Math.abs(index - activeIndex);

  const isActive = index === activeIndex;
  return (
    <button
      type="button"
      aria-label={`Open ${project.name} project details`}
      aria-pressed={isActive}
      onClick={onSelect}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPoint({
          x: `${((event.clientX - rect.left) / rect.width) * 100}%`,
          y: `${((event.clientY - rect.top) / rect.height) * 100}%`,
        });
      }}
      className={`project-card-frame group ${compact ? "" : "sticky"} ${isActive ? "project-card-frame--active" : ""} block w-full appearance-none rounded-[28px] border border-line2 p-2 text-left shadow-deep transition-[filter,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink`}
      style={{
        ...(compact
          ? {}
          : {
              top: `calc((100vh - clamp(360px, 48vw, 500px)) / 2 + ${index * 24}px)`,
              zIndex: index + 1,
            }),
        filter: compact || isActive ? "none" : "brightness(.88)",
      }}
    >
      <div
        className={`relative flex ${compact ? "min-h-[calc(clamp(280px,75vw,360px)-16px)] min-[900px]:min-h-[calc(clamp(360px,48vw,500px)-16px)]" : "min-h-[calc(clamp(360px,48vw,500px)-16px)]"} flex-col overflow-hidden rounded-[20px] bg-[linear-gradient(145deg,var(--project-shade)_0%,var(--project-color)_78%,var(--project-color))] px-7 pt-[26px]`}
        style={{
          "--project-shade": project.shade,
          "--project-color": project.color,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
          style={{
            background: `radial-gradient(600px 300px at ${point.x} ${point.y},rgba(255,255,255,.18),transparent 60%)`,
          }}
        />
        <span className="absolute right-6 top-[22px] z-[3] grid h-[38px] w-[38px] place-items-center rounded-full bg-white/20 text-white transition-all group-hover:-rotate-45 group-hover:bg-white/30">
          <ArrowRight size={16} />
        </span>
        <h3 className="relative z-[2] max-w-[34ch] pr-12 text-[clamp(1.05rem,1.8vw,1.35rem)] font-normal text-white">
          {project.title}
        </h3>
        <div className="relative z-[2] mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TechBadge
              key={tag}
              name={tag}
              className="rounded-full border border-white/30 bg-white/15 px-[10px] py-[3px] text-[.72rem] text-white"
            />
          ))}
        </div>
        <div className="relative z-[1] mt-[26px] flex-1">
          <ProjectMock project={project} activeKey={activeKey} />
        </div>
      </div>
    </button>
  );
}

export default function Work({ variant = "showcase" }) {
  const navigate = useNavigate();
  const [activeKey, setActiveKey] = useState(-1);
  const [activeIndex, setActiveIndex] = useState(0);
  const detailRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.projectIndex));
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );

    detailRefs.current.forEach((detail) => {
      if (detail) observer.observe(detail);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const interval = window.setInterval(
      () => setActiveKey(Math.floor(Math.random() * 42)),
      170,
    );
    return () => window.clearInterval(interval);
  }, []);

  if (variant === "gallery") {
    return <ProjectGallery activeKey={activeKey} />;
  }

  return (
    <section id="work" className="py-[clamp(70px,10vw,130px)]">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Case studies">
          Curated{" "}
          <span className="font-serif italic text-transparent bg-accent bg-clip-text">
            work
          </span>
        </SectionTitle>
        <div className="grid grid-cols-1 gap-10 min-[900px]:grid-cols-[minmax(0,1.15fr)_minmax(300px,.85fr)] min-[900px]:gap-[clamp(48px,7vw,110px)] min-[900px]:[--project-card-height:clamp(360px,48vw,500px)]">
          <div className="hidden min-[900px]:block">
            <div className="flex flex-col gap-7">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                  activeIndex={activeIndex}
                  activeKey={activeKey}
                  onSelect={() => navigate(`/project/${project.slug}`)}
                />
              ))}
            </div>
          </div>
          <div className="min-w-0">
            {projects.map((project, index) => (
              <article
                key={project.title}
                ref={(element) => {
                  detailRefs.current[index] = element;
                }}
                data-project-index={index}
                aria-current={activeIndex === index ? "step" : undefined}
                className="flex flex-col justify-center border-t border-line py-12 first:border-t-0 min-[900px]:min-h-[calc(var(--project-card-height)+28px)] min-[900px]:py-10"
              >
                <div className="mb-6 min-[900px]:mb-4 min-[900px]:hidden">
                  <ProjectCard
                    project={project}
                    index={index}
                    activeIndex={activeIndex}
                    activeKey={activeKey}
                    compact
                    onSelect={() => navigate(`/project/${project.slug}`)}
                  />
                </div>
                <div className="mb-4 flex items-center gap-3 text-[.78rem] font-medium uppercase tracking-[.16em] text-muted">
                  <span
                    className="h-[2px] w-7"
                    style={{ backgroundColor: project.color }}
                  />
                  <span>Project {String(index + 1).padStart(2, "0")}</span>
                  <span className="text-faint">/</span>
                  <span>{project.tags[0]}</span>
                </div>
                <h3 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] text-ink min-[900px]:text-[clamp(2rem,3vw,2.6rem)]">
                  {project.name}
                </h3>
                <p className="mt-3 text-[clamp(1rem,1.35vw,1.13rem)] leading-[1.65] text-muted min-[900px]:text-[1rem] min-[900px]:leading-[1.55]">
                  {project.description}
                </p>
                <ul className="mt-5 space-y-2 min-[900px]:mt-4 min-[900px]:space-y-1.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-[.94rem] leading-[1.6] text-ink min-[900px]:text-[.94rem] min-[900px]:leading-[1.5]"
                    >
                      <span
                        className="mt-[.63em] h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.color }}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2 min-[900px]:mt-4">
                  {project.tags.map((tag) => (
                    <TechBadge
                      key={tag}
                      name={tag}
                      className="rounded-full border border-line2 bg-surface2 px-3 py-1.5 font-mono text-[.72rem] uppercase text-muted"
                    />
                  ))}
                </div>
                <div className="relative mt-6 h-px w-full bg-line min-[900px]:mt-4">
                  <span
                    className="absolute inset-y-0 left-0 transition-[width] duration-500"
                    style={{
                      width: activeIndex === index ? "100%" : "0%",
                      backgroundColor: project.color,
                    }}
                  />
                </div>
                <div className="mt-2 flex justify-between font-mono text-[.72rem] text-faint">
                  <span>{project.name}</span>
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3 min-[900px]:mt-4 min-[900px]:gap-2">
                  <Link
                    to={`/project/${project.slug}`}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-pink px-5 text-sm font-medium text-[#0D0D0F] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-[900px]:min-h-10 min-[900px]:px-4 min-[900px]:text-[.88rem]"
                  >
                    View project
                    <ArrowUpRight size={16} />
                  </Link>
                  <button
                    type="button"
                    disabled={!project.githubUrl}
                    title={
                      project.githubUrl
                        ? "Open source code on GitHub"
                        : "Add githubUrl to this project to enable this link"
                    }
                    onClick={() =>
                      project.githubUrl &&
                      window.open(
                        project.githubUrl,
                        "_blank",
                        "noopener,noreferrer",
                      )
                    }
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line2 px-4 text-sm text-ink transition-colors hover:border-pink disabled:cursor-not-allowed disabled:opacity-45 min-[900px]:min-h-10 min-[900px]:text-[.88rem]"
                  >
                    <Github size={15} aria-hidden="true" />
                    GitHub
                  </button>
                  <button
                    type="button"
                    disabled={!project.liveUrl}
                    title={
                      project.liveUrl
                        ? "Open the live project"
                        : "Add liveUrl to this project to enable this link"
                    }
                    onClick={() =>
                      project.liveUrl &&
                      window.open(
                        project.liveUrl,
                        "_blank",
                        "noopener,noreferrer",
                      )
                    }
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line2 px-4 text-sm text-ink transition-colors hover:border-pink disabled:cursor-not-allowed disabled:opacity-45 min-[900px]:min-h-10 min-[900px]:text-[.88rem]"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    Live site
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-[54px] text-center">
          <a
            href="#"
            className="group inline-flex items-center justify-between gap-3 rounded-full border border-line2 bg-surface2 py-1.5 pl-[22px] pr-1.5 text-[.95rem] transition-colors hover:border-pink"
          >
            See more projects
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-page transition-transform group-hover:-rotate-45">
              <ArrowRight size={16} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
