import {
  siClaude,
  siExpress,
  siGit,
  siGithubactions,
  siLinux,
  siSqlite,
  siSwagger,
  siVitest,
  siGooglegemini,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenrouter,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siTailwindcss,
  siTypescript,
  siZod,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/cn";

/** Skill name (as written in src/data/skills.ts) → brand icon. */
const logos: Record<string, SimpleIcon> = {
  React: siReact,
  "React Native": siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  "Zod validation": siZod,
  JWT: siJsonwebtokens,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  "Prisma ORM": siPrisma,
  "Gemini API": siGooglegemini,
  OpenRouter: siOpenrouter,
  "Claude Code": siClaude,
  Git: siGit,
  "GitHub Actions": siGithubactions,
  "Linux VPS": siLinux,
  SQLite: siSqlite,
  "OpenAPI (Swagger)": siSwagger,
  Vitest: siVitest,
  Postman: siPostman,
};

type ToolLogoProps = {
  name: string;
  className?: string;
};

/** Monochrome brand logo for a skill, or a small dot for concepts without one. */
export function ToolLogo({ name, className }: ToolLogoProps) {
  const icon = logos[name];
  if (!icon) {
    return (
      <span
        aria-hidden="true"
        className={cn("flex size-4 shrink-0 items-center justify-center", className)}
      >
        <span className="size-1.5 rounded-full bg-current" />
      </span>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  );
}
