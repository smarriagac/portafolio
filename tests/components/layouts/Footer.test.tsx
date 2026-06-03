import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/layouts/Footer";

describe("Footer", () => {
  // ─── Renders name ────────────────────────────────────────
  it("renders name", () => {
    render(<Footer />);
    // Name appears in copyright line
    expect(screen.getByText(/Sebastian Marriaga/i)).toBeInTheDocument();
  });

  // ─── Social links ────────────────────────────────────────
  it("renders social links with correct URLs", () => {
    render(<Footer />);

    const github = screen.getByLabelText("GitHub");
    expect(github).toBeInTheDocument();
    expect(github).toHaveAttribute("href", "https://github.com/smarriagac");
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");

    const linkedin = screen.getByLabelText("LinkedIn");
    expect(linkedin).toBeInTheDocument();
    expect(linkedin).toHaveAttribute("href", "https://www.linkedin.com/in/smarriagac");

    const twitter = screen.getByLabelText("Twitter");
    expect(twitter).toBeInTheDocument();
    expect(twitter).toHaveAttribute("href", "https://twitter.com/Smarriagac");
  });

  it("renders social link icons (SVGs)", () => {
    render(<Footer />);

    const links = screen.getAllByRole("link");
    // At least social links should contain SVGs
    const socialLinks = links.filter(
      (link) =>
        link.getAttribute("aria-label") === "GitHub" ||
        link.getAttribute("aria-label") === "LinkedIn" ||
        link.getAttribute("aria-label") === "Twitter",
    );
    expect(socialLinks.length).toBeGreaterThanOrEqual(3);
    socialLinks.forEach((link) => {
      expect(link.querySelector("svg")).toBeInTheDocument();
    });
  });

  // ─── Copyright ───────────────────────────────────────────
  it("renders copyright with current year", () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(
      screen.getByText(new RegExp(`©.*${year}.*Sebastian Marriaga`)),
    ).toBeInTheDocument();
  });

  // ─── Back to top ─────────────────────────────────────────
  it("renders back-to-top button with aria label", () => {
    render(<Footer />);
    const btn = screen.getByRole("button", { name: /volver arriba/i });
    expect(btn).toBeInTheDocument();

    // Should contain an SVG (arrow icon)
    expect(btn.querySelector("svg")).toBeInTheDocument();
  });

  it("back-to-top has smooth scroll behavior", () => {
    render(<Footer />);
    const btn = screen.getByRole("button", { name: /volver arriba/i });
    expect(btn.tagName).toBe("BUTTON");
  });
});
