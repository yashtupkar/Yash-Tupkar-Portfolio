// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { ArrowDownToLine, ArrowRight } from "lucide-react";
// import {
//   galleryItems,
//   personalInfo,
//   socialLinks,
//   statusItems,
// } from "../data/portfolioData.js";
// import CircularGallery from "../react-bits/CircularGallery.jsx";
// import BentoGrid from "./BentoGrid.jsx";
// import SocialIcons from "./SocialIcons.jsx";

// export default function Hero() {
//   const [entered, setEntered] = useState(false);
//   useEffect(() => {
//     const frame = requestAnimationFrame(() => setEntered(true));
//     return () => cancelAnimationFrame(frame);
//   }, []);

//   return (
//     <section id="home" className="relative pt-24 sm:pt-28">
//       <div className="relative mx-auto flex w-[min(100%-40px,1180px)] flex-col items-center text-center">
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 hidden select-none min-[1200px]:block"
//         >
//           <div
//             className="absolute left-[3%] top-[9%] w-[185px] animate-bob text-left"
//             style={{ "--rr": "-1deg", "--d": "6s" }}
//           >
//             <p className="font-serif text-[1.55rem] leading-[.9] text-muted">
//               Turning ideas 
//               into real products
              
//             </p>
          
//           </div>

//           <div
//             className="absolute left-[6%] top-[64%] w-[175px] animate-bob text-left"
//             style={{ "--rr": "1deg", "--d": "6.5s", "--dl": "1s" }}
//           >

        
//             <p className="ml-3 mt-1 font-serif text-[1.45rem] leading-[.95] text-muted">
//               Build · ship · repeat 
//             </p>
//           </div>

//           <div
//             className="absolute right-[4%] top-[18%] w-[165px] animate-bob text-right"
//             style={{ "--rr": "1deg", "--d": "5.8s", "--dl": ".5s" }}
//           >  <svg
//             className="ml-auto mr-1 mt-2 h-7 w-8 text-pink"
//             viewBox="0 0 35 30"
//             fill="none"
//           >
//               <path
//                 d="M17.5 26C14 22 4 16 4 9c0-5 6-7 9.5-3 1.5 1.5 2.5 3 4 5 1.5-2 2.5-3.5 4-5 3.5-4 9.5-2 9.5 3 0 7-10 13-13.5 17Z"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//             <p className="font-serif text-[1.65rem] leading-[.9] text-muted">
//               Building,
//               <br />
//               solving problems,
//               <br />
//               learning always... 
//             </p>
          
//           </div>

//           <div
//             className="absolute right-[7%] top-[61%] flex w-[165px] animate-bob flex-col items-end text-right"
//             style={{ "--rr": "-1deg", "--d": "6.2s", "--dl": "1.5s" }}
//           >
          
//             <p className="font-mono text-[1.55rem] leading-[.9] text-muted">
//               Always curious
//               <br />
//               for what’s next? 
//             </p>
//           </div>
//         </div>
//         <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line2 bg-surface px-3 py-1.5 font-mono text-[.6rem] uppercase tracking-[.1em] text-muted">
//           <span className="h-[7px] w-[7px] animate-pingSoft rounded-full bg-teal" />
//           {personalInfo.availability}
//         </div>
//         <h1 className="max-w-[900px] font-normal leading-tight">
//           <span className="block text-2xl font-serif sm:text-3xl lg:text-4xl">
//             Hi 👋, I’m a Full Stack Developer
//           </span>
//           <span className="relative mt-1 inline-flex flex-col items-center">
//             <span className="bg-accent bg-clip-text font-serif text-4xl italic text-transparent sm:text-5xl lg:text-6xl">
//               Yash Tupkar
//             </span>
           
