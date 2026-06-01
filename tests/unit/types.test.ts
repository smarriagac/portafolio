import { describe, it, expect } from "vitest";
import type { Project, Skill, Experience, Testimonial, ContactFormData } from "@/types";
import type { SkillCategory } from "@/types";

describe("Project type", () => {
  it("should accept a valid project object", () => {
    const project: Project = {
      slug: "proyecto-ejemplo",
      title: "Proyecto Ejemplo",
      description: "Una descripción del proyecto",
      techStack: ["React", "TypeScript"],
      demoUrl: "https://demo.com",
      githubUrl: "https://github.com/user/demo",
      image: "/images/demo.jpg",
      featured: true,
    };
    expect(project.slug).toBe("proyecto-ejemplo");
    expect(project.techStack).toHaveLength(2);
    expect(project.featured).toBe(true);
  });

  it("should allow project without optional fields", () => {
    const project: Project = {
      slug: "minimo",
      title: "Mínimo",
      description: "Proyecto mínimo",
      techStack: ["CSS"],
      image: "/images/minimo.jpg",
    };
    expect(project.slug).toBe("minimo");
    expect(project.demoUrl).toBeUndefined();
    expect(project.githubUrl).toBeUndefined();
    expect(project.featured).toBeUndefined();
  });
});

describe("Skill type", () => {
  it("should accept a valid skill object", () => {
    const skill: Skill = {
      name: "React",
      category: "frontend" as SkillCategory,
      level: 90,
    };
    expect(skill.name).toBe("React");
    expect(skill.category).toBe("frontend");
    expect(skill.level).toBe(90);
  });

  it("should accept skill without level", () => {
    const skill: Skill = {
      name: "TypeScript",
      category: "frontend" as SkillCategory,
    };
    expect(skill.name).toBe("TypeScript");
    expect(skill.level).toBeUndefined();
  });
});

describe("Experience type", () => {
  it("should accept a valid experience object", () => {
    const exp: Experience = {
      company: "Acme Corp",
      role: "Frontend Developer",
      period: "2022-2024",
      description: "Trabajé en el equipo frontend",
      highlights: ["Lideré migración a React", "Reduje bundle size en 40%"],
    };
    expect(exp.company).toBe("Acme Corp");
    expect(exp.highlights).toHaveLength(2);
  });
});

describe("Testimonial type", () => {
  it("should accept a valid testimonial object", () => {
    const testimonial: Testimonial = {
      name: "Juan Pérez",
      role: "CEO",
      company: "TechCorp",
      text: "Excelente trabajo, muy recomendado.",
      avatar: "/images/avatar.jpg",
    };
    expect(testimonial.name).toBe("Juan Pérez");
    expect(testimonial.avatar).toBeDefined();
  });

  it("should accept testimonial without avatar", () => {
    const testimonial: Testimonial = {
      name: "Ana López",
      role: "CTO",
      company: "StartupInc",
      text: "Gran profesional.",
    };
    expect(testimonial.avatar).toBeUndefined();
  });
});

describe("ContactFormData type", () => {
  it("should accept valid form data", () => {
    const data: ContactFormData = {
      name: "Carlos",
      email: "carlos@ejemplo.com",
      message: "Hola, me interesa contactarte.",
    };
    expect(data.name).toBe("Carlos");
    expect(data.email).toContain("@");
  });
});
