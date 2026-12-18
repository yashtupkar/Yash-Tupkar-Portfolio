import { ArrowRight } from "lucide-react";
import { personalInfo, socialLinks } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.jsx";
import SocialIcons from "./SocialIcons.jsx";
import DecayCard from "../react-bits/DecayCard.jsx";

export default function About() {
  const firstName = personalInfo.name.split(" ")[0];

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(70,236,213,.08),transparent_46%)]" />
      <div className="mx-auto grid w-[min(100%-24px,1180px)] items-center gap-10 sm:w-[min(100%-40px,1180px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(380px,.95fr)] min-[900px]:gap-14">
        <ScrollReveal direction="right-to-left" className="order-2 min-[900px]:order-1 max-w-[620px] max-[900px]:mx-auto max-[900px]:flex max-[900px]:flex-col max-[900px]:items-center max-[900px]:text-center">
          <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
            More about me
          </span>
          <h2 className="mb-6 mt-5 font-serif max-w-[19ch] text-[clamp(1.75rem,7vw,4rem)] font-normal leading-[1.05]">
            <span className="block">I’m {firstName}, a</span>
            <span className="bg-accent bg-clip-text font-serif italic text-transparent">
              FullStack Developer
            </span>
          </h2>
          <p className="mb-5 max-w-[58ch] text-[1.02rem] leading-[1.8] text-muted">
            {personalInfo.about[0]}
          </p>
          <p className="mb-5 max-w-[58ch] text-[1.02rem] leading-[1.8] text-muted">
            {personalInfo.about[1]}
          </p>
          <p className="max-w-[58ch] text-[1.02rem] leading-[1.8] text-ink">
            {personalInfo.belief}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 max-[900px]:justify-center">
            <SocialIcons className="max-[900px]:justify-center" />
            <a
              href="#work"
              className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-line2 px-4 text-sm text-ink transition-colors hover:border-pink"
            >
              Work experience
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </ScrollReveal>
        <div className="relative order-1 mx-auto flex w-full max-w-[360px] justify-center sm:max-w-[440px] min-[900px]:order-2 min-[900px]:max-w-none">
          <div className="relative w-full px-4 sm:px-0">
           
            <div className="hidden min-[900px]:block">
              <DecayCard image={personalInfo.profileImage} width={460} height={550} />
            </div>

            <div className="relative min-[900px]:hidden">
              <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-teal/30 motion-safe:animate-spinSlow" />
              <div className="pointer-events-none absolute -inset-2 rounded-[2.5rem] border border-pink/20" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line2 bg-surface shadow-[0_24px_70px_rgba(0,0,0,.28)] motion-safe:animate-float">
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} portrait`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0f]/45 via-transparent to-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
