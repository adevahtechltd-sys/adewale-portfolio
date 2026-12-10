import { join } from "node:path";
import { expect, test } from "@playwright/test";

const output = process.env.PORTFOLIO_PHASE3_SCREENSHOTS;
if (output) {
  test("capture the production project catalogue and case studies", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const base = "http://127.0.0.1:4174";
    await page.emulateMedia({ reducedMotion: "reduce" });
    const theme = page.getByRole("combobox", { name: "Color theme" });
    async function capture(name: string) {
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.screenshot({
        path: join(output!, name + ".png"),
        fullPage: true,
      });
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(base + "/projects");
    await expect(page.getByRole("status")).toHaveText("15 of 15 projects");
    await theme.selectOption("dark");
    await capture("catalogue-desktop-dark");
    await theme.selectOption("light");
    await capture("catalogue-desktop-light");
    await page.setViewportSize({ width: 390, height: 844 });
    await theme.selectOption("dark");
    await capture("catalogue-mobile");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.getByRole("searchbox").fill("WordWalk");
    await expect(page.getByRole("status")).toHaveText("1 of 15 projects");
    await capture("search-results");
    await page.getByRole("button", { name: "Clear filters" }).click();
    await page
      .getByRole("combobox", { name: "Category" })
      .selectOption("Education");
    await page
      .getByRole("combobox", { name: "Status" })
      .selectOption("In Development");
    await capture("category-status");
    await page.getByRole("searchbox").fill("no matching project");
    await expect(
      page.getByRole("heading", { name: "No matching projects" }),
    ).toBeVisible();
    await capture("empty-results");
    for (const slug of [
      "wordwalk",
      "oddswise",
      "bdj-exclusive-roofing-tiles",
    ]) {
      await page.goto(base + "/projects/" + slug);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await capture(slug + "-desktop");
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + "/projects/wordwalk");
    await capture("wordwalk-mobile");
  });
}
