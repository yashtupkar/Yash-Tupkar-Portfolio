import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "../data/portfolioData.js";
import { playSound } from "../lib/soundManager.js";

export default function ContactForm({ id = "contact-form" }) {
  function handleSubmit(event) {
    event.preventDefault();
    playSound("success");
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const projectType = formData.get("projectType");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\n\n${message}`,
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id={id}
      className="border-t border-line py-[clamp(70px,10vw,120px)]"
    >
      <div className="mx-auto grid w-[min(100%-40px,1180px)] gap-12 min-[900px]:grid-cols-[.85fr_1.15fr] min-[900px]:gap-20">
        <div>
          <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
            Start a conversation
          </span>
          <h2 className="mt-4 max-w-[12ch] font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[.98] text-ink">
            Have something in mind?
          </h2>
          <p className="mt-6 max-w-[42ch] text-[1.02rem] leading-relaxed text-muted">
            Tell me a little about what you’re working on. I’ll get back to you
            as soon as I can.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-7 inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-pink"
          >
            {personalInfo.email}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="grid gap-7 sm:grid-cols-2">
            <label className="block text-sm text-muted">
              Your name
              <input
                autoComplete="name"
                className="mt-2 h-12 w-full border-0 border-b border-line2 bg-transparent px-0 text-base text-ink placeholder:text-faint focus:border-pink focus:outline-none"
                maxLength={100}
                name="name"
                placeholder="Name"
                required
              />
            </label>
            <label className="block text-sm text-muted">
              Email address
              <input
                autoComplete="email"
                className="mt-2 h-12 w-full border-0 border-b border-line2 bg-transparent px-0 text-base text-ink placeholder:text-faint focus:border-pink focus:outline-none"
                maxLength={254}
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
          </div>

          <label className="block text-sm text-muted">
            What’s this about?
            <select
              className="mt-2 h-12 w-full border-0 border-b border-line2 bg-transparent px-0 text-base text-ink focus:border-pink focus:outline-none"
              defaultValue=""
              name="projectType"
              required
            >
              <option className="bg-surface" disabled value="">
                Choose a topic
              </option>
              <option className="bg-surface" value="Freelance project">
                Freelance project
              </option>
              <option className="bg-surface" value="Full-time role">
                Full-time role
              </option>
              <option className="bg-surface" value="Something else">
                Something else
              </option>
            </select>
          </label>

          <label className="block text-sm text-muted">
            A few details
            <textarea
              className="mt-2 min-h-32 w-full resize-y border-0 border-b border-line2 bg-transparent px-0 py-3 text-base leading-relaxed text-ink placeholder:text-faint focus:border-pink focus:outline-none"
              maxLength={4000}
              name="message"
              placeholder="What are you looking to build?"
              required
              rows={4}
            />
          </label>

          <button
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-pink px-5 text-sm font-medium text-[#0D0D0F] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-page"
            type="submit"
          >
            Prepare email
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </form>
      </div>
    </section>
  );
}
