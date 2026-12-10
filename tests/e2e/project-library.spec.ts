import { expect, test } from "@playwright/test";

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`catalogue and priority case studies fit at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    for (const path of [
      "/projects",
      "/projects/wordwalk",
      "/projects/oddswise",
      "/projects/bdj-exclusive-roofing-tiles",
    ]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      for (const mode of ["dark", "light"]) {
        await page
          .getByRole("combobox", { name: "Color theme" })
          .selectOption(mode);
        await expect(page.locator("html")).toHaveAttribute("data-theme", mode);
        await expect
          .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
          .toBe(width);
      }
    }
    expect(errors).toEqual([]);
  });
}

test("catalogue query, combined filters, empty results and reset are shareable", async ({
  page,
}) => {
  await page.goto("/projects?q=indexeddb");
  await expect(page.getByRole("status")).toHaveText("1 of 15 projects");
  await page
    .getByRole("combobox", { name: "Category" })
    .selectOption("Education");
  await page
    .getByRole("combobox", { name: "Status" })
    .selectOption("In Development");
  await expect(
    page.getByRole("link", { name: "View case study: WordWalk" }),
  ).toBeVisible();
  await expect(page).toHaveURL(
    (url) =>
      url.searchParams.get("category") === "Education" &&
      url.searchParams.get("status") === "In Development",
  );
  await page.reload();
  await expect(page.getByRole("searchbox")).toHaveValue("indexeddb");
  await page.getByRole("searchbox").fill("no matching project");
  await expect(
    page.getByRole("heading", { name: "No matching projects" }),
  ).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("0 of 15 projects");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("status")).toHaveText("15 of 15 projects");
});

test("homepage and catalogue reach project cases and direct production routes refresh", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("link", { name: "Explore My Work" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await page.getByRole("link", { name: "View case study: WordWalk" }).click();
  await expect(
    page.getByRole("heading", { name: "WordWalk", level: 1 }),
  ).toBeVisible();
  await expect(page).toHaveTitle("WordWalk | Adewale Sunday");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "WordWalk | Adewale Sunday",
  );
  await expect(
    page
      .locator(".case-intro")
      .getByRole("img", { name: /reading plan setup/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Source repository" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Implemented features" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "View my availability" }).click();
  await expect(page).toHaveURL(/\/#availability-title$/);
  await expect(
    page.getByRole("heading", {
      name: "Have a project in mind? Let's work together.",
    }),
  ).toBeFocused();
  await page.goto("http://127.0.0.1:4174/projects/wordwalk");
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "WordWalk", level: 1 }),
  ).toBeVisible();
  await page.goto("http://127.0.0.1:4174/projects/pricecheck-ng");
  await expect(
    page.getByRole("heading", { name: "PriceCheck NG", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Implemented features" }),
  ).toHaveCount(0);
  await page.goto("http://127.0.0.1:4174/projects/missing-record");
  await expect(
    page.getByRole("heading", { name: "Project unavailable" }),
  ).toBeVisible();
});

test("gallery supports keyboard enlargement, cycling, dismissal and focus restoration", async ({
  page,
}) => {
  await page.goto("/design-system?gallery=fixture");
  const first = page.getByRole("button", {
    name: "Enlarge Desktop test image",
  });
  await first.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Screenshot preview" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(
    dialog.getByRole("img", { name: "Mobile test image" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});
