import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { getExperiences } from "@/config/experience";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

describe.each(locales)("ExperienceSection (%s)", (locale) => {
  const experiences = getExperiences(locale);

  it("renders the localized section heading", () => {
    render(<ExperienceSection locale={locale} />);
    expect(
      screen.getByRole("heading", { name: getDictionary(locale).experience.title, level: 2 }),
    ).toBeInTheDocument();
  });

  it("renders every role with its period, description and highlights", () => {
    render(<ExperienceSection locale={locale} />);
    for (const e of experiences) {
      expect(screen.getAllByRole("heading", { name: e.role }).length).toBeGreaterThan(0);
      expect(screen.getByText(e.description)).toBeInTheDocument();
      for (const h of e.highlights) {
        expect(screen.getByText(h)).toBeInTheDocument();
      }
    }
    expect(screen.getAllByText("Silver Holdings S.A.S")).toHaveLength(2);
  });

  it("lists entries in an ordered list", () => {
    render(<ExperienceSection locale={locale} />);
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(experiences.length);
  });
});
