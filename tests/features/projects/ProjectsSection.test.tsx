import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { projects } from "@/config/projects";

describe("ProjectsSection", () => {
  it("renders the section heading", () => {
    render(<ProjectsSection />);
    expect(screen.getByRole("heading", { name: "Proyectos" })).toBeInTheDocument();
  });

  it("renders every project with its title, description and stack", () => {
    render(<ProjectsSection />);
    for (const p of projects) {
      expect(screen.getByRole("heading", { name: p.title })).toBeInTheDocument();
      expect(screen.getByText(p.description)).toBeInTheDocument();
    }
    expect(screen.getAllByText("Flutter · Dart").length).toBeGreaterThan(0);
  });

  it("links each project to its repository in a new tab", () => {
    render(<ProjectsSection />);
    for (const p of projects) {
      const link = screen.getByRole("link", { name: new RegExp(p.title) });
      expect(link).toHaveAttribute("href", p.githubUrl);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });
});
