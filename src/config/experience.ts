import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    company: "TechSolutions S.A.",
    role: "Desarrollador Full Stack Senior",
    period: "2022 — Presente",
    description:
      "Lidero el desarrollo de aplicaciones multiplataforma usando Flutter y Next.js. " +
      "Coordiné la migración de una aplicación web legacy a Angular 17, reduciendo bugs en un 60%. " +
      "Implementé arquitectura limpia y testing automatizado en todo el equipo.",
    highlights: [
      "Migré 50k+ líneas de código jQuery a Angular 17 sin downtime",
      "Reduje el bundle size de la app principal en un 45%",
      "Implementé CI/CD con GitHub Actions reduciendo errores en producción",
      "Mentoré a 3 desarrolladores juniors en Flutter y React",
    ],
  },
  {
    company: "DigitalWave Studio",
    role: "Desarrollador Frontend",
    period: "2019 — 2022",
    description:
      "Desarrollé interfaces de usuario para aplicaciones web y móviles usando React, " +
      "Vue y Flutter. Trabajé con equipos multidisciplinarios en proyectos ágiles. " +
      "Creé un sistema de diseño reutilizable que aceleró el desarrollo en un 30%.",
    highlights: [
      "Creé un design system con Storybook usado por 3 equipos",
      "Desarrollé una app Flutter para el sector salud con 10k+ usuarios activos",
      "Lideré la adopción de TypeScript en el equipo frontend",
    ],
  },
  {
    company: "CodeCraft Argentina",
    role: "Desarrollador Web",
    period: "2017 — 2019",
    description:
      "Construí y mantuve aplicaciones web con React y Vue. " +
      "Participé en el desarrollo de un CRM empresarial con Angular que optimizó " +
      "los procesos de ventas de más de 200 clientes.",
    highlights: [
      "Desarrollé un dashboard en tiempo real con React y D3.js",
      "Optimicé el rendimiento de la app principal (Lighthouse 95+)",
      "Automaticé pruebas E2E con Cypress reduciendo regresiones",
    ],
  },
];
