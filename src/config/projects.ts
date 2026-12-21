import type { Project } from "@/types";
import type { Locale, Localized } from "@/i18n/config";

type ProjectBase = Omit<Project, "title" | "description">;

interface ProjectEntry extends ProjectBase {
  copy: Localized<{ title: string; description: string }>;
}

const entries: ProjectEntry[] = [
  {
    slug: "aplicacion-noticias",
    techStack: ["Flutter", "Dart"],
    image: "/images/projects/noticias.svg",
    githubUrl: "https://github.com/smarriagac/Aplicacion_Noticias",
    featured: true,
    copy: {
      es: {
        title: "Noticias Colombia",
        description:
          "App que consume las noticias de los principales medios de comunicación de Colombia. " +
          "Mantente informado con las últimas noticias nacionales en un solo lugar.",
      },
      en: {
        title: "Colombia News",
        description:
          "App that pulls the news of Colombia's main media outlets. " +
          "Stay informed with the latest national news in one place.",
      },
    },
  },
  {
    slug: "aplicacion-peliculas",
    techStack: ["Flutter", "Dart"],
    image: "/images/projects/peliculas.svg",
    githubUrl: "https://github.com/smarriagac/Aplicacion_Peliculas",
    featured: true,
    copy: {
      es: {
        title: "Cartelera de Películas",
        description:
          "Genera una lista de las películas en carteleras y las más populares del momento. " +
          "Consulta sinopsis, calificaciones y detalles de tus películas favoritas.",
      },
      en: {
        title: "Movie Listings",
        description:
          "Lists the movies currently in theaters and the most popular ones right now. " +
          "Check synopses, ratings and details of your favorite movies.",
      },
    },
  },
  {
    slug: "inventory-app",
    techStack: ["Flutter", "Dart", "Firebase"],
    image: "/images/projects/inventory.svg",
    githubUrl: "https://github.com/smarriagac/inventory_app",
    featured: true,
    copy: {
      es: {
        title: "Inventory App",
        description:
          "Gestión de inventario de una empresa de pan por medio de códigos QR. " +
          "Automatiza el control de stock y simplifica la administración del inventario.",
      },
      en: {
        title: "Inventory App",
        description:
          "Inventory management for a bakery company through QR codes. " +
          "Automates stock control and simplifies inventory administration.",
      },
    },
  },
  {
    slug: "montdebt",
    techStack: ["Flutter", "Dart"],
    image: "/images/projects/montdebt.svg",
    githubUrl: "https://github.com/smarriagac/montdebt",
    copy: {
      es: {
        title: "MontDebt",
        description:
          "Aplicación para el control y seguimiento de deudas. " +
          "Lleva un registro claro de quién te debe y a quién le debes.",
      },
      en: {
        title: "MontDebt",
        description:
          "App to track and manage debts. " +
          "Keep a clear record of who owes you and whom you owe.",
      },
    },
  },
  {
    slug: "gifs-angular",
    techStack: ["Angular", "TypeScript"],
    image: "/images/projects/gifs.svg",
    githubUrl: "https://github.com/smarriagac/gifs",
    copy: {
      es: {
        title: "GIFs App",
        description:
          "Explorador y buscador de GIFs construido con Angular. " +
          "Integración con la API de Giphy para buscar y compartir tus GIFs favoritos.",
      },
      en: {
        title: "GIFs App",
        description:
          "GIF explorer and search built with Angular. " +
          "Giphy API integration to search and share your favorite GIFs.",
      },
    },
  },
  {
    slug: "rick-and-morty",
    techStack: ["Flutter", "Dart"],
    image: "/images/projects/rickandmorty.svg",
    githubUrl: "https://github.com/smarriagac/rick_and_morty",
    copy: {
      es: {
        title: "Rick and Morty App",
        description:
          "App Flutter que consume la API de Rick and Morty. " +
          "Explora personajes, episodios y localizaciones de la serie.",
      },
      en: {
        title: "Rick and Morty App",
        description:
          "Flutter app that consumes the Rick and Morty API. " +
          "Explore the show's characters, episodes and locations.",
      },
    },
  },
];

export const getProjects = (locale: Locale): Project[] =>
  entries.map(({ copy, ...rest }) => ({ ...rest, ...copy[locale] }));
