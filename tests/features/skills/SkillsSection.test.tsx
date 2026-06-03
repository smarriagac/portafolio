import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkillsSection } from "@/features/skills/SkillsSection";

describe("SkillsSection", () => {
  it("renders the section heading", () => {
    render(<SkillsSection />);
    expect(
      screen.getByRole("heading", { name: "Habilidades" }),
    ).toBeInTheDocument();
  });

  it("renders all skill category headings", () => {
    render(<SkillsSection />);
    expect(screen.getByText("Desarrollo Móvil")).toBeInTheDocument();
    expect(screen.getByText("Frontend")).toBeInTheDocument();
    expect(screen.getByText("Lenguajes")).toBeInTheDocument();
    expect(screen.getByText("Herramientas")).toBeInTheDocument();
  });

  it("renders skill names under each category", () => {
    render(<SkillsSection />);
    expect(screen.getByText("Flutter")).toBeInTheDocument();
    expect(screen.getByText("Dart")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("Arduino")).toBeInTheDocument();
    expect(screen.getByText("Git")).toBeInTheDocument();
    expect(screen.getByText("VS Code")).toBeInTheDocument();
  });

  it("renders level indicators for skills with levels", () => {
    render(<SkillsSection />);
    // Look for aria-label with "Nivel:" pattern from LevelDot
    const indicators = document.querySelectorAll('[aria-label^="Nivel:"]');
    expect(indicators.length).toBeGreaterThan(0);
  });

  it("renders section with subtitle", () => {
    render(<SkillsSection />);
    expect(screen.getByText("Tecnologías y herramientas")).toBeInTheDocument();
  });
});
