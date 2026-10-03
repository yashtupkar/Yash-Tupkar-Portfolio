// import { useEffect, useMemo, useState } from "react";
// import { ExternalLink, GitFork, Github, Star, Users } from "lucide-react";
// import { githubUsername } from "../data/portfolioData.js";
// import ScrollReveal from "./ScrollReveal.jsx";
// import { SectionTitle } from "./Visuals.jsx";

// const contributionColors = [
//   "var(--surface-2)",
//   "rgba(70,236,213,.3)",
//   "rgba(70,236,213,.55)",
//   "#46ECD5",
//   "#FB64B6",
// ];

// const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

// async function fetchJson(url, signal) {
//   const response = await fetch(url, { signal });
//   if (!response.ok) throw new Error(`Request failed: ${response.status}`);
//   return response.json();
// }

// // Fetch every page of the user's own repositories (not just the first 100).
// async function fetchAllRepos(baseUrl, signal) {
//   const all = [];
//   for (let page = 1; page <= 10; page += 1) {
//     const batch = await fetchJson(
//       `${baseUrl}/repos?per_page=100&type=owner&sort=updated&page=${page}`,
//       signal,
//     );
//     all.push(...batch);
//     if (batch.length < 100) break;
//   }
//   return all;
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

// function Stat({ icon: Icon, label, value, color, loading }) {
//   return (
//     <div className="flex min-h-[94px] items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3">
//       <div>
//         <p className="text-sm text-muted">{label}</p>
//         {loading ? (
//           <span
//             aria-label="Loading"
//             className="mt-2 block h-7 w-14 animate-pulse rounded bg-surface2"
//           />
//         ) : (
//           <p className="mt-1 text-2xl font-semibold text-ink">
//             {value?.toLocaleString() ?? "—"}
//           </p>
//         )}
//       </div>
//       <Icon aria-hidden="true" size={19} style={{ color }} />
//     </div>
//   );
// }

// function ContributionCalendar({ days, label }) {
//   const weeks = useMemo(() => buildWeeks(days), [days]);
//   const total = useMemo(
//     () => days.reduce((sum, day) => sum + day.count, 0),
//     [days],
//   );

//   return (
//     <div className="overflow-x-auto pb-2">
//       <div className="w-max">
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
//                 style={{ backgroundColor: color }}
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
//   const [repoStats, setRepoStats] = useState(null);
//   const [activity, setActivity] = useState(null); // { days, totals }
//   const [selected, setSelected] = useState("last"); // "last" | "2025" | ...
//   const [errors, setErrors] = useState({});
//   const [done, setDone] = useState(false);

//   useEffect(() => {
//     const controller = new AbortController();
//     const { signal } = controller;
//     const baseUrl = `https://api.github.com/users/${githubUsername}`;

//     async function load() {
//       // Independent requests: if one fails (e.g. API rate limit), the rest
//       // of the section still renders.
//       const [p, r, a] = await Promise.allSettled([
//         fetchJson(baseUrl, signal),
//         fetchAllRepos(baseUrl, signal),
//         fetchJson(
//           `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=all`,
//           signal,
//         ),
//       ]);
//       if (signal.aborted) return;

//       const failed = {};

//       if (p.status === "fulfilled") setProfile(p.value);
//       else failed.profile = true;

//       if (r.status === "fulfilled") {
//         setRepoStats({
//           stars: r.value.reduce((s, repo) => s + repo.stargazers_count, 0),
//           forks: r.value.reduce((s, repo) => s + repo.forks_count, 0),
//         });
//       } else failed.repos = true;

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
//       <div className="mx-auto w-[min(100%-40px,1180px)]">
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
//                   hasAnyError
//                     ? "bg-amber"
//                     : loading
//                       ? "animate-pulse bg-faint"
//                       : "bg-teal"
//                 }`}
//               />
//               {hasAnyError
//                 ? "Partially unavailable"
//                 : loading
//                   ? "Loading GitHub"
//                   : "Live GitHub data"}
//             </span>
//           </div>

