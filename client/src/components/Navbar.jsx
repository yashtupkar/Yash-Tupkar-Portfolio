// import { useState } from "react";
// import { Menu, Moon, Sun, X } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";
// import { navigation, socialLinks } from "../data/portfolioData.js";
// import { SocialIcon } from "./Visuals.jsx";

// export default function Navbar({ theme, onToggleTheme, activeSection }) {
//   const [open, setOpen] = useState(false);
//   const location = useLocation();

//   function homeHref(href) {
//     return location.pathname === "/" ? href : `/${href}`;
//   }

//   function isActive(item) {
//     if (item.label === "Home") return location.pathname === "/";
//     if (item.label === "Work") {
//       return (
//         location.pathname === "/projects" ||
//         location.pathname.startsWith("/projects/") ||
//         location.pathname.startsWith("/project/")
//       );
//     }
//     if (item.label === "About") {
//       return (
//         location.pathname === "/about" ||
//         (location.pathname === "/" && activeSection === "about")
//       );
//     }
//     if (item.label === "Contact") return location.pathname === "/contact";
//     return (
//       location.pathname === "/" &&
//       activeSection === (item.label === "Home" ? "home" : item.href.slice(1))
//     );
//   }

//   function closeMenu() {
//     setOpen(false);
//   }

//   return (
//     <nav
//       aria-label="Main"
//       className={`fixed left-1/2 top-[calc(14px+env(safe-area-inset-top,0px))] z-[90] flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-1.5 rounded-full border border-line2 bg-[var(--nav-bg)] p-1.5 shadow-nav backdrop-blur-[16px] [backdrop-filter:saturate(1.4)] ${open ? "w-[calc(100%-24px)] flex-wrap justify-center rounded-[26px] sm:w-auto" : ""}`}
//     >
//       {navigation.map((item) =>
//         item.label === "Work" ||
//         item.label === "About" ||
//         item.label === "Home" ||
//         item.label === "Contact" ? (
//           <Link
//             key={item.href}
//             to={
//               item.label === "Work"
//                 ? "/projects"
//                 : item.label === "About"
//                   ? "/about"
//                   : item.label === "Contact"
//                     ? "/contact"
//                     : "/"
//             }
//             onClick={(event) => {
//               closeMenu();
//               if (item.label !== "Home") return;
//               if (location.pathname === "/") {
//                 event.preventDefault();
//                 document
//                   .getElementById("home")
//                   ?.scrollIntoView({ behavior: "smooth" });
//               } else {
//                 window.scrollTo({ top: 0, behavior: "instant" });
//               }
//             }}
//             aria-current={isActive(item) ? "page" : undefined}
//             className={`whitespace-nowrap rounded-full px-[15px] py-2 text-[.9rem] transition-colors hover:text-ink min-[721px]:block ${isActive(item) ? "bg-line text-ink" : "text-muted"} ${open ? "max-[720px]:block" : "max-[720px]:hidden"}`}
//           >
//             {item.label}
//           </Link>
//         ) : (
//           <a
//             key={item.href}
//             href={item.label === "Home" ? "/" : homeHref(item.href)}
//             onClick={closeMenu}
//             aria-current={isActive(item) ? "page" : undefined}
//             className={`whitespace-nowrap rounded-full px-[15px] py-2 text-[.9rem] transition-colors hover:text-ink min-[721px]:block ${isActive(item) ? "bg-line text-ink" : "text-muted"} ${open ? "max-[720px]:block" : "max-[720px]:hidden"}`}
//           >
//             {item.label}
//           </a>
//         ),
//       )}
//       <button
//         type="button"
//         aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
//         onClick={onToggleTheme}
//         className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
//       >
//         {theme === "light" ? (
//           <Moon size={17} aria-hidden="true" />
//         ) : (
//           <Sun size={17} aria-hidden="true" />
//         )}
//       </button>
//       <div
//         className={`items-center gap-0.5 border-l border-line2 pl-1 ${open ? "flex max-[720px]:flex" : "hidden"} min-[901px]:flex`}
//         aria-label="Social links"
//       >
//         {socialLinks.map((social) => (
//           <a
//             key={social.label}
//             href={social.href}
//             aria-label={social.label}
//             title={social.label}
//             className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
//           >
//             <SocialIcon icon={social.icon} size={16} />
//           </a>
//         ))}
//       </div>
//       <button
//         type="button"
//         aria-label={open ? "Close menu" : "Open menu"}
//         aria-expanded={open}
//         onClick={() => setOpen((value) => !value)}
//         className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink min-[721px]:hidden"
//       >
//         {open ? (
//           <X size={18} aria-hidden="true" />
//         ) : (
//           <Menu size={18} aria-hidden="true" />
//         )}
//       </button>
//     </nav>
//   );
// }

