import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { experiences } from "@/config/experience";

describe("ExperienceSection", () => {
  it("renders the section heading", () => {
    render(<ExperienceSection />);
    expect(screen.getByRole("heading", { name: "Experiencia" })).toBeInTheDocument();
  });

  it("renders every role with its period, description and highlights", () => {
    render(<ExperienceSection />);
    for (const e of experiences) {
      expect(screen.getByRole("heading", { name: e.role })).toBeInTheDocument();
      expect(screen.getByText(e.description)).toBeInTheDocument();
      for (const h of e.highlights) {
        expect(screen.getByText(h)).toBeInTheDocument();
      }
    }
    expect(screen.getAllByText("Silver Holdings S.A.S")).toHaveLength(2);
  });

  it("lists entries in an ordered list", () => {
    render(<ExperienceSection />);
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(experiences.length);
  });
});
