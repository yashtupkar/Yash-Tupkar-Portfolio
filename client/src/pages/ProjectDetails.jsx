import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, Copy } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Oneko from "react-cursor-cat";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import TechBadge from "../components/TechBadge.jsx";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import { projects } from "../data/portfolioData.js";

const caseStudies = {
  keys: {
    label: "A study in rhythm",
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=2200&q=90",
    detailImage:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1800&q=90",
    why: "Typing tests often reduce the experience to a timer and a number. Keythm makes the keyboard itself part of the feedback loop: sound, pace, and accuracy all belong to the same interaction.",
    how: "Each keystroke is measured as it happens. Audio is prepared once and sliced per key, while the test modes keep the experience useful for a quick warm-up or a longer practice session.",
    decisions: [
      [
        "Audio belongs in the interaction",
        "Per-key mechanical sounds make each press feel intentional without putting audio work on the critical path.",
      ],
      [
        "Useful feedback, not just a score",
        "Live WPM and accuracy give immediate context, while the different test modes let people choose how they want to practice.",
      ],
      [
        "Practice should survive the network",
        "Offline-first storage and an installable PWA keep the core experience close at hand.",
      ],
    ],
    lesson:
      "A tiny interaction can carry a lot of product character. Making sound, measurement, and responsive input feel like one system was the real design challenge.",
  },
  learn: {
    label: "Learning by building",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2200&q=90",
    detailImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=90",
    why: "A useful learning platform needs more than a library of lessons. Learnspace is shaped around the complete journey: finding a path, creating an account, and getting access to paid learning content.",
    how: "The product brings course discovery, authentication, and payment-backed access into one flow. Shared packages keep the frontend and backend-facing pieces aligned as the platform grows.",
    decisions: [
      [
        "One repo, shared foundations",
        "A Turborepo monorepo keeps related apps and packages together while making shared code explicit.",
      ],
      [
        "Access is part of the product",
        "Stripe and Prisma support the real account and course-access workflow instead of leaving checkout as a disconnected demo.",
      ],
      [
        "Content needs a clear path",
        "Guided courses organize learning into a sequence learners can follow and return to.",
      ],
    ],
    lesson:
      "The important work in a learning product happens between the lesson screens. Account state, payment, and content access need to feel like one dependable experience.",
  },
  pitch: {
    label: "From idea to signal",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2200&q=90",
    detailImage:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=90",
    why: "Early founders need useful feedback before a pitch reaches an investor. Pitchly gives them a place to share an idea, get a first pass of AI-assisted guidance, and make that idea discoverable.",
    how: "A founder submits a structured pitch, receives generated feedback, and can present the startup to an investor-facing discovery experience. The product connects each step instead of treating evaluation and discovery as separate tools.",
    decisions: [
      [
        "Start with a guided submission",
        "A clear pitch flow helps founders communicate the idea before asking the model to evaluate it.",
      ],
      [
        "AI should move the work forward",
        "Feedback is positioned as a practical next step for refining a pitch, not a replacement for founder judgment.",
      ],
      [
        "Discovery needs durable data",
        "Postgres provides a structured foundation for the startup information investors browse.",
      ],
    ],
    lesson:
      "AI features work best when they have a specific job in a larger user journey. The value is not the generated response by itself; it is what a founder can do next.",
  },
  wallet: {
    label: "Clarity for everyday money",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=2200&q=90",
    detailImage:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1800&q=90",
    why: "Money can be spread across wallets and services, making a person's overall picture hard to read. Pocket brings balances and spending into one mobile-first place.",
    how: "A consolidated wallet view gives balances a clear home, with income and expenses surfaced as a quick read on financial activity. The interface is designed around small-screen interactions first.",
    decisions: [
      [
        "Put the overview first",
        "A combined balance gives the experience an immediate point of orientation before the user explores individual wallets.",
      ],
      [
        "Make trends legible",
        "Income and expense summaries help turn raw transactions into a more useful snapshot.",
      ],
      [
        "Design for the hand",
        "React Native and Expo support a mobile-first experience built for frequent, short check-ins.",
      ],
    ],
    lesson:
      "Financial interfaces earn trust through calm hierarchy. The most useful information should be easy to scan without making every number compete for attention.",
  },
  saas: {
    label: "A canvas for creative work",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=2200&q=90",
    detailImage:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1800&q=90",
    why: "New tools are easy to ignore when their value is hard to understand. Canvas AI uses a focused landing experience to make the product's promise clear and give curious visitors a direct next step.",
    how: "The page moves from a concise product message into a straightforward signup path. Motion adds texture to the experience while keeping the core message and call to action in focus.",
    decisions: [
      [
        "Lead with the product value",
        "A clear opening message helps visitors understand the offer before they meet supporting details.",
      ],
      [
        "Keep the next step visible",
        "The signup path stays direct so the story has somewhere useful to lead.",
      ],
      [
        "Use motion with purpose",
        "Framer Motion and GSAP bring energy to the page without asking animation to carry the whole experience.",
      ],
    ],
    lesson:
      "For a product landing page, every visual moment has to earn its place. A strong impression matters, but clarity is what turns attention into intent.",
  },
};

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

