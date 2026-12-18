import { useEffect, useState } from "react";
import { orbitingPortraits, stack, tools, personalInfo } from "../data/portfolioData.js";
import { ArrowLink, PortraitArt } from "./Visuals.jsx";
import TechBadge from "./TechBadge.jsx";
import MagicBento, { MagicBentoCard } from "../react-bits/MagicBento.jsx";

import { Icon } from "@iconify/react";



function TechMarquee({ items, duration, reverse = false }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className={`flex w-max gap-[10px] animate-scroll motion-reduce:animate-none ${reverse ? "[animation-direction:reverse]" : ""}`}
        style={{ "--dur": duration }}
      >
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <TechBadge name={item.name} icon={item.icon} key={`${item.name}-${index}`} className="flex shrink-0 items-center gap-2 rounded-[12px] border border-line bg-surface2 px-3 text-[.82rem] whitespace-nowrap text-ink" />
        ))}
      </div>
    </div>
  );
}

const continentPolygons = [
  [
    [78, 105],
    [91, 81],
    [119, 65],
    [148, 69],
    [170, 84],
    [184, 103],
    [174, 121],
    [158, 137],
    [148, 151],
    [128, 161],
    [116, 176],
    [103, 160],
    [96, 141],
    [84, 128],
  ],
  [
    [134, 160],
    [148, 164],
    [158, 177],
    [151, 190],
    [143, 180],
  ],
  [
    [157, 184],
    [176, 178],
    [194, 191],
    [202, 208],
    [194, 230],
    [190, 254],
    [179, 282],
    [165, 270],
    [169, 246],
    [158, 226],
    [153, 205],
  ],
  [
    [199, 106],
    [211, 94],
    [229, 96],
    [242, 105],
    [236, 117],
    [221, 120],
    [212, 130],
    [202, 120],
  ],
  [
    [209, 127],
    [231, 123],
    [251, 137],
    [260, 156],
    [254, 178],
    [244, 203],
    [231, 229],
    [218, 211],
    [214, 190],
    [203, 168],
  ],
  [
    [237, 105],
    [258, 92],
    [289, 91],
    [319, 100],
    [347, 109],
    [370, 126],
    [363, 143],
    [341, 149],
    [322, 162],
    [300, 154],
    [280, 168],
    [259, 154],
    [243, 137],
  ],
  [
    [280, 155],
    [293, 157],
    [304, 168],
    [301, 183],
    [292, 198],
    [284, 181],
    [276, 168],
  ],
  [
    [301, 180],
    [315, 183],
    [325, 195],
    [333, 207],
    [323, 214],
    [314, 202],
  ],
  [
    [318, 236],
    [338, 228],
    [359, 237],
    [371, 251],
    [364, 268],
    [345, 276],
    [326, 266],
    [316, 250],
  ],
  [
    [130, 59],
    [138, 46],
    [154, 43],
    [164, 53],
    [157, 66],
    [142, 68],
  ],
];

function isInsidePolygon(x, y, polygon) {
  let inside = false;
  for (
    let current = 0, previous = polygon.length - 1;
    current < polygon.length;
    previous = current++
  ) {
    const [currentX, currentY] = polygon[current];
    const [previousX, previousY] = polygon[previous];
    const crosses = currentY > y !== previousY > y;
    if (
      crosses &&
      x <
        ((previousX - currentX) * (y - currentY)) / (previousY - currentY) +
          currentX
    ) {
      inside = !inside;
    }
  }
  return inside;
}

const globeDots = [];
for (let y = 42; y <= 282; y += 7) {
  for (let x = 42; x <= 378; x += 7) {
    const onSphere = ((x - 210) / 184) ** 2 + ((y - 210) / 184) ** 2 <= 1;
    const onLand = continentPolygons.some((polygon) =>
      isInsidePolygon(x, y, polygon),
    );
    if (onSphere && onLand) globeDots.push([x, y]);
  }
}

