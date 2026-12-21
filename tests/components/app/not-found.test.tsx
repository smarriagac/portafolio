import { describe, it, expect, vi } from "vitest";

// Mock next/font/google to avoid build-time dependency
vi.mock("next/font/google", () => ({
  Archivo: () => ({ className: "mock-archivo", variable: "--font-archivo" }),
}));

import { render, screen } from "@testing-library/react";
import GlobalNotFound from "@/app/global-not-found";
import { locales, localizedPath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// No route matched, so no locale is known: the page speaks every locale.
describe("Global not found page", () => {
  it("renders the 404 heading", () => {
    render(<GlobalNotFound />);
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it.each(locales)("renders the %s message and a link back to that home", (locale) => {
    render(<GlobalNotFound />);
    const t = getDictionary(locale).notFound;
    expect(screen.getByText(t.title)).toBeInTheDocument();
    expect(screen.getByText(t.body)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: t.home })).toHaveAttribute(
      "href",
      localizedPath(locale),
    );
  });
});