function ProjectDetails() {
  const { project_name: projectSlug } = useParams();
  const [theme, setTheme] = usePortfolioTheme();
  const [copied, setCopied] = useState(false);
  const project = projects.find((item) => item.slug === projectSlug);
  const story = project ? caseStudies[project.type] : null;
  const projectIndex = project ? projects.indexOf(project) : -1;
  const nextProject = projects[(projectIndex + 1) % projects.length];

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
        activeSection="work"
      />
      <main className="relative z-10 pb-10 pt-24 sm:pt-28">
        <div className="relative mx-auto w-[min(100%-24px,1320px)] border-x-0 border-line2 sm:w-[min(100%-48px,1320px)] sm:border-x">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[10px] -translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[10px] translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
          />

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
              <div className="flex shrink-0 items-center gap-3">
                <a
                  href="#overview"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-page transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                >
                  Explore the project
                  <ArrowDown
                    size={15}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </a>
                <button
                  type="button"
                  onClick={copyUrl}
                  aria-label={
                    copied ? "Project URL copied" : "Copy project URL"
                  }
                  className="grid h-11 w-11 place-items-center rounded-full border border-line2 text-muted transition-colors hover:border-pink hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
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
                className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,9,10,.92)_0%,rgba(9,9,10,.66)_48%,rgba(9,9,10,.16)_100%),linear-gradient(0deg,rgba(9,9,10,.5),transparent_50%)]" />
              <div className="relative flex min-h-[420px] flex-col justify-between p-7 sm:min-h-[560px] sm:p-12">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 font-mono text-[.62rem] uppercase tracking-[.12em] text-white/80 backdrop-blur">
                    Selected case study
                  </span>
                  <span className="font-mono text-xs text-white/60">
                    {String(projectIndex + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="max-w-[650px]">
                  <p className="font-mono text-[.68rem] uppercase tracking-[.16em] text-white/60">
                    {story.label}
                  </p>
                  <p className="mt-4 font-serif text-[clamp(2.4rem,7vw,6rem)] leading-[.96] text-white">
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

          <figure className="relative mx-3 overflow-hidden rounded-[16px] border border-line2 sm:mx-5">
            <img
              src={story.detailImage}
              alt={`${project.name} in context`}
              loading="lazy"
              className="h-[clamp(260px,48vw,600px)] w-full object-cover"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[.62rem] uppercase tracking-[.12em] text-white/75 backdrop-blur sm:bottom-6 sm:left-6">
              {project.name} / In context
            </figcaption>
          </figure>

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
        </div>
        <div
          id="contact"
          className="mx-auto w-[min(100%-24px,1320px)] sm:w-[min(100%-48px,1320px)]"
        >
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProjectDetails;