//             <svg
//               className="absolute -right-7 top-0 hidden h-7 w-7 text-pink sm:block"
//               viewBox="0 0 42 42"
//               fill="none"
//               aria-hidden="true"
//             >
//               <path
//                 d="m21 3 2.5 14.5L39 21l-15.5 2.5L21 39l-2.5-15.5L3 21l15.5-3.5L21 3Z"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </span>
//         </h1>
//         <p className="mt-2 max-w-[560px] font-serif text-lg italic leading-6 text-muted sm:text-xl">
//           {personalInfo.tagline}
//         </p>
//         <div
//           className={`mt-4 flex flex-wrap items-center justify-center gap-3 opacity-0 ${entered ? "animate-[fadein_.9s_.5s_forwards]" : ""} motion-reduce:opacity-100`}
//         >
//           <Link
//             to="/projects"
//             className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-page transition-transform hover:-translate-y-0.5"
//           >
//             Explore my work
//             <ArrowRight
//               size={16}
//               className="transition-transform group-hover:translate-x-1"
//             />
//           </Link>
//           <a
//             href="/assets/resume/resume.pdf"
//             download="Yash-Tupkar-Resume.pdf"
//             className="inline-flex items-center gap-2 rounded-full border border-line2 bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-pink hover:text-ink"
//           >
//             <ArrowDownToLine size={16} aria-hidden="true" />
//             Download resume
//           </a>
//         </div>
//         <SocialIcons className="mt-3 justify-center" />
//       </div>

//       <div className="relative mx-auto mt-6 h-[250px] w-full max-w-[1440px] overflow-hidden sm:mt-8 sm:h-[320px] lg:h-[360px]">
//         <CircularGallery
//           items={galleryItems}
//           showLabels={false}
//           bend={1}
//           textColor="#ffffff"
//           borderRadius={0.05}
//           scrollEase={0.05}
//           fontUrl="https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap"
//           font="bold 30px Orbitron"
//           scrollSpeed={2}
//         />
//       </div>

  
//     </section>
//   );
// }
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { galleryItems, personalInfo } from "../data/portfolioData.js";
import CircularGallery from "../react-bits/CircularGallery.jsx";
import SocialIcons from "./SocialIcons.jsx";

const techStack = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "TypeScript",
  "Tailwind CSS",
  "Next.js",
  "REST APIs",
  "Git & GitHub",
  "Docker",
  "Figma",
];

const quickStats = [
  { value: "10+", label: "Projects built" },
  { value: "100%", label: "Curiosity" },
  { value: "∞", label: "Cups of chai" },
];

