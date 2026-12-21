import type { Dictionary } from "./es";

export const en: Dictionary = {
  meta: {
    htmlLang: "en",
    ogLocale: "en_US",
    title: "Sebastian Marriaga — Mobile Developer",
    description:
      "Professional portfolio of Sebastian Marriaga, an Electronic Engineer specialized in Flutter and mobile development.",
  },
  skipLink: "Skip to content",
  nav: {
    label: "Main",
    apps: "Apps",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    switchText: "ES",
    switchLabel: "Switch to Spanish",
  },
  hero: {
    label: "Home",
    viewProjects: "View projects",
    contact: "Get in touch",
  },
  about: { title: "About me" },
  apps: {
    title: "Apps and platforms",
    intro:
      "Three Flutter apps published on Google Play and one public-transport web platform.",
    viewOnPlay: "View on Google Play",
    viewOnPlayAria: "{name} — view on Google Play",
    screenshotsLabel: "{name} screenshots",
  },
  projects: {
    title: "Projects",
    viewCodeAria: "{title} — view code on GitHub",
  },
  experience: { title: "Experience" },
  skills: { title: "Skills" },
  contact: {
    title: "Let's talk.",
    formLabel: "Contact form",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent. I'll get back to you soon.",
    socials: "Elsewhere",
    errors: {
      nameRequired: "Name is required",
      emailRequired: "Email is required",
      emailInvalid: "Invalid email",
      messageRequired: "Message is required",
      messageShort: "Message must be at least 10 characters",
      rateLimited: "Please wait a moment before sending another message",
      generic: "Something went wrong, please try again",
    },
  },
  error: {
    title: "Something went wrong",
    body: "There was an error loading this page. Please try again later.",
    retry: "Try again",
  },
  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist or was moved.",
    home: "Back to home",
  },
};
