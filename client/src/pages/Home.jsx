import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Work from "../components/Work.jsx";
import Blog from "../components/Blog.jsx";
import About from "../components/About.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Explore from "../components/Explore.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import Oneko from "react-cursor-cat";

const themes = {
  dark: {
    "--bg": "#0D0D0F",
    "--bg-2": "#0D0D0F",
    "--surface": "#171717",
    "--surface-2": "#262626",
    "--line": "rgba(229,229,229,.08)",
    "--line-2": "rgba(229,229,229,.16)",
    "--text": "#FAFAFA",
    "--muted": "#A1A1A1",
    "--faint": "#737373",
    "--accent-grad":
      "linear-gradient(100deg,#FDA5D5 0%,#FB64B6 50%,#46ECD5 100%)",
    "--glow": "rgba(251,100,182,.22)",
    "--nav-bg": "rgba(23,23,23,.72)",
  },
  light: {
    "--bg": "#FAFAFA",
    "--bg-2": "#F5F5F5",
    "--surface": "#FFFFFF",
    "--surface-2": "#F5F5F5",
    "--line": "rgba(23,23,23,.1)",
    "--line-2": "rgba(23,23,23,.18)",
    "--text": "#171717",
    "--muted": "#737373",
    "--faint": "#A1A1A1",
    "--accent-grad": "linear-gradient(100deg,#FB64B6 0%,#1447E6 100%)",
    "--glow": "rgba(251,100,182,.15)",
    "--nav-bg": "rgba(255,255,255,.8)",
  },
};

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export default function Home() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState("home");
  const progress = useRef(null);
  const spot = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    Object.entries(themes[theme]).forEach(([key, value]) =>
      root.style.setProperty(key, value),
    );
    try {
      window.localStorage.setItem("theme", theme);
    } catch {
      /* Storage is optional. */
    }
  }, [theme]);

  useEffect(() => {
    const sections = ["home", "about", "work", "blog"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const updateScroll = () => {
      const root = document.documentElement;
      const maximum = root.scrollHeight - root.clientHeight || 1;
      if (progress.current)
        progress.current.style.transform = `scaleX(${root.scrollTop / maximum})`;
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      sections.forEach((section) => {
        if (section.offsetTop <= y) current = section.id;
      });
      setActiveSection(current);
    };
    const updateSpot = (event) => {
      if (!spot.current) return;
      spot.current.style.setProperty("--mx", `${event.clientX}px`);
      spot.current.style.setProperty("--my", `${event.clientY}px`);
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", updateSpot, { passive: true });
    updateScroll();
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", updateSpot);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-page font-sans text-ink antialiased selection:bg-pink selection:text-[#0D0D0F]">
      <Oneko />
      <div
        ref={progress}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[100] h-0.5 w-full origin-left scale-x-0 bg-accent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-70 [background-image:radial-gradient(1000px_520px_at_50%_-8%,rgba(251,100,182,.12),transparent_70%),linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:auto,72px_72px,72px_72px] [mask-image:radial-gradient(ellipse_at_50%_20%,#000_20%,transparent_75%)]"
      />
      <div
        ref={spot}
        aria-hidden="true"
        className="pointer-events-none fixed left-[var(--mx,50%)] top-[var(--my,30%)] z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)] transition-[left,top] duration-300 ease-out"
      />
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) => (current === "light" ? "dark" : "light"))
        }
        activeSection={activeSection}
      />
      <main className="relative z-10">
        <Hero />
        <Work />
        <Blog />
        <About />
        <Testimonials />
        <Explore />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
