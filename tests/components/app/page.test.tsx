import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders hero section heading (split name)", () => {
    render(<Home />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent(/Sebastian/);
    expect(heading).toHaveTextContent(/Marriaga/);
  });

  it("renders headings for all feature sections", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: "Proyectos" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Habilidades" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Experiencia" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Contacto" }),
    ).toBeInTheDocument();
  });

  it("renders CTA buttons in hero", () => {
    render(<Home />);
    expect(screen.getByText("Ver proyectos")).toBeInTheDocument();
    expect(screen.getByText("Contactar")).toBeInTheDocument();
  });
});
