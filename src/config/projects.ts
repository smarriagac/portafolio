import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "aplicacion-noticias",
    title: "Noticias Colombia",
    description:
      "App que consume las noticias de los principales medios de comunicación de Colombia. " +
      "Mantente informado con las últimas noticias nacionales en un solo lugar.",
    techStack: ["Flutter", "Dart"],
    image: "/images/projects/noticias.svg",
    githubUrl: "https://github.com/smarriagac/Aplicacion_Noticias",
    featured: true,
  },
  {
    slug: "aplicacion-peliculas",
    title: "Cartelera de Películas",
    description:
      "Genera una lista de las películas en carteleras y las más populares del momento. " +
      "Consulta sinopsis, calificaciones y detalles de tus películas favoritas.",
    techStack: ["Flutter", "Dart"],
    image: "/images/projects/peliculas.svg",
    githubUrl: "https://github.com/smarriagac/Aplicacion_Peliculas",
    featured: true,
  },
  {
    slug: "inventory-app",
    title: "Inventory App",
    description:
      "Gestión de inventario de una empresa de pan por medio de códigos QR. " +
      "Automatiza el control de stock y simplifica la administración del inventario.",
    techStack: ["Flutter", "Dart", "Firebase"],
    image: "/images/projects/inventory.svg",
    githubUrl: "https://github.com/smarriagac/inventory_app",
    featured: true,
  },
  {
    slug: "montdebt",
    title: "MontDebt",
    description:
      "Aplicación para el control y seguimiento de deudas. " +
      "Lleva un registro claro de quién te debe y a quién le debes.",
    techStack: ["Flutter", "Dart"],
    image: "/images/projects/montdebt.svg",
    githubUrl: "https://github.com/smarriagac/montdebt",
  },
  {
    slug: "gifs-angular",
    title: "GIFs App",
    description:
      "Explorador y buscador de GIFs construido con Angular. " +
      "Integración con la API de Giphy para buscar y compartir tus GIFs favoritos.",
    techStack: ["Angular", "TypeScript"],
    image: "/images/projects/gifs.svg",
    githubUrl: "https://github.com/smarriagac/gifs",
  },
  {
    slug: "rick-and-morty",
    title: "Rick and Morty App",
    description:
      "App Flutter que consume la API de Rick and Morty. " +
      "Explora personajes, episodios y localizaciones de la serie.",
    techStack: ["Flutter", "Dart"],
    image: "/images/projects/rickandmorty.svg",
    githubUrl: "https://github.com/smarriagac/rick_and_morty",
  },
];
