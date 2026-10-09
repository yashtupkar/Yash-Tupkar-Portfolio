import { useId } from "react";
import { Icon } from "@iconify/react";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal.jsx";
import WordReveal from "./WordReveal.jsx";

const brandIcons = {
  github: "simple-icons:github",
  instagram: "simple-icons:instagram",
  linkedin: "simple-icons:linkedin",
  x: "simple-icons:x",
};

export function ArrowLink({ children, href = "#", className = "" }) {
  return (
    <a
      className={`group inline-flex items-center gap-2 text-[.95rem] text-ink ${className}`}
      href={href}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  );
}

export function SectionTitle({ eyebrow, children, className = "" }) {
  return (
    <header className={`mb-[clamp(36px,6vw,64px)] text-center ${className}`}>
      <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
        {eyebrow}
      </span>
      <WordReveal as="h2" className="mt-[14px] font-serif text-[clamp(2.4rem,6vw,4.2rem)] font-normal leading-[1.05]">
        {children}
      </WordReveal>
    </header>
  );
}

export function PortraitArt({ hues = [327, 340], label = "", className = "" }) {
  const id = useId().replaceAll(":", "");
  return (
    <svg
      className={className}
      viewBox="0 0 120 160"
      preserveAspectRatio="xMidYMid slice"
      role={label ? "img" : "presentation"}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${hues[0]} 55% 42%)`} />
          <stop offset="1" stopColor={`hsl(${hues[1]} 45% 10%)`} />
        </linearGradient>
        <linearGradient id={`${id}skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2b48f" />
          <stop offset="1" stopColor="#c48f6b" />
        </linearGradient>
      </defs>
      <rect width="120" height="160" fill={`url(#${id}bg)`} />
      <circle cx="95" cy="25" r="34" fill="rgba(255,255,255,.08)" />
      <path d="M6 160c2-34 22-46 54-46s52 12 54 46z" fill="#171717" />
      <path d="m44 112 16 20 16-20" fill="#262626" />
      <rect
        x="50"
        y="94"
        width="20"
        height="24"
        rx="8"
        fill={`url(#${id}skin)`}
      />
      <ellipse cx="60" cy="68" rx="25" ry="30" fill={`url(#${id}skin)`} />
      <path
        d="M34 62c-2-24 14-36 28-36s30 10 26 38c-4-12-10-18-26-18S38 50 34 62z"
        fill="#15111a"
      />
      <circle cx="51" cy="70" r="2.2" fill="#2a1d1a" />
      <circle cx="69" cy="70" r="2.2" fill="#2a1d1a" />
      <path
        d="M53 85q7 5 14 0"
        stroke="#8a5a45"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandMark({ className = "" }) {
  return (
    <span
      className={`grid place-items-center rounded-xl border border-line2 bg-gradient-to-br from-electric to-[#0B2A8A] ${className}`}
      aria-hidden="true"
    >
      <svg
        width="20"
        height="14"
        viewBox="0 0 120 80"
        fill="none"
        stroke="white"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 72 30 10l24 62M16 50h28M70 10v62h20a15 15 0 0 0 0-31H70M70 41h18a15 15 0 0 0 0-31H70" />
      </svg>
    </span>
  );
}

export function SocialIcon({ icon, size = 19 }) {
  const brandIcon = brandIcons[icon];
  return brandIcon ? (
    <Icon
      aria-hidden="true"
      className="text-ink"
      color="currentColor"
      icon={brandIcon}
      width={size}
      height={size}
    />
  ) : null;
}

export function PortraitCard({ hues, className = "" }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <PortraitArt hues={hues} />
    </div>
  );
}
