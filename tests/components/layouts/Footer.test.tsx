import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/layouts/Footer";

describe("Footer", () => {
  it("renders the name and the current year", () => {
    render(<Footer />);
    expect(
      screen.getByText(new RegExp(`${new Date().getFullYear()} Sebastian Marriaga`)),
    ).toBeInTheDocument();
  });

  it("renders social links that open in a new tab", () => {
    render(<Footer />);
    const expected = {
      GitHub: "https://github.com/smarriagac",
      LinkedIn: "https://www.linkedin.com/in/smarriagac",
      Twitter: "https://twitter.com/Smarriagac",
    };
    for (const [label, href] of Object.entries(expected)) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
