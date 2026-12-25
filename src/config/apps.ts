import type { Locale, Localized } from "@/i18n/config";

export interface PublishedApp {
  slug: string;
  name: string;
  tagline: string;
  /** Google Play package id; absent for projects that are not store apps. */
  packageId?: string;
  /** Shown instead of a link when the project has no public URL. */
  availability?: string;
  techStack: string[];
  screenshots: { src: string; alt: string; width: number; height: number }[];
}

interface AppEntry {
  slug: string;
  name: string;
  packageId?: string;
  techStack: string[];
  copy: Localized<{ tagline: string; availability?: string }>;
  screenshots: { src: string; alt: Localized<string>; width: number; height: number }[];
}

export const playStoreUrl = (packageId: string) =>
  `https://play.google.com/store/apps/details?id=${packageId}`;

/** Screenshots are 540 px wide; the height depends on the device that took them. */
const shot = (slug: string, n: number, es: string, en: string, height = 960) => ({
  src: `/images/apps/${slug}/0${n}.webp`,
  alt: { es, en },
  width: 540,
  height,
});

const entries: AppEntry[] = [
  {
    slug: "billu",
    name: "Billu",
    packageId: "co.finora.finora",
    techStack: ["Flutter", "Dart"],
    copy: {
      es: {
        tagline:
          "Controla tu dinero en pesos: cuentas, gastos, presupuestos, deudas y ahorro.",
      },
      en: {
        tagline:
          "Control your money in pesos: accounts, expenses, budgets, debts and savings.",
      },
    },
    screenshots: [
      shot("billu", 1, "Billu: inicio con saldo disponible, ingresos y gastos del mes", "Billu: home with available balance, monthly income and expenses"),
      shot("billu", 2, "Billu: lista de movimientos", "Billu: transactions list"),
      shot("billu", 3, "Billu: cuentas", "Billu: accounts"),
      shot("billu", 4, "Billu: planificación de presupuestos", "Billu: budget planning"),
      shot("billu", 5, "Billu: cierre del mes", "Billu: month closing"),
    ],
  },
  {
    slug: "huellario",
    name: "Huellario",
    packageId: "com.petcare.pet_care",
    techStack: ["Flutter", "Dart", "Firebase"],
    copy: {
      es: {
        tagline:
          "El diario de salud de tu mascota: carné, citas, tratamientos y gastos.",
      },
      en: {
        tagline:
          "Your pet's health diary: vaccination card, appointments, treatments and expenses.",
      },
    },
    screenshots: [
      shot("huellario", 1, "Huellario: cuidados del día", "Huellario: today's care tasks"),
      shot("huellario", 2, "Huellario: carné de vacunación", "Huellario: vaccination card"),
      shot("huellario", 3, "Huellario: agenda de citas", "Huellario: appointment agenda"),
      shot("huellario", 4, "Huellario: tratamientos", "Huellario: treatments"),
      shot("huellario", 5, "Huellario: comunidad", "Huellario: community"),
    ],
  },
  {
    slug: "motol",
    name: "Motol",
    packageId: "co.motol.motol",
    techStack: ["Flutter", "Dart"],
    copy: {
      es: {
        tagline: "Mantenimiento, gastos y recordatorios de tu moto. Todo en tu teléfono.",
      },
      en: {
        tagline: "Maintenance, expenses and reminders for your motorcycle. All on your phone.",
      },
    },
    screenshots: [
      shot("motol", 1, "Motol: inicio con kilometraje y estado de mantenimiento", "Motol: home with mileage and maintenance status"),
      shot("motol", 2, "Motol: garaje", "Motol: garage"),
      shot("motol", 3, "Motol: actividad", "Motol: activity"),
      shot("motol", 4, "Motol: estadísticas", "Motol: statistics"),
      shot("motol", 5, "Motol: recorridos", "Motol: rides"),
    ],
  },
  {
    slug: "nimbo",
    name: "Nimbo",
    packageId: "app.nimbo",
    techStack: ["Flutter", "Dart", "Firebase"],
    copy: {
      es: {
        tagline: "Tu lista de anime: marca episodios y retoma donde ibas.",
      },
      en: {
        tagline: "Your anime list: mark episodes and pick up where you left off.",
      },
    },
    screenshots: [
      shot("nimbo", 1, "Nimbo: pantalla de bienvenida con inicio de sesión", "Nimbo: welcome screen with sign-in", 1170),
      shot("nimbo", 2, "Nimbo: inicio con el anime destacado y el top del ranking", "Nimbo: home with the featured anime and the top of the ranking", 1170),
      shot("nimbo", 3, "Nimbo: búsqueda de anime con filtros por género", "Nimbo: anime search with genre filters", 1170),
      shot("nimbo", 4, "Nimbo: mi lista con el progreso de episodios", "Nimbo: my list with episode progress", 1170),
    ],
  },
  {
    slug: "ubikte",
    name: "Ubikte",
    techStack: ["Go", "PostgreSQL", "React", "MapLibre"],
    copy: {
      es: {
        tagline:
          "Buscador de rutas de transporte público por ciudad: eliges origen y destino y ves qué línea tomar, sobre el mapa.",
        availability: "Repositorio privado",
      },
      en: {
        tagline:
          "Public-transport route finder by city: pick an origin and a destination and see which line to take, on the map.",
        availability: "Private repository",
      },
    },
    screenshots: [
      shot("ubikte", 1, "Ubikte: selección de ciudad", "Ubikte: city selection"),
      shot("ubikte", 2, "Ubikte: viaje de Portal El Dorado a Portal Norte con la ruta sobre el mapa", "Ubikte: trip from Portal El Dorado to Portal Norte with the route on the map"),
      shot("ubikte", 3, "Ubikte: detalle de una ruta con sus paradas", "Ubikte: route detail with its stops"),
      shot("ubikte", 4, "Ubikte: listado de rutas de una ciudad", "Ubikte: list of a city's routes"),
    ],
  },
];

export const getApps = (locale: Locale): PublishedApp[] =>
  entries.map(({ copy, screenshots, ...rest }) => ({
    ...rest,
    ...copy[locale],
    screenshots: screenshots.map((s) => ({ ...s, alt: s.alt[locale] })),
  }));
