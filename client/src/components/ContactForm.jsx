import { useState } from "react";
import { ArrowUpRight, Check, Loader } from "lucide-react";
import { personalInfo } from "../data/portfolioData.js";
import { playSound } from "../lib/soundManager.js";
import { SocialIcon } from "./Visuals.jsx";
import SocialIcons from "./SocialIcons.jsx";

export default function ContactForm({ id = "contact-form" }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [result, setResult] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);
    formData.append("access_key", "9cc8bab0-622a-4580-a9ba-24250d128d84");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        playSound("success");
        setResult("Form Submitted Successfully");
        setIsSubmitted(true);
        event.target.reset();
      } else {
        setResult("Error: " + (data.message || "Submission failed"));
      }
    } catch (error) {
      setResult("Error: " + error.message);
    }
  }

  return (
    <section
      id={id}
      className="border-t border-line py-12 sm:py-[clamp(70px,10vw,120px)]"
    >
      <div className="mx-auto grid w-[min(100%-24px,1180px)] gap-8 sm:w-[min(100%-40px,1180px)] sm:gap-12 min-[900px]:grid-cols-[.85fr_1.15fr] min-[900px]:gap-20">
        <div>
          <span className="font-mono text-[.72rem] uppercase tracking-[.18em] text-muted">
            Start a conversation
          </span>
          <h2 className="mt-3 max-w-[12ch] font-serif text-[clamp(2rem,8.5vw,4.5rem)] leading-[.98] text-ink sm:mt-4">
            Have something in mind?
          </h2>
          <p className="mt-4 max-w-[42ch] text-[.95rem] leading-relaxed text-muted sm:mt-6 sm:text-[1.02rem]">
            Tell me a little about what you're working on. I'll get back to you
            as soon as I can.
          </p>
          <SocialIcons className="mt-4 justify-start"/>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-7">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-teal/20 text-teal">
                <Check size={32} />
              </div>
              <h3 className="font-serif text-2xl text-ink">Thank you!</h3>
              <p className="mt-2 text-muted">
                Your message has been sent successfully. I'll get back to you soon.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-7">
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
                What's this about?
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
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-pink px-5 text-sm font-medium text-[#0D0D0F] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-page disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                type="submit"
                disabled={result === "Sending..."}
              >
                {result === "Sending..." ? (
                  <>
                    <Loader size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </>
                )}
              </button>
            </>
          )}
          
          {result && !isSubmitted && result !== "Sending..." && (
            <p className="text-center text-sm text-amber">
              {result}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}