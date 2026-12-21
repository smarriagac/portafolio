import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactSection } from "@/features/contact/ContactSection";
import { locales, slugOf } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

beforeEach(() => {
  vi.restoreAllMocks();
});

describe.each(locales)("ContactSection (%s)", (locale) => {
  const t = getDictionary(locale).contact;
  const renderSection = () => render(<ContactSection locale={locale} />);

  it("renders the localized section heading with the locale's id", () => {
    const { container } = renderSection();
    expect(screen.getByRole("heading", { name: t.title })).toBeInTheDocument();
    expect(container.querySelector(`section#${slugOf(locale, "contact")}`)).not.toBeNull();
  });

  it("renders localized form fields", () => {
    renderSection();
    expect(screen.getByLabelText(t.name)).toBeInTheDocument();
    expect(screen.getByLabelText(t.email)).toBeInTheDocument();
    expect(screen.getByLabelText(t.message)).toBeInTheDocument();
  });

  it("renders a localized submit button", () => {
    renderSection();
    expect(screen.getByRole("button", { name: t.send })).toBeInTheDocument();
  });

  it("renders social links", () => {
    renderSection();
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
  });

  it("renders a mailto link with the contact email", () => {
    renderSection();
    expect(
      screen.getByRole("link", { name: "smarriagac@gmail.com" }),
    ).toHaveAttribute("href", "mailto:smarriagac@gmail.com");
  });

  it("shows localized validation errors when submitting an empty form", async () => {
    const user = userEvent.setup();
    renderSection();

    await user.click(screen.getByRole("button", { name: t.send }));

    await waitFor(() => {
      expect(screen.getByText(t.errors.nameRequired)).toBeInTheDocument();
      expect(screen.getByText(t.errors.emailRequired)).toBeInTheDocument();
      expect(screen.getByText(t.errors.messageRequired)).toBeInTheDocument();
    });
  });

  it("shows the invalid email error for a malformed email", async () => {
    const user = userEvent.setup();
    renderSection();

    await user.type(screen.getByLabelText(t.name), "Test User");
    await user.type(screen.getByLabelText(t.email), "email-invalido");
    await user.type(screen.getByLabelText(t.message), "Este es un mensaje de prueba valido");
    await user.click(screen.getByRole("button", { name: t.send }));

    await waitFor(() => {
      expect(screen.getByText(t.errors.emailInvalid)).toBeInTheDocument();
    });
  });

  it("shows the message too short error", async () => {
    const user = userEvent.setup();
    renderSection();

    await user.type(screen.getByLabelText(t.name), "Test User");
    await user.type(screen.getByLabelText(t.email), "test@example.com");
    await user.type(screen.getByLabelText(t.message), "Corto");
    await user.click(screen.getByRole("button", { name: t.send }));

    await waitFor(() => {
      expect(screen.getByText(t.errors.messageShort)).toBeInTheDocument();
    });
  });

  it("shows the localized success message after sending", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 200 }));
    const user = userEvent.setup();
    renderSection();

    await user.type(screen.getByLabelText(t.name), "Test User");
    await user.type(screen.getByLabelText(t.email), "test@example.com");
    await user.type(screen.getByLabelText(t.message), "A message long enough to pass");
    await user.click(screen.getByRole("button", { name: t.send }));

    await waitFor(() => expect(screen.getByText(t.sent)).toBeInTheDocument());
  });

  it("shows the localized generic error when the server fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ error: "Hubo un error, intentá de nuevo" }), { status: 500 }),
    );
    const user = userEvent.setup();
    renderSection();

    await user.type(screen.getByLabelText(t.name), "Test User");
    await user.type(screen.getByLabelText(t.email), "test@example.com");
    await user.type(screen.getByLabelText(t.message), "A message long enough to pass");
    await user.click(screen.getByRole("button", { name: t.send }));

    await waitFor(() => expect(screen.getByText(t.errors.generic)).toBeInTheDocument());
  });
});
