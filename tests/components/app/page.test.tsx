import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/[lang]/page";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const renderHome = async (lang: string) =>
  render(await Home({ params: Promise.resolve({ lang }) }));

describe.each(locales)("Home page (%s)", (locale: Locale) => {
  const dict = getDictionary(locale);

  it("renders the name as the single level 1 heading", async () => {
    await renderHome(locale);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/Sebastian/);
    expect(h1s[0]).toHaveTextContent(/Marriaga/);
  });

  it("renders a heading for every section, in page order", async () => {
    await renderHome(locale);
    const names = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(names).toEqual([
      dict.about.title,
      dict.apps.title,
      dict.projects.title,
      dict.experience.title,
      dict.skills.title,
      dict.contact.title,
    ]);
  });

  it("does not render a testimonials section", async () => {
    await renderHome(locale);
    expect(screen.queryByRole("heading", { name: /testimonios|testimonials/i })).not.toBeInTheDocument();
  });
});

describe("Home page with an unknown locale", () => {
  it("responds with not found", async () => {
    await expect(Home({ params: Promise.resolve({ lang: "fr" }) })).rejects.toThrow();
  });
});
