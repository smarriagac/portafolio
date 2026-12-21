import { notFound } from "next/navigation";
import { HeroSection } from "@/features/hero/HeroSection";
import { AboutSection } from "@/features/about/AboutSection";
import { AppsSection } from "@/features/apps/AppsSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { ContactSection } from "@/features/contact/ContactSection";
import { hasLocale } from "@/i18n/config";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <HeroSection locale={lang} />
      <AboutSection locale={lang} />
      <AppsSection locale={lang} />
      <ProjectsSection locale={lang} />
      <ExperienceSection locale={lang} />
      <SkillsSection locale={lang} />
      <ContactSection locale={lang} />
    </>
  );
}
