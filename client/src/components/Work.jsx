import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../data/portfolioData.js";
import TechBadge from "./TechBadge.jsx";
import { ArrowLink, SectionTitle } from "./Visuals.jsx";

function ProjectMock({ project }) {
  if (project.image) {
    return (
      <div
        className="absolute bottom-0 left-1/2 h-[calc(100%-20px)] w-[min(calc(100%-32px),780px)] -translate-x-1/2 overflow-hidden rounded-t-[14px] border border-b-0 border-white/15 bg-[#0A0A0A] shadow-[0_-20px_60px_rgba(0,0,0,.35)] transition-transform duration-500 group-hover:-translate-y-[10px]"
      >
        <div className="flex h-8 items-center gap-2 border-b border-white/10 bg-black/35 px-3 ">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" aria-hidden="true" />
          <span className="ml-2 min-w-0 flex-1 truncate rounded-md border border-white/10 bg-white/[.08] px-2 py-1 font-mono text-[.52rem] text-white/55">
            {project.slug}.app
          </span>
        </div>
        <div className="relative h-[calc(100%-32px)] overflow-hidden">
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            loading="lazy"
          />
      
        </div>
      </div>
    );
  }
  return null;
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
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono text-[.62rem] uppercase tracking-[.14em] text-white/65">
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-px w-8 bg-white/20" aria-hidden="true" />
          <span>{category}</span>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 text-[.58rem] tracking-[.08em] text-white/65">
          2026
        </span>
      </div>
      <h3 className="mb-5 font-serif text-[clamp(2rem,8vw,2.65rem)] leading-[.98] text-white min-[900px]:text-ink">
        <Link
          to={`/project/${project.slug}`}
          className="transition-colors hover:text-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
        >
          {project.name}
        </Link>
      </h3>
      <div className="project-card-frame rounded-[22px] border border-line2 p-1.5">
        <Link
          to={`/project/${project.slug}`}
          aria-label={`Read the ${project.name} case study`}
          className="group/project relative flex flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[linear-gradient(145deg,var(--project-shade)_0%,var(--project-color)_78%,var(--project-color))] shadow-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
          style={{
            "--project-shade": project.shade,
            "--project-color": project.color,
          }}
        >
          <div className="relative flex flex-col px-5 pt-5 sm:px-6 sm:pt-6">
            <p className="relative z-[2] max-w-[42ch] pr-8 text-[clamp(.95rem,3.5vw,1.15rem)] leading-[1.45] text-white/90">
              {project.title}
            </p>
            <span className="absolute right-5 top-5 z-[2] text-white/80 transition-transform group-hover/project:translate-x-1">
              <ArrowRight aria-hidden="true" size={15} />
            </span>
          </div>
          <div className="relative min-h-[250px] w-full flex-1 sm:min-h-[280px]">
            <ProjectMock project={project} activeKey={activeKey} />
          </div>
        </Link>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <TechBadge
            key={tag}
            name={tag}
            iconClassName="h-4 w-4"
            labelClassName="text-[10px]"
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
                className="flex flex-col justify-center border-t border-line py-8 first:border-t-0 min-[900px]:min-h-[calc(var(--project-card-height)+28px)] min-[900px]:py-6"
              >
                {/* Mobile View: Same as the image (GalleryProjectCard style) */}
                <div className="block -mx-2 sm:-mx-4 min-[900px]:hidden">
                  <GalleryProjectCard
                    project={project}
                    index={index}
                    activeKey={activeKey}
                  />
                </div>

                {/* Desktop View Details */}
                <div className="hidden min-[900px]:block">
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
                        iconClassName="h-4 w-4"
                        labelClassName="text-[10px]"
                      />
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2 min-[900px]:mt-5">
                    <Link
                      to={`/project/${project.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-page transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                    >
                      View more
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                    <a
                      href="https://github.com/yashtupkar"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line2 bg-surface2 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                    >
                      <Github size={15} aria-hidden="true" />
                      GitHub
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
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
