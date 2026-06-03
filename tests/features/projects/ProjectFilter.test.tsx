import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";

afterEach(cleanup);
import userEvent from "@testing-library/user-event";
import { ProjectFilter } from "@/features/projects/ProjectFilter";

const categories = ["Todos", "Flutter", "Angular"];

describe("ProjectFilter", () => {
  it("renders all category buttons", () => {
    render(
      <ProjectFilter
        categories={categories}
        active="Todos"
        onFilterChange={() => {}}
      />,
    );

    for (const cat of categories) {
      expect(
        screen.getByRole("button", { name: cat }),
      ).toBeInTheDocument();
    }
  });

  it("marks the active category button", () => {
    render(
      <ProjectFilter
        categories={categories}
        active="Flutter"
        onFilterChange={() => {}}
      />,
    );

    const activeBtn = screen.getByRole("button", { name: "Flutter" });
    expect(activeBtn).toHaveAttribute("aria-pressed", "true");

    const inactiveBtn = screen.getByRole("button", { name: "Todos" });
    expect(inactiveBtn).toHaveAttribute("aria-pressed", "false");
  });

  it("calls onFilterChange when a button is clicked", async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(
      <ProjectFilter
        categories={categories}
        active="Todos"
        onFilterChange={handleChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Flutter" }));
    expect(handleChange).toHaveBeenCalledWith("Flutter");
  });
});
