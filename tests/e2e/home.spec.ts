import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test("loads successfully and shows the hero section", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Hero section should contain the name
    await expect(page.locator("h1")).toContainText("Santiago M.");
    // Should have CTA buttons
    await expect(
      page.getByRole("button", { name: /ver proyectos/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /contactar/i }),
    ).toBeVisible();
  });

  test("navigation buttons are visible and navigate correctly", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Nav buttons should be visible (desktop nav)
    await expect(
      page.getByRole("button", { name: "Inicio", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Proyectos", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Habilidades", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Experiencia", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Contacto", exact: true }),
    ).toBeVisible();

    // Clicking "Proyectos" should update the URL
    await page.getByRole("button", { name: "Proyectos", exact: true }).click();
    await expect(page).toHaveURL(/\/proyectos/);
  });

  test("all section headings are visible", async ({ page }) => {
    await page.goto("/");

    // Each section should have its heading (use exact text to avoid matching
    // project card titles like "Gestor de Proyectos Ágil" or "CRM Empresarial")
    await expect(
      page.getByRole("heading", { name: "Proyectos", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Habilidades", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Experiencia", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Testimonios", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Contacto", exact: true }),
    ).toBeVisible();
  });

  test("sections render with content", async ({ page }) => {
    await page.goto("/");

    // Projects section should have project cards
    const projectsSection = page.locator("section").filter({
      has: page.getByRole("heading", { name: /proyectos/i }),
    });
    await expect(projectsSection).toBeVisible();

    // Skills section should have category headings
    const skillsSection = page.locator("section").filter({
      has: page.getByRole("heading", { name: /habilidades/i }),
    });
    await expect(skillsSection).toBeVisible();
  });
});
