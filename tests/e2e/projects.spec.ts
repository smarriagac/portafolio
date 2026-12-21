import { test, expect } from "@playwright/test";

test.describe("Projects section", () => {
  test("deep link /proyectos scrolls to the projects section", async ({ page }) => {
    await page.goto("/proyectos");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("heading", { name: "Proyectos", exact: true })).toBeInViewport();
  });

  test("lists every project with a valid repository link", async ({ page }) => {
    await page.goto("/");
    const links = page.locator("#proyectos a[href^='https://github.com/']");
    await expect(links).toHaveCount(6);
    for (let i = 0; i < 6; i++) {
      await expect(links.nth(i)).toHaveAttribute("target", "_blank");
    }
  });
});
