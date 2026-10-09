import { ArrowRight, Sparkles } from "lucide-react";
import { personalInfo } from "../data/portfolioData.js";
import SocialIcons from "./SocialIcons.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import WordReveal from "./WordReveal.jsx";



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
          <WordReveal as="h2" className="text-[clamp(2.5rem,6vw,4.5rem)] font-light font-serif leading-[1.05] tracking-[-.02em] text-white">
            Have a project in mind?
            <br />
            Let's <b className=" bg-accent bg-clip-text text-transparent">build it.</b>
          </WordReveal>
          <div className="mt-[40px] flex flex-wrap items-center justify-center gap-[18px]">
            <a
              href={`mailto:${personalInfo.email}`}
              className="group inline-flex items-center gap-[10px] rounded-full border border-white/25 bg-white/10 px-[22px] py-[13px] text-[.95rem] text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#0D0D0F]"
            >
              Get in touch
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <SocialIcons />
          </div>
          <p className="mx-auto mb-1 mt-7  text-[1.1rem] font-medium text-white/85">
            I'm available for full-time roles &amp; freelance projects.
          </p>
      
        </div>
      </div>
    </section>
  );
}
