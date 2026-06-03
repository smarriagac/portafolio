import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FadeInView } from "@/components/animations/FadeInView";

describe("FadeInView", () => {
  it("renders children", () => {
    render(
      <FadeInView>
        <p>Contenido animado</p>
      </FadeInView>,
    );
    expect(screen.getByText("Contenido animado")).toBeInTheDocument();
  });

  it("renders multiple children", () => {
    render(
      <FadeInView>
        <span>Primero</span>
        <span>Segundo</span>
      </FadeInView>,
    );
    expect(screen.getByText("Primero")).toBeInTheDocument();
    expect(screen.getByText("Segundo")).toBeInTheDocument();
  });

  it("renders as div element", () => {
    render(
      <FadeInView data-testid="wrapper">
        <p>Test</p>
      </FadeInView>,
    );
    const wrapper = screen.getByTestId("wrapper");
    expect(wrapper.tagName).toBe("DIV");
  });

  it("applies custom className", () => {
    render(
      <FadeInView data-testid="wrapper" className="custom-class">
        <p>Test</p>
      </FadeInView>,
    );
    const wrapper = screen.getByTestId("wrapper");
    expect(wrapper.className).toContain("custom-class");
  });

  it("renders with transition duration override", () => {
    render(
      <FadeInView data-testid="wrapper" duration={0.8}>
        <p>Test</p>
      </FadeInView>,
    );
    expect(screen.getByText("Test")).toBeInTheDocument();
  });
});
