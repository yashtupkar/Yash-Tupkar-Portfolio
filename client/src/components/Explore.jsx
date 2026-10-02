import { ArrowRight } from "lucide-react";
import { tools } from "../data/portfolioData.js";
import { SectionTitle, PortraitArt } from "./Visuals.jsx";

function GuestbookArt() {
  return (
    <svg width="170" height="130" viewBox="0 0 170 130" aria-hidden="true">
      <defs>
        <linearGradient id="guestbook-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDA5D5" />
          <stop offset="1" stopColor="#FB64B6" />
        </linearGradient>
      </defs>
      <g transform="rotate(10 85 65)">
        <rect
          x="25"
          y="10"
          width="110"
          height="100"
          rx="14"
          fill="url(#guestbook-gradient)"
          stroke="rgba(255,255,255,.3)"
        />
        <rect
          x="40"
          y="30"
          width="60"
          height="6"
          rx="3"
          fill="rgba(255,255,255,.7)"
        />
        <rect
          x="40"
          y="46"
          width="80"
          height="5"
          rx="2.5"
          fill="rgba(255,255,255,.35)"
        />
        <rect
          x="40"
          y="58"
          width="70"
          height="5"
          rx="2.5"
          fill="rgba(255,255,255,.35)"
        />
      </g>
    </svg>
  );
}

function ToolArt() {
  const x = [10, 100, 50, 140];
  const y = [10, 0, 70, 60];
  return (
    <div className="relative h-[140px] w-[200px]">
      {tools.slice(0, 4).map((tool, index) => (
        <span
          key={tool[0]}
          className="absolute grid h-14 w-14 place-items-center rounded-2xl text-base font-semibold shadow-[0_12px_30px_rgba(0,0,0,.35)] animate-bob"
          style={{
            left: x[index],
            top: y[index],
            backgroundColor: tool[1],
            color: tool[2],
            "--d": `${4 + index * 0.5}s`,
            "--dl": `${-index}s`,
          }}
        >
          {tool[0]}
        </span>
      ))}
    </div>
  );
}

function ExploreCard({
  href,
  label,
  title,
  children,
  centered = false,
  artClass = "",
}) {
  return (
    <a
      href={href}
      className={`relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-portfolio border border-line bg-surface p-[26px] transition-[transform,border-color] duration-300 hover:-translate-y-[5px] hover:border-pink ${centered ? "items-center text-center" : ""}`}
    >
      {children && (
        <div
          aria-hidden="true"
          className={`absolute right-[-20px] top-5 opacity-90 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-[1.08] ${artClass}`}
        >
          {children}
        </div>
      )}
      {centered && (
        <div className="mb-4 h-[130px] w-[130px] overflow-hidden rounded-full border-2 border-line2">
          <PortraitArt hues={[327, 340]} />
        </div>
      )}
      {!centered && <span />}
      <div className="relative z-[1]">
        <span className="font-mono text-[.68rem] uppercase tracking-[.14em] text-faint">
          {label}
        </span>
        <h3 className="mt-1.5 text-[1.15rem] font-medium">{title}</h3>
      </div>
    </a>
  );
}

export default function Explore() {
  return (
    <section id="explore" className="py-[clamp(70px,10vw,130px)]">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="My site">
          Explore, experiment{" "}
          <span className="font-serif italic text-transparent bg-accent bg-clip-text">
            &amp; say hello
          </span>
        </SectionTitle>
        <div className="grid grid-cols-1 gap-4 min-[901px]:grid-cols-3">
          <ExploreCard
            href="#"
            label="Uses"
            title="Check out my favorite tools"
          >
            <ToolArt />
          </ExploreCard>
          <ExploreCard
            href="#about"
            label="Behind the code"
            title="Journey, skills & experience"
            centered
          />
          <ExploreCard
            href="#contact"
            label="Guestbook"
            title="Let me know you were here"
          >
            <GuestbookArt />
          </ExploreCard>
        </div>
      </div>
    </section>
  );
}
