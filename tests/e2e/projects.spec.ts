import { test, expect } from "@playwright/test";

test.describe("Projects section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/proyectos");
    await page.waitForLoadState("networkidle");
  });

  test("renders project cards", async ({ page }) => {
    // Should have filter buttons
    const todosFilter = page.getByRole("button", { name: "Todos" });
    await expect(todosFilter).toBeVisible({ timeout: 5000 });

    // Should have project cards (<article> elements)
    const cards = page.locator("article");
    await expect(cards.first()).toBeVisible({ timeout: 5000 });
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test("filter buttons are interactive", async ({ page }) => {
    // Initially all projects visible
    const allCards = page.locator("article");
    await expect(allCards.first()).toBeVisible({ timeout: 5000 });
    const initialCount = await allCards.count();

    // Click on "Flutter" filter
    const flutterFilter = page.getByRole("button", { name: "Flutter" });
    await expect(flutterFilter).toBeVisible({ timeout: 5000 });
    await flutterFilter.click();
    await page.waitForTimeout(200);

    // The filter button should have an active/pressed state
    const isPressed = await flutterFilter.getAttribute("aria-pressed");
    expect(isPressed).toBe("true");
  });

  test("project links are present", async ({ page }) => {
    // At least one project card should have a link
    const links = page.locator("article a");
    await expect(links.first()).toBeVisible({ timeout: 5000 });
    const linkCount = await links.count();
    expect(linkCount).toBeGreaterThanOrEqual(1);

    // Links should have valid hrefs
    for (let i = 0; i < Math.min(linkCount, 3); i++) {
      const href = await links.nth(i).getAttribute("href");
      expect(href).toBeTruthy();
    }
  });
});