// import { useEffect, useRef, useState } from "react";
// import { ChevronDown, Download, Menu, Moon, Sun, X } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";
// import { socialLinks } from "../data/portfolioData.js";
// import { SocialIcon } from "./Visuals.jsx";

// // Primary links shown directly in the pill.
// const primaryLinks = [
//   { label: "Home", to: "/" },
//   { label: "About", to: "/about" },
//   { label: "Work", to: "/projects" },
//   { label: "Blog", to: "/blog" },
// ];

// // Put your PDF in the /public folder (public/resume.pdf) so it is served at /resume.pdf.
// const RESUME_URL = "/resume.pdf";
// const RESUME_FILENAME = "Resume.pdf";

// // Secondary links tucked under "More".
// const moreLinks = [{ label: "Contact", to: "/contact" }];

// export default function Navbar({ theme, onToggleTheme, activeSection }) {
//   const [open, setOpen] = useState(false); // mobile panel
//   const [moreOpen, setMoreOpen] = useState(false); // desktop dropdown
//   const location = useLocation();
//   const moreRef = useRef(null);
//   const path = location.pathname;

//   function isActive(label) {
//     switch (label) {
//       case "Home":
//         return path === "/" && activeSection !== "about";
//       case "About":
//         return path === "/about" || (path === "/" && activeSection === "about");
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
//   const itemState = (active) =>
//     active
//       ? "bg-gradient-to-b from-white/[.14] to-white/[.06] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.12)]"
//       : "text-muted hover:bg-white/[.06] hover:text-ink";

//   // Small glowing bar on top of the active tab.
//   const ActiveGlow = () => (
//     <span
//       aria-hidden="true"
//       className="pointer-events-none absolute -top-[7px] left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-b-full bg-ink/90 shadow-[0_4px_12px_2px_rgba(255,255,255,.3)]"
//     />
//   );

//   const circleBtn =
//     "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line2 bg-[var(--nav-bg)] text-muted shadow-nav backdrop-blur-[16px] transition-colors hover:bg-line hover:text-ink";

//   return (
//     <header className="fixed  left-1/2 top-[calc(14px+env(safe-area-inset-top,0px))] z-[90] w-[calc(100%-24px)] max-w-fit -translate-x-1/2 sm:w-auto">
//       <div className="flex items-center justify-center gap-2.5">
//         <nav
//           aria-label="Main"
//           className={`relative flex items-center gap-1 border border-line2 bg-[var(--nav-bg)] p-1.5 shadow-nav backdrop-blur-[16px] [backdrop-filter:saturate(1.4)_blur(16px)] ${
//             open
//               ? "w-full flex-col items-stretch rounded-[28px]"
//               : "rounded-full"
//           }`}
//         >
//           {/* Mobile header row */}
//           <div className="flex items-center justify-between min-[901px]:hidden">
//             <span className="pl-3.5 text-[.84rem] font-medium text-ink">
//               Menu
//             </span>
//             <button
//               type="button"
//               aria-label={open ? "Close menu" : "Open menu"}
//               aria-expanded={open}
//               onClick={() => setOpen((v) => !v)}
//               className="grid h-[34px] w-[34px] place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
//             >
//               {open ? (
//                 <X size={18} aria-hidden="true" />
//               ) : (
//                 <Menu size={18} aria-hidden="true" />
//               )}
//             </button>
//           </div>

//           {/* Links */}
//           <div
//             className={`${open ? "flex flex-col gap-1" : "hidden"} min-[901px]:flex min-[901px]:flex-row min-[901px]:items-center min-[901px]:gap-1`}
//           >
//             {primaryLinks.map((item) => {
//               const active = isActive(item.label);
//               return (
//                 <Link
//                   key={item.label}
//                   to={item.to}
//                   onClick={(e) => handleClick(e, item.label)}
//                   aria-current={active ? "page" : undefined}
//                   className={`${itemBase} ${itemState(active)}`}
//                 >
//                   {active && <ActiveGlow />}
//                   {item.label}
//                 </Link>
//               );
//             })}

