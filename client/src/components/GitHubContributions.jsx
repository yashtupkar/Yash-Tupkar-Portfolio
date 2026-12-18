// import { useEffect, useMemo, useState } from "react";
// import { ExternalLink, Github } from "lucide-react";
// import { githubUsername } from "../data/portfolioData.js";
// import ScrollReveal from "./ScrollReveal.jsx";
// import { SectionTitle } from "./Visuals.jsx";

// // GitHub's own contribution palette (dark theme): level 0 -> 4
// const contributionColors = [
//   "#161b22",
//   "#0e4429",
//   "#006d32",
//   "#26a641",
//   "#39d353",
// ];

// const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

// async function fetchJson(url, signal) {
//   const response = await fetch(url, { signal });
//   if (!response.ok) throw new Error(`Request failed: ${response.status}`);
//   return response.json();
// }

// const toDate = (iso) => new Date(`${iso}T00:00:00`);

// // Group days into GitHub-style columns (Sunday -> Saturday), padding the
// // first week so every day lands on the correct weekday row.
// function buildWeeks(days) {
//   if (!days.length) return [];
//   const padded = [...Array(toDate(days[0].date).getDay()).fill(null), ...days];
//   return Array.from({ length: Math.ceil(padded.length / 7) }, (_, i) =>
//     padded.slice(i * 7, i * 7 + 7),
//   );
// }

// function ContributionCalendar({ days, label }) {
//   const weeks = useMemo(() => buildWeeks(days), [days]);
//   const total = useMemo(
//     () => days.reduce((sum, day) => sum + day.count, 0),
//     [days],
//   );

//   return (
//     // mx-auto centers the calendar; when it is wider than the screen it simply
//     // scrolls horizontally instead of being clipped.
//     <div className="overflow-x-auto pb-2">
//       <div className="mx-auto w-max">
//         <div className="flex gap-[3px]">
//           {/* Weekday labels */}
//           <div className="mr-1 grid grid-rows-7 gap-[3px] pt-[18px]">
//             {WEEKDAY_LABELS.map((name, i) => (
//               <span
//                 key={i}
//                 className="h-[13px] font-mono text-[.58rem] leading-[13px] text-faint"
//               >
//                 {name}
//               </span>
//             ))}
//           </div>

//           <div>
//             {/* Month labels */}
//             <div className="mb-1 flex h-[14px] gap-[3px]">
//               {weeks.map((week, index) => {
//                 const monthStart = week.find(
//                   (day) => day && day.date.endsWith("-01"),
//                 );
//                 const month = monthStart
//                   ? toDate(monthStart.date).toLocaleString("en-US", {
//                       month: "short",
//                     })
//                   : "";
//                 return (
//                   <span
//                     key={index}
//                     className="w-[13px] whitespace-nowrap font-mono text-[.58rem] text-faint"
//                   >
//                     {month}
//                   </span>
//                 );
//               })}
//             </div>

