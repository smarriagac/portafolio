import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "@/features/hero/HeroSection";

describe("HeroSection", () => {
  it("renders the name (split across spans)", () => {
    render(<HeroSection />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent(/Sebastian/i);
    expect(heading).toHaveTextContent(/Marriaga/i);
  });

  it("renders the role title", () => {
    render(<HeroSection />);
    expect(screen.getByText(/Desarrollador Móvil/i)).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    render(<HeroSection />);
    expect(
      screen.getByText(/Ingeniero Electrónico apasionado/i),
    ).toBeInTheDocument();
  });

  it("renders the 'Ver proyectos' CTA", () => {
    render(<HeroSection />);
    const cta = screen.getByText("Ver proyectos");
    expect(cta).toBeInTheDocument();
    expect(cta.tagName).toBe("BUTTON");
  });

  it("renders the 'Contactar' CTA", () => {
    render(<HeroSection />);
    const cta = screen.getByText("Contactar");
    expect(cta).toBeInTheDocument();
    expect(cta.tagName).toBe("BUTTON");
  });

  it("renders the scroll indicator", () => {
    render(<HeroSection />);
    expect(screen.getByText(/scroll/i)).toBeInTheDocument();
  });

  it("renders CTAs as buttons for hash-free navigation", () => {
    render(<HeroSection />);
    const proyectosBtn = screen.getByText("Ver proyectos");
    const contactoBtn = screen.getByText("Contactar");
    expect(proyectosBtn.tagName).toBe("BUTTON");
    expect(contactoBtn.tagName).toBe("BUTTON");
  });

  it("hides scroll indicator when showScrollIndicator is false", () => {
    render(<HeroSection showScrollIndicator={false} />);
    expect(screen.queryByText(/scroll/i)).not.toBeInTheDocument();
  });

  it("renders a section element", () => {
    const { container } = render(<HeroSection />);
    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    const { container } = render(<HeroSection className="custom-class" />);
    const section = container.querySelector("section");
    expect(section).toHaveClass("custom-class");
  });

  it("renders with accessible heading hierarchy", () => {
    render(<HeroSection />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(/Sebastian/);
    expect(heading).toHaveTextContent(/Marriaga/);
  });
});
