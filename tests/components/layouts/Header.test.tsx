import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "@/components/layouts/Header";
import { navLinks } from "@/config/site";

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

describe("Header", () => {
  it("renders a labelled primary navigation", () => {
    render(<Header />);
    expect(screen.getByRole("navigation", { name: "Principal" })).toBeInTheDocument();
  });

  it("renders every section link from the site config", () => {
    render(<Header />);
    for (const link of navLinks.filter((l) => l.href !== "/")) {
      expect(screen.getByRole("link", { name: link.label })).toHaveAttribute(
        "href",
        link.href,
      );
    }
  });

  it("scrolls to the section and updates the URL on click", async () => {
    const user = userEvent.setup();
    const target = document.createElement("section");
    target.id = "proyectos";
    document.body.appendChild(target);
    render(<Header />);

    await user.click(screen.getByRole("link", { name: "Proyectos" }));

    expect(target.scrollIntoView).toBeDefined();
    expect(window.location.pathname).toBe("/proyectos");
    target.remove();
  });

  it("returns to the top when the name is clicked", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("link", { name: "Sebastian Marriaga" }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
    expect(window.location.pathname).toBe("/");
  });
});
