import { join } from "node:path";
import { expect, test } from "@playwright/test";

const evidenceDir = process.env.PORTFOLIO_SCREENSHOTS;

if (evidenceDir) {
  test("capture the implemented shell and component showcase", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const theme = page.getByRole("combobox", { name: "Color theme" });
    for (const [device, width, height] of [
      ["desktop", 1440, 900],
      ["mobile", 390, 844],
    ] as const) {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      for (const mode of ["dark", "light"]) {
        await theme.selectOption(mode);
        await expect(page.locator("html")).toHaveAttribute("data-theme", mode);
        await page.evaluate(() =>
          Promise.race([
            document.fonts.ready,
            new Promise((resolve) => setTimeout(resolve, 3000)),
          ]).then(() => undefined),
        );
        await page.screenshot({
          path: join(evidenceDir, `${device}-${mode}.png`),
          fullPage: true,
        });
      }
    }
    await theme.selectOption("dark");
    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(
      page.getByRole("dialog", { name: "Navigation" }),
    ).toBeVisible();
    await page.screenshot({ path: join(evidenceDir, "mobile-navigation.png") });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/design-system");
    await expect(
      page.getByRole("heading", { name: "Portfolio components" }),
    ).toBeVisible();
    await page.evaluate(() =>
      Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]).then(() => undefined),
    );
    await page.screenshot({
      path: join(evidenceDir, "design-system.png"),
      fullPage: true,
    });
  });
}
