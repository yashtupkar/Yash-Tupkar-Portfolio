import { ArrowRight, Sparkles } from "lucide-react";
import { personalInfo } from "../data/portfolioData.js";

function AvailableBadge() {
  return (
    <div
      aria-hidden="true"
      className="relative grid h-24 w-24 place-items-center"
    >
      <svg className="absolute inset-0 animate-orbit" viewBox="0 0 100 100">
        <defs>
          <path
            id="available-circle"
            d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"
          />
        </defs>
        <text
          fontSize="9.5"
          fill="rgba(255,255,255,.85)"
          fontFamily="JetBrains Mono,monospace"
          letterSpacing="2.4"
        >
          <textPath href="#available-circle">
            AVAILABLE FOR WORK • OPEN TO HIRE •
          </textPath>
        </text>
      </svg>
      <span className="grid h-11 w-11 place-items-center rounded-full bg-pink text-[#0D0D0F] shadow-[0_0_30px_rgba(251,100,182,.7)]">
        <Sparkles size={18} fill="currentColor" />
      </span>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="pb-5">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <div className="isolate relative overflow-hidden rounded-[34px] border border-line2 bg-[#0A0A0A] px-6 py-[clamp(56px,9vw,110px)] text-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 overflow-hidden opacity-[.85] blur-[60px]"
          >
            <i className="absolute -bottom-[30%] left-[-10%] h-[70%] w-[60%] animate-drift rounded-full bg-electric" />
            <i className="absolute -bottom-[25%] right-[-8%] h-[60%] w-1/2 animate-drift rounded-full bg-pink [animation-delay:-4s]" />
            <i className="absolute -bottom-[35%] left-[30%] h-1/2 w-[40%] animate-drift rounded-full bg-teal opacity-55 [animation-delay:-8s]" />
          </div>
          <h2 className="text-[clamp(2rem,5.5vw,3.8rem)] font-light uppercase leading-[1.1] tracking-[-.01em] text-white">
            From concept to <b className="font-semibold">creation</b>
            <br />
            Let's make it <b className="font-semibold">happen!</b>
          </h2>
          <div className="mt-[30px] flex flex-wrap items-center justify-center gap-[18px]">
            <a
              href={`mailto:${personalInfo.email}`}
              className="group inline-flex items-center gap-[10px] rounded-full border border-white/25 bg-white/10 px-[22px] py-[13px] text-[.95rem] text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#0D0D0F]"
            >
              Get in touch
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <AvailableBadge />
          </div>
          <p className="mx-auto mb-1 mt-7 max-w-[46ch] text-[1.1rem] font-medium text-white/85">
            I'm available for full-time roles &amp; freelance projects.
          </p>
          <p className="mx-auto max-w-[44ch] text-[.95rem] text-white/55">
            I thrive on crafting dynamic web applications, and delivering
            seamless user experiences.
          </p>
        </div>
      </div>
    </section>
  );
}
