import type { SkillCategory } from "@/types";

interface SkillEntry {
  name: string;
  category: SkillCategory;
  level?: number;
}

export const skillsByCategory: Record<string, SkillEntry[]> = {
  "Desarrollo Móvil": [
    { name: "Flutter", category: "mobile", level: 71 },
    { name: "Dart", category: "mobile", level: 70 },
    { name: "Android", category: "mobile", level: 60 },
  ],
  Frontend: [
    { name: "Angular", category: "frontend", level: 65 },
    { name: "React", category: "frontend", level: 55 },
    { name: "Next.js", category: "frontend", level: 50 },
    { name: "HTML / CSS", category: "frontend", level: 60 },
    { name: "TypeScript", category: "frontend", level: 55 },
    { name: "JavaScript", category: "frontend", level: 60 },
  ],
  Lenguajes: [
    { name: "Python", category: "backend", level: 65 },
    { name: "Arduino", category: "tools", level: 73 },
  ],
  Herramientas: [
    { name: "Git", category: "tools", level: 82 },
    { name: "Firebase", category: "backend", level: 60 },
    { name: "VS Code", category: "tools", level: 80 },
  ],
};
