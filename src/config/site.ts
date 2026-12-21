export const siteMetadata = {
  name: "Sebastian Marriaga",
  title: "Sebastian Marriaga — Desarrollador Móvil",
  description:
    "Portfolio profesional de Sebastian Marriaga, Ingeniero Electrónico especializado en Flutter y desarrollo móvil.",
  url: "https://sm-portfolio.dev",
  locale: "es-CO",
} as const;

export const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Apps", href: "/apps" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Experiencia", href: "/experiencia" },
  { label: "Habilidades", href: "/habilidades" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const socialLinks = [
  {
    label: "GitHub",
    url: "https://github.com/smarriagac",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/smarriagac",
  },
  {
    label: "Twitter",
    url: "https://twitter.com/Smarriagac",
  },
] as const;
