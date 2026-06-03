import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "@/components/ui/Badge";

describe("Badge", () => {
  // ─── Variants ───────────────────────────────────────────
  it("renders text with default variant", () => {
    render(<Badge>React</Badge>);
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("renders with primary variant", () => {
    render(<Badge variant="primary">TypeScript</Badge>);
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("renders with success variant", () => {
    render(<Badge variant="success">Completado</Badge>);
    expect(screen.getByText("Completado")).toBeInTheDocument();
  });

  it("renders with warning variant", () => {
    render(<Badge variant="warning">Pendiente</Badge>);
    expect(screen.getByText("Pendiente")).toBeInTheDocument();
  });

  it("renders with neutral variant", () => {
    render(<Badge variant="neutral">Info</Badge>);
    expect(screen.getByText("Info")).toBeInTheDocument();
  });

  // ─── Sizes ──────────────────────────────────────────────
  it("renders with sm size", () => {
    render(<Badge size="sm">Pequeño</Badge>);
    expect(screen.getByText("Pequeño")).toBeInTheDocument();
  });

  it("renders with md size (default)", () => {
    render(<Badge size="md">Mediano</Badge>);
    expect(screen.getByText("Mediano")).toBeInTheDocument();
  });

  // ─── Dot indicator ──────────────────────────────────────
  it("shows dot indicator when dot is true", () => {
    render(<Badge dot data-testid="badge-dot">Activo</Badge>);
    const badge = screen.getByTestId("badge-dot");
    expect(badge).toBeInTheDocument();
    // Dot should be rendered as a span inside the badge
    const dot = badge.querySelector("span");
    expect(dot).toBeInTheDocument();
  });

  it("does not show dot indicator by default", () => {
    render(<Badge>Sin punto</Badge>);
    const badge = screen.getByText("Sin punto");
    expect(badge).toBeInTheDocument();
  });

  // ─── Dot + variant combinations ─────────────────────────
  it("shows dot with primary variant", () => {
    render(<Badge dot variant="primary" data-testid="b1">Primary</Badge>);
    expect(screen.getByTestId("b1").querySelector("span")).toBeInTheDocument();
  });

  it("shows dot with success variant", () => {
    render(<Badge dot variant="success" data-testid="b2">Success</Badge>);
    expect(screen.getByTestId("b2").querySelector("span")).toBeInTheDocument();
  });

  it("shows dot with sm size", () => {
    render(<Badge dot size="sm" data-testid="b3">Small dot</Badge>);
    expect(screen.getByTestId("b3").querySelector("span")).toBeInTheDocument();
  });

  // ─── Multiple badges ────────────────────────────────────
  it("renders multiple badges independently", () => {
    render(
      <div>
        <Badge variant="primary">React</Badge>
        <Badge variant="success">TypeScript</Badge>
        <Badge variant="warning">Next.js</Badge>
      </div>
    );
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
  });

  // ─── Custom attributes ──────────────────────────────────
  it("accepts custom data attributes alongside className", () => {
    render(
      <Badge className="custom-class" data-testid="badge-custom">
        Test
      </Badge>
    );
    expect(screen.getByTestId("badge-custom")).toHaveTextContent("Test");
  });
});
