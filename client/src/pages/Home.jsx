import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Work from "../components/Work.jsx";
import Blog from "../components/Blog.jsx";
import About from "../components/About.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Explore from "../components/Explore.jsx";
import Contact from "../components/Contact.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Footer from "../components/Footer.jsx";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import Oneko from "react-cursor-cat";
import GitHubContributions from "@/components/GitHubContributions.jsx";

export default function Home() {
  const [theme, setTheme] = usePortfolioTheme();
  const [activeSection, setActiveSection] = useState("home");
  const progress = useRef(null);
  const spot = useRef(null);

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
        onToggleTheme={(nextTheme) =>
          setTheme(nextTheme ?? (theme === "light" ? "dark" : "light"))
        }
        activeSection={activeSection}
      />
      <main className="relative z-10">
        <Hero />
        <div className="relative mx-auto w-[min(100%-24px,1320px)] border-x-0 border-line2 sm:w-[min(100%-48px,1320px)] sm:border-x">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[10px] -translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[10px] translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
          />
          <About />
          <GitHubContributions />
          <Work />

          <Testimonials />
          <Explore />
          <ContactForm />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
}
