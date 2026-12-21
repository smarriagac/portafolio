import type { Experience } from "@/types";
import type { Locale, Localized } from "@/i18n/config";

interface ExperienceCopy {
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

interface ExperienceEntry {
  company: string;
  copy: Localized<ExperienceCopy>;
}

const entries: ExperienceEntry[] = [
  {
    company: "Silver Holdings S.A.S",
    copy: {
      es: {
        role: "Líder Técnico",
        period: "Feb 2025 — Actual",
        description:
          "Liderazgo técnico del equipo frontend, definiendo arquitectura, " +
          "asignando tareas y asegurando la calidad del código en proyectos móviles y web.",
        highlights: [
          "Asignación de tareas y proyectos en el área de frontend",
          "Selección de tecnologías para el desarrollo de proyectos frontend",
          "Pruebas de widgets y pruebas end-to-end (E2E) en desarrollos frontend",
        ],
      },
      en: {
        role: "Tech Lead",
        period: "Feb 2025 — Present",
        description:
          "Technical leadership of the frontend team: defining architecture, " +
          "assigning tasks and ensuring code quality across mobile and web projects.",
        highlights: [
          "Task and project assignment for the frontend area",
          "Technology selection for frontend projects",
          "Widget tests and end-to-end (E2E) tests in frontend development",
        ],
      },
    },
  },
  {
    company: "Silver Holdings S.A.S",
    copy: {
      es: {
        role: "Desarrollador Flutter Mid/Senior",
        period: "Feb 2022 — Mar 2025",
        description:
          "Desarrollo full-stack de una plataforma de gestión de cobros y facturación, " +
          "abarcando app móvil en Flutter, dashboard administrativo en Angular y " +
          "automatización del ciclo de despliegue.",
        highlights: [
          "Desarrollo completo de una aplicación móvil para gestión de cobros y facturación",
          "Implementación de dashboard administrativo en Angular para control de operaciones y carga de facturas",
          "Integración con pasarelas de pago y APIs REST/GraphQL",
          "Publicación y mantenimiento en Play Store, App Store y AppGallery",
          "Automatización de despliegues mediante CI/CD (Azure DevOps, GitLab)",
        ],
      },
      en: {
        role: "Mid/Senior Flutter Developer",
        period: "Feb 2022 — Mar 2025",
        description:
          "Full-stack development of a billing and collections management platform, " +
          "covering a Flutter mobile app, an Angular admin dashboard and " +
          "automation of the deployment cycle.",
        highlights: [
          "End-to-end development of a mobile app for billing and collections management",
          "Angular admin dashboard to control operations and upload invoices",
          "Integration with payment gateways and REST/GraphQL APIs",
          "Publishing and maintenance on Play Store, App Store and AppGallery",
          "Deployment automation through CI/CD (Azure DevOps, GitLab)",
        ],
      },
    },
  },
  {
    company: "Rickpan S.A.S.",
    copy: {
      es: {
        role: "Desarrollador Flutter JR",
        period: "Abr 2020 — 2021",
        description:
          "Incorporación al equipo de desarrollo móvil aportando en la creación de " +
          "funcionalidades clave para la gestión de distribución y control de stock.",
        highlights: [
          "Implementación del módulo de lectura QR para distribución de productos entre establecimientos",
          "Desarrollo de funcionalidades para control de stock, generación de facturas PDF y envío por correo",
          "Integración con Firebase y diseño UI/UX en Figma",
        ],
      },
      en: {
        role: "Junior Flutter Developer",
        period: "Apr 2020 — 2021",
        description:
          "Joined the mobile development team, contributing key features for " +
          "distribution management and stock control.",
        highlights: [
          "QR scanning module to distribute products between establishments",
          "Features for stock control, PDF invoice generation and email delivery",
          "Firebase integration and UI/UX design in Figma",
        ],
      },
    },
  },
  {
    company: "Freelance",
    copy: {
      es: {
        role: "Desarrollador Flutter",
        period: "2022 — Presente",
        description:
          "Desarrollo de aplicaciones móviles con Flutter y Dart. " +
          "Creación de apps de noticias, entretenimiento y gestión empresarial " +
          "con enfoque en automatización de procesos y buena experiencia de usuario.",
        highlights: [
          "Desarrollé 3 apps Flutter publicadas en GitHub con código limpio y documentado",
          "Implementé consumo de APIs REST y Firebase en múltiples proyectos",
          "Automatización de inventario mediante códigos QR",
        ],
      },
      en: {
        role: "Flutter Developer",
        period: "2022 — Present",
        description:
          "Mobile app development with Flutter and Dart. " +
          "Building news, entertainment and business-management apps " +
          "focused on process automation and a good user experience.",
        highlights: [
          "Built 3 Flutter apps published on GitHub with clean, documented code",
          "Implemented REST API and Firebase consumption across several projects",
          "Inventory automation through QR codes",
        ],
      },
    },
  },
];

export const getExperiences = (locale: Locale): Experience[] =>
  entries.map(({ company, copy }) => ({ company, ...copy[locale] }));
