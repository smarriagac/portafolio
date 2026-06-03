import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Section } from "@/components/ui/Section";

describe("Section", () => {
  // ─── Basic rendering ────────────────────────────────────
  it("renders children content", () => {
    render(<Section>Contenido de la sección</Section>);
    expect(screen.getByText("Contenido de la sección")).toBeInTheDocument();
  });

  // ─── Title ──────────────────────────────────────────────
  it("renders a title", () => {
    render(<Section title="Mis Proyectos">Contenido</Section>);
    expect(screen.getByText("Mis Proyectos")).toBeInTheDocument();
  });

  // ─── Subtitle (eyebrow) ─────────────────────────────────
  it("renders subtitle text", () => {
    render(<Section subtitle="Trabajos destacados">Contenido</Section>);
    expect(screen.getByText("Trabajos destacados")).toBeInTheDocument();
  });

  it("renders title and subtitle together", () => {
    render(
      <Section title="Experiencia" subtitle="Mi trayectoria">
        Contenido
      </Section>
    );
    expect(screen.getByText("Experiencia")).toBeInTheDocument();
    expect(screen.getByText("Mi trayectoria")).toBeInTheDocument();
  });

  // ─── ID for scroll navigation ───────────────────────────
  it("renders with id attribute for scroll navigation", () => {
    render(
      <Section id="proyectos" data-testid="section-proyectos">
        Contenido
      </Section>
    );
    const section = screen.getByTestId("section-proyectos");
    expect(section).toHaveAttribute("id", "proyectos");
  });

  // ─── Padding variants ───────────────────────────────────
  it("renders with compact padding", () => {
    render(
      <Section padding="compact" data-testid="section-compact">
        Contenido
      </Section>
    );
    expect(screen.getByTestId("section-compact")).toBeInTheDocument();
  });

  it("renders with default padding", () => {
    render(
      <Section padding="default" data-testid="section-default">
        Contenido
      </Section>
    );
    expect(screen.getByTestId("section-default")).toBeInTheDocument();
  });

  it("renders with spacious padding", () => {
    render(
      <Section padding="spacious" data-testid="section-spacious">
        Contenido
      </Section>
    );
    expect(screen.getByTestId("section-spacious")).toBeInTheDocument();
  });

  // ─── Background color ───────────────────────────────────
  it("renders with custom background class", () => {
    render(
      <Section bgColor="bg-surface-alt" data-testid="section-bg">
        Contenido
      </Section>
    );
    expect(screen.getByTestId("section-bg")).toBeInTheDocument();
  });

  // ─── className merge ────────────────────────────────────
  it("merges custom className with section class", () => {
    render(
      <Section className="custom-section" data-testid="section-custom">
        Contenido
      </Section>
    );
    expect(screen.getByTestId("section-custom")).toHaveTextContent("Contenido");
  });

  // ─── Edge: no title, no subtitle, just children ─────────
  it("renders children without title or subtitle", () => {
    render(<Section data-testid="section-only-child">Solo contenido</Section>);
    const section = screen.getByTestId("section-only-child");
    expect(section).toHaveTextContent("Solo contenido");
    // No title or subtitle elements expected
    expect(section.querySelector("h2")).toBeNull();
    expect(section.querySelector("p")).toBeNull();
  });

  // ─── Edge: all props combined ───────────────────────────
  it("renders with title, subtitle, custom bg, spacious padding, and id", () => {
    render(
      <Section
        id="skills"
        title="Habilidades"
        subtitle="Tecnologías que uso"
        padding="spacious"
        bgColor="bg-surface-alt"
        data-testid="section-full"
      >
        Contenido completo
      </Section>
    );
    expect(screen.getByTestId("section-full")).toHaveAttribute("id", "skills");
    expect(screen.getByText("Habilidades")).toBeInTheDocument();
    expect(screen.getByText("Tecnologías que uso")).toBeInTheDocument();
    expect(screen.getByText("Contenido completo")).toBeInTheDocument();
  });

  // ─── Edge: multiple sections ────────────────────────────
  it("renders multiple sections independently", () => {
    render(
      <>
        <Section title="Proyectos" data-testid="sec1">Contenido 1</Section>
        <Section title="Experiencia" data-testid="sec2">Contenido 2</Section>
      </>
    );
    expect(screen.getByTestId("sec1")).toHaveTextContent("Contenido 1");
    expect(screen.getByTestId("sec2")).toHaveTextContent("Contenido 2");
    expect(screen.getByText("Proyectos")).toBeInTheDocument();
    expect(screen.getByText("Experiencia")).toBeInTheDocument();
  });
});
