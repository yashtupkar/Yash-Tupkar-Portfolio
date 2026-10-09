import { useEffect, useState } from "react";

const LOAD_MS = 2200; // time to count 0 -> 100
const HOLD_MS = 250; // pause on 100 before leaving
const EXIT_MS = 600; // fade out duration

// Smooth start, smooth finish
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function ScreeningScreen() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState("load"); // load -> exit -> gone

  useEffect(() => {
    let raf;
    let exitTimer;
    let doneTimer;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / LOAD_MS, 1);
      setCount(Math.round(easeInOut(t) * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => setPhase("exit"), HOLD_MS);
        doneTimer = window.setTimeout(
          () => setPhase("gone"),
          HOLD_MS + EXIT_MS
        );
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "gone") return null;
  const exiting = phase === "exit";

  return (
    <div
      role="status"
      aria-label={`Loading ${count} percent`}
      className="fixed inset-0 z-[200] flex min-h-screen w-full flex-col items-center justify-center bg-page text-ink"
      style={{
        opacity: exiting ? 0 : 1,
        transition: `opacity ${EXIT_MS}ms ease`,
        pointerEvents: exiting ? "none" : "auto",
      }}
    >
      {/* Counter */}
      <div className="flex items-start leading-none" aria-hidden="true">
        <span
          className="font-serif text-[clamp(5rem,18vw,10rem)] font-normal tabular-nums tracking-tight"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {count}
        </span>
        <span className="mt-[.6em] font-mono text-[clamp(.9rem,2.4vw,1.4rem)] text-muted">
          %
        </span>
      </div>

      {/* Thin progress line */}
      <div
        className="mt-8 h-px w-48 overflow-hidden bg-line2 sm:w-64"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-pink"
          style={{ transform: `scaleX(${count / 100})` }}
        />
      </div>
    </div>
  );
}