export const siteMetadata = {
  name: "Santiago M. Portfolio",
  title: "Santiago M. — Desarrollador Full Stack",
  description:
    "Portfolio profesional de Santiago M., especialista en Flutter, Next.js, Angular, React y Vue.",
  url: "https://sm-portfolio.dev",
  locale: "es-AR",
} as const;

export const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Habilidades", href: "/#habilidades" },
  { label: "Experiencia", href: "/#experiencia" },
  { label: "Contacto", href: "/#contacto" },
] as const;

export const socialLinks = [
  {
    label: "GitHub",
    url: "https://github.com/santiago-m",
  },
  {
    label: "LinkedIn",
    url: "https://linkedin.com/in/santiago-m",
  },
  {
    label: "Twitter",
    url: "https://twitter.com/santiago_m",
  },
] as const;
