import { testimonials } from "../data/portfolioData.js";
import WordReveal from "./WordReveal.jsx";

function QuoteCard({ item }) {
  return (
    <article className="testimonial-card relative isolate flex w-[275px] shrink-0 flex-col gap-4 rounded-portfolio border border-line bg-gradient-to-br from-surface2 to-surface p-5 min-[380px]:w-[305px] sm:w-[340px] sm:gap-[18px] sm:p-6">
      <h3 className="text-[.98rem] font-medium leading-[1.3] sm:text-[1.02rem]">
        {item.heading}
      </h3>
      <p className="text-[.84rem] leading-relaxed text-muted sm:text-[.88rem]">
        {item.quote}
      </p>
      <div className="mt-auto flex items-center gap-3">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[.9rem] font-semibold"
          style={{ backgroundColor: item.color, color: item.ink }}
        >
          {item.name[0]}
        </span>
        <span className="min-w-0">
          <b className="block truncate text-[.9rem] font-medium leading-[1.2]">
            {item.name}
          </b>
          <small className="block truncate text-[.78rem] text-muted">
            {item.role}
          </small>
        </span>
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-10 sm:py-0">
      <header className="mx-auto w-[min(100%-24px,1180px)] text-center sm:w-[min(100%-40px,1180px)]">
        <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
          Voices
        </span>
        <WordReveal
          as="h2"
          className="mt-[14px] font-serif text-[clamp(2.2rem,6vw,4.2rem)] font-normal leading-[1.05]"
        >
          Hear it from{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            them
          </span>
        </WordReveal>
      </header>

      <div className="mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] sm:mt-[50px] sm:[mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div
          className="flex w-max gap-3 animate-scroll [--dur:70s] hover:[animation-play-state:paused] motion-reduce:animate-none sm:gap-4 sm:[--dur:120s]"
          style={{ willChange: "transform" }}
        >
          {[...testimonials, ...testimonials].map((item, index) => (
            <QuoteCard key={`${item.name}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