function Globe() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[92px] left-1/2 z-0 h-[240px] w-[240px] -translate-x-1/2 min-[380px]:-bottom-[110px] min-[380px]:h-[290px] min-[380px]:w-[290px] sm:-bottom-[155px] sm:h-[400px] sm:w-[400px]"
    >
      <svg viewBox="0 0 420 420" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="globe-gradient" cx="41%" cy="28%">
            <stop offset="0%" stopColor="var(--surface-2)" />
            <stop offset="68%" stopColor="var(--bg)" />
            <stop offset="100%" stopColor="var(--bg-2)" />
          </radialGradient>
          <clipPath id="globe-clip">
            <circle cx="210" cy="210" r="184" />
          </clipPath>
        </defs>
        <circle
          cx="210"
          cy="210"
          r="184"
          fill="url(#globe-gradient)"
          stroke="var(--line-2)"
          strokeWidth="1.5"
        />
        <circle
          cx="210"
          cy="210"
          r="181"
          fill="none"
          stroke="var(--line)"
          strokeWidth="5"
        />
        <g clipPath="url(#globe-clip)">
          <g className="origin-center animate-[drift_20s_ease-in-out_infinite_alternate]">
            <g fill="var(--faint)" fillOpacity=".82">
              {globeDots.map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.15" />
              ))}
            </g>
            <g fill="none" stroke="var(--line-2)" strokeWidth="1.4" opacity=".92">
              <path d="M292 176 Q250 92 137 71" />
              <path d="M292 176 Q278 158 263 164" />
              <path d="M292 176 Q329 126 353 130" />
            </g>
            <g fill="#46ECD5">
              <circle r="2.5">
                <animateMotion
                  dur="5.4s"
                  repeatCount="indefinite"
                  path="M292 176 Q250 92 137 71"
                />
              </circle>
              <circle r="2.5">
                <animateMotion
                  dur="3.6s"
                  begin="-1.2s"
                  repeatCount="indefinite"
                  path="M292 176 Q278 158 263 164"
                />
              </circle>
              <circle r="2.5">
                <animateMotion
                  dur="4.6s"
                  begin="-2.1s"
                  repeatCount="indefinite"
                  path="M292 176 Q329 126 353 130"
                />
              </circle>
            </g>
            <g fill="var(--text)" opacity=".8">
              <circle cx="137" cy="71" r="3.2" />
              <circle cx="263" cy="164" r="3.2" />
              <circle cx="292" cy="176" r="4" />
              <circle cx="353" cy="130" r="3.2" />
            </g>
            <g
              fontFamily="JetBrains Mono,monospace"
              fontSize="7"
              fontWeight="500"
            >
              <rect x="117" y="48" width="43" height="18" rx="1" fill="var(--text)" />
              <text x="122" y="60" fill="var(--bg)">
                LONDON
              </text>
              <rect x="238" y="144" width="43" height="18" rx="1" fill="var(--text)" />
              <text x="243" y="156" fill="var(--bg)">
                DUBAI
              </text>
              <rect x="294" y="181" width="43" height="18" rx="1" fill="var(--text)" />
              <text x="299" y="193" fill="var(--bg)">
                INDIA
              </text>
              <rect x="344" y="107" width="42" height="18" rx="1" fill="var(--text)" />
              <text x="349" y="119" fill="var(--bg)">
                TOKYO
              </text>
            </g>
            <circle
              cx="292"
              cy="176"
              r="7"
              fill="none"
              stroke="#46ECD5"
              strokeOpacity=".75"
            >
              <animate
                attributeName="r"
                values="7;14;7"
                dur="2.5s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="stroke-opacity"
                values=".8;0;.8"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>
            <circle
              cx="292"
              cy="176"
              r="5"
              fill="#46ECD5"
              stroke="var(--bg)"
              strokeWidth="2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

const orbitSettings = {
  inner: {
    radius: 94,
    diameter: 188,
    imageSize: 50,
    duration: "22s",
    opacity: "opacity-100",
    blur: "",
    line: "border-white/50",
    reverse: false,
  },
  middle: {
    radius: 151,
    diameter: 302,
    imageSize: 44,
    duration: "34s",
    opacity: "opacity-75",
    blur: "blur-[.5px]",
    line: "border-white/40",
    reverse: true,
  },
  outer: {
    radius: 207,
    diameter: 414,
    imageSize: 38,
    duration: "48s",
    opacity: "opacity-40",
    blur: "blur-[2px]",
    line: "border-white/20",
    reverse: false,
  },
};

