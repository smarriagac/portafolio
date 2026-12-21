import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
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

describe.each(locales)("Header mobile menu (%s)", (locale) => {
  const dict = getDictionary(locale);
  const openMenu = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.click(screen.getByRole("button", { name: dict.nav.menu }));
    return screen.getByRole("dialog", { name: dict.nav.menu });
  };

  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })) as unknown as typeof window.matchMedia;
  });

  it("is closed by default and the button reports it", () => {
    render(<Header locale={locale} />);
    const button = screen.getByRole("button", { name: dict.nav.menu });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens a dialog with every section link and the language switch, and locks scroll", async () => {
    const user = userEvent.setup();
    render(<Header locale={locale} />);
    const dialog = await openMenu(user);
    for (const key of navKeys) {
      expect(within(dialog).getByRole("link", { name: dict.nav[key] })).toHaveAttribute(
        "href",
        localizedPath(locale, `/${slugOf(locale, key)}`),
      );
    }
    expect(
      within(dialog).getByRole("link", { name: dict.nav.switchLabel }),
    ).toHaveAttribute("href", localizedPath(otherLocale(locale)));
    expect(document.body.style.overflow).toBe("hidden");
    expect(screen.getByRole("button", { name: dict.nav.menu })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("moves focus into the dialog and gives it back to the button on close", async () => {
    const user = userEvent.setup();
    render(<Header locale={locale} />);
    const button = screen.getByRole("button", { name: dict.nav.menu });
    const dialog = await openMenu(user);
    expect(within(dialog).getByRole("button", { name: dict.nav.close })).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(button).toHaveFocus();
    expect(document.body.style.overflow).toBe("");
  });

  it("closes with the close button", async () => {
    const user = userEvent.setup();
    render(<Header locale={locale} />);
    const dialog = await openMenu(user);
    await user.click(within(dialog).getByRole("button", { name: dict.nav.close }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps Tab inside the dialog", async () => {
    const user = userEvent.setup();
    render(<Header locale={locale} />);
    const dialog = await openMenu(user);
    within(dialog).getByRole("link", { name: dict.nav.switchLabel }).focus();
    await user.tab();
    expect(within(dialog).getByRole("button", { name: dict.nav.close })).toHaveFocus();
    await user.tab({ shift: true });
    expect(within(dialog).getByRole("link", { name: dict.nav.switchLabel })).toHaveFocus();
  });

  it("closes, unlocks scroll and jumps to the section when a link is chosen", async () => {
    const user = userEvent.setup();
    const target = document.createElement("section");
    target.id = slugOf(locale, "skills");
    document.body.appendChild(target);
    render(<Header locale={locale} />);
    const dialog = await openMenu(user);

    await user.click(within(dialog).getByRole("link", { name: dict.nav.skills }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
    expect(target.scrollIntoView).toHaveBeenCalled();
    expect(window.location.pathname).toBe(
      localizedPath(locale, `/${slugOf(locale, "skills")}`),
    );
    target.remove();
  });
});

describe("Header mobile menu motion", () => {
  const dict = getDictionary("es");

  it("keeps the panel mounted while it fades out, then removes it", async () => {
    const user = userEvent.setup();
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })) as unknown as typeof window.matchMedia;
    render(<Header locale="es" />);

    await user.click(screen.getByRole("button", { name: dict.nav.menu }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: dict.nav.close }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument(), {
      timeout: 2000,
    });
    await waitFor(() => expect(document.body.style.overflow).toBe(""));
  });
});
