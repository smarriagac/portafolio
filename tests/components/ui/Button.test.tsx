import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@/components/ui/Button";

describe("Button", () => {
  // ─── Variants ───────────────────────────────────────────
  it("renders children text", () => {
    render(<Button>Ver proyectos</Button>);
    expect(screen.getByRole("button", { name: "Ver proyectos" })).toBeInTheDocument();
  });

  it("renders with primary variant by default", () => {
    render(<Button>Click</Button>);
    const btn = screen.getByRole("button");
    // Primary is the default — button must render
    expect(btn).toBeInTheDocument();
    expect(btn).not.toBeDisabled();
  });

  it("renders with secondary variant", () => {
    render(<Button variant="secondary">Click</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("renders with outline variant", () => {
    render(<Button variant="outline">Click</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("renders with ghost variant", () => {
    render(<Button variant="ghost">Click</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  // ─── Sizes ──────────────────────────────────────────────
  it("renders with sm size", () => {
    render(<Button size="sm">Small</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("renders with lg size", () => {
    render(<Button size="lg">Large</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  // ─── Loading state ──────────────────────────────────────
  it("shows spinner and disables button when loading", () => {
    render(<Button loading>Enviando</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toBeDisabled();
    // Spinner should be rendered (an SVG element)
    const svg = btn.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass("animate-spin");
  });

  // ─── Disabled state ─────────────────────────────────────
  it("renders disabled button", () => {
    render(<Button disabled>Desactivado</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  // ─── Full width ─────────────────────────────────────────
  it("renders full width when fullWidth is true", () => {
    render(<Button fullWidth>Ancho completo</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toBeInTheDocument();
  });

  // ─── Custom attrs alongside className merge ─────────────
  it("renders correctly with custom className and data attributes", () => {
    render(
      <Button className="custom-class" data-testid="btn-custom">
        Test
      </Button>
    );
    expect(screen.getByTestId("btn-custom")).toHaveTextContent("Test");
  });

  // ─── Click handler ──────────────────────────────────────
  it("fires onClick handler when clicked", async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does NOT fire onClick when disabled", async () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Click</Button>);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  // ─── Polymorphism (asChild) ──────────────────────────────
  it("renders as a link when asChild with anchor child", () => {
    render(
      <Button asChild>
        <a href="/proyectos">Ver proyectos</a>
      </Button>
    );
    const link = screen.getByRole("link", { name: "Ver proyectos" });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/proyectos");
    // Should NOT be a button when asChild is used
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders as a custom element when asChild with a span", () => {
    render(
      <Button asChild>
        <span data-testid="custom-span">Elemento personalizado</span>
      </Button>
    );
    expect(screen.getByTestId("custom-span")).toBeInTheDocument();
    expect(screen.getByText("Elemento personalizado")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  // ─── Form safety ────────────────────────────────────────
  it("defaults type to button to prevent form submission", () => {
    render(<Button>Enviar</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  // ─── Additional edge cases ──────────────────────────────
  it("renders without children (icon-only)", () => {
    render(<Button aria-label="Cerrar" />);
    const btn = screen.getByRole("button", { name: "Cerrar" });
    expect(btn).toBeInTheDocument();
  });
});
