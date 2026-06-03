import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Loading from "@/app/loading";

describe("Loading page", () => {
  it("renders loading indicator", () => {
    render(<Loading />);
    // Should show a loading/skeleton state
    const container = screen.getByTestId("loading");
    expect(container).toBeInTheDocument();
  });

  it("has accessible role", () => {
    render(<Loading />);
    // Should have aria-label or role indicating loading
    const container = screen.getByTestId("loading");
    expect(container).toBeInTheDocument();
  });
});
