import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { skillsByCategory } from "@/config/skills";

describe("SkillsSection", () => {
  it("renders the section heading", () => {
    render(<SkillsSection />);
    expect(screen.getByRole("heading", { name: "Habilidades" })).toBeInTheDocument();
  });

  it("renders every category and skill", () => {
    render(<SkillsSection />);
    for (const [category, skills] of Object.entries(skillsByCategory)) {
      expect(screen.getByRole("heading", { name: category })).toBeInTheDocument();
      for (const s of skills) {
        expect(screen.getByText(s.name)).toBeInTheDocument();
      }
    }
  });

  it("does not present self-rated levels as metrics", () => {
    render(<SkillsSection />);
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(screen.queryByText(/\d+\s?%/)).not.toBeInTheDocument();
  });
});
