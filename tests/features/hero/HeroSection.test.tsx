import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "@/features/hero/HeroSection";

describe("HeroSection", () => {
  it("renders the full name as the level 1 heading", () => {
    render(<HeroSection />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Sebastian");
    expect(heading).toHaveTextContent("Marriaga");
  });

  it("renders the tagline", () => {
    render(<HeroSection />);
    expect(screen.getByText(/Ingeniero Electrónico apasionado/)).toBeInTheDocument();
  });

  it("renders the current role from the experience config", () => {
    render(<HeroSection />);
    expect(screen.getByText(/Líder Técnico/)).toBeInTheDocument();
    expect(screen.getByText(/Silver Holdings S.A.S/)).toBeInTheDocument();
  });

  it("links to the projects and contact sections", () => {
    render(<HeroSection />);
    expect(screen.getByRole("link", { name: "Ver proyectos" })).toHaveAttribute(
      "href",
      "#proyectos",
    );
    expect(screen.getByRole("link", { name: "Contactar" })).toHaveAttribute(
      "href",
      "#contacto",
    );
  });
});
