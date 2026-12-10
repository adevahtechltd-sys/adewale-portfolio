import { join } from "node:path";
import { expect, test } from "@playwright/test";

const output = process.env.PORTFOLIO_PHASE5_SCREENSHOTS;
if (output) {
  test("capture the three completed production pages and form states", async ({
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
    for (const section of ["services", "contact"]) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(base + "/" + section);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      for (const mode of ["dark", "light"]) {
        await theme.selectOption(mode);
        await expect(page.locator("html")).toHaveAttribute("data-theme", mode);
        await capture(`${section}-desktop-${mode}`);
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await theme.selectOption("dark");
      await capture(`${section}-mobile`);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(base + "/services");
    await page
      .getByRole("region", { name: "How an engagement works" })
      .screenshot({ path: target("service-workflow") });
    await page
      .getByRole("link", {
        name: "Enquire about Software Testing and Quality Assurance",
      })
      .click();
    await expect(
      page.getByRole("combobox", { name: "Service", exact: false }),
    ).toHaveValue("software-qa");
    await capture("service-enquiry-selected");
    await page.getByRole("button", { name: "Prepare enquiry" }).click();
    await expect(page.getByRole("alert")).toBeVisible();
    await capture("contact-validation");

    await page.goto(base + "/resume");
    await capture("resume-desktop");
    await page.setViewportSize({ width: 390, height: 844 });
    await capture("resume-mobile");
    await page.setViewportSize({ width: 900, height: 1050 });
    await page.emulateMedia({ media: "print", reducedMotion: "reduce" });
    await expect(
      page.getByRole("button", { name: "Print résumé" }),
    ).toBeHidden();
    await capture("resume-print");
  });
}
