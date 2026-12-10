import { expect, test } from "@playwright/test";

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`shell and showcase fit at ${width}px in both themes`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/design-system"]) {
      await page.goto(path);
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

test("mobile navigation supports keyboard, Escape, focus and active links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  expect(
    await skip.evaluate((element) => getComputedStyle(element).outlineStyle),
  ).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Navigation" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("button")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/projects$/);
  await expect(menu).toBeHidden();
  await expect(page.getByRole("main")).toBeFocused();
  await trigger.click();
  await expect(
    menu.getByRole("link", { name: "Projects", exact: true }),
  ).toHaveAttribute("aria-current", "page");
});

test("theme follows system and persists explicit preferences", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/design-system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".spinner")).toHaveCSS("animation-name", "none");
  const control = page.getByRole("combobox", { name: "Color theme" });
  await control.selectOption("light");
  await page.reload();
  await expect(control).toHaveValue("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await control.selectOption("system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("all desktop routes are accessible and production omits the showcase", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const primary = page.getByRole("navigation", { name: "Primary" });
  for (const title of [
    "About",
    "Projects",
    "Creative Portfolio",
    "QA Portfolio",
    "Services",
    "Résumé",
    "Contact",
  ]) {
    const link = primary.getByRole("link", { name: title, exact: true });
    await link.click();
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: title === "About" ? "About Me" : title,
      }),
    ).toBeVisible();
    await expect(link).toHaveAttribute("aria-current", "page");
  }
  await page.goto("http://127.0.0.1:4174/design-system");
  await expect(
    page.getByRole("heading", { level: 1, name: "Page unavailable" }),
  ).toBeVisible();
});
