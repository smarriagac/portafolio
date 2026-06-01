import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ecommerce-flutter",
    title: "E-Commerce Multiplataforma",
    description:
      "App de comercio electrónico completa construida con Flutter y Firebase. " +
      "Incluye catálogo de productos, carrito de compras, pasarela de pago con Stripe, " +
      "notificaciones push y panel de administración. 50k+ descargas en Play Store.",
    techStack: ["Flutter", "Dart", "Firebase", "Stripe"],
    image: "/images/projects/ecommerce-flutter.jpg",
    demoUrl: "https://play.google.com/store/apps/details?id=com.ejemplo.ecommerce",
    githubUrl: "https://github.com/santiago-m/ecommerce-flutter",
    featured: true,
  },
  {
    slug: "dashboard-nextjs",
    title: "Dashboard Analítico",
    description:
      "Panel de control en tiempo real para métricas de negocio. " +
      "Construido con Next.js App Router, autenticación con Auth0, gráficos interactivos " +
      "con D3.js y exportación de reportes en PDF. SSR para SEO y rendimiento.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "D3.js", "Auth0", "PostgreSQL"],
    image: "/images/projects/dashboard-nextjs.jpg",
    demoUrl: "https://dashboard-ejemplo.vercel.app",
    githubUrl: "https://github.com/santiago-m/dashboard-nextjs",
    featured: true,
  },
  {
    slug: "crm-angular",
    title: "CRM Empresarial",
    description:
      "Sistema de gestión de relaciones con clientes para una PYME local. " +
      "Angular 17 con signals, NgRx para estado global, PrimeNG para componentes UI, " +
      "y API REST en Node.js con Express. Migración exitosa desde jQuery legacy.",
    techStack: ["Angular", "TypeScript", "NgRx", "PrimeNG", "Node.js", "Express"],
    image: "/images/projects/crm-angular.jpg",
    githubUrl: "https://github.com/santiago-m/crm-angular",
    featured: true,
  },
  {
    slug: "red-social-react",
    title: "Red Social para Músicos",
    description:
      "Plataforma social donde músicos pueden compartir obras, colaborar y descubrir talento. " +
      "React 18 con TypeScript, TanStack Query para fetching, Socket.io para chat en vivo, " +
      "y AWS S3 para almacenamiento de audio. PWA con soporte offline.",
    techStack: ["React", "TypeScript", "TanStack Query", "Socket.io", "AWS S3", "PWA"],
    image: "/images/projects/red-social-react.jpg",
    demoUrl: "https://red-social-ejemplo.vercel.app",
  },
  {
    slug: "gestor-vue",
    title: "Gestor de Proyectos Ágil",
    description:
      "Herramienta similar a Trello para gestión de proyectos con metodologías ágiles. " +
      "Vue 3 Composition API, Pinia para estado, drag & drop con SortableJS, " +
      "y Firebase Realtime Database para sincronización en tiempo real.",
    techStack: ["Vue", "TypeScript", "Pinia", "Firebase", "SortableJS"],
    image: "/images/projects/gestor-vue.jpg",
    githubUrl: "https://github.com/santiago-m/gestor-vue",
  },
  {
    slug: "app-salud-flutter",
    title: "App de Salud y Bienestar",
    description:
      "Aplicación mobile para seguimiento de hábitos saludables. " +
      "Flutter con BLoC pattern, integración con Health Fit API para datos de actividad, " +
      "gráficos personalizados con fl_chart, y modo oscuro nativo.",
    techStack: ["Flutter", "Dart", "BLoC", "Health API"],
    image: "/images/projects/app-salud-flutter.jpg",
    demoUrl: "https://play.google.com/store/apps/details?id=com.ejemplo.salud",
  },
];
