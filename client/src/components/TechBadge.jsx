import { Bot, Code2, Waves } from "lucide-react";
import {
  siChartdotjs,
  siExpo,
  siFramer,
  siGsap,
  siNextdotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siStripe,
  siTurborepo,
  siTypescript,
} from "simple-icons";

const brandIcons = {
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  Turborepo: siTurborepo,
  Stripe: siStripe,
  Prisma: siPrisma,
  Postgres: siPostgresql,
  "React Native": siReact,
  Expo: siExpo,
  Charts: siChartdotjs,
  "Framer Motion": siFramer,
  GSAP: siGsap,
};

const fallbackIcons = {
  "Web Audio": Waves,
  OpenAI: Bot,
};

const neutralBrands = new Set(["Next.js", "Prisma"]);

export default function TechBadge({ name, className = "" }) {
  const brandIcon = brandIcons[name];
  const FallbackIcon = fallbackIcons[name] || Code2;

  return (
    <span
      className={`inline-flex min-w-0 max-w-full shrink items-center gap-1.5 whitespace-nowrap ${className}`}
    >
      {brandIcon ? (
        <svg
          aria-hidden="true"
          viewBox={brandIcon.viewBox}
          className="h-3.5 w-3.5 shrink-0 fill-current"
          style={{
            color: neutralBrands.has(name)
              ? "currentColor"
              : `#${brandIcon.hex}`,
          }}
        >
          <path d={brandIcon.path} />
        </svg>
      ) : (
        <FallbackIcon
          aria-hidden="true"
          size={14}
          strokeWidth={1.8}
          className="shrink-0"
        />
      )}
      <span className="min-w-0 truncate">{name}</span>
    </span>
  );
}
