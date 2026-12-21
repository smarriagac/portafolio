import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { getProjects } from "@/config/projects";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

describe.each(locales)("ProjectsSection (%s)", (locale) => {
  const projects = getProjects(locale);

  it("renders the localized section heading", () => {
    render(<ProjectsSection locale={locale} />);
    expect(
      screen.getByRole("heading", { name: getDictionary(locale).projects.title }),
    ).toBeInTheDocument();
  });

  it("renders every project with its localized title, description and stack", () => {
    render(<ProjectsSection locale={locale} />);
    for (const p of projects) {
      expect(screen.getByRole("heading", { name: p.title })).toBeInTheDocument();
      expect(screen.getByText(p.description)).toBeInTheDocument();
    }
    expect(screen.getAllByText("Flutter · Dart").length).toBeGreaterThan(0);
  });

  it("links each project to its repository in a new tab", () => {
    render(<ProjectsSection locale={locale} />);
    for (const p of projects) {
      const link = screen.getByRole("link", { name: new RegExp(p.title) });
      expect(link).toHaveAttribute("href", p.githubUrl);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });
});
