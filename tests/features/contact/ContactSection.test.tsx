import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactSection } from "@/features/contact/ContactSection";

beforeEach(() => {
  vi.restoreAllMocks();
});

describe("ContactSection", () => {
  it("renders the section heading", () => {
    render(<ContactSection />);
    expect(
      screen.getByRole("heading", { name: "Hablemos." }),
    ).toBeInTheDocument();
  });

  it("renders form fields", () => {
    render(<ContactSection />);
    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mensaje/i)).toBeInTheDocument();
  });

  it("renders a submit button", () => {
    render(<ContactSection />);
    expect(
      screen.getByRole("button", { name: /enviar mensaje/i }),
    ).toBeInTheDocument();
  });

  it("renders social links", () => {
    render(<ContactSection />);
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
  });

  it("renders a mailto link with the contact email", () => {
    render(<ContactSection />);
    expect(
      screen.getByRole("link", { name: "smarriagac@gmail.com" }),
    ).toHaveAttribute("href", "mailto:smarriagac@gmail.com");
  });

  it("shows validation errors when submitting empty form", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    await user.click(screen.getByRole("button", { name: /enviar mensaje/i }));

    await waitFor(() => {
      expect(screen.getByText(/nombre.*requerido/i)).toBeInTheDocument();
      expect(screen.getByText(/email.*requerido/i)).toBeInTheDocument();
      expect(screen.getByText(/mensaje.*requerido/i)).toBeInTheDocument();
    });
  });

  it("shows invalid email error for malformed email", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText(/nombre/i), "Test User");
    await user.type(screen.getByLabelText(/email/i), "email-invalido");
    await user.type(screen.getByLabelText(/mensaje/i), "Este es un mensaje de prueba valido");

    await user.click(screen.getByRole("button", { name: /enviar mensaje/i }));

    await waitFor(() => {
      expect(screen.getByText(/email.*inválido/i)).toBeInTheDocument();
    });
  });

  it("shows message too short error", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText(/nombre/i), "Test User");
    await user.type(screen.getByLabelText(/email/i), "test@example.com");
    await user.type(screen.getByLabelText(/mensaje/i), "Corto");

    await user.click(screen.getByRole("button", { name: /enviar mensaje/i }));

    await waitFor(() => {
      expect(
        screen.getByText("El mensaje debe tener al menos 10 caracteres"),
      ).toBeInTheDocument();
    });
  });
});
