import { useEffect } from "react";
import Oneko from "react-cursor-cat";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import Work from "../components/Work.jsx";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import PageFrame from "../components/PageFrame.jsx";
import { usePageSeo } from "../lib/seo.js";

export default function Projects() {
  usePageSeo({
    title: "Projects — Yash Tupkar",
    description:
      "Explore full-stack and AI products built by Yash Tupkar, including Callify, Devplex AI, PlaceMate AI, Learnexa, EVSync, and Sequential AI.",
    path: "/projects",
  });
  const [theme, setTheme] = usePortfolioTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen pt-10 md:pt-0 overflow-x-clip bg-page font-sans text-ink antialiased selection:bg-pink selection:text-[#0D0D0F]">
      <Oneko />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-70 [background-image:radial-gradient(1000px_520px_at_50%_-8%,rgba(251,100,182,.12),transparent_70%),linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:auto,72px_72px,72px_72px] [mask-image:radial-gradient(ellipse_at_50%_20%,#000_20%,transparent_75%)]"
      />
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) => (current === "light" ? "dark" : "light"))
        }
        activeSection="work"
      />
      <PageFrame>
        <main className="relative z-10">
          <Work variant="gallery" />
          <Contact />
        </main>
        <Footer />
      </PageFrame>
    </div>
  );
}
