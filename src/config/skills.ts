import type { SkillCategory } from "@/types";
import type { Locale, Localized } from "@/i18n/config";

interface SkillEntry {
  name: string;
  category: SkillCategory;
  level?: number;
}

interface SkillGroup {
  label: Localized<string>;
  skills: SkillEntry[];
}

const groups: SkillGroup[] = [
  {
    label: { es: "Desarrollo Móvil", en: "Mobile Development" },
    skills: [
      { name: "Flutter", category: "mobile", level: 71 },
      { name: "Dart", category: "mobile", level: 70 },
      { name: "Android", category: "mobile", level: 60 },
    ],
  },
  {
    label: { es: "Frontend", en: "Frontend" },
    skills: [
      { name: "Angular", category: "frontend", level: 65 },
      { name: "React", category: "frontend", level: 55 },
      { name: "Next.js", category: "frontend", level: 50 },
      { name: "HTML / CSS", category: "frontend", level: 60 },
      { name: "TypeScript", category: "frontend", level: 55 },
      { name: "JavaScript", category: "frontend", level: 60 },
    ],
  },
  {
    label: { es: "Lenguajes", en: "Languages" },
    skills: [
      { name: "Python", category: "backend", level: 65 },
      { name: "Arduino", category: "tools", level: 73 },
    ],
  },
  {
    label: { es: "Herramientas", en: "Tools" },
    skills: [
      { name: "Git", category: "tools", level: 82 },
      { name: "Firebase", category: "backend", level: 60 },
      { name: "VS Code", category: "tools", level: 80 },
    ],
  },
];

export const getSkillGroups = (locale: Locale) =>
  groups.map((g) => ({ label: g.label[locale], skills: g.skills }));
