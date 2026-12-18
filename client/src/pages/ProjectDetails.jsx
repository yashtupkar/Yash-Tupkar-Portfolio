import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, Copy, Github, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Oneko from "react-cursor-cat";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import TechBadge from "../components/TechBadge.jsx";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import { projects } from "../data/portfolioData.js";
import PageFrame from "../components/PageFrame.jsx";
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, DEFAULT_TITLE, usePageSeo } from "../lib/seo.js";

function SectionHeading({ number, label, title }) {
  return (
    <header className="border-b border-line pb-5 min-[860px]:border-b-0 min-[860px]:pb-0">
      <span className="font-mono text-[.68rem] uppercase tracking-[.16em] text-faint">
        {number} / {label}
      </span>
      <h2 className="mt-3 max-w-[14ch] font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05] text-ink">
        {title}
      </h2>
    </header>
  );
}

function StorySection({ number, label, title, children }) {
  return (
    <section className="grid gap-8 border-t border-line px-6 py-12 sm:px-10 sm:py-16 min-[860px]:grid-cols-[minmax(220px,.72fr)_minmax(0,1.5fr)] min-[860px]:gap-12 min-[860px]:px-12 min-[860px]:py-20">
      <SectionHeading number={number} label={label} title={title} />
      <div className="max-w-[76ch] text-[.96rem] leading-[1.85] text-muted sm:text-[1.02rem]">
        {children}
      </div>
    </section>
  );
}

function ImageCarousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images?.length]);

  const prev = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);

  if (!images || images.length === 0) return null;

  return (
    <div className="relative isolate overflow-hidden rounded-[18px] border border-line2 group w-full bg-black/5 dark:bg-white/5" style={{ minHeight: "260px" }}>
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`Carousel image ${i + 1}`}
          loading="lazy"
          decoding="async"
          className={`block w-full h-auto max-h-[600px] object-contain transition-opacity duration-700 ease-in-out ${i === currentIndex ? "opacity-100 relative z-10" : "opacity-0 absolute inset-0 z-0"}`}
          style={i !== currentIndex ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" } : {}}
        />
      ))}
      {images.length > 1 && (
        <>
          <div className="absolute inset-0 z-20 flex items-center justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <button onClick={prev} aria-label="Previous image" className="grid h-12 w-12 place-items-center rounded-full bg-black/50 text-white/90 backdrop-blur transition-colors hover:bg-black/70 hover:text-white">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} aria-label="Next image" className="grid h-12 w-12 place-items-center rounded-full bg-black/50 text-white/90 backdrop-blur transition-colors hover:bg-black/70 hover:text-white">
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? "w-8 bg-pink" : "w-2 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectDetails() {
  const { project_name: projectSlug } = useParams();
  const [theme, setTheme] = usePortfolioTheme();
  const [copied, setCopied] = useState(false);
  const project = projects.find((item) => item.slug === projectSlug);
  const story = project ? project.caseStudy : null;
  const projectIndex = project ? projects.indexOf(project) : -1;
  const nextProject = projects[(projectIndex + 1) % projects.length];

  usePageSeo({
    title: project ? `${project.name} — Case Study | Yash Tupkar` : DEFAULT_TITLE,
    description: project ? project.description : DEFAULT_DESCRIPTION,
    path: project ? `/project/${project.slug}` : "/projects",
    image: DEFAULT_OG_IMAGE,
    type: "article",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectSlug]);

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (!project || !story) return <Navigate to="/projects" replace />;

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
        activeSection="work"
      />
       <PageFrame>
      <main className="relative z-10 pb-10 pt-24 sm:pt-28">
       

          <header className="border-b border-line px-6 pb-10 pt-4 sm:px-10 sm:pb-14 min-[1000px]:px-12">
            <nav
              aria-label="Breadcrumb"
              className="mb-12 flex flex-wrap items-center gap-2 font-mono text-[.68rem] uppercase tracking-[.1em] text-faint"
            >
              <Link to="/" className="transition-colors hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/projects" className="transition-colors hover:text-ink">
                Projects
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-muted">{project.name}</span>
            </nav>

            <div className="flex flex-col gap-8 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between">
              <div className="max-w-[780px]">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  <span className="font-mono text-[.7rem] uppercase tracking-[.16em] text-muted">
                    {story.label}
                  </span>
                </div>
                <h1 className="font-serif text-[clamp(3.5rem,10vw,8rem)] leading-[.88] text-ink">
                  {project.name}
                  <span style={{ color: project.color }}>.</span>
                </h1>
                <p className="mt-7 max-w-[64ch] text-[1.02rem] leading-[1.8] text-muted sm:text-[1.12rem]">
                  {project.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 flex-wrap">
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-pink px-5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                  >
                    Live Link
                    <ExternalLink
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ) : (
                  <p>In Progress</p>
                )}
                {project.githubLink && <a
                  href={project.githubLink || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-page transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                >
                  GitHub
                  <Github
                    size={16}
                    className="transition-transform group-hover:scale-110"
                  />
                </a>
                }
              </div>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-7 sm:grid-cols-3 min-[1000px]:grid-cols-[.75fr_1fr_1.8fr]">
              <div>
                <dt className="font-mono text-[.63rem] uppercase tracking-[.14em] text-faint">
                  Format
                </dt>
                <dd className="mt-2 text-sm font-medium text-ink">
                  {project.type === "wallet" ? "Mobile app" : "Web experience"}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[.63rem] uppercase tracking-[.14em] text-faint">
                  Focus
                </dt>
                <dd className="mt-2 text-sm font-medium text-ink">
                  Product engineering
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="font-mono text-[.63rem] uppercase tracking-[.14em] text-faint">
                  Built with
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <TechBadge
                      key={tag}
                      name={tag}
                      className="rounded-full border border-line2 bg-surface2 px-2.5 py-1 font-mono text-[.62rem] uppercase text-muted"
                    />
                  ))}
                </dd>
              </div>
            </dl>
          </header>

          <section id="overview" className="px-3 py-3 sm:px-5 sm:py-5">
            <div className="relative isolate min-h-[420px] overflow-hidden rounded-[18px] border border-line2 bg-[#111] sm:min-h-[560px]">
              <img
                src={story.image}
                alt={`${project.name} project atmosphere`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,9,10,.92)_0%,rgba(9,9,10,.66)_48%,rgba(9,9,10,.16)_100%),linear-gradient(0deg,rgba(9,9,10,.5),transparent_50%)]" />
              <div className="relative flex min-h-[420px] flex-col justify-between p-7 sm:min-h-[560px] sm:p-12">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 font-mono text-[.62rem] uppercase tracking-[.12em] text-white/80 backdrop-blur">
                    Selected case study
                  </span>
             
                </div>
                <div className="max-w-[650px]">
                  <p className="font-mono text-[.68rem] uppercase tracking-[.16em] text-white/60">
                    {story.label}
                  </p>
                  <p className="mt-4 font-serif text-[clamp(2rem,5vw,4rem)] leading-[.96] text-white">
                    {project.title.split(" — ")[0]}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <TechBadge
                        key={tag}
                        name={tag}
                        className="rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-xs text-white/80 backdrop-blur"
                      />
                    ))}
                  </div>
                </div>
              </div>
              <span className="absolute bottom-6 right-7 hidden font-mono text-[.62rem] uppercase tracking-[.14em] text-white/55 sm:block">
                {project.name} / Overview
              </span>
            </div>
          </section>

          <StorySection number="01" label="The brief" title="Why I built this">
            <p>{story.why}</p>
            <p className="mt-5">
              The goal was to make the core value feel immediate, then let the
              details add depth for people who wanted to explore further.
            </p>
          </StorySection>

          <div className="mx-3 sm:mx-5">
            <ImageCarousel images={project.carouselImages || [story.detailImage, story.image, project.image]} />
          </div>

          <StorySection number="02" label="The experience" title="How it works">
            <p>{story.how}</p>
            <ul className="mt-7 space-y-4">
              {project.highlights.map((highlight, index) => (
                <li key={highlight} className="flex gap-4 text-ink">
                  <span
                    className="mt-[.6em] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  <span>{highlight}</span>
                  <span className="ml-auto hidden shrink-0 font-mono text-[.65rem] text-faint sm:block">
                    0{index + 1}
                  </span>
                </li>
              ))}
            </ul>
          </StorySection>

          <section className="border-y border-line bg-surface/45 px-6 py-12 sm:px-10 sm:py-16 min-[860px]:px-12 min-[860px]:py-20">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="font-mono text-[.68rem] uppercase tracking-[.16em] text-faint">
                  03 / Decisions
                </span>
                <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.2rem)] leading-tight">
                  Key decisions
                </h2>
              </div>
              <span className="max-w-[30ch] text-sm leading-relaxed text-muted">
                A few choices that shaped the product from the inside out.
              </span>
            </div>
            <div className="grid border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-line">
              {story.decisions.map(([title, detail], index) => (
                <article
                  key={title}
                  className="border-b border-line py-6 sm:border-b-0 sm:px-6 sm:py-7 sm:first:pl-0 sm:last:pr-0"
                >
                  <span
                    className="font-mono text-[.68rem]"
                    style={{ color: project.color }}
                  >
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 max-w-[22ch] text-lg font-medium leading-snug text-ink">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.8] text-muted">
                    {detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <StorySection number="04" label="Takeaways" title="What I learned">
            <p>
              <strong className="font-medium text-ink">{story.lesson}</strong>
            </p>
            <p className="mt-5">
              The most satisfying part was connecting the small implementation
              details to a product experience that feels coherent from the first
              interaction to the last.
            </p>
          </StorySection>

          <section className="border-t border-line px-6 py-10 sm:px-10 sm:py-14 min-[860px]:px-12">
            <div className="grid gap-7 min-[760px]:grid-cols-[1fr_auto] min-[760px]:items-center">
              <div>
                <span className="font-mono text-[.66rem] uppercase tracking-[.16em] text-faint">
                  Up next /{" "}
                  {String(((projectIndex + 1) % projects.length) + 1).padStart(
                    2,
                    "0",
                  )}
                </span>
                <h2 className="mt-3 font-serif text-[clamp(2.2rem,5vw,4.2rem)] leading-none">
                  {nextProject.name}
                  <span style={{ color: nextProject.color }}>.</span>
                </h2>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-muted">
                  {nextProject.description}
                </p>
              </div>
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group inline-flex min-h-12 items-center justify-between gap-5 rounded-full border border-line2 py-1.5 pl-5 pr-1.5 text-sm text-ink transition-colors hover:border-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
              >
                View case study
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-page transition-transform group-hover:-rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </div>
            <Link
              to="/projects"
              className="mt-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft size={15} /> Back to all projects
            </Link>
          </section>
        
        <div
          id="contact"
          className="mx-auto w-[min(100%-24px,1320px)] sm:w-[min(100%-48px,1320px)]"
        >
          <Contact />
        </div>
        </main>
     
        <Footer />
      </PageFrame>
    </div>
  );
}

export default ProjectDetails;
