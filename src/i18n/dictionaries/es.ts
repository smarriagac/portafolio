export const es = {
  meta: {
    htmlLang: "es-CO",
    ogLocale: "es_CO",
    title: "Sebastian Marriaga — Desarrollador Móvil",
    description:
      "Portfolio profesional de Sebastian Marriaga, Ingeniero Electrónico especializado en Flutter y desarrollo móvil.",
  },
  skipLink: "Saltar al contenido",
  nav: {
    label: "Principal",
    apps: "Apps",
    projects: "Proyectos",
    experience: "Experiencia",
    skills: "Habilidades",
    contact: "Contacto",
    menu: "Menú",
    close: "Cerrar",
    switchText: "EN",
    switchLabel: "Cambiar a inglés",
  },
  hero: {
    label: "Inicio",
    viewProjects: "Ver proyectos",
    contact: "Contactar",
  },
  about: { title: "Sobre mí" },
  apps: {
    title: "Apps y plataformas",
    intro:
      "Cuatro apps Flutter publicadas en Google Play y una plataforma web de transporte público.",
    viewOnPlay: "Ver en Google Play",
    viewOnPlayAria: "{name} — ver en Google Play",
    screenshotsLabel: "Capturas de {name}",
  },
  projects: {
    title: "Proyectos",
    viewCodeAria: "{title} — ver código en GitHub",
  },
  experience: { title: "Experiencia" },
  skills: { title: "Habilidades" },
  contact: {
    title: "Hablemos.",
    formLabel: "Formulario de contacto",
    name: "Nombre",
    email: "Email",
    message: "Mensaje",
    send: "Enviar mensaje",
    sending: "Enviando…",
    sent: "Mensaje enviado. Te responderé pronto.",
    socials: "Redes",
    errors: {
      nameRequired: "El nombre es requerido",
      emailRequired: "El email es requerido",
      emailInvalid: "Email inválido",
      messageRequired: "El mensaje es requerido",
      messageShort: "El mensaje debe tener al menos 10 caracteres",
      rateLimited: "Esperá un momento antes de enviar otro mensaje",
      generic: "Hubo un error, intentá de nuevo",
    },
  },
  error: {
    title: "Algo salió mal",
    body: "Hubo un error al cargar esta página. Intentalo de nuevo más tarde.",
    retry: "Intentar de nuevo",
  },
  notFound: {
    title: "Página no encontrada",
    body: "La página que buscás no existe o fue movida.",
    home: "Volver al inicio",
  },
};

export type Dictionary = typeof es;
