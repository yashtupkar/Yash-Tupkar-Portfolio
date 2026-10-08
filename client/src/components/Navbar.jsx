// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import { ChevronDown, Download, Menu, Moon, Sun, X } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";
// import { socialLinks, personalInfo } from "../data/portfolioData.js";
// import { SocialIcon } from "./Visuals.jsx";

// // Primary links shown directly in the pill.
// const primaryLinks = [
//   { label: "Home", to: "/" },
//   { label: "About", to: "/about" },
//   { label: "Work", to: "/projects" },
//   { label: "Contact", to: "/contact" },
// ];

// // Put your PDF in the /public folder (public/resume.pdf) so it is served at /resume.pdf.
// const RESUME_URL = "/resume.pdf";
// const RESUME_FILENAME = "Resume.pdf";

// // Secondary links tucked under "More" (empty for now: Contact lives in the main pill).
// const moreLinks = [];

// // `activeSection` is still accepted so existing callers don't break,
// // but it no longer affects which link is highlighted.
// export default function Navbar({ theme, onToggleTheme }) {
//   const [open, setOpen] = useState(false); // mobile panel
//   const [moreOpen, setMoreOpen] = useState(false); // desktop dropdown
//   const [highlightStyle, setHighlightStyle] = useState(null);
//   const location = useLocation();
//   const moreRef = useRef(null);
//   const linksRef = useRef(null);
//   const linkRefs = useRef(new Map());
//   const path = location.pathname;

//   function isActive(label) {
//     switch (label) {
//       case "Home":
//         return path === "/";
//       case "About":
//         return path === "/about";
//       case "Work":
//         return (
//           path === "/projects" ||
//           path.startsWith("/projects/") ||
//           path.startsWith("/project/")
//         );
//       case "Blog":
//         return path === "/blog" || path.startsWith("/blog/");
//       case "Contact":
//         return path === "/contact";
//       default:
//         return false;
//     }
//   }

//   const moreActive = moreLinks.some((l) => isActive(l.label));

//   // Close menus on route change.
//   useEffect(() => {
//     setOpen(false);
//     setMoreOpen(false);
//   }, [path]);

//   useLayoutEffect(() => {
//     const getHighlightStyle = (label) => {
//       const link = linkRefs.current.get(label);
//       const links = linksRef.current;
//       if (!link || !links) return null;

//       const linkRect = link.getBoundingClientRect();
//       const linksRect = links.getBoundingClientRect();
//       return {
//         width: linkRect.width,
//         height: linkRect.height,
//         transform: `translate(${linkRect.left - linksRect.left}px, ${linkRect.top - linksRect.top}px)`,
//       };
//     };

//     const activeLabel = primaryLinks.find((item) => isActive(item.label))?.label;
//     const currentStyle = activeLabel ? getHighlightStyle(activeLabel) : null;
//     const previousLabel = window.sessionStorage.getItem("navbar-active-link");
//     const previousStyle =
//       previousLabel && previousLabel !== activeLabel
//         ? getHighlightStyle(previousLabel)
//         : null;

//     let frame;
//     if (previousStyle && currentStyle) {
//       setHighlightStyle(previousStyle);
//       frame = requestAnimationFrame(() => {
//         setHighlightStyle(currentStyle);
//         window.sessionStorage.removeItem("navbar-active-link");
//       });
//     } else {
//       setHighlightStyle(currentStyle);
//       window.sessionStorage.removeItem("navbar-active-link");
//     }

//     const updateHighlight = () => {
//       const activeLabel = primaryLinks.find((item) => isActive(item.label))?.label;
//       setHighlightStyle(activeLabel ? getHighlightStyle(activeLabel) : null);
//     };

//     window.addEventListener("resize", updateHighlight);
//     return () => {
//       if (frame) cancelAnimationFrame(frame);
//       window.removeEventListener("resize", updateHighlight);
//     };
//   }, [open, path]);

//   // Close the dropdown on outside click / Escape.
//   useEffect(() => {
//     if (!moreOpen) return;
//     const onClick = (e) => {
//       if (moreRef.current && !moreRef.current.contains(e.target))
//         setMoreOpen(false);
//     };
//     const onKey = (e) => e.key === "Escape" && setMoreOpen(false);
//     document.addEventListener("mousedown", onClick);
//     document.addEventListener("keydown", onKey);
//     return () => {
//       document.removeEventListener("mousedown", onClick);
//       document.removeEventListener("keydown", onKey);
//     };
//   }, [moreOpen]);

//   function handleClick(event, label) {
//     setOpen(false);
//     if (!isActive(label)) {
//       window.sessionStorage.setItem("navbar-active-link", label);
//     }
//     if (label !== "Home") return;
//     if (path === "/") {
//       event.preventDefault();
//       document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
//     } else {
//       window.scrollTo({ top: 0, behavior: "instant" });
//     }
//   }

//   const itemBase =
//     "relative whitespace-nowrap rounded-full px-3.5 py-[7px] text-[.84rem] leading-5 font-medium transition-all duration-200";
//   const isLight = theme === "light";
//   const itemState = (active) => {
//     if (isLight) {
//       return active
//         ? "text-ink"
//         : "text-muted hover:bg-black/[.05] hover:text-ink";
//     }
//     return active
//       ? "text-ink"
//       : "text-muted hover:bg-white/[.06] hover:text-ink";
//   };