/* Small hand-drawn style doodles */
function HeartDoodle({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 35 30" fill="none" aria-hidden="true">
      <path
        d="M17.5 26C14 22 4 16 4 9c0-5 6-7 9.5-3 1.5 1.5 2.5 3 4 5 1.5-2 2.5-3.5 4-5 3.5-4 9.5-2 9.5 3 0 7-10 13-13.5 17Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleDoodle({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <path
        d="m21 3 2.5 14.5L39 21l-15.5 2.5L21 39l-2.5-15.5L3 21l15.5-3.5L21 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDoodle({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 80 50" fill="none" aria-hidden="true">
      <path
        d="M4 8c18 2 40 6 52 22 4 5 7 9 8 13m0 0-12-3m12 3 2-13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SquiggleDoodle({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 90 16" fill="none" aria-hidden="true">
      <path
        d="M2 8c6-8 10-8 16 0s10 8 16 0 10-8 16 0 10 8 16 0 10-8 20 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero() {
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden pt-12 sm:pt-24 lg:pt-28">
      <style>{`
        @keyframes heroMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-marquee-track { animation: none !important; }
        }
        
        /* Optimize bobbing animations */
        .animate-bob {
          will-change: transform;
          backface-visibility: hidden;
          perspective: 1000;
        }
      `}</style>

      {/* Ambient hero spotlight for all screen sizes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[340px] w-[min(100%,760px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_20%,rgba(251,100,182,0.16),rgba(70,236,213,0.08)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto flex w-[min(100%-24px,1180px)] flex-col items-center text-center sm:w-[min(100%-40px,1180px)]">
        {/* Floating doodles (desktop only, decorative) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden select-none min-[1200px]:block"
        >
          {/* top-left */}
          <div
            className="absolute left-[2%] top-[6%] w-[200px] animate-bob text-left"
            style={{ "--rr": "-2deg", "--d": "6s" }}
          >
            <p className="font-serif text-[1.6rem] leading-[1] text-muted">
              Turning ideas
              <br />
              into real products
            </p>
            <ArrowDoodle className="ml-24 mt-1 h-9 w-14 text-teal" />
          </div>

          {/* bottom-left */}
          <div
            className="absolute left-[5%] top-[68%] w-[190px] animate-bob text-left"
            style={{ "--rr": "1.5deg", "--d": "6.5s", "--dl": "1s" }}
          >
            <p className="font-mono text-[1.15rem] leading-[1.1] text-muted">
              build · ship · repeat
            </p>
            <SquiggleDoodle className="mt-2 h-4 w-24 text-pink" />
          </div>

          {/* top-right */}
          <div
            className="absolute right-[3%] top-[10%] w-[190px] animate-bob text-right"
            style={{ "--rr": "2deg", "--d": "5.8s", "--dl": ".5s" }}
          >
            <HeartDoodle className="ml-auto mb-1 h-7 w-8 text-pink" />
            <p className="font-serif text-[1.6rem] leading-[1] text-muted">
              Building,
              <br />
              solving problems,
              <br />
              learning always...
            </p>
          </div>

          {/* bottom-right */}
          <div
            className="absolute right-[6%] top-[66%] flex w-[180px] animate-bob flex-col items-end text-right"
            style={{ "--rr": "-1.5deg", "--d": "6.2s", "--dl": "1.5s" }}
          >
            <p className="font-mono text-[1.15rem] leading-[1.15] text-muted">
              always curious
              <br />
              for what&rsquo;s next?
            </p>
            <SparkleDoodle className="mt-2 h-7 w-7 text-teal" />
          </div>
        </div>

        {/* Availability badge */}
        <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="truncate">Available for opportunities</span>
        </div>

        {/* Heading */}
        <h1 className="max-w-[900px] font-normal leading-tight">
          <span className="block font-serif text-[clamp(1.2rem,4.8vw,2.25rem)] text-ink/90">
            Hi 👋, I&rsquo;m a Full Stack Developer
          </span>
          <span className="relative mt-1 inline-flex flex-col items-center">
            <span className="bg-accent bg-clip-text font-serif text-[clamp(2.4rem,11vw,4.5rem)] italic leading-[1.06] text-transparent">
              Yash Tupkar
            </span>
            <SquiggleDoodle className="mt-1.5 h-3 w-28 text-pink/75 min-[380px]:w-36 sm:w-44" />
            <SparkleDoodle className="absolute -right-7 -top-1 hidden h-6 w-6 text-pink sm:block sm:h-7 sm:w-7" />
          </span>
        </h1>

        <p className="mt-3 max-w-[560px] font-serif text-[clamp(.98rem,3.8vw,1.25rem)] italic leading-relaxed text-muted">
          {personalInfo.tagline}
        </p>

        {/* CTAs */}
        <div
          className={`mt-5 flex w-full max-w-[340px] flex-col items-center justify-center gap-2.5 opacity-0 min-[400px]:w-auto min-[400px]:max-w-none min-[400px]:flex-row min-[400px]:gap-3 ${entered ? "animate-[fadein_.9s_.5s_forwards]" : ""
            } motion-reduce:opacity-100`}
        >
          <Link
            to="/projects"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-page shadow-[0_8px_24px_-6px_rgba(251,100,182,0.35)] transition-all hover:-translate-y-0.5 min-[400px]:w-auto"
          >
            Explore my work
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <a
            href="/assets/resume/resume.pdf"
            download="Yash-Tupkar-Resume.pdf"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line2 bg-surface/80 px-5 py-3 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:border-pink hover:text-ink min-[400px]:w-auto"
          >
            <ArrowDownToLine size={15} aria-hidden="true" />
            My Resume
          </a>
        </div>

        <SocialIcons className="mt-4 justify-center" />

        {/* Quick stats bar */}
        <div className="mt-6 grid w-full max-w-[440px] grid-cols-3 divide-x divide-line rounded-2xl border border-line2 bg-surface/75 backdrop-blur-md">
          {quickStats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center px-2 py-2.5 sm:px-4 sm:py-3"
            >
              <span className="font-serif text-lg font-bold italic text-emerald-500 sm:text-xl">
                {s.value}
              </span>
              <span className="mt-0.5 text-center font-mono text-[.54rem] uppercase leading-tight tracking-[.08em] text-muted sm:text-[.6rem]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

  

      {/* Gallery */}
      <div className="relative mx-auto mt-4 h-[210px] w-full max-w-[1440px] overflow-hidden min-[380px]:h-[250px] sm:h-[320px] lg:h-[360px]">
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
    </section>
  );
}