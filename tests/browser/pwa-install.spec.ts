import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.addEventListener("beforeinstallprompt", (event) => {
      if (event.isTrusted) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    });
  });
});

test("the install button offers instructions when the browser has no prompt", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Install Web App" });
  const button = section.getByRole("button", { name: "Install app" });
  const help = section.locator("[data-install-help]");

  await expect(button).toBeVisible();
  await expect(help).toBeHidden();
  await button.click();
  await expect(help).toContainText("Add to Home Screen");
  await expect(help).toBeVisible();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await button.click();
  await expect(help).toBeHidden();
});

test("dismissing the native prompt keeps the install button available", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Install Web App" });
  const button = section.getByRole("button", { name: "Install app" });
  await expect(button).toBeVisible();

  await page.evaluate(() => {
    const prompt = new Event("beforeinstallprompt", { cancelable: true });
    Object.assign(prompt, {
      prompt: async () => {
        document.documentElement.dataset.promptShown = "true";
      },
      userChoice: Promise.resolve({ outcome: "dismissed", platform: "web" }),
    });
    window.dispatchEvent(prompt);
  });

  await button.click();
  await expect(page.locator("html")).toHaveAttribute("data-prompt-shown", "true");
  await expect(button).toBeEnabled();
  await expect(button).toBeVisible();
  await button.click();
  await expect(section.locator("[data-install-help]")).toBeVisible();
});
