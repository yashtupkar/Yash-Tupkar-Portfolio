// export default function PageFrame({ children, className = "" }) {
//   return (
//     <div
//       className={`relative mx-auto w-[min(100%-24px,1320px)] border-x border-line2 sm:w-[min(100%-48px,1320px)] ${className}`}
//     >
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-y-0 left-0 hidden w-[10px] -translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-y-0 right-0 hidden w-[10px] translate-x-full [background:repeating-linear-gradient(135deg,transparent_0_3px,var(--line-2)_3px_4px)] min-[1380px]:block"
//       />
//       {children}
//     </div>
//   );
// }
export default function PageFrame({ children, className = "" }) {
  return (
    <div
      className={`relative mx-auto w-[min(100%-16px,1320px)] md:border-x md:border-line2 sm:w-[min(100%-48px,1320px)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[20px] -translate-x-full border-x border-line2 [background:repeating-linear-gradient(45deg,transparent_0_3px,var(--line-2)_3px_4px)] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[20px] translate-x-full border-x border-line2 [background:repeating-linear-gradient(45deg,transparent_0_3px,var(--line-2)_3px_4px)] md:block"
      />
      {children}
    </div>
  );
}