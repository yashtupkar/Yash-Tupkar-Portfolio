import { useState } from "react";
import { Menu, Moon, Sun, X, ChevronDown } from "lucide-react";
import {
  navigation,
  moreNavigation,
  socialLinks,
} from "../data/portfolioData.js";
import { SocialIcon } from "./Visuals.jsx";

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
    setMoreOpen(false);
  }

  return (
    <nav
      aria-label="Main"
      className={`fixed left-1/2 top-[calc(14px+env(safe-area-inset-top,0px))] z-[90] flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-1.5 rounded-full border border-line2 bg-[var(--nav-bg)] p-1.5 shadow-nav backdrop-blur-[16px] [backdrop-filter:saturate(1.4)] ${open ? "w-[calc(100%-24px)] flex-wrap justify-center rounded-[26px] sm:w-auto" : ""}`}
    >
      {navigation.map((item) => (
        <a
          key={item.href}
          href={item.href}
          onClick={closeMenu}
          className={`whitespace-nowrap rounded-full px-[15px] py-2 text-[.9rem] transition-colors hover:text-ink min-[721px]:block ${activeSection === item.href.slice(1) ? "bg-line text-ink" : "text-muted"} ${open ? "max-[720px]:block" : "max-[720px]:hidden"}`}
        >
          {item.label}
        </a>
      ))}
      <div
        className={`relative min-[721px]:block ${open ? "max-[720px]:block" : "max-[720px]:hidden"}`}
      >
        <button
          type="button"
          className="flex items-center gap-1 whitespace-nowrap rounded-full px-[15px] py-2 text-[.9rem] text-muted transition-colors hover:text-ink"
          aria-haspopup="true"
          aria-expanded={moreOpen}
          onClick={() => setMoreOpen((value) => !value)}
        >
          More <ChevronDown size={14} aria-hidden="true" />
        </button>
        <div
          role="menu"
          className={`${moreOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1.5 opacity-0"} absolute left-0 top-[calc(100%+14px)] min-w-[180px] rounded-2xl border border-line2 bg-surface p-2 shadow-deep transition-all duration-200 ${open ? "max-[720px]:static max-[720px]:hidden max-[720px]:border-0 max-[720px]:bg-transparent max-[720px]:p-0 max-[720px]:shadow-none" : ""} ${open && moreOpen ? "max-[720px]:block" : ""}`}
        >
          {moreNavigation.map((item) => (
            <a
              key={item.label}
              role="menuitem"
              href={item.href}
              onClick={closeMenu}
              className="block rounded-[10px] px-3 py-[9px] text-[.9rem] text-muted hover:bg-line hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        onClick={onToggleTheme}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink"
      >
        {theme === "light" ? (
          <Moon size={17} aria-hidden="true" />
        ) : (
          <Sun size={17} aria-hidden="true" />
        )}
      </button>
      <div
        className={`items-center gap-0.5 border-l border-line2 pl-1 ${open ? "flex max-[720px]:flex" : "hidden"} min-[901px]:flex`}
        aria-label="Social links"
      >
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
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-ink min-[721px]:hidden"
      >
        {open ? (
          <X size={18} aria-hidden="true" />
        ) : (
          <Menu size={18} aria-hidden="true" />
        )}
      </button>
    </nav>
  );
}
