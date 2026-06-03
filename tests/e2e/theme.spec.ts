import { test, expect } from "@playwright/test";

test.describe("Theme toggle", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  async function toggleTheme(page: any) {
    // Scroll to the very top to avoid hero section interception
    await page.evaluate(() => window.scrollTo(0, 0));
    // Click the first visible toggle button
    const toggle = page.getByRole("button", { name: /cambiar tema/i }).first();
    await toggle.dispatchEvent("click");
    await page.waitForTimeout(200);
  }

  test("toggles from light to dark on click", async ({ page }) => {
    // Ensure starting with light theme
    await page.evaluate(() =>
      document.documentElement.setAttribute("data-theme", "light"),
    );

    await toggleTheme(page);

    // data-theme should be dark
    const theme = await page.evaluate(() =>
      document.documentElement.getAttribute("data-theme"),
    );
    expect(theme).toBe("dark");
  });

  test("persists theme preference on reload", async ({ page }) => {
    // Switch to dark theme
    await toggleTheme(page);

    // Reload the page
    await page.reload();
    await page.waitForLoadState("networkidle");

    // data-theme should still be dark after reload
    const theme = await page.evaluate(() =>
      document.documentElement.getAttribute("data-theme"),
    );
    expect(theme).toBe("dark");

    // localStorage should have the preference
    const stored = await page.evaluate(() =>
      localStorage.getItem("sm-theme"),
    );
    expect(stored).toBe("dark");
  });

  test("toggles back to light from dark", async ({ page }) => {
    // First switch to dark
    await toggleTheme(page);
    const themeDark = await page.evaluate(() =>
      document.documentElement.getAttribute("data-theme"),
    );
    expect(themeDark).toBe("dark");

    // Then back to light
    await toggleTheme(page);
    const themeLight = await page.evaluate(() =>
      document.documentElement.getAttribute("data-theme"),
    );
    expect(themeLight).toBe("light");
  });
});
