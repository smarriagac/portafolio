import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StaggerContainer } from "@/components/animations/StaggerContainer";

describe("StaggerContainer", () => {
  it("renders children", () => {
    render(
      <StaggerContainer>
        <p>Item 1</p>
        <p>Item 2</p>
      </StaggerContainer>,
    );
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });

  it("renders as div element", () => {
    render(
      <StaggerContainer data-testid="container">
        <span>Test</span>
      </StaggerContainer>,
    );
    const container = screen.getByTestId("container");
    expect(container.tagName).toBe("DIV");
  });

  it("accepts custom staggerDelay", () => {
    render(
      <StaggerContainer staggerDelay={0.2}>
        <span>A</span>
        <span>B</span>
      </StaggerContainer>,
    );
    expect(screen.getByText("A")).toBeInTheDocument();
    expect(screen.getByText("B")).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    render(
      <StaggerContainer data-testid="container" className="grid-cols-3">
        <span>Test</span>
      </StaggerContainer>,
    );
    const container = screen.getByTestId("container");
    expect(container.className).toContain("grid-cols-3");
  });
});
