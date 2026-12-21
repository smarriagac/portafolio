import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "@/features/hero/HeroSection";
import { getPersonal } from "@/config/personal";
import { getExperiences } from "@/config/experience";
import { locales, slugOf } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

describe.each(locales)("HeroSection (%s)", (locale) => {
  const t = getDictionary(locale).hero;

  it("renders the full name as the level 1 heading", () => {
    render(<HeroSection locale={locale} />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Sebastian");
    expect(heading).toHaveTextContent("Marriaga");
  });

  it("renders the localized tagline", () => {
    render(<HeroSection locale={locale} />);
    expect(screen.getByText(getPersonal(locale).tagline)).toBeInTheDocument();
  });

  it("renders the current role from the experience config", () => {
    render(<HeroSection locale={locale} />);
    const current = getExperiences(locale)[0];
    expect(screen.getByText(current.role, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(/Silver Holdings S.A.S/)).toBeInTheDocument();
  });

  it("links to the projects and contact sections of its locale", () => {
    render(<HeroSection locale={locale} />);
    expect(screen.getByRole("link", { name: t.viewProjects })).toHaveAttribute(
      "href",
      `#${slugOf(locale, "projects")}`,
    );
    expect(screen.getByRole("link", { name: t.contact })).toHaveAttribute(
      "href",
      `#${slugOf(locale, "contact")}`,
    );
  });
});
