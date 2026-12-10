import { expect, test } from "@playwright/test";
import { biography } from "../../src/profile";

test("About renders the approved profile content and preserved portrait", async ({
  page,
}) => {
  await page.goto("/about");
  for (const text of [
    ...biography.paragraphs,
    ...biography.approach,
    biography.vision,
    ...biography.values,
  ]) {
    await expect(page.getByText(text, { exact: true })).toBeVisible();
  }
  await expect(
    page.getByRole("img", { name: "Portrait of Adewale Sunday" }),
  ).toBeVisible();
});
const output = process.env.PHASE6B_CAPTURES;
if (output) {
  test("capture approved biography and contact production views", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const origin = "http://127.0.0.1:4174";
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [mode, width, height] of [
      ["dark", 1440, 900],
      ["light", 1440, 900],
      ["mobile", 390, 844],
    ] as const) {
      await page.setViewportSize({ width, height });
      for (const route of ["about", "contact", "resume"]) {
        if (route === "resume" && mode === "light") continue;
        await page.goto(origin + "/" + route);
        await page
          .getByRole("combobox", { name: "Color theme" })
          .selectOption(mode === "light" ? "light" : "dark");
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await page.screenshot({
          path: output + "/" + route + "-" + mode + ".png",
          fullPage: true,
        });
        if (mode === "dark" && route === "about") {
          await page
            .locator(".about-biography")
            .screenshot({ path: output + "/biography.png" });
          await page
            .getByRole("heading", { name: "My Professional Approach" })
            .locator("..")
            .screenshot({ path: output + "/approach.png" });
          await page
            .locator(".vision-values")
            .screenshot({ path: output + "/vision-values.png" });
        }
        if (mode === "dark" && route === "contact") {
          await page
            .getByRole("group", { name: "Direct contact methods" })
            .screenshot({ path: output + "/direct-contact.png" });
          await page
            .getByRole("contentinfo")
            .screenshot({ path: output + "/footer.png" });
        }
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(origin + "/contact?service=software-qa&type=freelance");
    await page
      .getByRole("region", { name: "Compose an enquiry" })
      .screenshot({ path: output + "/service-enquiry.png" });
    await page
      .getByRole("textbox", { name: "Your name" })
      .fill("Example Visitor");
    await page
      .getByRole("textbox", { name: "Message", exact: true })
      .fill("I would like to discuss usability testing for a website.");
    await page.getByRole("button", { name: "Prepare enquiry" }).click();
    await page
      .getByRole("region", { name: "Enquiry preview" })
      .screenshot({ path: output + "/completed-enquiry.png" });
  });
}
