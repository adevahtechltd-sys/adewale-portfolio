import { join } from "node:path";
import { expect, test } from "@playwright/test";

const evidenceDir = process.env.PORTFOLIO_PHASE2_SCREENSHOTS;
if (evidenceDir) {
  test("capture all Phase 2 views", async ({ page }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const theme = page.getByRole("combobox", { name: "Color theme" });
    for (const [device, width, height] of [
      ["desktop", 1440, 900],
      ["mobile", 390, 844],
    ] as const) {
      await page.setViewportSize({ width, height });
      await page.goto("http://127.0.0.1:4174/");
      for (const mode of ["dark", "light"]) {
        await theme.selectOption(mode);
        await expect(page.locator("html")).toHaveAttribute("data-theme", mode);
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await page.screenshot({
          path: join(evidenceDir, `home-${device}-${mode}.png`),
          fullPage: true,
        });
      }
      await theme.selectOption("dark");
      await page.goto("http://127.0.0.1:4174/about");
      await expect(
        page.getByRole("heading", { name: "Biography" }),
      ).toBeVisible();
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.screenshot({
        path: join(evidenceDir, `about-${device}.png`),
        fullPage: true,
      });
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("http://127.0.0.1:4174/");
    await page
      .getByRole("region", { name: "Featured projects" })
      .screenshot({ path: join(evidenceDir, "featured-projects.png") });
    await page
      .getByRole("region", { name: "Professional experience" })
      .screenshot({ path: join(evidenceDir, "career-timeline.png") });
  });
}
