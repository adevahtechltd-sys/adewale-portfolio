import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const base = "http://127.0.0.1:4174";
const downloads = [
  {
    format: "PDF",
    extension: "pdf",
    size: 106826,
    hash: "1eb8be3aaab721b756e2c1ec4c51640ca456a9c42c41f9abc684a88031b35607",
  },
  {
    format: "Word",
    extension: "docx",
    size: 36102,
    hash: "7638e9c7faf2d0578b2734ea6222006468862a2544a4cc2af373e7649806c74d",
  },
] as const;

test("production CV downloads preserve both approved hashes and expose PDF viewing", async ({
  page,
  request,
}) => {
  await page.goto(base + "/resume");
  for (const document of downloads) {
    const link = page.getByRole("link", {
      name: new RegExp("Download CV \\(" + document.format + "\\)"),
    });
    await expect(link).toHaveAttribute(
      "href",
      "/documents/adewale-sunday-cv." + document.extension,
    );
    const waiting = page.waitForEvent("download");
    await link.click();
    const download = await waiting;
    const bytes = await readFile((await download.path())!);
    expect(bytes.length).toBe(document.size);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(
      document.hash,
    );
  }
  const view = page.getByRole("link", { name: "View PDF" });
  await expect(view).toHaveAttribute("target", "_blank");
  const response = await request.get(base + (await view.getAttribute("href")));
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(
    createHash("sha256")
      .update(await response.body())
      .digest("hex"),
  ).toBe(downloads[0].hash);
});
const output = process.env.CV_FINAL_CAPTURES;
if (output) {
  test("capture final résumé download controls in production", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [name, width, height, mode] of [
      ["desktop", 1440, 900, "dark"],
      ["mobile", 390, 844, "light"],
    ] as const) {
      await page.setViewportSize({ width, height });
      await page.goto(base + "/resume");
      await page
        .getByRole("combobox", { name: "Color theme" })
        .selectOption(mode);
      await expect(
        page.getByRole("link", { name: /Download CV.*PDF/ }),
      ).toBeVisible();
      await page.screenshot({
        path: output + "/resume-" + name + ".png",
        fullPage: true,
      });
    }
  });
}
