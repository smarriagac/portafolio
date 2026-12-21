import { HeroSection } from "@/features/hero/HeroSection";
import { AboutSection } from "@/features/about/AboutSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { ContactSection } from "@/features/contact/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
