import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders the name as the single level 1 heading", () => {
    render(<Home />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/Sebastian/);
    expect(h1s[0]).toHaveTextContent(/Marriaga/);
  });

  it("renders a heading for every section, in page order", () => {
    render(<Home />);
    const names = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(names).toEqual([
      "Sobre mí",
      "Apps y plataformas",
      "Proyectos",
      "Experiencia",
      "Habilidades",
      "Hablemos.",
    ]);
  });

  it("does not render a testimonials section", () => {
    render(<Home />);
    expect(screen.queryByRole("heading", { name: /testimonios/i })).not.toBeInTheDocument();
  });
});
