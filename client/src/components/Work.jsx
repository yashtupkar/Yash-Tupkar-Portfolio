import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/portfolioData.js";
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

function ProjectCard({ project, index, activeKey }) {
  const [point, setPoint] = useState({ x: "50%", y: "0%" });
  return (
    <a
      href="#"
      aria-label={project.title}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPoint({
          x: `${((event.clientX - rect.left) / rect.width) * 100}%`,
          y: `${((event.clientY - rect.top) / rect.height) * 100}%`,
        });
      }}
      className="group sticky block rounded-[28px] p-[2px] shadow-deep [transform-style:preserve-3d]"
      style={{
        top: `${96 + index * 22}px`,
        background: `linear-gradient(160deg, ${project.shade}, ${project.color})`,
        zIndex: index + 1,
      }}
    >
      <div
        className="relative flex min-h-[clamp(360px,48vw,500px)] flex-col overflow-hidden rounded-[26px] bg-[linear-gradient(175deg,var(--project-shade)_35%,var(--project-color))] px-7 pt-[26px]"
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
            <span
              key={tag}
              className="rounded-full border border-white/20 bg-black/30 px-[10px] py-[3px] text-[.72rem] text-white"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="relative z-[1] mt-[26px] flex-1">
          <ProjectMock project={project} activeKey={activeKey} />
        </div>
      </div>
    </a>
  );
}

export default function Work() {
  const [activeKey, setActiveKey] = useState(-1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const interval = window.setInterval(
      () => setActiveKey(Math.floor(Math.random() * 42)),
      170,
    );
    return () => window.clearInterval(interval);
  }, []);
  return (
    <section id="work" className="py-[clamp(70px,10vw,130px)]">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Case studies">
          Curated{" "}
          <span className="font-serif italic text-transparent bg-accent bg-clip-text">
            work
          </span>
        </SectionTitle>
        <div className="flex flex-col gap-[30px]">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              activeKey={activeKey}
            />
          ))}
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
