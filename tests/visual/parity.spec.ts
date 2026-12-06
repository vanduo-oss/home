import { test, expect } from "@playwright/test";
import { VD3_THEME_PREFERENCE_KEY } from "../../src/constants/vd3-storage";

const viewports = [
  { name: "desktop", width: 1280, height: 800, maxDiffPixelRatio: 0.04 },
  { name: "mobile", width: 390, height: 844, maxDiffPixelRatio: 0.14 },
] as const;

for (const vp of viewports) {
  test(`${vp.name} dark default`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    // Reduced motion pins the morph-fade background on the first surface
    // (noise) so the screenshot is deterministic.
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${vp.name}-dark-default.png`, {
      // Static HTML vs SSG hydration and Linux CI (FreeType/SwiftShader +
      // Liberation fonts) vs macOS-captured baselines shift mobile deck
      // wrapping/antialiasing up to ~12% on 390px; desktop stays under 4%.
      maxDiffPixelRatio: vp.maxDiffPixelRatio,
      animations: "disabled",
    });
  });

  test(`${vp.name} stays dark despite stored light preference`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.addInitScript((key) => {
      localStorage.setItem(key, "light");
    }, VD3_THEME_PREFERENCE_KEY);
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator(".vd-theme-switcher-toggle")).toHaveCount(0);
  });
}

test("background morph-fade cycles surfaces", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });
  const shell = page.locator(".pv-shell");
  await expect(shell).toHaveAttribute("data-surface", "noise");
  await expect(shell).not.toHaveAttribute("data-surface", "noise", {
    timeout: 8000,
  });
});