//             {/* Day grid: one column per week */}
//             <div
//               role="img"
//               aria-label={`${total.toLocaleString()} GitHub contributions ${label}`}
//               className="flex gap-[3px]"
//             >
//               {weeks.map((week, weekIndex) => (
//                 <div key={weekIndex} className="grid grid-rows-7 gap-[3px]">
//                   {week.map((day, dayIndex) =>
//                     day ? (
//                       <span
//                         key={day.date}
//                         title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${toDate(day.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`}
//                         className="h-[13px] w-[13px] rounded-[3px]"
//                         style={{
//                           backgroundColor:
//                             contributionColors[
//                               Math.min(day.level, contributionColors.length - 1)
//                             ],
//                           boxShadow: "inset 0 0 0 1px rgba(255,255,255,.05)",
//                         }}
//                       />
//                     ) : (
//                       <span
//                         key={`pad-${dayIndex}`}
//                         className="h-[13px] w-[13px]"
//                       />
//                     ),
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="mt-3 flex items-center justify-between gap-4 text-xs text-muted">
//           <span>Daily contributions {label}</span>
//           <span className="flex shrink-0 items-center gap-1.5">
//             Less
//             {contributionColors.map((color) => (
//               <span
//                 key={color}
//                 aria-hidden="true"
//                 className="h-3 w-3 rounded-[3px]"
//                 style={{
//                   backgroundColor: color,
//                   boxShadow: "inset 0 0 0 1px rgba(255,255,255,.05)",
//                 }}
//               />
//             ))}
//             More
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function GitHubContributions() {
//   const [profile, setProfile] = useState(null);
//   const [activity, setActivity] = useState(null); // { days, totals }
//   const [selected, setSelected] = useState("last"); // "last" | "2025" | ...
//   const [errors, setErrors] = useState({});
//   const [done, setDone] = useState(false);

//   useEffect(() => {
//     const controller = new AbortController();
//     const { signal } = controller;

//     async function load() {
//       // Independent requests: if the profile call fails (e.g. API rate limit),
//       // the calendar still renders.
//       const [p, a] = await Promise.allSettled([
//         fetchJson(`https://api.github.com/users/${githubUsername}`, signal),
//         fetchJson(
//           `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=all`,
//           signal,
//         ),
//       ]);
//       if (signal.aborted) return;

//       const failed = {};

//       if (p.status === "fulfilled") setProfile(p.value);
//       else failed.profile = true;

//       if (a.status === "fulfilled") {
//         const days = [...a.value.contributions].sort((x, y) =>
//           x.date.localeCompare(y.date),
//         );
//         setActivity({ days, totals: a.value.total });
//       } else failed.activity = true;

//       setErrors(failed);
//       setDone(true);
//     }

//     load();
//     return () => controller.abort();
//   }, []);

//   const years = useMemo(
//     () =>
//       activity
//         ? Object.keys(activity.totals)
//             .filter((key) => /^\d{4}$/.test(key))
//             .sort((x, y) => y - x)
//         : [],
//     [activity],
//   );

//   const { visibleDays, periodLabel, periodTotal } = useMemo(() => {
//     if (!activity) return { visibleDays: [], periodLabel: "", periodTotal: 0 };

//     let days;
//     let label;
//     if (selected === "last") {
//       const cutoff = new Date();
//       cutoff.setDate(cutoff.getDate() - 365);
//       const cutoffIso = cutoff.toISOString().slice(0, 10);
//       days = activity.days.filter((day) => day.date > cutoffIso);
//       label = "over the last year";
//     } else {
//       days = activity.days.filter((day) => day.date.startsWith(selected));
//       label = `in ${selected}`;
//     }
//     return {
//       visibleDays: days,
//       periodLabel: label,
//       periodTotal: days.reduce((sum, day) => sum + day.count, 0),
//     };
//   }, [activity, selected]);

//   const allTimeTotal = useMemo(
//     () =>
//       activity
//         ? Object.values(activity.totals).reduce((sum, n) => sum + n, 0)
//         : 0,
//     [activity],
//   );

//   const hasAnyError = Object.keys(errors).length > 0;
//   const loading = !done;

//   return (
//     <ScrollReveal
//       as="section"
//       className="border-y border-line py-[clamp(72px,9vw,120px)]"
//     >
//       <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
//         <SectionTitle eyebrow="Open source">
//           Code &amp;{" "}
//           <span className="bg-accent bg-clip-text font-serif italic text-transparent">
//             Contributions
//           </span>
//         </SectionTitle>

//         <div className="overflow-hidden rounded-xl border border-line2 bg-surface">
//           <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
//             <a
//               href={`https://github.com/${githubUsername}`}
//               target="_blank"
//               rel="noreferrer"
//               className="group inline-flex min-w-0 items-center gap-3"
//             >
//               {profile?.avatar_url ? (
//                 <img
//                   src={profile.avatar_url}
//                   alt=""
//                   className="h-11 w-11 rounded-full border border-line2 object-cover"
//                 />
//               ) : (
//                 <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line2 bg-surface2 text-muted">
//                   <Github size={20} aria-hidden="true" />
//                 </span>
//               )}
//               <span className="min-w-0">
//                 <span className="block truncate font-medium text-ink">
//                   {profile?.name || githubUsername}
//                 </span>
//                 <span className="mt-0.5 block text-sm text-muted">
//                   @{githubUsername}
//                 </span>
//               </span>
//               <ExternalLink
//                 size={14}
//                 aria-hidden="true"
//                 className="text-faint transition-colors group-hover:text-ink"
//               />
//             </a>
//             <span className="inline-flex items-center gap-2 font-mono text-[.65rem] uppercase tracking-[.12em] text-muted">
//               <span
//                 className={`h-2 w-2 rounded-full ${
//                   errors.activity
//                     ? "bg-amber"
//                     : loading
//                       ? "animate-pulse bg-faint"
//                       : "bg-teal"
//                 }`}
//               />
//               {errors.activity
//                 ? "Unavailable"
//                 : loading
//                   ? "Loading GitHub"
//                   : "Live GitHub data"}
//             </span>
//           </div>

//           <div className="p-4 sm:p-6">
//             <div className="min-w-0 rounded-lg border border-line p-4 sm:p-6">
//               {activity ? (
//                 <>
//                   <div className="mb-5 text-center">
//                     <p className="font-serif text-3xl text-ink">
//                       {periodTotal.toLocaleString()}
//                     </p>
//                     <p className="mt-1 text-sm text-muted">
//                       contributions {periodLabel}
//                       <span className="text-faint">
//                         {" "}
//                         · {allTimeTotal.toLocaleString()} all time
//                       </span>
//                     </p>
//                   </div>

//                   <div
//                     role="tablist"
//                     aria-label="Select contribution period"
//                     className="mb-5 flex flex-wrap justify-center gap-2"
//                   >
//                     {["last", ...years].map((option) => (
//                       <button
//                         key={option}
//                         type="button"
//                         role="tab"
//                         aria-selected={selected === option}
//                         onClick={() => setSelected(option)}
//                         className={`rounded-full border px-3 py-1 font-mono text-[.65rem] uppercase tracking-[.1em] transition-colors ${
//                           selected === option
//                             ? "border-teal text-ink"
//                             : "border-line text-muted hover:text-ink"
//                         }`}
//                       >
//                         {option === "last" ? "Last year" : option}
//                       </button>
//                     ))}
//                   </div>

//                   <ContributionCalendar
//                     days={visibleDays}
//                     label={periodLabel}
//                   />
//                 </>
//               ) : errors.activity ? (
//                 <p
//                   role="status"
//                   className="py-8 text-center text-sm text-muted"
//                 >
//                   Contribution calendar is temporarily unavailable. Visit the
//                   GitHub profile to see current activity.
//                 </p>
//               ) : (
//                 <div
//                   role="status"
//                   className="h-[170px] animate-pulse rounded-lg bg-surface2"
//                 />
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </ScrollReveal>
//   );
// }

import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { githubUsername } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.jsx";
import { SectionTitle } from "./Visuals.jsx";

// Level 0 uses a theme token; levels 1-4 are one green at rising opacity,
// so the scale works on both light and dark surfaces.
const levelClasses = [
  "bg-surface2",
  "bg-[#26a641]/30",
  "bg-[#26a641]/55",
  "bg-[#26a641]/80",
  "bg-[#26a641]",
];

const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

const toDate = (iso) => new Date(`${iso}T00:00:00`);

// Group days into GitHub-style columns (Sunday -> Saturday), padding the
// first week so every day lands on the correct weekday row.
function buildWeeks(days) {
  if (!days.length) return [];
  const padded = [...Array(toDate(days[0].date).getDay()).fill(null), ...days];
  return Array.from({ length: Math.ceil(padded.length / 7) }, (_, i) =>
    padded.slice(i * 7, i * 7 + 7),
  );
}

const MIN_CELL = 9; // px, smallest block before the grid scrolls
const MAX_CELL = 22; // px, largest block on wide screens
const GAP = 3; // px
const LABEL_COL = 32; // px, approx. width of the weekday label column

function ContributionCalendar({ days, label, total }) {
  const weeks = useMemo(() => buildWeeks(days), [days]);
  const scrollRef = useRef(null);

  // Show the most recent weeks first when the grid has to scroll.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [weeks]);

  const count = weeks.length;

  return (
    <div>
      <div ref={scrollRef} className="overflow-x-auto pb-1">
        <div
          role="img"
          aria-label={`${total.toLocaleString()} GitHub contributions ${label}`}
          className="mx-auto grid gap-[3px]"
          style={{
            minWidth: count * (MIN_CELL + GAP) + LABEL_COL,
            maxWidth: count * (MAX_CELL + GAP) + LABEL_COL,
            gridTemplateColumns: `auto repeat(${count}, minmax(${MIN_CELL}px, 1fr))`,
            gridTemplateRows: "14px repeat(7, auto)",
          }}
        >
          {/* Month labels (row 1) */}
          {weeks.map((week, index) => {
            const monthStart = week.find(
              (day) => day && day.date.endsWith("-01"),
            );
            if (!monthStart) return null;
            return (
              <span
                key={`m-${index}`}
                style={{ gridRow: 1, gridColumn: index + 2 }}
                className="whitespace-nowrap font-mono text-[.55rem] leading-[14px] text-faint sm:text-[.65rem]"
              >
                {toDate(monthStart.date).toLocaleString("en-US", {
                  month: "short",
                })}
              </span>
            );
          })}

          {/* Weekday labels (column 1) */}
          {WEEKDAY_LABELS.map((name, i) =>
            name ? (
              <span
                key={`w-${i}`}
                style={{ gridRow: i + 2, gridColumn: 1 }}
                className="self-center pr-1 font-mono text-[.55rem] leading-none text-faint sm:text-[.65rem]"
              >
                {name}
              </span>
            ) : null,
          )}

          {/* Day cells: square, sized by their column */}
          {weeks.map((week, weekIndex) =>
            week.map((day, dayIndex) =>
              day ? (
                <span
                  key={day.date}
                  title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${toDate(day.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`}
                  style={{ gridRow: dayIndex + 2, gridColumn: weekIndex + 2 }}
                  className={`aspect-square w-full self-start rounded-[2px] ring-1 ring-inset ring-line sm:rounded-[3px] ${
                    levelClasses[Math.min(day.level, levelClasses.length - 1)]
                  }`}
                />
              ) : null,
            ),
          )}
        </div>
      </div>

      {/* Legend stays visible while the grid scrolls */}
      <div className="mt-2 flex items-center justify-end gap-1.5 text-[.65rem] text-muted sm:text-xs">
        Less
        {levelClasses.map((cls) => (
          <span
            key={cls}
            aria-hidden="true"
            className={`h-[10px] w-[10px] rounded-[2px] ring-1 ring-inset ring-line sm:h-3 sm:w-3 ${cls}`}
          />
        ))}
        More
      </div>
    </div>
  );
}

export default function GitHubContributions() {
  const [profile, setProfile] = useState(null);
  const [activity, setActivity] = useState(null); // { days, totals }
  const [selected, setSelected] = useState("last"); // "last" | "2025" | ...
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      // Independent requests: if the profile call fails (e.g. API rate limit),
      // the calendar still renders.
      const [p, a] = await Promise.allSettled([
        fetchJson(`https://api.github.com/users/${githubUsername}`, signal),
        fetchJson(
          `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=all`,
          signal,
        ),
      ]);
      if (signal.aborted) return;

      const failed = {};

      if (p.status === "fulfilled") setProfile(p.value);
      else failed.profile = true;

      if (a.status === "fulfilled") {
        const days = [...a.value.contributions].sort((x, y) =>
          x.date.localeCompare(y.date),
        );
        setActivity({ days, totals: a.value.total });
      } else failed.activity = true;

      setErrors(failed);
      setDone(true);
    }

    load();
    return () => controller.abort();
  }, []);

  const years = useMemo(
    () =>
      activity
        ? Object.keys(activity.totals)
            .filter((key) => /^\d{4}$/.test(key))
            .sort((x, y) => y - x)
        : [],
    [activity],
  );

  const { visibleDays, periodLabel, periodTotal } = useMemo(() => {
    if (!activity) return { visibleDays: [], periodLabel: "", periodTotal: 0 };

    let days;
    let label;
    if (selected === "last") {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - 365);
      const cutoffIso = cutoff.toISOString().slice(0, 10);
      days = activity.days.filter((day) => day.date > cutoffIso);
      label = "over the last year";
    } else {
      days = activity.days.filter((day) => day.date.startsWith(selected));
      label = `in ${selected}`;
    }
    return {
      visibleDays: days,
      periodLabel: label,
      periodTotal: days.reduce((sum, day) => sum + day.count, 0),
    };
  }, [activity, selected]);

  const allTimeTotal = useMemo(
    () =>
      activity
        ? Object.values(activity.totals).reduce((sum, n) => sum + n, 0)
        : 0,
    [activity],
  );

  const loading = !done;

  return (
    <ScrollReveal
      as="section"
      className="border-y border-line py-[clamp(56px,7vw,88px)]"
    >
      <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Open Source">
          Building in{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            public
          </span>
        </SectionTitle>

        <div className="overflow-hidden rounded-xl border border-line2 bg-surface">
          {/* Header: profile + status */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-w-0 items-center gap-2.5"
            >
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 rounded-full border border-line2 object-cover"
                />
              ) : (
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line2 bg-surface2 text-muted">
                  <Github size={16} aria-hidden="true" />
                </span>
              )}
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-sm font-medium text-ink">
                  {profile?.name || githubUsername}
                </span>
                <span className="block text-xs text-muted">
                  @{githubUsername}
                </span>
              </span>
              <ExternalLink
                size={13}
                aria-hidden="true"
                className="text-faint transition-colors group-hover:text-ink"
              />
            </a>

            <span className="inline-flex items-center gap-2 font-mono text-[.6rem] uppercase tracking-[.12em] text-muted">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  errors.activity
                    ? "bg-amber"
                    : loading
                      ? "animate-pulse bg-faint"
                      : "bg-teal"
                }`}
              />
              {errors.activity ? "Unavailable" : loading ? "Loading" : "Live"}
            </span>
          </div>

          {/* Body */}
          <div className="px-3 py-3 sm:px-5 sm:py-4">
            {activity ? (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <p className="text-sm text-muted">
                    <span className="mr-1.5 font-serif text-2xl text-ink">
                      {periodTotal.toLocaleString()}
                    </span>
                    contributions {periodLabel}
                    <span className="text-faint">
                      {" "}
                      · {allTimeTotal.toLocaleString()} all time
                    </span>
                  </p>

                  <div
                    role="tablist"
                    aria-label="Select contribution period"
                    className="flex flex-wrap gap-1.5"
                  >
                    {["last", ...years].map((option) => (
                      <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={selected === option}
                        onClick={() => setSelected(option)}
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[.6rem] uppercase tracking-[.1em] transition-colors ${
                          selected === option
                            ? "border-teal text-ink"
                            : "border-line text-muted hover:text-ink"
                        }`}
                      >
                        {option === "last" ? "Last year" : option}
                      </button>
                    ))}
                  </div>
                </div>

                <ContributionCalendar
                  days={visibleDays}
                  label={periodLabel}
                  total={periodTotal}
                />
              </>
            ) : errors.activity ? (
              <p role="status" className="py-6 text-center text-sm text-muted">
                Contribution calendar is temporarily unavailable. Visit the
                GitHub profile to see current activity.
              </p>
            ) : (
              <div
                role="status"
                className="h-[140px] animate-pulse rounded-lg bg-surface2"
              />
            )}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}