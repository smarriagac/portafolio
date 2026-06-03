import { test, expect } from "@playwright/test";

test.describe("Contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contacto");
    await page.waitForLoadState("networkidle");
    // Wait for the form to render
    await page.waitForSelector("form");
  });

  test("shows validation errors when submitting empty form", async ({
    page,
  }) => {
    // Find the submit button - use text selector as fallback
    const submitBtn = page.locator('button[type="submit"]');
    await expect(submitBtn).toBeVisible({ timeout: 5000 });

    await submitBtn.click();
    await page.waitForTimeout(300);

    // Should show validation errors (in Spanish)
    await expect(
      page.locator("form").getByText("El nombre es requerido"),
    ).toBeVisible({ timeout: 5000 });
    await expect(
      page.locator("form").getByText("El email es requerido"),
    ).toBeVisible({ timeout: 5000 });
    await expect(
      page.locator("form").getByText("El mensaje es requerido"),
    ).toBeVisible({ timeout: 5000 });
  });

  test("validates email format", async ({ page }) => {
    // Fill fields individually using placeholder or role selectors
    const submitBtn = page.locator('button[type="submit"]');
    await expect(submitBtn).toBeVisible({ timeout: 5000 });

    // Use fill by label
    await page.getByLabel("Nombre").fill("Test User");
    await page.getByLabel("Email").fill("email-invalido");
    await page.getByLabel("Mensaje").fill("Este es un mensaje de prueba válido");

    // Submit the form
    await submitBtn.click();
    await page.waitForTimeout(300);

    // Should show email validation error
    await expect(
      page.locator("form").getByText("Email inválido"),
    ).toBeVisible({ timeout: 5000 });
  });
});
