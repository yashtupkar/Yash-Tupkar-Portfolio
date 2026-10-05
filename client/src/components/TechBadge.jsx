import { Icon } from "@iconify/react";
import { stack } from "../data/portfolioData.js";



export default function TechBadge({
  name,
  icon,
  className = "",
  iconClassName = "h-[16px] w-[16px]",
  labelClassName = "",
}) {
  const stackIcon = stack.find((item) => item.name === name)?.icon;
  const iconName = icon || stackIcon || "lucide:code-2";

  return (
    <span
      className={`inline-flex h-8 min-w-0 max-w-full shrink items-center gap-2 rounded-[9px] border border-line2 bg-white dark:bg-black/50 px-3 font-mono text-[.72rem] font-medium tracking-[.01em] text-ink whitespace-nowrap transition-colors hover:border-pink ${className}`}
    >
      <Icon
        icon={iconName}
        color="currentColor"
        className={`shrink-0 ${iconClassName}`}
      />
      <span className={`min-w-0 truncate ${labelClassName}`}>{name}</span>
    </span>
  );
}
