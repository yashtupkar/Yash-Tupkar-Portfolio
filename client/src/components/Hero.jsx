import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  galleryItems,
  personalInfo,
  statusItems,
} from "../data/portfolioData.js";
import CircularGallery from "../react-bits/CircularGallery.jsx";
import BentoGrid from "./BentoGrid.jsx";

export default function Hero() {
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="home" className="relative pt-[clamp(120px,16vw,170px)]">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <div className="grid grid-cols-1 items-start gap-[30px] min-[861px]:grid-cols-[1.15fr_.85fr]">
          <div>
            <h1 className="text-[clamp(3.6rem,10.5vw,8.6rem)] font-normal leading-[.92] tracking-[-.035em]">
              <span className="block overflow-hidden pb-[.06em]">
                <span className="inline-block translate-y-[110%] animate-rise motion-reduce:translate-y-0">
                  Full stack
                </span>
              </span>
              <span className="block overflow-hidden pb-[.06em]">
                <span className="inline-block translate-y-[110%] animate-rise bg-accent bg-clip-text pr-[.08em] font-serif text-[1.12em] italic text-transparent [animation-delay:.12s] motion-reduce:translate-y-0">
                  engineer
                </span>
              </span>
            </h1>
            <p className="mt-[22px] font-mono text-[.72rem] uppercase tracking-[.18em] text-muted animate-fadein motion-reduce:opacity-100">
              {personalInfo.availability}
            </p>
          </div>
          <div
            className={`order-3 flex flex-col items-start gap-7 text-left opacity-0 min-[861px]:order-none min-[861px]:items-end min-[861px]:text-right ${entered ? "animate-[fadein_.9s_.5s_forwards]" : ""} motion-reduce:opacity-100`}
          >
            <a
              href="#work"
              className="inline-flex items-center gap-[10px] rounded-full border border-line2 bg-surface px-[14px] py-2 text-[.85rem]"
            >
              <span className="h-[7px] w-[7px] animate-pingSoft rounded-full bg-teal" />
              <span>
                <span className="block font-mono text-[.62rem] uppercase tracking-[.18em] text-muted">
                  New launch
                </span>
                <b className="font-medium">{personalInfo.launch}</b>
              </span>
            </a>
            <p className="max-w-[14ch] font-serif text-[clamp(1.3rem,2.3vw,1.8rem)] leading-[1.2] text-muted">
              {personalInfo.tagline}
            </p>
            <div
              aria-label={personalInfo.name}
              className="-mt-1 font-script text-[clamp(4rem,9vw,7rem)] leading-[.8] text-ink"
            >
              Yash
              <br />
              Tupkar
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-9 h-[600px] w-full overflow-hidden max-[1024px]:h-[480px] max-[640px]:h-[360px]">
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

      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <div className="mt-[60px] grid grid-cols-1 overflow-hidden rounded-portfolio border border-line bg-surface min-[481px]:grid-cols-2 min-[861px]:grid-cols-4">
          {statusItems.map((item, index) => {
            const gridBorders =
              index === 0
                ? "min-[481px]:border-r min-[861px]:border-r"
                : index === 1
                  ? "min-[481px]:border-r-0 min-[861px]:border-r"
                  : index === 2
                    ? "min-[481px]:border-r min-[481px]:border-b-0 min-[861px]:border-r"
                    : "min-[481px]:border-r-0 min-[481px]:border-b-0 min-[861px]:border-r-0";
            return (
              <div
                key={item.label}
                className={`flex flex-col gap-1.5 border-b border-line p-5 min-[861px]:border-b-0 ${gridBorders} ${index === 3 ? "justify-center" : ""}`}
              >
                {index < 3 ? (
                  <>
                    <span className="flex items-center gap-2 font-mono text-[.68rem] uppercase tracking-[.14em] text-muted">
                      <i
                        className="h-[7px] w-[7px] rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.label}
                    </span>
                    <b className="text-base font-medium">{item.title}</b>
                    <small className="text-[.85rem] text-muted">
                      {item.detail}
                    </small>
                  </>
                ) : (
                  <a
                    href="#contact"
                    className="group flex items-center justify-between gap-3 rounded-full border border-line2 bg-surface2 py-1.5 pl-[22px] pr-1.5 text-[.95rem] transition-colors hover:border-pink"
                  >
                    Start a conversation
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-page transition-transform group-hover:-rotate-45">
                      <ArrowRight size={16} />
                    </span>
                  </a>
                )}
              </div>
            );
          })}
        </div>
        <BentoGrid />
      </div>
    </section>
  );
}
