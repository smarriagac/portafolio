import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExperienceSection } from "@/features/experience/ExperienceSection";

describe("ExperienceSection", () => {
  it("renders the section heading", () => {
    render(<ExperienceSection />);
    expect(
      screen.getByRole("heading", { name: "Experiencia" }),
    ).toBeInTheDocument();
  });

  it("renders the company name", () => {
    render(<ExperienceSection />);
    expect(screen.getByText("Freelance")).toBeInTheDocument();
  });

  it("renders the role title", () => {
    render(<ExperienceSection />);
    expect(
      screen.getByText("Desarrollador Flutter"),
    ).toBeInTheDocument();
  });

  it("renders the date period", () => {
    render(<ExperienceSection />);
    expect(screen.getByText(/2022.*Presente/)).toBeInTheDocument();
  });

  it("renders all experience entries", () => {
    render(<ExperienceSection />);
    const companies = screen.getAllByRole("heading", { level: 3 });
    expect(companies).toHaveLength(4);
    expect(companies[0]).toHaveTextContent("Silver Holdings S.A.S");
    expect(companies[1]).toHaveTextContent("Silver Holdings S.A.S");
    expect(companies[2]).toHaveTextContent("Rickpan S.A.S.");
    expect(companies[3]).toHaveTextContent("Freelance");
  });

  it("renders highlights for the entry", () => {
    render(<ExperienceSection />);
    expect(
      screen.getByText("Desarrollé 3 apps Flutter publicadas en GitHub con código limpio y documentado"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Implementé consumo de APIs REST y Firebase en múltiples proyectos"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Automatización de inventario mediante códigos QR"),
    ).toBeInTheDocument();
  });

  it("renders section with subtitle", () => {
    render(<ExperienceSection />);
    expect(
      screen.getByText("Trayectoria profesional"),
    ).toBeInTheDocument();
  });
});
