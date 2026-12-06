import { test, expect } from "@playwright/test";
import { VD3_THEME_PREFERENCE_KEY } from "../../src/constants/vd3-storage";

test("page is dark-only: stored light preference is overridden", async ({
  page,
}) => {
  await page.addInitScript((key) => {
    localStorage.setItem(key, "light");
  }, VD3_THEME_PREFERENCE_KEY);
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".vd-theme-switcher-toggle")).toHaveCount(0);

  const keys = await page.evaluate(() => Object.keys(localStorage));
  expect(keys).not.toContain("vanduo-theme-preference");
});

test("corner badge renders", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator(".pv-corner")).toBeVisible();
});
