import { test, expect } from "@playwright/test";

test("welcome page exposes sign-in and registration paths", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /gondolkodj tovább/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /belépés/i })).toHaveAttribute("href", "/login");
  await expect(page.getByRole("link", { name: /kezdés/i })).toHaveAttribute("href", "/register");
});
