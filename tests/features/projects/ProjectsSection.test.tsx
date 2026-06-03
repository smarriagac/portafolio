import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectsSection } from "@/features/projects/ProjectsSection";

describe("ProjectsSection", () => {
  it("renders the section heading", () => {
    render(<ProjectsSection />);
    const heading = screen.getByRole("heading", { name: "Proyectos" });
    expect(heading).toBeInTheDocument();
    expect(heading.tagName).toBe("H2");
  });

  it("renders all project cards", () => {
    render(<ProjectsSection />);
    expect(screen.getByText("Noticias Colombia")).toBeInTheDocument();
    expect(screen.getByText("Cartelera de Películas")).toBeInTheDocument();
    expect(screen.getByText("Inventory App")).toBeInTheDocument();
    expect(screen.getByText("MontDebt")).toBeInTheDocument();
    expect(screen.getByText("GIFs App")).toBeInTheDocument();
    expect(screen.getByText("Rick and Morty App")).toBeInTheDocument();
  });

  it("renders filter buttons with Todos active by default", () => {
    render(<ProjectsSection />);
    const todosBtn = screen.getByRole("button", { name: "Todos" });
    expect(todosBtn).toHaveAttribute("aria-pressed", "true");
  });

  it("shows all 6 project cards when Todos filter is active", () => {
    render(<ProjectsSection />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(6);
  });

  it("renders section with subtitle", () => {
    render(<ProjectsSection />);
    expect(
      screen.getByText(/trabajos destacados/i),
    ).toBeInTheDocument();
  });
});
