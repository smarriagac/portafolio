import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AboutSection } from "@/features/about/AboutSection";
import { getPersonal } from "@/config/personal";
import { locales, slugOf } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

describe.each(locales)("AboutSection (%s)", (locale) => {
  it("renders the localized heading and the full bio", () => {
    render(<AboutSection locale={locale} />);
    expect(
      screen.getByRole("heading", { name: getDictionary(locale).about.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(getPersonal(locale).bio)).toBeInTheDocument();
  });

  it("uses the locale's section slug as its id", () => {
    const { container } = render(<AboutSection locale={locale} />);
    expect(container.querySelector(`section#${slugOf(locale, "about")}`)).not.toBeNull();
  });
});
