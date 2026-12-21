import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test("shows the name, tagline and primary links", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Sebastian");
    await expect(page.locator("h1")).toContainText("Marriaga");
    await expect(page.getByRole("link", { name: "Ver proyectos" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Contactar" })).toBeVisible();
  });

  test("section links in the header update the URL", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Principal" });
    for (const label of ["Proyectos", "Experiencia", "Habilidades", "Contacto"]) {
      await expect(nav.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    await nav.getByRole("link", { name: "Proyectos", exact: true }).click();
    await expect(page).toHaveURL(/\/proyectos$/);
  });

  test("every section heading exists and there is no testimonials section", async ({
    page,
  }) => {
    await page.goto("/");
    for (const name of ["Sobre mí", "Apps y plataformas", "Proyectos", "Experiencia", "Habilidades", "Hablemos."]) {
      await expect(page.getByRole("heading", { name, exact: true })).toBeAttached();
    }
    await expect(page.getByRole("heading", { name: /testimonios/i })).toHaveCount(0);
  });

  test("the name always spans the viewport without overflowing it", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2500);

    for (const y of [0, 200, 450, 800]) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), y);
      await page.waitForTimeout(400);
      const { right, left, width } = await page.evaluate(() => {
        const lines = [...document.querySelectorAll<HTMLElement>(".hero-line")];
        return {
          right: Math.max(...lines.map((l) => l.getBoundingClientRect().right)),
          left: Math.min(...lines.map((l) => l.getBoundingClientRect().left)),
          width: window.innerWidth,
        };
      });
      expect(right, `right edge at scroll ${y}`).toBeLessThanOrEqual(width);
      expect(left, `left edge at scroll ${y}`).toBeGreaterThanOrEqual(0);
    }
  });

  test("reduced motion: no pinning and all content is visible", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    await page.waitForTimeout(1500);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("main h2, main h3")].filter(
        (el) => Number(getComputedStyle(el).opacity) < 1,
      ).length,
    );
    expect(hidden).toBe(0);
    await context.close();
  });
});
