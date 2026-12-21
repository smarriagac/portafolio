import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AboutSection } from "@/features/about/AboutSection";
import { bio } from "@/config/personal";

describe("AboutSection", () => {
  it("renders the heading and the full bio", () => {
    render(<AboutSection />);
    expect(screen.getByRole("heading", { name: "Sobre mí" })).toBeInTheDocument();
    expect(screen.getByText(bio)).toBeInTheDocument();
  });
});
