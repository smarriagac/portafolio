import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "@/components/layouts/Header";
import { locales, localizedPath, navKeys, otherLocale, slugOf } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: { children: React.ReactNode; href: string } & Record<string, unknown>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  history.replaceState(null, "", "/");
});

describe.each(locales)("Header (%s)", (locale) => {
  const dict = getDictionary(locale);

  it("renders a primary navigation labelled in the locale", () => {
    render(<Header locale={locale} />);
    expect(screen.getByRole("navigation", { name: dict.nav.label })).toBeInTheDocument();
  });

  it("renders every section link with the locale's label and path", () => {
    render(<Header locale={locale} />);
    for (const key of navKeys) {
      expect(screen.getByRole("link", { name: dict.nav[key] })).toHaveAttribute(
        "href",
        localizedPath(locale, `/${slugOf(locale, key)}`),
      );
    }
  });

  it("scrolls to the section and updates the URL on click", async () => {
    const user = userEvent.setup();
    const target = document.createElement("section");
    target.id = slugOf(locale, "projects");
    document.body.appendChild(target);
    render(<Header locale={locale} />);

    await user.click(screen.getByRole("link", { name: dict.nav.projects }));

    expect(target.scrollIntoView).toHaveBeenCalled();
    expect(window.location.pathname).toBe(
      localizedPath(locale, `/${slugOf(locale, "projects")}`),
    );
    target.remove();
  });

  it("returns to the top of its own locale when the name is clicked", async () => {
    const user = userEvent.setup();
    render(<Header locale={locale} />);
    await user.click(screen.getByRole("link", { name: "Sebastian Marriaga" }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
    expect(window.location.pathname).toBe(localizedPath(locale));
  });

  it("offers a switch to the other locale", () => {
    render(<Header locale={locale} />);
    const other = otherLocale(locale);
    const link = screen.getByRole("link", { name: dict.nav.switchLabel });
    expect(link).toHaveTextContent(dict.nav.switchText);
    expect(link).toHaveAttribute("href", localizedPath(other));
    expect(link).toHaveAttribute("hreflang", other);
  });

  it("scrolls to the deep-linked section on load", () => {
    const target = document.createElement("section");
    target.id = slugOf(locale, "contact");
    document.body.appendChild(target);
    history.replaceState(null, "", localizedPath(locale, `/${slugOf(locale, "contact")}`));
    const raf = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb) => (cb(0), 0));

    render(<Header locale={locale} />);

    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: "instant" });
    raf.mockRestore();
    target.remove();
  });
});
