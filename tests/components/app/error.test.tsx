import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ErrorPage from "@/app/error";

describe("Error page", () => {
  const mockReset = vi.fn();

  it("renders error message", () => {
    render(<ErrorPage error={new Error("Algo salió mal")} reset={mockReset} />);
    expect(screen.getByText(/algo salió mal/i)).toBeInTheDocument();
  });

  it("renders retry button", () => {
    render(<ErrorPage error={new Error("Error")} reset={mockReset} />);
    const retryBtn = screen.getByRole("button", { name: /intentar de nuevo/i });
    expect(retryBtn).toBeInTheDocument();
  });

  it("calls reset when retry button is clicked", () => {
    render(<ErrorPage error={new Error("Error")} reset={mockReset} />);
    const retryBtn = screen.getByRole("button", { name: /intentar de nuevo/i });
    fireEvent.click(retryBtn);
    expect(mockReset).toHaveBeenCalledTimes(1);
  });

  it("renders error description text", () => {
    render(<ErrorPage error={new Error("Error")} reset={mockReset} />);
    expect(
      screen.getByText(/hubo un error/i),
    ).toBeInTheDocument();
  });
});
