import type { Locale, Localized } from "@/i18n/config";

export const name = "Sebastian Marriaga";
export const photo = "/images/portrait.jpg";
export const email = "smarriagac@gmail.com";

interface PersonalCopy {
  title: string;
  tagline: string;
  bio: string;
}

const copy: Localized<PersonalCopy> = {
  es: {
    title: "Desarrollador Móvil",
    tagline:
      "Ingeniero Electrónico apasionado por crear apps con Flutter y tecnologías modernas.",
    bio:
      "Soy Ingeniero Electrónico de profesión, amante de la programación y el desarrollo de alto impacto. " +
      "Me especializo en desarrollo móvil con Flutter y Dart, construyendo aplicaciones que " +
      "automatizan procesos tradicionales a través de la tecnología e innovación. " +
      "Cada día sigo practicando y aprendiendo para ofrecer soluciones competitivas y responsables.",
  },
  en: {
    title: "Mobile Developer",
    tagline:
      "Electronic Engineer passionate about building apps with Flutter and modern technologies.",
    bio:
      "I am an Electronic Engineer by training, in love with programming and high-impact development. " +
      "I specialize in mobile development with Flutter and Dart, building applications that " +
      "automate traditional processes through technology and innovation. " +
      "Every day I keep practicing and learning to deliver competitive, responsible solutions.",
  },
};

export const getPersonal = (locale: Locale): PersonalCopy => copy[locale];
