import type { IconType } from "react-icons";
import {
  SiAndroid,
  SiAstro,
  SiElectron,
  SiFfmpeg,
  SiExpo,
  SiFirebase,
  SiJavascript,
  SiKotlin,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

/**
 * One place that maps a tech label to its brand mark, so a project only has to
 * list the stack as strings and the cards stay consistent. A label with no
 * entry here (say "AI" or "On-device crypto") renders as a plain pill, which is
 * the intended fallback rather than a missing-icon hole.
 */
export const techIcons: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  React: SiReact,
  "React Native": SiReact,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Node.js": SiNodedotjs,
  Python: SiPython,
  Kotlin: SiKotlin,
  Android: SiAndroid,
  Expo: SiExpo,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  Redis: SiRedis,
  Firebase: SiFirebase,
  Supabase: SiSupabase,
  Astro: SiAstro,
  Electron: SiElectron,
  FFmpeg: SiFfmpeg,
  Tailwind: SiTailwindcss,
  Vercel: SiVercel,
  WebSockets: SiSocketdotio,
};

export const TechPill = ({ label }: { label: string }) => {
  const Icon = techIcons[label];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300/70 bg-neutral-200/70 px-2 py-0.5 text-[10px] text-neutral-600 dark:border-zinc-800/50 dark:bg-zinc-800/50 dark:text-zinc-400">
      {Icon ? <Icon className="h-3 w-3 shrink-0" aria-hidden /> : null}
      {label}
    </span>
  );
};
