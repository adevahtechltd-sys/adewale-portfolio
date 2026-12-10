import { join } from "node:path";
import { expect, test } from "@playwright/test";

const output = process.env.PORTFOLIO_PHASE4_SCREENSHOTS;
if (output) {
  test("capture public portfolios and clearly labeled development fixtures", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const target = (name: string) => join(output, name + ".png");
    const base = "http://127.0.0.1:4174";
    await page.emulateMedia({ reducedMotion: "reduce" });
    const theme = page.getByRole("combobox", { name: "Color theme" });
    async function capture(name: string) {
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.screenshot({ path: target(name), fullPage: true });
    }
    for (const [section, heading] of [
      ["creative", "Creative samples awaiting approval"],
      ["qa", "QA case studies awaiting authorization"],
    ]) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(base + "/" + section);
      const empty = page.getByRole("heading", { name: heading });
      await expect(empty).toBeVisible();
      for (const mode of ["dark", "light"]) {
        await theme.selectOption(mode);
        await expect(page.locator("html")).toHaveAttribute("data-theme", mode);
        await capture(`public-${section}-desktop-${mode}`);
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await theme.selectOption("dark");
      await capture(`public-${section}-mobile`);
      await empty
        .locator("..")
        .screenshot({ path: target(`public-${section}-empty`) });
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/creative?preview=fixtures");
    await theme.selectOption("dark");
    await expect(page.getByRole("note")).toBeVisible();
    await capture("development-creative-gallery");
    await page.goto("/creative/fixture-editorial?preview=fixtures");
    await expect(
      page.getByRole("heading", { name: "Creative images" }),
    ).toBeVisible();
    await capture("development-creative-case");
    await page
      .getByRole("button", { name: "Enlarge Blue geometric landscape fixture" })
      .click();
    await expect(
      page.getByRole("dialog", { name: "Screenshot preview" }),
    ).toBeVisible();
    await page.screenshot({ path: target("development-image-enlargement") });
    await page.goto("/qa/fixture-layout?preview=fixtures");
    await expect(page.getByRole("note")).toBeVisible();
    await capture("development-qa-case");
    await page
      .getByRole("region", { name: "Expected versus actual behaviour" })
      .screenshot({ path: target("development-qa-comparison") });
  });
}
