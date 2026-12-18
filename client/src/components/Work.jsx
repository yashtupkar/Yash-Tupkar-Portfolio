import { useEffect, useRef, useState, Fragment } from "react";
import { ArrowRight, ArrowUpRight, ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../data/portfolioData.js";
import TechBadge from "./TechBadge.jsx";
import { ArrowLink, SectionTitle } from "./Visuals.jsx";

function ProjectCarousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images?.length]);

  const prev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="relative h-full w-full group/carousel">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`Project preview ${i + 1}`}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ease-in-out ${i === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        />
      ))}
      {images.length > 1 && (
        <>
          <div className="absolute inset-0 z-20 flex items-center justify-between p-2 opacity-0 transition-opacity duration-300 group-hover/carousel:opacity-100">
            <button onClick={prev} aria-label="Previous image" className="grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white/90 backdrop-blur transition-colors hover:bg-black/70 hover:text-white">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} aria-label="Next image" className="grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white/90 backdrop-blur transition-colors hover:bg-black/70 hover:text-white">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIndex(i);
                }}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? "w-6 bg-pink" : "w-1.5 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectMock({ project }) {
  const image = (project.carouselImages && project.carouselImages[0]) || project.image;
  if (!image) return null;
  return (
    <div className="h-full w-full overflow-hidden rounded-t-[10px] border-2 border-b-0 border-white/70 shadow-[0_-8px_48px_6px_rgba(0,0,0,.55),0_30px_60px_-10px_rgba(0,0,0,.7)] ring-1 ring-white/10 sm:rounded-t-[14px]">
      <img
        src={image}
        alt={`${project.name} preview`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    </div>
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
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[.6rem] uppercase tracking-[.14em] text-muted sm:mb-4 sm:gap-3 sm:pb-3 sm:text-[.62rem]">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-px w-6 bg-line2 sm:w-8" aria-hidden="true" />
          <span className="truncate">{category}</span>
        </div>
        <span className="shrink-0 rounded-full border border-line2 bg-surface2 px-2.5 py-1 text-[.56rem] tracking-[.08em] text-muted sm:px-3 sm:py-1.5 sm:text-[.58rem]">
          {project.year || "2024"}
        </span>
      </div>
      <h3 className="mb-4 font-serif text-[clamp(1.6rem,7vw,2.65rem)] leading-[1.02] text-ink sm:mb-5">
        <Link
          to={`/project/${project.slug}`}
          className="transition-colors hover:text-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
        >
          {project.name}
        </Link>
      </h3>
      <div className="project-card-frame rounded-xl border border-line2 p-1 sm:rounded-[22px] sm:p-1.5">
        <Link
          to={`/project/${project.slug}`}
          aria-label={`Read the ${project.name} case study`}
          className="group/project relative flex flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[linear-gradient(145deg,var(--project-shade)_0%,var(--project-color)_78%,var(--project-color))] shadow-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink sm:rounded-[18px]"
          style={{
            "--project-shade": project.shade,
            "--project-color": project.color,
          }}
        >
          <div className="relative flex flex-col px-3.5 pt-3.5 sm:px-6 sm:pt-6">
            <p className="relative z-[2] max-w-[42ch] pr-7 text-[clamp(.88rem,3.6vw,1.15rem)] leading-[1.45] text-white/90 sm:pr-8">
              {project.title}
            </p>
            <span className="absolute right-3.5 top-3.5 z-[2] text-white/80 transition-transform group-hover/project:translate-x-1 sm:right-5 sm:top-5">
              <ArrowRight aria-hidden="true" size={15} />
            </span>
            <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden sm:mt-6">
              <ProjectMock project={project} activeKey={activeKey} />
            </div>
          </div>
        </Link>
      </div>
      <div className="mt-3.5 flex flex-wrap gap-1.5 overflow-hidden sm:mt-4 sm:gap-2">
        {project.tags.slice(0, 8).map((tag) => (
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

function MobileHomeProjectCard({ project, index }) {
  const category = project.type === "wallet" ? "Mobile app" : "Web app";
  const image = (project.carouselImages && project.carouselImages[0]) || project.image;

  return (
    <article className="min-w-0">
      {image && (
        <Link
          to={`/project/${project.slug}`}
          aria-label={`Read the ${project.name} case study`}
          className="group/project relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-line2 bg-surface shadow-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink sm:rounded-2xl"
        >
          <img
            src={image}
            alt={`${project.name} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/project:scale-[1.02]"
          />
          <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-transform group-hover/project:-rotate-45">
            <ArrowRight aria-hidden="true" size={14} />
          </span>
        </Link>
      )}

      <div className="mt-3">
        <div className="flex items-center justify-between gap-2 font-mono text-[.58rem] uppercase tracking-[.12em] text-muted">
          <span className="truncate">
            {String(index + 1).padStart(2, "0")} · {category}
          </span>
          <span className="shrink-0 text-faint">{project.year || "2024"}</span>
        </div>

        <h3 className="mt-1 font-serif text-[clamp(1.4rem,6vw,1.9rem)] leading-[1.08] text-ink">
          <Link
            to={`/project/${project.slug}`}
            className="transition-colors hover:text-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-[.88rem] leading-[1.48] text-muted line-clamp-2">
          {project.title}
        </p>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 6).map((tag) => (
            <TechBadge
              key={tag}
              name={tag}
              iconClassName="h-3.5 w-3.5"
              labelClassName="text-[10px]"
            />
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectGallery({ activeKey }) {
  return (
    <section id="work" className="py-12 sm:py-[clamp(56px,10vw,130px)]">
      <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Masterpieces">
          Projects I'm deeply{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            proud of
          </span>
        </SectionTitle>
        <div className="flex flex-col divide-y divide-line min-[900px]:hidden">
          {projects.map((project, index) => (
            <div key={project.name} className="py-5 first:pt-0 last:pb-0">
              <MobileHomeProjectCard project={project} index={index} />
            </div>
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
        className={`relative flex ${compact ? "min-h-[calc(clamp(280px,75vw,360px)-16px)] min-[900px]:min-h-[calc(clamp(360px,48vw,500px)-16px)]" : "min-h-[calc(clamp(360px,48vw,500px)-16px)]"} flex-col overflow-hidden rounded-[20px] bg-[linear-gradient(145deg,var(--project-shade)_0%,var(--project-color)_78%,var(--project-color))] px-6 pt-6`}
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
        <h3 className="relative z-[2] mb-4 max-w-[34ch] pr-12 text-[clamp(1.05rem,1.8vw,1.35rem)] leading-[1.45] text-white/90">
          {project.title}
        </h3>

        <div className="relative z-[1]  flex-1">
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
      500  // Reduced from 170ms to 500ms for better performance
    );
    return () => window.clearInterval(interval);
  }, []);

  if (variant === "gallery") {
    return <ProjectGallery activeKey={activeKey} />;
  }

  return (
    <section id="work" className="py-12 sm:py-[clamp(56px,10vw,130px)]">
      <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Masterpieces">
          Projects I'm deeply{" "}
          <span className="font-serif italic text-transparent bg-accent bg-clip-text">
            proud of
          </span>
        </SectionTitle>
        <div className="grid grid-cols-1 gap-2 sm:gap-6 min-[900px]:grid-cols-[minmax(0,1.3fr)_minmax(280px,.75fr)] min-[900px]:gap-[clamp(44px,6vw,90px)] min-[900px]:[--project-card-height:clamp(360px,48vw,500px)]">
          {projects.map((project, index) => (
            <Fragment key={project.title}>
              {/* Desktop Spacer to ensure row height fits card */}
              <div
                className="hidden min-[900px]:block min-[900px]:[grid-column:1]"
                style={{ gridRow: index + 1 }}
              >
                <div className="h-[var(--project-card-height)]" />
              </div>

              {/* Desktop Sticky Wrapper */}
              <div
                className="hidden min-[900px]:block pointer-events-none min-[900px]:[grid-column:1]"
                style={{ gridRow: `${index + 1} / span ${projects.length - index}` }}
              >
                <div className="pointer-events-auto h-full">
                  <ProjectCard
                    project={project}
                    index={index}
                    activeIndex={activeIndex}
                    activeKey={activeKey}
                    onSelect={() => navigate(`/project/${project.slug}`)}
                  />
                </div>
              </div>

              {/* Article (Mobile + Desktop) */}
              <article
                ref={(element) => {
                  detailRefs.current[index] = element;
                }}
                data-project-index={index}
                aria-current={activeIndex === index ? "step" : undefined}
                className="flex flex-col justify-center border-t border-line py-4 first:border-t-0 first:pt-0 sm:py-6 min-[900px]:min-h-[calc(var(--project-card-height)+28px)] min-[900px]:py-6 min-[900px]:[grid-column:2]"
                style={{ gridRow: index + 1 }}
              >
                {/* Mobile View: Image card with text below */}
                <div className="block min-[900px]:hidden">
                  <MobileHomeProjectCard project={project} index={index} />
                </div>

                {/* Desktop View Details */}
                <div className="hidden min-[900px]:block">
                  <div className="mb-4 flex items-center gap-3 text-[.78rem] font-medium uppercase tracking-[.16em] text-muted">
                    <span
                      className="h-[2px] w-7"
                      style={{ backgroundColor: project.color }}
                    />
                    <span>Project {String(index + 1).padStart(2, "0")}</span>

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
                    {project.tags.slice(0, 8).map((tag) => (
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
            </Fragment>
          ))}
        </div>
        <div className="mt-8 text-center sm:mt-[54px]">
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
