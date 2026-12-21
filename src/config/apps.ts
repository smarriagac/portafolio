export interface PublishedApp {
  slug: string;
  name: string;
  tagline: string;
  /** Google Play package id; absent for projects that are not store apps. */
  packageId?: string;
  /** Shown instead of a link when the project has no public URL. */
  availability?: string;
  techStack: string[];
  screenshots: { src: string; alt: string }[];
}

export const playStoreUrl = (packageId: string) =>
  `https://play.google.com/store/apps/details?id=${packageId}`;

export const publishedApps: PublishedApp[] = [
  {
    slug: "billu",
    name: "Billu",
    tagline:
      "Controla tu dinero en pesos: cuentas, gastos, presupuestos, deudas y ahorro.",
    packageId: "co.finora.finora",
    techStack: ["Flutter", "Dart"],
    screenshots: [
      { src: "/images/apps/billu/01.webp", alt: "Billu: inicio con saldo disponible, ingresos y gastos del mes" },
      { src: "/images/apps/billu/02.webp", alt: "Billu: lista de movimientos" },
      { src: "/images/apps/billu/03.webp", alt: "Billu: cuentas" },
      { src: "/images/apps/billu/04.webp", alt: "Billu: planificación de presupuestos" },
      { src: "/images/apps/billu/05.webp", alt: "Billu: cierre del mes" },
    ],
  },
  {
    slug: "huellario",
    name: "Huellario",
    tagline:
      "El diario de salud de tu mascota: carné, citas, tratamientos y gastos.",
    packageId: "com.petcare.pet_care",
    techStack: ["Flutter", "Dart", "Firebase"],
    screenshots: [
      { src: "/images/apps/huellario/01.webp", alt: "Huellario: cuidados del día" },
      { src: "/images/apps/huellario/02.webp", alt: "Huellario: carné de vacunación" },
      { src: "/images/apps/huellario/03.webp", alt: "Huellario: agenda de citas" },
      { src: "/images/apps/huellario/04.webp", alt: "Huellario: tratamientos" },
      { src: "/images/apps/huellario/05.webp", alt: "Huellario: comunidad" },
    ],
  },
  {
    slug: "motol",
    name: "Motol",
    tagline: "Mantenimiento, gastos y recordatorios de tu moto. Todo en tu teléfono.",
    packageId: "co.motol.motol",
    techStack: ["Flutter", "Dart"],
    screenshots: [
      { src: "/images/apps/motol/01.webp", alt: "Motol: inicio con kilometraje y estado de mantenimiento" },
      { src: "/images/apps/motol/02.webp", alt: "Motol: garaje" },
      { src: "/images/apps/motol/03.webp", alt: "Motol: actividad" },
      { src: "/images/apps/motol/04.webp", alt: "Motol: estadísticas" },
      { src: "/images/apps/motol/05.webp", alt: "Motol: recorridos" },
    ],
  },
  {
    slug: "ubikte",
    name: "Ubikte",
    tagline:
      "Buscador de rutas de transporte público por ciudad: eliges origen y destino y ves qué línea tomar, sobre el mapa.",
    availability: "Repositorio privado",
    techStack: ["Go", "PostgreSQL", "React", "MapLibre"],
    screenshots: [
      { src: "/images/apps/ubikte/01.webp", alt: "Ubikte: selección de ciudad" },
      { src: "/images/apps/ubikte/02.webp", alt: "Ubikte: viaje de Portal El Dorado a Portal Norte con la ruta sobre el mapa" },
      { src: "/images/apps/ubikte/03.webp", alt: "Ubikte: detalle de una ruta con sus paradas" },
      { src: "/images/apps/ubikte/04.webp", alt: "Ubikte: listado de rutas de una ciudad" },
    ],
  },
];