//   // Small glowing bar on top of the active tab.
//   const ActiveGlow = () => (
//     <span
//       aria-hidden="true"
//       className={`pointer-events-none absolute -top-[7px] left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-b-full bg-ink/90 ${
//         isLight
//           ? "shadow-[0_4px_10px_1px_rgba(0,0,0,.22)]"
//           : "shadow-[0_4px_12px_2px_rgba(255,255,255,.3)]"
//       }`}
//     />
//   );

//   const circleBtn =
//     "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line2 bg-[var(--nav-bg)] text-muted shadow-nav backdrop-blur-[16px] transition-colors hover:bg-line hover:text-ink";

//   return (
//     <header className="fixed left-1/2 top-[calc(14px+env(safe-area-inset-top,0px))] z-[90] w-auto max-w-[calc(100%-24px)] -translate-x-1/2">
//       <div className="flex items-center justify-center gap-2.5">
//         <nav
//           aria-label="Main"
//           className={`relative flex min-[901px]:flex-row min-[901px]:items-center gap-1 border border-line2 bg-[var(--nav-bg)] shadow-nav backdrop-blur-[16px] [backdrop-filter:saturate(1.4)_blur(16px)] transition-all overflow-hidden ${
//             open
//               ? "w-[240px] flex-col items-stretch rounded-[28px] p-2"
//               : "w-[220px] flex-col rounded-full p-1.5"
//           } min-[901px]:w-auto min-[901px]:rounded-full min-[901px]:p-1.5 min-[901px]:overflow-visible`}
//         >
//           {/* Mobile header row */}
//           <div
//             className="flex items-center justify-between min-[901px]:hidden px-3 py-1 cursor-pointer select-none"
//             onClick={() => setOpen((v) => !v)}
//           >
//             <div className="flex items-center">
//               <svg width="22" height="22" viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-ink">
//                 <path d="M12 6L4 26H7.5L12 13.5L14 18H9.5L10.5 21H15.5L17.5 26H21.5L13 6H12Z" />
//                 <path d="M18 6V26H23C27.5 26 29 23 29 19.5C29 17.5 28 16 26.5 15.5C28 15 28.5 13.5 28.5 11.5C28.5 8 26 6 22 6H18ZM21 9.5H22.5C24.5 9.5 25 10.5 25 11.5C25 12.5 24.5 13.5 22.5 13.5H21V9.5ZM21 16.5H23C25 16.5 25.5 17.5 25.5 19.5C25.5 21 24.5 22.5 22.5 22.5H21V16.5Z" />
//               </svg>
//             </div>
//             <span className="text-[1.1rem] font-semibold tracking-tight text-ink">
//               {personalInfo.name.split(" ")[0].toLowerCase()}
//             </span>
//           </div>

//           {/* Links */}
//           <div
//             ref={linksRef}
//             className={`relative ${open ? "flex flex-col gap-1" : "hidden"} min-[901px]:flex min-[901px]:flex-row min-[901px]:items-center min-[901px]:gap-1`}
//           >
//             {highlightStyle && (
//               <span
//                 aria-hidden="true"
//                 className={`pointer-events-none absolute left-0 top-0 z-0 rounded-full bg-gradient-to-b ${
//                   isLight
//                     ? "from-black/[.10] to-black/[.06] shadow-[inset_0_1px_0_rgba(255,255,255,.7),0_1px_2px_rgba(0,0,0,.08)] ring-1 ring-black/[.06]"
//                     : "from-white/[.14] to-white/[.06] shadow-[inset_0_1px_0_rgba(255,255,255,.12)]"
//                 }`}
//                 style={{
//                   ...highlightStyle,
//                   transition:
//                     "transform 700ms cubic-bezier(.22,1,.36,1), width 700ms cubic-bezier(.22,1,.36,1), height 700ms cubic-bezier(.22,1,.36,1)",
//                   willChange: "transform, width, height",
//                 }}
//               />
//             )}
//             {primaryLinks.map((item) => {
//               const active = isActive(item.label);
//               return (
//                 <Link
//                   key={item.label}
//                   ref={(node) => {
//                     if (node) linkRefs.current.set(item.label, node);
//                     else linkRefs.current.delete(item.label);
//                   }}
//                   to={item.to}
//                   onClick={(e) => handleClick(e, item.label)}
//                   aria-current={active ? "page" : undefined}
//                   className={`${itemBase} z-[1] ${itemState(active)}`}
//                 >
//                   {active && <ActiveGlow />}
//                   {item.label}
//                 </Link>
//               );
//             })}

