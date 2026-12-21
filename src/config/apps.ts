export interface PublishedApp {
  slug: string;
  name: string;
  tagline: string;
  packageId: string;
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
];
