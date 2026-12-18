import { ArrowRight, Sparkles } from "lucide-react";
import { personalInfo } from "../data/portfolioData.js";
import SocialIcons from "./SocialIcons.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import WordReveal from "./WordReveal.jsx";



export default function Contact() {
  return (
    <section id="contact" className="pb-5">
      <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <div className="isolate relative overflow-hidden rounded-2xl border border-line2 bg-[#0A0A0A] px-4 py-12 text-center sm:rounded-[34px] sm:px-6 sm:py-[clamp(56px,9vw,110px)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 overflow-hidden opacity-[.85] blur-[60px]"
          >
            <i className="absolute -bottom-[30%] left-[-10%] h-[70%] w-[60%] animate-drift rounded-full bg-electric" />
            <i className="absolute -bottom-[25%] right-[-8%] h-[60%] w-1/2 animate-drift rounded-full bg-pink [animation-delay:-4s]" />
            <i className="absolute -bottom-[35%] left-[30%] h-1/2 w-[40%] animate-drift rounded-full bg-teal opacity-55 [animation-delay:-8s]" />
          </div>
          <WordReveal as="h2" className="text-[clamp(1.85rem,8vw,4.5rem)] font-light font-serif leading-[1.06] tracking-[-.02em] text-white">
            Have a project in mind?
            <br />
            Let's <b className=" bg-accent bg-clip-text text-transparent">build it.</b>
          </WordReveal>
          <div className="mt-7 flex flex-col flex-wrap items-center justify-center gap-4 sm:mt-[40px] sm:flex-row sm:gap-[18px]">
            <a
              href={`mailto:${personalInfo.email}`}
              className="group inline-flex w-full max-w-[260px] items-center justify-center gap-[10px] rounded-full border border-white/25 bg-white/10 px-[22px] py-[13px] text-[.95rem] text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#0D0D0F] sm:w-auto sm:max-w-none"
            >
              Get in touch
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <SocialIcons />
          </div>
          <p className="mx-auto mb-1 mt-5 text-[.92rem] font-medium text-white/85 sm:mt-7 sm:text-[1.1rem]">
            I'm available for full-time roles &amp; freelance projects.
          </p>
      
        </div>
      </div>
    </section>
  );
}
