import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import {
  galleryItems,
  personalInfo,
  socialLinks,
  statusItems,
} from "../data/portfolioData.js";
import CircularGallery from "../react-bits/CircularGallery.jsx";
import BentoGrid from "./BentoGrid.jsx";
import { SocialIcon } from "./Visuals.jsx";

export default function Hero() {
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="home" className="relative pt-24 sm:pt-28">
      <div className="relative mx-auto flex w-[min(100%-40px,1180px)] flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden select-none min-[1200px]:block"
        >
          <div
            className="absolute left-[3%] top-[9%] w-[165px] animate-bob text-left"
            style={{ "--rr": "-1deg", "--d": "6s" }}
          >
            <p className="font-script text-[1.75rem] leading-[.9] text-muted">
              Turning ideas ✨
              <br />
              into real products
            </p>
            <svg
              className="ml-24 mt-2 h-8 w-8 text-pinksoft"
              viewBox="0 0 42 42"
              fill="none"
            >
              <path
                d="m21 3 2.5 14.5L39 21l-15.5 2.5L21 39l-2.5-15.5L3 21l15.5-3.5L21 3Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div
            className="absolute left-[6%] top-[64%] w-[175px] animate-bob text-left"
            style={{ "--rr": "1deg", "--d": "6.5s", "--dl": "1s" }}
          >
            <svg
              className="h-[76px] w-[104px] text-pinksoft"
              viewBox="0 0 124 86"
              fill="none"
            >
              <rect
                x="12"
                y="10"
                width="70"
                height="48"
                rx="5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M5 65h84l-9 9H14l-9-9Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="m35 26-8 8 8 7m22-15-8 16m14-9 8-7-8-8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="ml-3 mt-1 font-script text-[1.45rem] leading-[.95] text-muted">
              Build · ship · repeat 🚀
            </p>
          </div>

          <div
            className="absolute right-[4%] top-[18%] w-[165px] animate-bob text-right"
            style={{ "--rr": "1deg", "--d": "5.8s", "--dl": ".5s" }}
          >
            <p className="font-script text-[1.65rem] leading-[.9] text-muted">
              Building,
              <br />
              solving problems,
              <br />
              learning always... 💡
            </p>
            <svg
              className="ml-auto mr-1 mt-2 h-7 w-8 text-pink"
              viewBox="0 0 35 30"
              fill="none"
            >
              <path
                d="M17.5 26C14 22 4 16 4 9c0-5 6-7 9.5-3 1.5 1.5 2.5 3 4 5 1.5-2 2.5-3.5 4-5 3.5-4 9.5-2 9.5 3 0 7-10 13-13.5 17Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div
            className="absolute right-[7%] top-[61%] flex w-[165px] animate-bob flex-col items-end text-right"
            style={{ "--rr": "-1deg", "--d": "6.2s", "--dl": "1.5s" }}
          >
            <svg
              className="mr-5 h-[62px] w-[56px] text-pinksoft"
              viewBox="0 0 56 62"
              fill="none"
            >
              <path
                d="M28 8a15 15 0 0 0-9 27c3 2 4 5 4 8h10c0-3 1-6 4-8a15 15 0 0 0-9-27Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M23 48h10m-9 5h8m-6 5h4M28 1V0m-22 9-3-3m47 3 3-3M1 30h-1m56 0h-1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="m24 17 4 5 4-5m-4 5v9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="font-script text-[1.55rem] leading-[.9] text-muted">
              Always curious
              <br />
              for what’s next? 🔭
            </p>
          </div>
        </div>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line2 bg-surface px-3 py-1.5 font-mono text-[.6rem] uppercase tracking-[.1em] text-muted">
          <span className="h-[7px] w-[7px] animate-pingSoft rounded-full bg-teal" />
          {personalInfo.availability}
        </div>
        <h1 className="max-w-[900px] font-normal leading-tight">
          <span className="block text-2xl font-serif sm:text-3xl lg:text-4xl">
            Hi 👋, I’m a Full Stack Developer
          </span>
          <span className="relative mt-1 inline-flex flex-col items-center">
            <span className="bg-accent bg-clip-text font-serif text-4xl italic text-transparent sm:text-5xl lg:text-6xl">
              Yash Tupkar
            </span>
            <svg
              className="-mt-1 h-[20px] w-[min(430px,85vw)] text-pink"
              viewBox="0 0 430 35"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 21c67-7 134 5 197-2s130 3 217-7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M18 27c74-7 132 4 200-3s130 3 192-5"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                opacity=".35"
              />
            </svg>
            <svg
              className="absolute -right-7 top-0 hidden h-7 w-7 text-pink sm:block"
              viewBox="0 0 42 42"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m21 3 2.5 14.5L39 21l-15.5 2.5L21 39l-2.5-15.5L3 21l15.5-3.5L21 3Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </h1>
        <p className="mt-2 max-w-[560px] font-serif text-lg italic leading-6 text-muted sm:text-xl">
          {personalInfo.tagline}
        </p>
        <div
          className={`mt-4 flex flex-wrap items-center justify-center gap-3 opacity-0 ${entered ? "animate-[fadein_.9s_.5s_forwards]" : ""} motion-reduce:opacity-100`}
        >
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-page transition-transform hover:-translate-y-0.5"
          >
            Explore my work
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <a
            href="/assets/Yash-Tupkar-Resume.pdf"
            download="Yash-Tupkar-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-line2 bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-pink hover:text-ink"
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            Download resume
          </a>
        </div>
        <div
          className="mt-3 flex items-center justify-center gap-2"
          aria-label="Social links"
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              title={social.label}
              className={`grid h-9 w-9 place-items-center rounded-full border border-line2 bg-surface transition-all hover:-translate-y-1 ${
                social.icon === "instagram"
                  ? "border-transparent bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white"
                  : social.icon === "linkedin"
                    ? "text-[#0A66C2] hover:border-[#0A66C2]"
                    : social.icon === "github"
                      ? "text-ink hover:border-ink"
                      : "text-ink hover:border-line2"
              }`}
            >
              <SocialIcon icon={social.icon} size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-6 h-[250px] w-full max-w-[1440px] overflow-hidden sm:mt-8 sm:h-[320px] lg:h-[360px]">
        <CircularGallery
          items={galleryItems}
          showLabels={false}
          bend={1}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollEase={0.05}
          fontUrl="https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap"
          font="bold 30px Orbitron"
          scrollSpeed={2}
        />
      </div>

      <div className="relative mx-auto mt-6 w-[min(100%-24px,1320px)] border-x-0 border-line2 sm:w-[min(100%-48px,1320px)] sm:border-x">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[10px] -translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[10px] translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
        />
        <div className="mx-auto w-[min(100%-40px,1180px)]">
          <BentoGrid />
        </div>
      </div>
    </section>
  );
}
