import { HeroSection } from "@/features/hero/HeroSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { TestimonialsSection } from "@/features/testimonials/TestimonialsSection";
import { ContactSection } from "@/features/contact/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
