import { ArrowRight } from "lucide-react";
import { personalInfo, socialLinks } from "../data/portfolioData.js";
import DecayCard from "../react-bits/DecayCard.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import { SocialIcon } from "./Visuals.jsx";

export default function About() {
  const firstName = personalInfo.name.split(" ")[0];

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(70,236,213,.08),transparent_46%)]" />
      <div className="mx-auto grid w-[min(100%-40px,1180px)] items-center gap-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(380px,.95fr)] min-[900px]:gap-14">
        <ScrollReveal className="max-w-[620px]">
          <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
            More about me
          </span>
          <h2 className="mb-6 mt-5 max-w-[13ch] text-5xl font-normal leading-[.98] sm:text-6xl lg:text-7xl">
            <span className="block">I’m {firstName}, a</span>
            <span className="bg-accent bg-clip-text font-serif italic text-transparent">
              creative engineer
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
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line2 text-muted transition-all hover:-translate-y-0.5 hover:border-pink hover:bg-pink hover:text-[#0D0D0F]"
              >
                <SocialIcon icon={social.icon} />
              </a>
            ))}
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
        <div className="relative grid min-h-[420px] place-items-center">
          <DecayCard
            width={500}
            height={600}
            image={personalInfo.profileImage}
            baseFrequency={0.015}
            numOctaves={5}
            seed={4}
            maxDisplacement={240}
            movementBound={32}
          >
          
          </DecayCard>
        </div>
      </div>
    </section>
  );
}