//           <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_220px]">
//             <div className="min-w-0 rounded-lg border border-line p-4 sm:p-5">
//               {activity ? (
//                 <>
//                   <div className="mb-5 flex items-start justify-between gap-4">
//                     <div>
//                       <p className="font-serif text-3xl text-ink">
//                         {periodTotal.toLocaleString()}
//                       </p>
//                       <p className="mt-1 text-sm text-muted">
//                         contributions {periodLabel}
//                         <span className="text-faint">
//                           {" "}
//                           · {allTimeTotal.toLocaleString()} all time
//                         </span>
//                       </p>
//                     </div>
//                     <a
//                       href={`https://github.com/${githubUsername}?tab=overview`}
//                       target="_blank"
//                       rel="noreferrer"
//                       aria-label="View contribution activity on GitHub"
//                       className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface2 hover:text-ink"
//                     >
//                       <ExternalLink size={16} aria-hidden="true" />
//                     </a>
//                   </div>

//                   <div
//                     role="tablist"
//                     aria-label="Select contribution period"
//                     className="mb-4 flex flex-wrap gap-2"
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
//                 <p role="status" className="py-8 text-sm text-muted">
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

//             <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
//               <Stat
//                 icon={Users}
//                 label="Followers"
//                 value={profile?.followers}
//                 color="#FB64B6"
//                 loading={loading}
//               />
//               <Stat
//                 icon={Github}
//                 label="Repositories"
//                 value={profile?.public_repos}
//                 color="#46ECD5"
//                 loading={loading}
//               />
//               <Stat
//                 icon={GitFork}
//                 label="Forks"
//                 value={repoStats?.forks}
//                 color="#46ECD5"
//                 loading={loading}
//               />
//               <Stat
//                 icon={Star}
//                 label="GitHub stars"
//                 value={repoStats?.stars}
//                 color="#FFBB3D"
//                 loading={loading}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </ScrollReveal>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { githubUsername } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.jsx";
import { SectionTitle } from "./Visuals.jsx";

