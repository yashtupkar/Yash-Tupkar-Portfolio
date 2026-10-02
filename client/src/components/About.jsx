import { ArrowRight } from "lucide-react";
import { personalInfo, socialLinks } from "../data/portfolioData.js";
import DecayCard from "../react-bits/DecayCard.jsx";
import { SocialIcon } from "./Visuals.jsx";

export default function About() {
  return (
    <section id="about" className="py-[clamp(70px,10vw,130px)]">
      <div className="mx-auto grid w-[min(100%-40px,1180px)] grid-cols-1 items-center gap-10 min-[861px]:grid-cols-[1.1fr_.9fr]">
        <div>
          <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
            Know about me
          </span>
          <h2 className="mb-[22px] mt-[14px] text-[clamp(2.2rem,5vw,3.6rem)] font-normal leading-[1.05]">
            Full-Stack Developer and a little bit of{" "}
            <span className="font-serif italic text-transparent bg-accent bg-clip-text">
              everything
            </span>
          </h2>
          {personalInfo.about.map((paragraph) => (
            <p key={paragraph} className="mb-[14px] max-w-[56ch] text-muted">
              {paragraph}
            </p>
          ))}
          <p className="mb-[14px] max-w-[56ch] text-muted">
            <strong className="font-medium text-ink">
              {personalInfo.belief}
            </strong>
          </p>
          <div className="mt-[22px] flex items-center gap-[10px]">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="grid h-[42px] w-[42px] place-items-center rounded-xl border border-line2 text-muted transition-all hover:-translate-y-[3px] hover:border-pink hover:bg-pink hover:text-[#0D0D0F]"
              >
                <SocialIcon icon={social.icon} />
              </a>
            ))}
            <a
              href="#work"
              className="group ml-2 inline-flex items-center gap-2 text-[.88rem] text-muted"
            >
              Work experience{" "}
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
        <div className="relative grid min-h-[420px] place-items-center">
          <DecayCard
            width={400}
            height={500}
            image={personalInfo.profileImage}
            baseFrequency={0.015}
            numOctaves={5}
            seed={4}
            maxDisplacement={240}
            movementBound={32}
          >
            <h3 className="text-white">{personalInfo.name}</h3>
          </DecayCard>
        </div>
      </div>
    </section>
  );
}