function OrbitPortraits() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 bottom-[64px] grid place-items-center overflow-hidden sm:bottom-[70px]"
    >
      <div className="relative h-[270px] w-full max-w-[560px] origin-center scale-[0.58] min-[360px]:scale-[0.68] min-[420px]:scale-[0.8] sm:scale-95 md:scale-100">
        {Object.entries(orbitSettings).map(([ring, settings]) => {
          const ringPortraits = orbitingPortraits.filter(
            (portrait) => portrait.ring === ring,
          );
          const orbitDirection = settings.reverse ? "reverse" : "normal";
          const counterDirection = settings.reverse ? "normal" : "reverse";
          return (
            <div
              key={ring}
              className="absolute left-1/2 top-1/2"
              style={{
                width: settings.diameter,
                height: settings.diameter,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div
                className="absolute inset-0 animate-spin motion-reduce:animate-none"
                style={{
                  animationDuration: settings.duration,
                  animationDirection: orbitDirection,
                }}
              >
                <div
                  className={`absolute inset-0 rounded-full border border-dashed ${settings.line}`}
                />
                {ringPortraits.map((portrait) => (
                  <span
                    key={portrait.image}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${portrait.angle}deg) translateX(${settings.radius}px) rotate(-${portrait.angle}deg)`,
                    }}
                  >
                    <span
                      className="block animate-spin motion-reduce:animate-none"
                      style={{
                        animationDuration: settings.duration,
                        animationDirection: counterDirection,
                      }}
                    >
                      <img
                        src={portrait.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`block rounded-full border border-white/25 object-cover shadow-[0_5px_18px_rgba(0,0,0,.45)] ${settings.opacity} ${settings.blur}`}
                        style={{
                          width: settings.imageSize,
                          height: settings.imageSize,
                        }}
                      />
                    </span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
        <span className="absolute left-1/2 top-1/2 grid h-[72px] w-[72px] sm:h-[96px] sm:w-[96px] -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded-full border-2 border-[#8991ff] bg-[#0d0d10] p-[4px] sm:p-[6px] shadow-[0_0_0_8px_rgba(103,111,255,.13),0_0_36px_rgba(87,99,255,.3)]">
          <span className="h-full w-full overflow-hidden rounded-full">
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </span>
        </span>
      </div>
    </div>
  );
}

function BentoHeading({
  label,
  children,
  centered = false,
  titleSize = "text-[1.1rem]",
}) {
  return (
    <div className={`relative z-10 ${centered ? "text-center" : ""}`}>
      <span className="mb-2 block font-mono text-[.68rem] uppercase tracking-[.14em] text-faint">
        {label}
      </span>
      <h3 className={`font-medium leading-[1.3] ${titleSize}`}>{children}</h3>
    </div>
  );
}

export default function BentoGrid() {
  const [clock, setClock] = useState("--:--:--");
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const update = () => setClock(format.format(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    const timer = window.setTimeout(() => setRevealed(true), 200);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
  }, []);
  const firstRow = stack.slice(0, 7);
  const secondRow = stack.slice(6);
  const reveal = `transition-[opacity,transform] duration-700 ${revealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`;

  return (
    <MagicBento className={`mt-4 ${reveal}`} glowColor="251, 100, 182">
      <MagicBentoCard className="magic-bento-card--wide flex min-h-[260px] flex-col items-center justify-end p-5 text-center sm:min-h-[340px] sm:p-[26px]">
        <OrbitPortraits />
        <BentoHeading
          label="How I work"
          centered
          titleSize="text-[clamp(1.1rem,2vw,1.4rem)]"
        >
          Clear communication, fast iterations, no surprises
        </BentoHeading>
      </MagicBentoCard>
      <MagicBentoCard className="magic-bento-card--stack min-h-[260px] p-5 sm:min-h-[340px] sm:p-[26px]">
        <BentoHeading label="Tech stack">
          The stack behind everything I ship
        </BentoHeading>
        <div className="mt-5 flex min-w-0 flex-1 flex-col justify-around gap-4 sm:mt-7 sm:gap-6">
          <TechMarquee items={firstRow} duration="96s" />
          <TechMarquee items={secondRow} duration="92s" reverse />
          <TechMarquee items={stack} duration="98s" />
        </div>
      </MagicBentoCard>
      <MagicBentoCard className="magic-bento-card--small min-h-[260px] p-5 sm:min-h-[300px] sm:p-[26px]">
        <BentoHeading label="What you get">
          Clean code, pixel-perfect UI, deployed &amp; scaling
        </BentoHeading>
        <img
          src="/assets/code.webp"
          alt="Codebase deployed to a live, scalable web product"
          loading="lazy"
          decoding="async"
          className="mt-2 h-[160px] w-full flex-1 object-contain sm:h-[190px]"
        />
      </MagicBentoCard>
      <MagicBentoCard className="magic-bento-card--small relative min-h-[260px] p-5 sm:min-h-[300px] sm:p-[26px]">
        <BentoHeading label="Flexible with timelines">
          Based in India, available globally
        </BentoHeading>
        <span className="relative z-10 mt-[14px] inline-flex items-center gap-2 rounded-full border border-line bg-surface2 px-3 py-1.5 font-mono text-[.76rem] text-muted">
          IST <b className="font-medium text-ink">{clock}</b>
        </span>
        <Globe />
      </MagicBentoCard>
      <MagicBentoCard className="magic-bento-card--last min-h-[260px] p-5 sm:min-h-[300px] sm:p-[26px]">
        <BentoHeading label="Uses">Check my favorite tools</BentoHeading>
        <div className="mt-5 grid grid-cols-2 gap-2.5 min-[380px]:grid-cols-3 sm:mt-6 sm:gap-3">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-line2 bg-surface2 p-2.5 text-center transition-colors hover:border-pink sm:p-3"
            >
              <Icon icon={tool.icon} className="h-6 w-6 shrink-0 text-ink sm:h-7 sm:w-7" />
              <span className="max-w-full truncate text-[.68rem] font-medium text-muted">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
        <ArrowLink href="#explore" className="mt-4">
          See the full list
        </ArrowLink>
      </MagicBentoCard>
    </MagicBento>
  );
}
