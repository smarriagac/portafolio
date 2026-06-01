import type { SkillCategory } from "@/types";

interface SkillEntry {
  name: string;
  category: SkillCategory;
  level?: number;
}

export const skillsByCategory: Record<string, SkillEntry[]> = {
  "Desarrollo Móvil": [
    { name: "Flutter", category: "mobile", level: 95 },
    { name: "Dart", category: "mobile", level: 90 },
    { name: "React Native", category: "mobile", level: 70 },
    { name: "Android (Kotlin)", category: "mobile", level: 60 },
  ],
  Frontend: [
    { name: "React", category: "frontend", level: 92 },
    { name: "Next.js", category: "frontend", level: 90 },
    { name: "Angular", category: "frontend", level: 85 },
    { name: "Vue", category: "frontend", level: 80 },
    { name: "TypeScript", category: "frontend", level: 92 },
    { name: "Tailwind CSS", category: "frontend", level: 90 },
    { name: "HTML / CSS", category: "frontend", level: 95 },
  ],
  Backend: [
    { name: "Node.js", category: "backend", level: 88 },
    { name: "Express", category: "backend", level: 85 },
    { name: "PostgreSQL", category: "backend", level: 80 },
    { name: "MongoDB", category: "backend", level: 75 },
    { name: "Firebase", category: "backend", level: 85 },
  ],
  Herramientas: [
    { name: "Git", category: "tools", level: 90 },
    { name: "Docker", category: "tools", level: 75 },
    { name: "Figma", category: "tools", level: 70 },
    { name: "VS Code", category: "tools", level: 95 },
    { name: "WebStorm", category: "tools", level: 80 },
  ],
};
