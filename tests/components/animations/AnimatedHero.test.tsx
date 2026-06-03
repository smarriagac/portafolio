import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AnimatedHero } from "@/components/animations/AnimatedHero";

describe("AnimatedHero", () => {
  it("renders children", () => {
    render(
      <AnimatedHero>
        <h1>Título del hero</h1>
      </AnimatedHero>,
    );
    expect(screen.getByText("Título del hero")).toBeInTheDocument();
  });

  it("renders multiple children", () => {
    render(
      <AnimatedHero>
        <h1>Heading</h1>
        <p>Description</p>
      </AnimatedHero>,
    );
    expect(screen.getByText("Heading")).toBeInTheDocument();
    expect(screen.getByText("Description")).toBeInTheDocument();
  });

  it("renders a section element", () => {
    render(
      <AnimatedHero data-testid="hero">
        <h1>Test</h1>
      </AnimatedHero>,
    );
    const section = screen.getByTestId("hero");
    expect(section.tagName).toBe("SECTION");
  });

  it("applies custom className", () => {
    render(
      <AnimatedHero data-testid="hero" className="min-h-screen">
        <h1>Test</h1>
      </AnimatedHero>,
    );
    const section = screen.getByTestId("hero");
    expect(section.className).toContain("min-h-screen");
  });
});
