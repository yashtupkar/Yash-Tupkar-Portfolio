import { useEffect } from "react";
import Oneko from "react-cursor-cat";
import ContactForm from "../components/ContactForm.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import Explore from "@/components/Explore.jsx";
import Contact from "@/components/Contact.jsx";
import PageFrame from "../components/PageFrame.jsx";
import { usePageSeo } from "../lib/seo.js";

export default function ContactPage() {
  usePageSeo({
    title: "Contact Yash Tupkar — Full Stack Engineer",
    description:
      "Get in touch with Yash Tupkar for remote full-stack engineering roles, freelance projects, or product collaborations.",
    path: "/contact",
  });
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
      <PageFrame className="pt-24 sm:pt-28">
        <main className="relative z-10">
          <ContactForm />
              </main>
              <Explore />
              <Contact />
        <Footer />
      </PageFrame>
    </div>
  );
}
