import { test, expect } from "@playwright/test";

test.describe("English version", () => {
  test("/en renders the page in English", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("h1")).toContainText("Marriaga");
    await expect(page.getByRole("link", { name: "View projects" })).toBeVisible();
    for (const name of ["About me", "Apps and platforms", "Projects", "Experience", "Skills", "Let's talk."]) {
      await expect(page.getByRole("heading", { name, exact: true })).toBeAttached();
    }
    // Nothing Spanish is left in the section headings.
    await expect(page.getByRole("heading", { name: "Proyectos", exact: true })).toHaveCount(0);
  });

  test("Spanish stays at / with its own language", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "es-CO");
    await expect(page.getByRole("link", { name: "Ver proyectos" })).toBeVisible();
  });

  test("header links use English paths and update the URL", async ({ page }) => {
    await page.goto("/en");
    const nav = page.getByRole("navigation", { name: "Main" });
    await nav.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page).toHaveURL(/\/en\/projects$/);
  });

  test("deep link /en/projects scrolls to the projects section", async ({ page }) => {
    await page.goto("/en/projects");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeInViewport();
  });

  test("the language switch keeps the section", async ({ page }) => {
    await page.goto("/en/projects");
    await page.waitForLoadState("networkidle");
    await page.getByRole("link", { name: "Switch to Spanish" }).click();
    await expect(page).toHaveURL(/\/proyectos$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es-CO");
    await expect(page.getByRole("heading", { name: "Proyectos", exact: true })).toBeInViewport();

    await page.getByRole("link", { name: "Cambiar a inglés" }).click();
    await expect(page).toHaveURL(/\/en\/projects$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("the language switch from the top goes to the other home", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Cambiar a inglés" }).click();
    await expect(page).toHaveURL(/\/en$/);
  });

  test("contact form validates in English", async ({ page }) => {
    await page.goto("/en/contact");
    await page.waitForSelector("form");
    await page.locator('button[type="submit"]').click();
    await expect(page.locator("form").getByText("Name is required")).toBeVisible();
    await expect(page.locator("form").getByText("Email is required")).toBeVisible();
    await expect(page.locator("form").getByText("Message is required")).toBeVisible();
  });

  test("declares hreflang alternates and a canonical URL", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en$/);
    await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
  });

  test("the name still spans the viewport on the English page", async ({ page }) => {
    await page.goto("/en");
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2500);
    const { right, left, width } = await page.evaluate(() => {
      const lines = [...document.querySelectorAll<HTMLElement>(".hero-line")];
      return {
        right: Math.max(...lines.map((l) => l.getBoundingClientRect().right)),
        left: Math.min(...lines.map((l) => l.getBoundingClientRect().left)),
        width: window.innerWidth,
      };
    });
    expect(right).toBeLessThanOrEqual(width);
    expect(left).toBeGreaterThanOrEqual(0);
  });
});

test.describe("Routing", () => {
  test("/es redirects to the canonical unprefixed URL", async ({ page }) => {
    await page.goto("/es/proyectos");
    await expect(page).toHaveURL(/\/proyectos$/);
    expect(new URL(page.url()).pathname).not.toMatch(/^\/es/);
  });

  for (const path of ["/nope", "/en/nope", "/en/proyectos"]) {
    test(`${path} is a real 404, not a soft one`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await expect(page.getByText("404")).toBeVisible();
    });
  }
});
