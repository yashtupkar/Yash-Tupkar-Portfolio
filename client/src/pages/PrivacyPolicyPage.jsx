import { useEffect } from "react";
import Oneko from "react-cursor-cat";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import usePortfolioTheme from "../lib/usePortfolioTheme.js";
import PageFrame from "../components/PageFrame.jsx";
import { privacyPolicy } from "../data/portfolioData.js";
import { usePageSeo } from "../lib/seo.js";

export default function PrivacyPolicyPage() {
  usePageSeo({
    title: "Privacy Policy — Yash Tupkar",
    description: "Privacy policy for yashtupkar.online, portfolio of Full Stack Engineer Yash Tupkar.",
    path: "/privacy",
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
      />
      <PageFrame className="pt-24 sm:pt-28 pb-20">
        <main className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-4">
            {privacyPolicy.title}
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mb-8 sm:mb-10">
            Last Updated: {privacyPolicy.lastUpdated}
          </p>

          <div className="space-y-6 sm:space-y-8">
            {privacyPolicy.content.map((section, idx) => (
              <section key={idx}>
                <h2 className="text-lg sm:text-xl font-medium mb-2 sm:mb-3">{section.heading}</h2>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {section.text}
                </p>
              </section>
            ))}
          </div>
        </main>
        <div className="mt-24">
          <Footer />
        </div>
      </PageFrame>
    </div>
  );
}
