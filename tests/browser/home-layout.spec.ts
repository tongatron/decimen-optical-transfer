import { expect, test } from "@playwright/test";

const SCREENS = [
  [1920, 1080],
  [1280, 600],
  [768, 1024],
  [390, 844],
  [375, 553],
  [320, 568],
  [844, 390],
  [568, 320],
] as const;

for (const [width, height] of SCREENS) {
  test(`the home page fits ${width}×${height} without scrolling`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Install app" })).toBeVisible();

    const overflow = await page.evaluate(() => ({
      x: document.documentElement.scrollWidth - window.innerWidth,
      y: document.documentElement.scrollHeight - window.innerHeight,
    }));
    expect(overflow.x).toBeLessThanOrEqual(0);
    expect(overflow.y).toBeLessThanOrEqual(0);
  });
}
