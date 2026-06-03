import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectCard } from "@/features/projects/ProjectCard";
import type { Project } from "@/types";

const mockProject: Project = {
  slug: "test-project",
  title: "Test Project",
  description: "A test project description.",
  techStack: ["Flutter", "Dart", "Firebase"],
  image: "/images/projects/test.jpg",
  demoUrl: "https://demo.example.com",
  githubUrl: "https://github.com/test/test",
};

describe("ProjectCard", () => {
  it("renders the project title", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Test Project")).toBeInTheDocument();
  });

  it("renders the project description", () => {
    render(<ProjectCard project={mockProject} />);
    expect(
      screen.getByText("A test project description."),
    ).toBeInTheDocument();
  });

  it("renders tech stack badges", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Flutter")).toBeInTheDocument();
    expect(screen.getByText("Dart")).toBeInTheDocument();
    expect(screen.getByText("Firebase")).toBeInTheDocument();
  });

  it("renders demo link when demoUrl is present", () => {
    render(<ProjectCard project={mockProject} />);
    const demoLink = screen.getByRole("link", { name: /demo/i });
    expect(demoLink).toBeInTheDocument();
    expect(demoLink).toHaveAttribute(
      "href",
      "https://demo.example.com",
    );
  });

  it("renders GitHub link when githubUrl is present", () => {
    render(<ProjectCard project={mockProject} />);
    const githubLink = screen.getByRole("link", { name: /github/i });
    expect(githubLink).toBeInTheDocument();
    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/test/test",
    );
  });

  it("omits demo link when demoUrl is absent", () => {
    const projectWithoutDemo = { ...mockProject, demoUrl: undefined };
    render(<ProjectCard project={projectWithoutDemo} />);
    expect(screen.queryByRole("link", { name: /demo/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /github/i })).toBeInTheDocument();
  });

  it("renders image with alt text", () => {
    render(<ProjectCard project={mockProject} />);
    const img = screen.getByAltText("Test Project");
    expect(img).toBeInTheDocument();
  });
});
