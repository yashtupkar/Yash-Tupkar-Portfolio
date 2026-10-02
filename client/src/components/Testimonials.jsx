import { testimonials } from "../data/portfolioData.js";

function QuoteCard({ item }) {
  return (
    <article className="testimonial-card relative isolate flex w-[340px] shrink-0 flex-col gap-[18px] rounded-portfolio border border-line bg-gradient-to-br from-surface2 to-surface p-6">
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
  return (
    <section id="testimonials" className="py-[clamp(70px,10vw,130px)]">
      <header className="mx-auto w-[min(100%-40px,1180px)] text-center">
        <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
          Testimonials
        </span>
        <h2 className="mt-[14px] text-[clamp(2.4rem,6vw,4.2rem)] font-normal leading-[1.05]">
          Word on the street{" "}
          <span className="font-serif italic text-transparent bg-accent bg-clip-text">
            about me
          </span>
        </h2>
      </header>
      <div className="mt-[50px] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="flex w-max gap-4 animate-scroll [--dur:70s] hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials].map((item, index) => (
            <QuoteCard key={`${item.name}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
