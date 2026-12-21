import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ErrorPage from "@/app/[lang]/error";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const params = vi.hoisted(() => ({ lang: "es" as string | undefined }));
vi.mock("next/navigation", () => ({ useParams: () => params }));

describe.each(locales)("Error page (%s)", (locale) => {
  const t = getDictionary(locale).error;
  const mockReset = vi.fn();

  beforeEach(() => {
    params.lang = locale;
    mockReset.mockClear();
  });

  it("renders the localized error title and description", () => {
    render(<ErrorPage error={new Error("boom")} reset={mockReset} />);
    expect(screen.getByRole("heading", { name: t.title })).toBeInTheDocument();
    expect(screen.getByText(t.body)).toBeInTheDocument();
  });

  it("calls reset when the localized retry button is clicked", () => {
    render(<ErrorPage error={new Error("boom")} reset={mockReset} />);
    fireEvent.click(screen.getByRole("button", { name: t.retry }));
    expect(mockReset).toHaveBeenCalledTimes(1);
  });
});

describe("Error page without a locale in the route", () => {
  it("falls back to Spanish", () => {
    params.lang = undefined;
    render(<ErrorPage error={new Error("boom")} reset={vi.fn()} />);
    expect(screen.getByRole("heading", { name: getDictionary("es").error.title })).toBeInTheDocument();
  });
});
