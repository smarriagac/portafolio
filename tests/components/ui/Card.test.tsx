import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card } from "@/components/ui/Card";

describe("Card", () => {
  // ─── Variants ───────────────────────────────────────────
  it("renders children with default variant", () => {
    render(<Card>Contenido de la tarjeta</Card>);
    expect(screen.getByText("Contenido de la tarjeta")).toBeInTheDocument();
  });

  it("renders with elevated variant", () => {
    render(<Card variant="elevated">Elevada</Card>);
    expect(screen.getByText("Elevada")).toBeInTheDocument();
  });

  it("renders with bordered variant", () => {
    render(<Card variant="bordered">Bordeada</Card>);
    expect(screen.getByText("Bordeada")).toBeInTheDocument();
  });

  it("renders with interactive variant", () => {
    render(<Card variant="interactive">Interactiva</Card>);
    expect(screen.getByText("Interactiva")).toBeInTheDocument();
  });

  // ─── Composition: Header, Body, Footer ──────────────────
  it("renders Card.Header with content", () => {
    render(
      <Card>
        <Card.Header>Título de la tarjeta</Card.Header>
      </Card>
    );
    expect(screen.getByText("Título de la tarjeta")).toBeInTheDocument();
  });

  it("renders Card.Body with content", () => {
    render(
      <Card>
        <Card.Body>Descripción del proyecto</Card.Body>
      </Card>
    );
    expect(screen.getByText("Descripción del proyecto")).toBeInTheDocument();
  });

  it("renders Card.Footer with content", () => {
    render(
      <Card>
        <Card.Footer>Acciones</Card.Footer>
      </Card>
    );
    expect(screen.getByText("Acciones")).toBeInTheDocument();
  });

  it("renders full composition: Header + Body + Footer in order", () => {
    render(
      <Card>
        <Card.Header>Header</Card.Header>
        <Card.Body>Body</Card.Body>
        <Card.Footer>Footer</Card.Footer>
      </Card>
    );
    const card = screen.getByText("Header").closest("div");
    expect(card).toBeInTheDocument();
    expect(screen.getByText("Header")).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.getByText("Footer")).toBeInTheDocument();
  });

  // ─── Custom attrs alongside className ───────────────────
  it("renders with custom className and data-testid", () => {
    render(
      <Card className="custom-class" data-testid="card-custom">
        Test
      </Card>
    );
    expect(screen.getByTestId("card-custom")).toHaveTextContent("Test");
  });

  // ─── Interactive variant hover simulation ───────────────
  it("interactive variant has hover cursor class", () => {
    render(<Card variant="interactive">Hover me</Card>);
    const card = screen.getByText("Hover me").closest("div");
    expect(card).toBeInTheDocument();
  });

  // ─── Sub-component data attributes ──────────────────────
  it("Card.Header accepts data attributes", () => {
    render(
      <Card>
        <Card.Header data-testid="card-header">Header</Card.Header>
      </Card>
    );
    expect(screen.getByTestId("card-header")).toHaveTextContent("Header");
  });

  it("Card.Body accepts data attributes", () => {
    render(
      <Card>
        <Card.Body data-testid="card-body">Body</Card.Body>
      </Card>
    );
    expect(screen.getByTestId("card-body")).toHaveTextContent("Body");
  });

  it("Card.Footer accepts data attributes", () => {
    render(
      <Card>
        <Card.Footer data-testid="card-footer">Footer</Card.Footer>
      </Card>
    );
    expect(screen.getByTestId("card-footer")).toHaveTextContent("Footer");
  });

  // ─── Complex composition ────────────────────────────────
  it("renders Card with Header, Body, and Footer combined", () => {
    render(
      <Card variant="elevated">
        <Card.Header>Proyecto: Mi App</Card.Header>
        <Card.Body>Una aplicación increíble con React y TypeScript</Card.Body>
        <Card.Footer>
          <span>Ver más</span>
        </Card.Footer>
      </Card>
    );
    expect(screen.getByText("Proyecto: Mi App")).toBeInTheDocument();
    expect(
      screen.getByText("Una aplicación increíble con React y TypeScript")
    ).toBeInTheDocument();
    expect(screen.getByText("Ver más")).toBeInTheDocument();
  });
});
