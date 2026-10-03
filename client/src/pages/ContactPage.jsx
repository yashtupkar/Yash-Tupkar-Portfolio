import { useEffect } from "react";
import Oneko from "react-cursor-cat";
import ContactForm from "../components/ContactForm.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import Explore from "@/components/Explore.jsx";
import Contact from "@/components/Contact.jsx";

export default function ContactPage() {
  const [theme, setTheme] = usePortfolioTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-page font-sans text-ink antialiased selection:bg-pink selection:text-[#0D0D0F]">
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
        activeSection="contact"
      />
      <div className="relative mx-auto w-[min(100%-24px,1320px)] border-x-0 border-line2 pt-24 sm:w-[min(100%-48px,1320px)] sm:border-x sm:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[10px] -translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[10px] translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
        />
        <main className="relative z-10">
          <ContactForm />
              </main>
              <Explore />
              <Contact />
        <Footer />
      </div>
    </div>
  );
}