//             {/* More dropdown (desktop)
//             <div ref={moreRef} className="relative hidden min-[901px]:block">
//               <button
//                 type="button"
//                 aria-haspopup="menu"
//                 aria-expanded={moreOpen}
//                 onClick={() => setMoreOpen((v) => !v)}
//                 className={`${itemBase} inline-flex items-center gap-1 ${itemState(moreActive || moreOpen)}`}
//               >
//                 More
//                 <ChevronDown
//                   size={14}
//                   aria-hidden="true"
//                   className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
//                 />
//               </button>
//               {moreOpen && (
//                 <div
//                   role="menu"
//                   className="absolute left-1/2 top-[calc(100%+12px)] min-w-[200px] -translate-x-1/2 rounded-2xl border border-line2 bg-[var(--nav-bg)] p-1.5 shadow-nav backdrop-blur-[16px]"
//                 >

//                   <div className="my-1.5 h-px bg-line2" />
//                   <div className="flex items-center gap-0.5 px-1">
//                     {socialLinks.map((social) => (
//                       <a
//                         key={social.label}
//                         href={social.href}
//                         aria-label={social.label}
//                         title={social.label}
//                         className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
//                       >
//                         <SocialIcon icon={social.icon} size={16} />
//                       </a>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div> */}

//             {/* Mobile-only: secondary links + socials inline */}
//             <div className="flex flex-col gap-1 min-[901px]:hidden">
//               {moreLinks.map((item) => (
//                 <Link
//                   key={item.label}
//                   to={item.to}
//                   onClick={() => setOpen(false)}
//                   aria-current={isActive(item.label) ? "page" : undefined}
//                   className={`${itemBase} ${itemState(isActive(item.label))}`}
//                 >
//                   {item.label}
//                 </Link>
//               ))}
//               <div className="flex items-center gap-0.5 px-2 pt-1">
//                 {socialLinks.map((social) => (
//                   <a
//                     key={social.label}
//                     href={social.href}
//                     aria-label={social.label}
//                     title={social.label}
//                     className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
//                   >
//                     <SocialIcon icon={social.icon} size={16} />
//                   </a>
//                 ))}
//               </div>
//             </div>

//             {/* Resume download CTA */}
//             <a
//               href={RESUME_URL}
//               download={RESUME_FILENAME}
//               onClick={() => setOpen(false)}
//               className="group ml-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-indigo-400 to-indigo-600 px-4 py-[7px] text-[.84rem] leading-5 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_4px_16px_-4px_rgba(99,102,241,.7)] ring-1 ring-indigo-300/30 transition-all duration-200 hover:-translate-y-px hover:from-indigo-300 hover:to-indigo-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,.4),0_6px_22px_-4px_rgba(99,102,241,.9)] active:translate-y-0 max-[900px]:ml-0"
//             >
//               <Download
//                 size={14}
//                 aria-hidden="true"
//                 className="transition-transform duration-200 group-hover:translate-y-0.5"
//               />
//               Resume
//             </a>
//           </div>
//         </nav>

//         <button
//           type="button"
//           aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
//           onClick={() => onToggleTheme()}
//           className={circleBtn}
//         >
//           {theme === "light" ? (
//             <Moon size={18} aria-hidden="true" />
//           ) : (
//             <Sun size={18} aria-hidden="true" />
//           )}
//         </button>
//       </div>
//     </header>
//   );
// }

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
const RESUME_URL = "/resume.pdf";
const RESUME_FILENAME = "Resume.pdf";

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
          className={`relative flex min-[901px]:flex-row min-[901px]:items-center gap-1 border border-line2 bg-[var(--nav-bg)] shadow-nav backdrop-blur-[16px] [backdrop-filter:saturate(1.4)_blur(16px)] transition-all overflow-hidden ${
            open
              ? "w-[240px] flex-col items-stretch rounded-[28px] p-2"
              : "w-[220px] flex-col rounded-full p-1.5"
          } min-[901px]:w-auto min-[901px]:rounded-full min-[901px]:p-1.5 min-[901px]:overflow-visible`}
        >
          {/* Mobile header row */}
          <div
            className="flex items-center justify-between min-[901px]:hidden px-3 py-1 cursor-pointer select-none"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex items-center">
              <svg
                width="22"
                height="22"
                viewBox="0 0 32 32"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="text-ink"
              >
                <path d="M12 6L4 26H7.5L12 13.5L14 18H9.5L10.5 21H15.5L17.5 26H21.5L13 6H12Z" />
                <path d="M18 6V26H23C27.5 26 29 23 29 19.5C29 17.5 28 16 26.5 15.5C28 15 28.5 13.5 28.5 11.5C28.5 8 26 6 22 6H18ZM21 9.5H22.5C24.5 9.5 25 10.5 25 11.5C25 12.5 24.5 13.5 22.5 13.5H21V9.5ZM21 16.5H23C25 16.5 25.5 17.5 25.5 19.5C25.5 21 24.5 22.5 22.5 22.5H21V16.5Z" />
              </svg>
            </div>
            <span className="text-[1.1rem] font-semibold tracking-tight text-ink">
              {personalInfo.name.split(" ")[0].toLowerCase()}
            </span>
          </div>

          {/* Links */}
          <div
            ref={linksRef}
            className={`relative ${open ? "flex flex-col gap-1" : "hidden"} min-[901px]:flex min-[901px]:flex-row min-[901px]:items-center min-[901px]:gap-1`}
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

        <div className="flex items-center gap-1.5">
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