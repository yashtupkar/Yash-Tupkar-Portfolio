import { personalInfo } from "../data/portfolioData.js";

export default function Footer() {
  const firstName = personalInfo.name.split(" ")[0].toUpperCase();

  return (
    <footer className="relative mt-[70px] border-t border-line flex flex-col justify-between overflow-hidden">
      <div className="mx-auto flex w-[min(100%-40px,1180px)] flex-col gap-6 px-4 pt-8 pb-8  min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between relative z-10">
        <p className="text-[.95rem] text-muted">
          Design & Developed by <b className="font-semibold text-ink">yashtupkar</b>
        </p>
        <div className="flex flex-wrap items-center gap-5 text-[.95rem] text-muted min-[761px]:gap-7">
          <a href="https://github.com/yashtupkar" className="transition-colors hover:text-ink">GitHub</a>
          <a href="https://linkedin.com/in/yashtupkar" className="transition-colors hover:text-ink">LinkedIn</a>
          <a href={`mailto:${personalInfo.email}`} className="transition-colors hover:text-ink">Email</a>
          <a href="/privacy" className="transition-colors hover:text-ink">Privacy Policy</a>
          <a href="/terms" className="transition-colors hover:text-ink">Terms of Service</a>
          <span>© 2026. All rights reserved.</span>
        </div>
      </div>
      {/* <div className="pointer-events-none w-full text-center z-0 opacity-[0.08] select-none translate-y-[20%]">
        <h1 className="text-[20vw] font-black leading-[0.75] tracking-tighter text-ink">
          {firstName}
        </h1>
      </div> */}
    </footer>
  );
}
