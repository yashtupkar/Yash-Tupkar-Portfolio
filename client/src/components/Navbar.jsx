
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Download, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { socialLinks, personalInfo } from "../data/portfolioData.js";
import { SocialIcon } from "./Visuals.jsx";
import { isSoundMuted, toggleSoundMute } from "../lib/soundManager.js";

// Primary links shown directly in the pill.
const primaryLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

// Put your PDF in the /public folder (public/resume.pdf) so it is served at /resume.pdf.
const RESUME_URL = "/assets/resume/resume.pdf";
const RESUME_FILENAME = "Yash-Tupkar-Resume.pdf";

// Secondary links shown in the mobile panel (empty for now: Contact lives in the main pill).
const moreLinks = [];

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false); // mobile panel
  const [highlight, setHighlight] = useState(null); // { x, y, w, h, visible }
  const [animate, setAnimate] = useState(false);
  const [soundMuted, setSoundMuted] = useState(isSoundMuted);
  const location = useLocation();
  const linksRef = useRef(null);
  const linkRefs = useRef(new Map());
  const measureRef = useRef(() => {});
  const path = location.pathname;

  const handleToggleSound = () => {
    const isMutedNow = toggleSoundMute();
    setSoundMuted(isMutedNow);
  };

  function isActive(label) {
    switch (label) {
      case "Home":
        return path === "/";
      case "About":
        return path === "/about";
      case "Work":
        return (
          path === "/projects" ||
          path.startsWith("/projects/") ||
          path.startsWith("/project/")
        );
      case "Blog":
        return path === "/blog" || path.startsWith("/blog/");
      case "Contact":
        return path === "/contact";
      default:
        return false;
    }
  }

  // Close the mobile panel on route change.
  useEffect(() => {
    setOpen(false);
  }, [path]);

  // Measure the active link relative to the links container.
  measureRef.current = () => {
    const links = linksRef.current;
    const label = primaryLinks.find((item) => isActive(item.label))?.label;
    const el = label ? linkRefs.current.get(label) : null;

    // Hidden (mobile menu closed) or no active tab: keep position, just fade out.
    if (!links || !el || el.offsetWidth === 0) {
      setHighlight((h) => (h && h.visible ? { ...h, visible: false } : h));
      return;
    }

    const next = {
      x: el.offsetLeft,
      y: el.offsetTop,
      w: el.offsetWidth,
      h: el.offsetHeight,
      visible: true,
    };
    setHighlight((h) =>
      h &&
      h.visible &&
      h.x === next.x &&
      h.y === next.y &&
      h.w === next.w &&
      h.h === next.h
        ? h
        : next,
    );
  };

  // Mount / mobile menu toggle: place the pill instantly, then enable animation.
  useLayoutEffect(() => {
    setAnimate(false);
    measureRef.current();
    let id2;
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => setAnimate(true));
    });
    return () => {
      cancelAnimationFrame(id1);
      cancelAnimationFrame(id2);
    };
  }, [open]);

  // Route change: measure with animation on, so the pill glides.
  useLayoutEffect(() => {
    measureRef.current();
  }, [path]);

  // Keep aligned on resize / font load / layout shifts.
  useEffect(() => {
    const remeasure = () => measureRef.current();
    window.addEventListener("resize", remeasure);
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(remeasure)
        : null;
    if (ro && linksRef.current) ro.observe(linksRef.current);
    document.fonts?.ready.then(remeasure);
    return () => {
      window.removeEventListener("resize", remeasure);
      ro?.disconnect();
    };
  }, []);

  function handleClick(event, label) {
    setOpen(false);
    if (label !== "Home") return;
    if (path === "/") {
      event.preventDefault();
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  const itemBase =
    "relative whitespace-nowrap rounded-full px-3.5 py-[7px] text-[.84rem] leading-5 font-medium transition-colors duration-300";
  const isLight = theme === "light";
  const itemState = (active) => {
    if (isLight) {
      return active
        ? "text-ink"
        : "text-muted hover:bg-black/[.05] hover:text-ink";
    }
    return active
      ? "text-ink"
      : "text-muted hover:bg-white/[.06] hover:text-ink";
  };

  const circleBtn =
    "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line2 bg-[var(--nav-bg)] text-muted shadow-nav backdrop-blur-[16px] transition-colors hover:bg-line hover:text-ink";

  return (
    <header className="fixed left-1/2 top-[calc(14px+env(safe-area-inset-top,0px))] z-[90] w-auto max-w-[calc(100%-24px)] -translate-x-1/2">
      <div className="flex items-center justify-center gap-2.5">
        <nav
          aria-label="Main"
          className={`relative flex min-[901px]:flex-row min-[901px]:items-center gap-1 border border-line2 bg-[var(--nav-bg)] shadow-nav backdrop-blur-[16px] [backdrop-filter:saturate(1.4)_blur(16px)] transition-colors z-50 w-[150px] flex-col rounded-full p-1.5 min-[901px]:w-auto min-[901px]:p-1.5`}
        >
          {/* Mobile header row */}
          <div
            className="flex items-center justify-between min-[901px]:hidden px-3 py-1 cursor-pointer select-none"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex items-center">
             YT
            </div>
            <span className="text-[1.1rem] font-semibold tracking-tight text-ink">
              {personalInfo.name.split(" ")[0].toLowerCase()}
            </span>
          </div>

          {/* Links */}
          <div
            ref={linksRef}
            className={`absolute left-1/2 top-[calc(100%+8px)] w-[240px] -translate-x-1/2 flex-col gap-1 rounded-[28px] border border-line2 bg-white dark:bg-zinc-900 p-2 shadow-nav backdrop-blur-[16px] [backdrop-filter:saturate(1.4)_blur(16px)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${open ? "translate-y-0 opacity-100 pointer-events-auto flex scale-100" : "-translate-y-2 opacity-0 pointer-events-none flex scale-95"} min-[901px]:static min-[901px]:w-auto min-[901px]:translate-x-0 min-[901px]:translate-y-0 min-[901px]:scale-100 min-[901px]:flex min-[901px]:flex-row min-[901px]:items-center min-[901px]:gap-1 min-[901px]:rounded-none min-[901px]:border-none min-[901px]:bg-transparent min-[901px]:p-0 min-[901px]:shadow-none min-[901px]:backdrop-blur-none min-[901px]:opacity-100 min-[901px]:pointer-events-auto`}
          >
            {/* Sliding highlight pill (glow bar rides along with it) */}
            {highlight && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 top-0 z-0 rounded-full bg-gradient-to-b ${
                  isLight
                    ? "from-black/[.10] to-black/[.06] shadow-[inset_0_1px_0_rgba(255,255,255,.7),0_1px_2px_rgba(0,0,0,.08)] ring-1 ring-black/[.06]"
                    : "from-white/[.14] to-white/[.06] shadow-[inset_0_1px_0_rgba(255,255,255,.12)]"
                }`}
                style={{
                  width: highlight.w,
                  height: highlight.h,
                  transform: `translate(${highlight.x}px, ${highlight.y}px)`,
                  opacity: highlight.visible ? 1 : 0,
                  transition: animate
                    ? "transform 550ms cubic-bezier(.22,1,.36,1), width 550ms cubic-bezier(.22,1,.36,1), height 550ms cubic-bezier(.22,1,.36,1), opacity 200ms ease"
                    : "none",
                  willChange: "transform, width, height",
                }}
              >
                <span
                  className={`absolute -top-[7px] left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-b-full bg-ink/90 ${
                    isLight
                      ? "shadow-[0_4px_10px_1px_rgba(0,0,0,.22)]"
                      : "shadow-[0_4px_12px_2px_rgba(255,255,255,.3)]"
                  }`}
                />
              </span>
            )}

            {primaryLinks.map((item) => {
              const active = isActive(item.label);
              return (
                <Link
                  key={item.label}
                  ref={(node) => {
                    if (node) linkRefs.current.set(item.label, node);
                    else linkRefs.current.delete(item.label);
                  }}
                  to={item.to}
                  onClick={(e) => handleClick(e, item.label)}
                  aria-current={active ? "page" : undefined}
                  className={`${itemBase} z-[1] ${itemState(active)}`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Mobile-only: secondary links + socials inline */}
            <div className="flex flex-col gap-1 min-[901px]:hidden">
              {moreLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.label) ? "page" : undefined}
                  className={`${itemBase} ${itemState(isActive(item.label))}`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-0.5 px-2 pt-1">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
                  >
                    <SocialIcon icon={social.icon} size={16} />
                  </a>
                ))}
              </div>

              {/* Mobile Volume and Theme Toggle */}
              <div className="mt-1 flex items-center justify-around rounded-2xl border border-line2 bg-black/[0.02] p-1.5 dark:bg-white/[0.02]">
                <button
                  type="button"
                  aria-label={soundMuted ? "Unmute sound effects" : "Mute sound effects"}
                  onClick={handleToggleSound}
                  data-sound="none"
                  className={circleBtn}
                >
                  {soundMuted ? (
                    <VolumeX size={18} aria-hidden="true" className="text-muted/60" />
                  ) : (
                    <Volume2 size={18} aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                  onClick={() => onToggleTheme()}
                  data-sound="toggle"
                  className={circleBtn}
                >
                  {theme === "light" ? (
                    <Moon size={18} aria-hidden="true" />
                  ) : (
                    <Sun size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Resume download CTA */}
            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              onClick={() => setOpen(false)}
              className="group ml-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-indigo-400 to-indigo-600 px-4 py-[7px] text-[.84rem] leading-5 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_4px_16px_-4px_rgba(99,102,241,.7)] ring-1 ring-indigo-300/30 transition-all duration-200 hover:-translate-y-px hover:from-indigo-300 hover:to-indigo-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,.4),0_6px_22px_-4px_rgba(99,102,241,.9)] active:translate-y-0 max-[900px]:ml-0"
            >
              <Download
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
              Resume
            </a>
          </div>
        </nav>

        <div className="hidden min-[901px]:flex items-center gap-1.5">
          <button
            type="button"
            aria-label={soundMuted ? "Unmute sound effects" : "Mute sound effects"}
            title={soundMuted ? "Unmute sound effects" : "Mute sound effects"}
            onClick={handleToggleSound}
            data-sound="none"
            className={circleBtn}
          >
            {soundMuted ? (
              <VolumeX size={18} aria-hidden="true" className="text-muted/60" />
            ) : (
              <Volume2 size={18} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            onClick={() => onToggleTheme()}
            data-sound="toggle"
            className={circleBtn}
          >
            {theme === "light" ? (
              <Moon size={18} aria-hidden="true" />
            ) : (
              <Sun size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}