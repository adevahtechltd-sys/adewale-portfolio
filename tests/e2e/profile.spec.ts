import { expect, test } from "@playwright/test";

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`home and About fit at ${width}px in both themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    for (const route of ["/", "/about"]) {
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

test("homepage presents confirmed content, fallbacks and working calls to action", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Digital Product Developer & Creative Technologist",
  );
  await expect(page.getByText("Hello, I'm Adewale Sunday.")).toBeVisible();
  expect(
    await page
      .getByRole("heading", { level: 1 })
      .evaluate((heading) =>
        Number.parseFloat(getComputedStyle(heading).fontSize),
      ),
  ).toBeGreaterThanOrEqual(40);
  await expect(
    page.getByRole("img", { name: "Portrait of Adewale Sunday" }),
  ).toBeVisible();
  await expect(page.locator(".home-hero")).toHaveCSS("opacity", "1");
  await expect(page.getByText("15", { exact: true })).toBeVisible();
  await expect(page.getByText("~7 years", { exact: true })).toBeVisible();
  await expect(page.getByText("3+ years", { exact: true })).toBeVisible();
  const explore = page.getByRole("link", { name: "Explore My Work" });
  await explore.focus();
  await expect(explore).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  const featured = page.getByRole("region", { name: "Featured projects" });
  await expect(page).toHaveURL(/\/projects$/);
  await page.goto("/");
  await expect(featured.getByRole("article")).toHaveCount(6);
  await expect(featured.getByText("Project artwork")).toHaveCount(4);
  await expect(
    featured.getByRole("link", { name: /View case study/ }),
  ).toHaveCount(6);
  await expect(featured.getByText("In Development")).toHaveCount(2);
  await page.getByRole("link", { name: "Hire Me" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(
    page.getByRole("complementary").getByRole("link", { name: "GitHub" }),
  ).toHaveAttribute("href", "https://github.com/adevahtechltd-sys");
  await page.goto("/");
  await expect(
    page
      .getByRole("region", { name: "Professional experience" })
      .getByRole("listitem"),
  ).toHaveCount(3);
});

test("About presents biography, dated roles, earlier roles and education", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Read my profile" }).click();
  await expect(page).toHaveURL(/about$/);
  await expect(page.getByRole("main")).toBeFocused();
  for (const role of [
    "DaPsalmy GROUP",
    "Self-employed / Freelance",
    "Honeyland Schools",
    "CHGRACOM Nigeria Limited",
    "XINI Communications",
    "JKB Lagos Printing Press",
  ]) {
    await expect(
      page
        .locator(".career-timeline, .earlier-roles")
        .getByText(role, { exact: false }),
    ).toBeVisible();
  }
  await expect(
    page.getByText(
      "Bachelor of Science in Computer Science · November 2026 – Present · Currently studying",
    ),
  ).toBeVisible();
  await expect(
    page.getByText("Secondary education · Completed in 2017"),
  ).toBeVisible();
  await expect(page.getByText("2019–2020", { exact: true })).toBeVisible();
  await expect(page.getByText("Two years", { exact: true })).toBeVisible();
  await expect(page.getByText("One year", { exact: true })).toBeVisible();
  await expect(
    page.getByText(/Direct Imaging \(DI\) printing machines/),
  ).toBeVisible();
  await expect(page.getByText("Adewale Alonge Sunday")).toHaveCount(0);
});

test("portrait loads on both profile pages and falls back without resizing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/", "/about"]) {
    await page.goto(route);
    const portrait = page.getByRole("img", {
      name: "Portrait of Adewale Sunday",
    });
    await expect
      .poll(() =>
        portrait.evaluate((image: HTMLImageElement) => image.naturalWidth),
      )
      .toBeGreaterThan(0);
    await expect(portrait).toHaveCSS("object-fit", "contain");
  }
  const frame = page.locator(".portrait-frame");
  const size = await frame.boundingBox();
  await page.route("**/images/profile/*.webp", (route) => route.abort());
  await page.reload();
  await expect(
    page.getByRole("img", { name: "Adewale Sunday monogram" }),
  ).toBeVisible();
  expect((await frame.boundingBox())?.height).toBe(size?.height);
});

const portraitCaptures = process.env.PORTRAIT_CAPTURES;
if (portraitCaptures) {
  test("capture the refined production heroes, statistics and biography", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [mode, width, height] of [
      ["dark", 1440, 900],
      ["light", 1440, 900],
      ["mobile", 390, 844],
    ] as const) {
      await page.setViewportSize({ width, height });
      for (const [name, route] of [
        ["home", "/"],
        ["about", "/about"],
      ] as const) {
        await page.goto("http://127.0.0.1:4174" + route);
        await page
          .getByRole("combobox", { name: "Color theme" })
          .selectOption(mode === "dark" ? "dark" : "light");
        const image = page.getByRole("img", {
          name: "Portrait of Adewale Sunday",
        });
        await expect
          .poll(() =>
            image.evaluate((node: HTMLImageElement) => node.naturalWidth),
          )
          .toBeGreaterThan(0);
        if (mode !== "mobile")
          await expect(page.locator(".profile-portrait")).toHaveCSS(
            "width",
            name === "home" ? "400px" : "256px",
          );
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await page
          .locator(name === "home" ? ".home-hero" : ".about-header")
          .screenshot({
            path: portraitCaptures + "/" + name + "-" + mode + ".png",
          });
        if (mode === "dark") {
          await page
            .locator(
              name === "home" ? ".profile-highlights" : ".about-biography",
            )
            .screenshot({
              path:
                portraitCaptures +
                (name === "home" ? "/statistics.png" : "/biography.png"),
            });
        }
      }
    }
  });
}
