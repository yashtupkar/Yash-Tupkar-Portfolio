import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { siGithub, siInstagram, siX } from "simple-icons";

const brandIcons = {
  github: siGithub,
  instagram: siInstagram,
  x: siX,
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
      <h2 className="mt-[14px] text-[clamp(2.4rem,6vw,4.2rem)] font-normal leading-[1.05]">
        {children}
      </h2>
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
  if (icon === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.89 20.452H3.79V9h3.1v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  const brandIcon = brandIcons[icon];
  if (!brandIcon) return null;

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={brandIcon.path} />
    </svg>
  );
}

export function PortraitCard({ hues, className = "" }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <PortraitArt hues={hues} />
    </div>
  );
}