// GitHub's own contribution palette (dark theme): level 0 -> 4
const contributionColors = [
  "#161b22",
  "#0e4429",
  "#006d32",
  "#26a641",
  "#39d353",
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

function ContributionCalendar({ days, label }) {
  const weeks = useMemo(() => buildWeeks(days), [days]);
  const total = useMemo(
    () => days.reduce((sum, day) => sum + day.count, 0),
    [days],
  );

  return (
    // mx-auto centers the calendar; when it is wider than the screen it simply
    // scrolls horizontally instead of being clipped.
    <div className="overflow-x-auto pb-2">
      <div className="mx-auto w-max">
        <div className="flex gap-[3px]">
          {/* Weekday labels */}
          <div className="mr-1 grid grid-rows-7 gap-[3px] pt-[18px]">
            {WEEKDAY_LABELS.map((name, i) => (
              <span
                key={i}
                className="h-[13px] font-mono text-[.58rem] leading-[13px] text-faint"
              >
                {name}
              </span>
            ))}
          </div>

          <div>
            {/* Month labels */}
            <div className="mb-1 flex h-[14px] gap-[3px]">
              {weeks.map((week, index) => {
                const monthStart = week.find(
                  (day) => day && day.date.endsWith("-01"),
                );
                const month = monthStart
                  ? toDate(monthStart.date).toLocaleString("en-US", {
                      month: "short",
                    })
                  : "";
                return (
                  <span
                    key={index}
                    className="w-[13px] whitespace-nowrap font-mono text-[.58rem] text-faint"
                  >
                    {month}
                  </span>
                );
              })}
            </div>

            {/* Day grid: one column per week */}
            <div
              role="img"
              aria-label={`${total.toLocaleString()} GitHub contributions ${label}`}
              className="flex gap-[3px]"
            >
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="grid grid-rows-7 gap-[3px]">
                  {week.map((day, dayIndex) =>
                    day ? (
                      <span
                        key={day.date}
                        title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${toDate(day.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`}
                        className="h-[13px] w-[13px] rounded-[3px]"
                        style={{
                          backgroundColor:
                            contributionColors[
                              Math.min(day.level, contributionColors.length - 1)
                            ],
                          boxShadow: "inset 0 0 0 1px rgba(255,255,255,.05)",
                        }}
                      />
                    ) : (
                      <span
                        key={`pad-${dayIndex}`}
                        className="h-[13px] w-[13px]"
                      />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 text-xs text-muted">
          <span>Daily contributions {label}</span>
          <span className="flex shrink-0 items-center gap-1.5">
            Less
            {contributionColors.map((color) => (
              <span
                key={color}
                aria-hidden="true"
                className="h-3 w-3 rounded-[3px]"
                style={{
                  backgroundColor: color,
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,.05)",
                }}
              />
            ))}
            More
          </span>
        </div>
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

  const hasAnyError = Object.keys(errors).length > 0;
  const loading = !done;

  return (
    <ScrollReveal
      as="section"
      className="border-y border-line py-[clamp(72px,9vw,120px)]"
    >
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Open source">
          Code &amp;{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            Contributions
          </span>
        </SectionTitle>

        <div className="overflow-hidden rounded-xl border border-line2 bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-w-0 items-center gap-3"
            >
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt=""
                  className="h-11 w-11 rounded-full border border-line2 object-cover"
                />
              ) : (
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line2 bg-surface2 text-muted">
                  <Github size={20} aria-hidden="true" />
                </span>
              )}
              <span className="min-w-0">
                <span className="block truncate font-medium text-ink">
                  {profile?.name || githubUsername}
                </span>
                <span className="mt-0.5 block text-sm text-muted">
                  @{githubUsername}
                </span>
              </span>
              <ExternalLink
                size={14}
                aria-hidden="true"
                className="text-faint transition-colors group-hover:text-ink"
              />
            </a>
            <span className="inline-flex items-center gap-2 font-mono text-[.65rem] uppercase tracking-[.12em] text-muted">
              <span
                className={`h-2 w-2 rounded-full ${
                  errors.activity
                    ? "bg-amber"
                    : loading
                      ? "animate-pulse bg-faint"
                      : "bg-teal"
                }`}
              />
              {errors.activity
                ? "Unavailable"
                : loading
                  ? "Loading GitHub"
                  : "Live GitHub data"}
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <div className="min-w-0 rounded-lg border border-line p-4 sm:p-6">
              {activity ? (
                <>
                  <div className="mb-5 text-center">
                    <p className="font-serif text-3xl text-ink">
                      {periodTotal.toLocaleString()}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      contributions {periodLabel}
                      <span className="text-faint">
                        {" "}
                        · {allTimeTotal.toLocaleString()} all time
                      </span>
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Select contribution period"
                    className="mb-5 flex flex-wrap justify-center gap-2"
                  >
                    {["last", ...years].map((option) => (
                      <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={selected === option}
                        onClick={() => setSelected(option)}
                        className={`rounded-full border px-3 py-1 font-mono text-[.65rem] uppercase tracking-[.1em] transition-colors ${
                          selected === option
                            ? "border-teal text-ink"
                            : "border-line text-muted hover:text-ink"
                        }`}
                      >
                        {option === "last" ? "Last year" : option}
                      </button>
                    ))}
                  </div>

                  <ContributionCalendar
                    days={visibleDays}
                    label={periodLabel}
                  />
                </>
              ) : errors.activity ? (
                <p
                  role="status"
                  className="py-8 text-center text-sm text-muted"
                >
                  Contribution calendar is temporarily unavailable. Visit the
                  GitHub profile to see current activity.
                </p>
              ) : (
                <div
                  role="status"
                  className="h-[170px] animate-pulse rounded-lg bg-surface2"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}