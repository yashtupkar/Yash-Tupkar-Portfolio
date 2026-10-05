import { Icon } from "@iconify/react";

const iconMap = {
  "Next.js": "logos:nextjs",
  TypeScript: "logos:typescript-icon",
  Turborepo: "logos:turborepo-icon",
  Stripe: "logos:stripe",
  Prisma: "logos:prisma",
  Postgres: "logos:postgresql",
  "React Native": "logos:react",
  React: "logos:react",
  Expo: "logos:expo-icon",
  Charts: "logos:chartjs",
  "Framer Motion": "logos:framer",
  GSAP: "logos:gsap",
  "Web Audio": "logos:webaudio",
  OpenAI: "logos:openai-icon",
  "Tailwind CSS": "logos:tailwindcss-icon",
  Tailwind: "logos:tailwindcss-icon",
  "Drizzle ORM": "logos:drizzle-icon",
  "Motion.dev": "logos:motion-icon",
  "Shadcn UI": "simple-icons:shadcnui",
  Serwist: "logos:serwist",
  Zod: "logos:zod",
  Recharts: "logos:recharts",
  Node: "logos:nodejs-icon",
  "Node.js": "logos:nodejs-icon",
  Supabase: "logos:supabase-icon",
  Vite: "logos:vitejs",
  MongoDB: "logos:mongodb-icon",
  PostgreSQL: "logos:postgresql",
  Docker: "logos:docker-icon",
  GitHub: "mdi:github",
  Vercel: "logos:vercel-icon",
  Figma: "logos:figma",
};

export default function TechBadge({ name, className = "" }) {
  const iconName = iconMap[name] || "lucide:code-2";

  return (
    <span
      className={`inline-flex min-w-0 max-w-full shrink items-center gap-1.5 whitespace-nowrap ${className}`}
    >
      <Icon icon={iconName} className="h-3.5 w-3.5 shrink-0" />
      <span className="min-w-0 truncate">{name}</span>
    </span>
  );
}