//             {/* More dropdown (desktop) */}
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
//                   {moreLinks.map((item) => (
//                     <Link
//                       key={item.label}
//                       role="menuitem"
//                       to={item.to}
//                       className={`block rounded-xl px-3 py-2 text-[.84rem] transition-colors ${
//                         isActive(item.label)
//                           ? "bg-line text-ink"
//                           : "text-muted hover:bg-line hover:text-ink"
//                       }`}
//                     >
//                       {item.label}
//                     </Link>
//                   ))}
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
//             </div>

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

//         {/* Separate round button (theme toggle) */}
//         <button
//           type="button"
//           aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
//           onClick={onToggleTheme}
//           className={`${circleBtn}`}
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

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { socialLinks, personalInfo } from "../data/portfolioData.js";
import { SocialIcon } from "./Visuals.jsx";
import { ToggleTheme } from "./lightswind/toggle-theme";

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

// Secondary links tucked under "More" (empty for now: Contact lives in the main pill).
const moreLinks = [];

// `activeSection` is still accepted so existing callers don't break,
// but it no longer affects which link is highlighted.
export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false); // mobile panel
  const [moreOpen, setMoreOpen] = useState(false); // desktop dropdown
  const location = useLocation();
  const moreRef = useRef(null);
  const path = location.pathname;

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

  const moreActive = moreLinks.some((l) => isActive(l.label));

  // Close menus on route change.
  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [path]);

  // Close the dropdown on outside click / Escape.
  useEffect(() => {
    if (!moreOpen) return;
    const onClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target))
        setMoreOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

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
    "relative whitespace-nowrap rounded-full px-3.5 py-[7px] text-[.84rem] leading-5 font-medium transition-all duration-200";
  const isLight = theme === "light";
  const itemState = (active) => {
    if (isLight) {
      return active
        ? "bg-gradient-to-b from-black/[.10] to-black/[.06] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.7),0_1px_2px_rgba(0,0,0,.08)] ring-1 ring-black/[.06]"
        : "text-muted hover:bg-black/[.05] hover:text-ink";
    }
    return active
      ? "bg-gradient-to-b from-white/[.14] to-white/[.06] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.12)]"
      : "text-muted hover:bg-white/[.06] hover:text-ink";
  };

  // Small glowing bar on top of the active tab.
  const ActiveGlow = () => (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -top-[7px] left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-b-full bg-ink/90 ${
        isLight
          ? "shadow-[0_4px_10px_1px_rgba(0,0,0,.22)]"
          : "shadow-[0_4px_12px_2px_rgba(255,255,255,.3)]"
      }`}
    />
  );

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
              <svg width="22" height="22" viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-ink">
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
            className={`${open ? "flex flex-col gap-1" : "hidden"} min-[901px]:flex min-[901px]:flex-row min-[901px]:items-center min-[901px]:gap-1`}
          >
            {primaryLinks.map((item) => {
              const active = isActive(item.label);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleClick(e, item.label)}
                  aria-current={active ? "page" : undefined}
                  className={`${itemBase} ${itemState(active)}`}
                >
                  {active && <ActiveGlow />}
                  {item.label}
                </Link>
              );
            })}

            {/* More dropdown (desktop)
            <div ref={moreRef} className="relative hidden min-[901px]:block">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((v) => !v)}
                className={`${itemBase} inline-flex items-center gap-1 ${itemState(moreActive || moreOpen)}`}
              >
                More
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                />
              </button>
              {moreOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 top-[calc(100%+12px)] min-w-[200px] -translate-x-1/2 rounded-2xl border border-line2 bg-[var(--nav-bg)] p-1.5 shadow-nav backdrop-blur-[16px]"
                >
               
                  <div className="my-1.5 h-px bg-line2" />
                  <div className="flex items-center gap-0.5 px-1">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        title={social.label}
                        className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
                      >
                        <SocialIcon icon={social.icon} size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div> */}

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

        {/* Theme toggle — lightswind ToggleTheme with diag-down-right transition */}
        <ToggleTheme
          duration={700}
          animationType="circle-spread"
          onToggle={(dark) => onToggleTheme(dark ? "dark" : "light")}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          className={circleBtn}
        />
      </div>
    </header>
  );
}