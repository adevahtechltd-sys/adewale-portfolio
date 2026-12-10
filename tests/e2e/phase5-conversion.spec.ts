import { expect, test } from "@playwright/test";

const production = "http://127.0.0.1:4174";

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`Services, Résumé and Contact fit at ${width}px in both themes`, async ({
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
    for (const route of ["/services", "/resume", "/contact"]) {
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

test("services expose nine offers, proposed workflow and service-prefilled Contact", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View all services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  const catalogue = page.getByRole("region", { name: "How I can help" });
  await expect(catalogue.getByRole("article")).toHaveCount(9);
  await expect(
    page
      .getByRole("region", { name: "How an engagement works" })
      .getByRole("listitem"),
  ).toHaveCount(6);
  await page.getByText("How is pricing determined?", { exact: true }).click();
  await expect(
    page.getByText(/Pricing depends on the project requirements/),
  ).toBeVisible();
  const enquiry = catalogue.getByRole("link", {
    name: "Enquire about Software Testing and Quality Assurance",
  });
  await enquiry.focus();
  await expect(enquiry).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("combobox", { name: "Service", exact: false }),
  ).toHaveValue("software-qa");
  await expect(
    page.getByRole("combobox", { name: "Enquiry type" }),
  ).toHaveValue("freelance");
  await page.reload();
  await expect(
    page.getByRole("combobox", { name: "Service", exact: false }),
  ).toHaveValue("software-qa");
  await page.goto("/contact?service=unknown&type=unknown");
  await expect(
    page.getByRole("combobox", { name: "Service", exact: false }),
  ).toHaveValue("");
  await expect(
    page.getByRole("combobox", { name: "Enquiry type" }),
  ).toHaveValue("");
});

test("public résumé shares confirmed career details, supports printing and hides download controls in print", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View HTML résumé" }).click();
  await expect(page).toHaveURL(/\/resume$/);
  await expect(
    page.getByRole("heading", { name: "Résumé", level: 1 }),
  ).toBeVisible();
  const resume = page.locator(".resume-page");
  for (const organization of [
    "DaPsalmy GROUP",
    "Self-employed / Freelance",
    "Honeyland Schools",
    "JKB Lagos Printing Press",
    "CHGRACOM Nigeria Limited",
    "XINI Communications",
  ]) {
    await expect(
      resume.getByText(organization, { exact: false }),
    ).toBeVisible();
  }
  await expect(
    resume.getByText(
      /Bachelor of Science in Computer Science · November 2026 – Present/,
    ),
  ).toBeVisible();
  await expect(
    resume.getByText(/6-foot and 10-foot large-format printing machines/),
  ).toBeVisible();
  await expect(resume.getByText("Adewale Alonge Sunday")).toHaveCount(0);
  await page.evaluate(() => {
    window.print = () =>
      document.documentElement.setAttribute("data-print-requested", "true");
  });
  await page.getByRole("button", { name: "Print résumé" }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-print-requested",
    "true",
  );
  await page.goto(production + "/resume");
  await page
    .getByRole("combobox", { name: "Color theme" })
    .selectOption("dark");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.getByRole("button", { name: "Print résumé" })).toBeHidden();
  await expect(
    page.getByRole("heading", { name: "Professional experience", exact: true }),
  ).toBeVisible();
  await expect(resume).toHaveCSS("color", "rgb(17, 17, 17)");
  await expect(resume.locator("a[download]:visible")).toHaveCount(0);
});

test("Contact validates required fields and prepares and copies a local enquiry", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("link", { name: "Hire Me" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(
    page.getByRole("heading", { name: "Contact", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "GitHub" }).first(),
  ).toHaveAttribute("href", "https://github.com/adevahtechltd-sys");
  const before = await page.evaluate(() => Object.entries(localStorage));
  await page.getByRole("button", { name: "Prepare enquiry" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "Check the required fields below.",
  );
  await expect(page.getByRole("textbox", { name: "Your name" })).toBeFocused();
  await expect(
    page.getByText("Enter your name.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Choose an enquiry type.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Enter a message describing your enquiry.", { exact: true }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Employment enquiry" }).click();
  await expect(
    page.getByRole("combobox", { name: "Enquiry type" }),
  ).toHaveValue("employment");
  await page
    .getByRole("textbox", { name: "Your name" })
    .fill("Example Visitor");
  await page.getByRole("textbox", { name: "Company" }).fill("Test Company");
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("I'd like to discuss an opportunity.");
  await page.getByRole("button", { name: "Prepare enquiry" }).click();
  await expect(
    page.getByRole("heading", { name: "Enquiry preview" }),
  ).toBeFocused();
  const preview = page.getByRole("textbox", { name: "Prepared enquiry" });
  await expect(preview).toHaveValue(
    /Employment opportunity\n\nHello Adewale,\n\nMy name is Example Visitor\.\n\nEnquiry type: Employment opportunity\nCompany: Test Company/,
  );
  const emailDraft = await page
    .getByRole("link", { name: "Continue via Email" })
    .getAttribute("href");
  const whatsappDraft = await page
    .getByRole("link", { name: "Continue via WhatsApp" })
    .getAttribute("href");
  const draftText = await preview.inputValue();
  expect(new URL(emailDraft!).searchParams.get("body")).toBe(
    draftText.split("\n\n").slice(1).join("\n\n").replace(/\n/g, "\r\n"),
  );
  expect(new URL(whatsappDraft!).searchParams.get("text")).toBe(
    draftText.split("\n\n").slice(1).join("\n\n"),
  );
  await expect(
    page.getByRole("link", { name: /Send an Email/ }),
  ).toHaveAttribute("href", "mailto:hardymie4luv98@gmail.com");
  await expect(
    page.getByRole("link", { name: /Chat on WhatsApp/ }),
  ).toHaveAttribute("href", "https://wa.me/2349167327514");
  await expect(page.locator('a[href*="linkedin.com"]')).toHaveCount(0);
  await page.getByRole("button", { name: "Copy Enquiry Message" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Enquiry copied to your clipboard.",
  );
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard.replace(/\r\n/g, "\n")).toBe(await preview.inputValue());
  expect(await page.evaluate(() => Object.entries(localStorage))).toEqual(
    before,
  );
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Your name" })).toHaveValue(
    "",
  );
  await expect(preview).toHaveCount(0);
});

test("copy denial offers a manual selection without a delivery claim", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Clipboard denied")) },
    });
  });
  await page.goto("/contact?type=general");
  await page.getByRole("textbox", { name: "Your name" }).fill("Test Visitor");
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("This is a test enquiry.");
  await page.getByRole("button", { name: "Prepare enquiry" }).click();
  await page.getByRole("button", { name: "Copy Enquiry Message" }).click();
  const prepared = page.getByRole("textbox", { name: "Prepared enquiry" });
  await expect(prepared).toBeFocused();
  await expect(page.getByRole("status")).toContainText("copy it manually");
  expect(
    await prepared.evaluate(
      (element: HTMLTextAreaElement) =>
        element.selectionEnd - element.selectionStart,
    ),
  ).toBe((await prepared.inputValue()).length);
});
