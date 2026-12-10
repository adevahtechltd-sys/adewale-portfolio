import { expect, test } from "@playwright/test";

const production = "http://127.0.0.1:4174";
for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`Creative and QA fit at ${width}px in both themes`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/creative",
      "/qa",
      "/creative/fixture-editorial?preview=fixtures",
      "/qa/fixture-layout?preview=fixtures",
    ]) {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      for (const theme of ["dark", "light"]) {
        await page
          .getByRole("combobox", { name: "Color theme" })
          .selectOption(theme);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await expect
          .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
          .toBe(width);
      }
    }
    expect(errors).toEqual([]);
  });
}

test("public routes feature competencies and honest empty states with no fixture counts or direct detail access", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Explore the Creative Portfolio" })
    .click();
  await expect(page).toHaveURL(/\/creative$/);
  await expect(
    page.getByRole("heading", { name: "Creative expertise" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Creative samples awaiting approval" }),
  ).toBeVisible();
  await expect(page.getByRole("status")).toHaveCount(0);
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the QA Portfolio" }).click();
  await expect(
    page.getByRole("heading", { name: "Testing methodology" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Confidentiality" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "QA case studies awaiting authorization",
    }),
  ).toBeVisible();

  for (const [route, heading] of [
    [
      "/creative/fixture-editorial?preview=fixtures",
      "Creative case unavailable",
    ],
    ["/qa/fixture-layout?preview=fixtures", "QA case unavailable"],
    ["/creative/invalid-slug", "Creative case unavailable"],
    ["/qa/invalid-slug", "QA case unavailable"],
  ]) {
    await page.goto(production + route);
    await page.reload();
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await expect(
      page.getByText("Development fixtures", { exact: false }),
    ).toHaveCount(0);
  }
  for (const [route, heading] of [
    ["/creative", "Creative samples awaiting approval"],
    ["/qa", "QA case studies awaiting authorization"],
  ]) {
    await page.goto(production + route + "?preview=fixtures");
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await expect(page.getByRole("status")).toHaveCount(0);
  }
});

test("creative fixtures demonstrate featured work, combined filters and a media-free case", async ({
  page,
}) => {
  await page.goto("/creative?preview=fixtures");
  await expect(
    page.getByRole("heading", { name: "Featured creative work" }),
  ).toBeVisible();
  await expect(page.getByText("DRAFT_CREATIVE_SENTINEL")).toHaveCount(0);
  const gallery = page.getByRole("region", { name: "Creative gallery" });
  await gallery.getByRole("searchbox").fill("LAYOUT");
  await gallery
    .getByRole("combobox", { name: "Category" })
    .selectOption("Commercial printing");
  await expect(gallery.getByRole("status")).toHaveText("1 result");
  await expect(page).toHaveURL(
    (url) =>
      url.searchParams.get("preview") === "fixtures" &&
      url.searchParams.get("q") === "LAYOUT" &&
      url.searchParams.get("category") === "Commercial printing",
  );
  await gallery.getByRole("searchbox").fill("nothing matches");
  await expect(
    gallery.getByRole("heading", { name: "No matching results" }),
  ).toBeVisible();
  await gallery.getByRole("button", { name: "Clear filters" }).click();
  await expect(gallery.getByRole("status")).toHaveText("2 results");
  await gallery
    .getByRole("link", { name: "View creative case: Print layout fixture" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Print layout fixture", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Creative images" }),
  ).toHaveCount(0);
  await expect(page.locator("video")).toHaveCount(0);
  await page.goto("/creative/fixture-creative-draft?preview=fixtures");
  await expect(
    page.getByRole("heading", { name: "Creative case unavailable" }),
  ).toBeVisible();
});

test("creative media preview plays only on request and gallery keyboard controls restore focus", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/creative/fixture-editorial?preview=fixtures");
  await expect(
    page.getByRole("heading", { name: "Editorial layout fixture", level: 1 }),
  ).toBeVisible();
  const trigger = page.getByRole("button", {
    name: "Enlarge Blue geometric landscape fixture",
  });
  await trigger.focus();
  await expect(trigger).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Screenshot preview" });
  await expect(
    dialog.getByRole("img", { name: "Blue geometric landscape fixture" }),
  ).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(
    dialog.getByRole("img", { name: "Purple geometric portrait fixture" }),
  ).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(
    dialog.getByRole("img", { name: "Green geometric square fixture" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  const video = page.locator("video");
  await expect(video).toHaveAttribute("controls", "");
  await expect(video).toHaveAttribute("poster", /motion-poster/);
  await expect(video).not.toHaveAttribute("autoplay");
  expect(
    await video.evaluate((element: HTMLVideoElement) => element.paused),
  ).toBe(true);
  await video.evaluate(async (element: HTMLVideoElement) => {
    await element.play();
    element.pause();
  });
  expect(
    await video.evaluate((element: HTMLVideoElement) => element.readyState),
  ).toBeGreaterThanOrEqual(2);
});

test("QA fixtures demonstrate combined filters, defect comparison and authorization gates", async ({
  page,
}) => {
  await page.goto("/qa?preview=fixtures");
  const cases = page.getByRole("region", { name: "Defect case studies" });
  await expect(cases.getByRole("status")).toHaveText("2 results");
  await expect(page.getByText("UNAUTHORIZED_QA_SENTINEL")).toHaveCount(0);
  await cases.getByRole("searchbox").fill("layout");
  await cases
    .getByRole("combobox", { name: "Category" })
    .selectOption("Usability and UI/UX");
  await expect(
    cases.getByRole("heading", { name: "No matching results" }),
  ).toBeVisible();
  await cases
    .getByRole("combobox", { name: "Category" })
    .selectOption("Mobile application testing");
  await cases
    .getByRole("link", { name: "View QA case: Narrow layout overflow fixture" })
    .click();
  const comparison = page.getByRole("region", {
    name: "Expected versus actual behaviour",
  });
  await expect(
    comparison.getByRole("heading", {
      name: "Expected behaviour",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    comparison.getByRole("heading", { name: "Actual behaviour", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Estimated severity: Moderate")).toBeVisible();
  await expect(
    page
      .locator(".project-labels")
      .getByText("Illustrative scenario", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("UNVERIFIED_RESOLUTION_SENTINEL")).toHaveCount(0);
  await expect(
    page.getByRole("img", { name: "UNAUTHORIZED_MEDIA_SENTINEL" }),
  ).toHaveCount(0);
  await page.goto("/qa/fixture-qa-restricted?preview=fixtures");
  await expect(
    page.getByRole("heading", { name: "QA case unavailable" }),
  ).toBeVisible();
});
