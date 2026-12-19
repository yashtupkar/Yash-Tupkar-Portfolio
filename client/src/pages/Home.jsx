import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Work from "../components/Work.jsx";

import About from "../components/About.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Explore from "../components/Explore.jsx";
import Contact from "../components/Contact.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Footer from "../components/Footer.jsx";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import Oneko from "react-cursor-cat";
import GitHubContributions from "@/components/GitHubContributions.jsx";
import BentoGrid from "@/components/BentoGrid.jsx";
import PageFrame from "../components/PageFrame.jsx";
import { StackShowcase } from "./About.jsx";
import { usePageSeo } from "../lib/seo.js";

export default function Home() {
  usePageSeo({ path: "/" });
  const [theme, setTheme] = usePortfolioTheme();
  const [activeSection, setActiveSection] = useState("home");
  const progress = useRef(null);
  const lastSectionRef = useRef("home");

  useEffect(() => {
    const sections = ["home", "about", "work", "blog"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const root = document.documentElement;
      const maximum = root.scrollHeight - root.clientHeight || 1;
      if (progress.current) {
        progress.current.style.transform = `scaleX(${root.scrollTop / maximum})`;
      }
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      sections.forEach((section) => {
        if (section.offsetTop <= y) current = section.id;
      });
      if (current !== lastSectionRef.current) {
        lastSectionRef.current = current;
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="relative min-h-screen pt-10 md:pt-0 overflow-x-clip bg-page font-sans text-ink antialiased selection:bg-pink selection:text-[#0D0D0F]">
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
      <Navbar
        theme={theme}
        onToggleTheme={(nextTheme) =>
          setTheme(nextTheme ?? (theme === "light" ? "dark" : "light"))
        }
        activeSection={activeSection}
      />
      <main className="relative z-10">
        <PageFrame>
          <Hero />
          <BentoGrid />
          <About />
          <GitHubContributions />
          <Work />
          <StackShowcase/>
          <Testimonials />

          <ContactForm />
          <Explore />
          <Contact />
          <Footer />
        </PageFrame>
      </main>
    </div>
  );
}
