import { homePath } from "../../src/lib/maintenance";
import { test, expect } from "@playwright/test";
test.use({ javaScriptEnabled: true });
for (const width of [1350, 390]) {
  test(
    "video automático con pausa y reanudación a " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(homePath);
      const video = page.locator(".hero video");
      test.skip(!(await video.count()), "La portada usa una fotografía");
      await expect(video).toHaveJSProperty("autoplay", true);
      await expect(video).toHaveJSProperty("muted", true);
      await expect
        .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
        .toBeGreaterThan(0.2);
      await page
        .getByRole("button", { name: "Pausar video de portada" })
        .click();
      await expect(video).toHaveJSProperty("paused", true);
      await page
        .getByRole("button", { name: "Reproducir video de portada" })
        .click();
      await expect(video).toHaveJSProperty("paused", false);
    },
  );
}
