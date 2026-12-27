export type SkillGroup = {
  id: string;
  title: string;
  capability: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Web and mobile",
    capability: "Interfaces that stay clear and quick with real data and real users.",
    items: ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    capability: "APIs that check every request and are easy to extend.",
    items: ["Node.js", "Express.js", "REST APIs", "OpenAPI (Swagger)", "Zod validation"],
  },
  {
    id: "data",
    title: "Databases",
    capability: "Schemas that make bad data hard to create.",
    items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Prisma ORM", "Data modelling", "Transactions"],
  },
  {
    id: "security",
    title: "Security",
    capability: "Sign-in, sessions and permissions that are safe by default.",
    items: ["JWT", "Session cookies", "bcrypt", "Role-based access", "Rate limiting", "Security headers"],
  },
  {
    id: "delivery",
    title: "Testing and delivery",
    capability: "Automated checks, then a repeatable path to a live server.",
    items: ["Vitest", "Supertest", "Git", "GitHub Actions", "Linux VPS", "Postman"],
  },
  {
    id: "ai",
    title: "AI",
    capability: "AI features in products, and coding agents in my daily work.",
    items: ["Claude Code", "Gemini API", "OpenRouter"],
  },
];
