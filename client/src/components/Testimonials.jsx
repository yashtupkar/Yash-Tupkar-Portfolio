import { useState, useEffect } from "react";
import { testimonials } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.jsx";
import WordReveal from "./WordReveal.jsx";

function QuoteCard({ item }) {
  return (
      <article className="testimonial-card relative  isolate flex w-full shrink-0 flex-col gap-[18px] rounded-portfolio border border-line bg-gradient-to-br from-surface2 to-surface p-6 sm:w-[340px]">
      <h3 className="text-[1.02rem] font-medium leading-[1.3]">
        {item.heading}
      </h3>
      <p className="text-[.88rem] text-muted">{item.quote}</p>
      <div className="mt-auto flex items-center gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-full text-[.9rem] font-semibold"
          style={{ backgroundColor: item.color, color: item.ink }}
        >
          {item.name[0]}
        </span>
        <span>
          <b className="block text-[.9rem] font-medium leading-[1.2]">
            {item.name}
          </b>
          <small className="text-[.78rem] text-muted">{item.role}</small>
        </span>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section id="testimonials" >
      <header className="mx-auto w-[min(100%-40px,1180px)] text-center">
        <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
          Voices
        </span>
        <WordReveal as="h2" className="mt-[14px] font-serif text-[clamp(2.4rem,6vw,4.2rem)] font-normal leading-[1.05]">
          Hear it from{" "}
          <span className="font-serif italic text-transparent bg-accent bg-clip-text">
            them
          </span>
        </WordReveal>
      </header>

      <div
        className="relative mx-auto mt-[50px] w-[min(100%-40px,340px)] sm:hidden"
        style={{ minHeight: "280px" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {testimonials.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === current
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2 pointer-events-none"
            }`}
          >
            <QuoteCard item={item} />
          </div>
        ))}
      </div>

      <div className="mt-[50px] hidden sm:block overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="flex w-max gap-4 animate-scroll [--dur:120s] hover:[animation-play-state:paused]" style={{ willChange: "transform" }}>
          {[...testimonials, ...testimonials].map((item, index) => (
            <QuoteCard key={`${item.name}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
