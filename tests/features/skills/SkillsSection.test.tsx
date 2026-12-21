import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { getSkillGroups } from "@/config/skills";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

describe.each(locales)("SkillsSection (%s)", (locale) => {
  it("renders the localized section heading", () => {
    render(<SkillsSection locale={locale} />);
    expect(
      screen.getByRole("heading", { name: getDictionary(locale).skills.title, level: 2 }),
    ).toBeInTheDocument();
  });

  it("renders every localized category and skill", () => {
    render(<SkillsSection locale={locale} />);
    for (const { label, skills } of getSkillGroups(locale)) {
      expect(screen.getByRole("heading", { name: label, level: 3 })).toBeInTheDocument();
      for (const s of skills) {
        expect(screen.getByText(s.name)).toBeInTheDocument();
      }
    }
  });

  it("does not present self-rated levels as metrics", () => {
    render(<SkillsSection locale={locale} />);
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(screen.queryByText(/\d+\s?%/)).not.toBeInTheDocument();
  });
});
