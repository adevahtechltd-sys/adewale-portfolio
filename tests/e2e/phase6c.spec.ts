import { createHash } from "node:crypto";
import { mkdir, readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";

const production = "http://127.0.0.1:4174";
const cases = [
  ["wordwalk", "In Development"],
  ["bdj-exclusive-roofing-tiles", "Client Website Demonstration"],
  ["stockpilot", "Inventory Management Demonstration"],
  ["oddswise", "In Development"],
  ["safivue-ai", "Web Application Demonstration"],
  ["fixnear", "Marketplace Demonstration"],
  ["ludomonie", "Game Application Demonstration"],
  ["ajomonie", "Early-Access Demonstration"],
  ["debtbook-ng", "Product Concept"],
  ["invoiceflow-ng", "Product Concept"],
] as const;

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`Phase 6C production project pages and galleries fit at ${width}px in both themes`, async ({
    page,
  }) => {
    test.setTimeout(150_000);
    await page.setViewportSize({ width, height: 880 });
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) failures.push(response.url());
    });
    await page.goto(production + "/projects");
    await expect(page.getByRole("status")).toHaveText("15 of 15 projects");
    if (width >= 1024) {
      const art = page.locator(".project-card .project-art");
      await expect
        .poll(() =>
          art.evaluateAll((covers) => {
            const heights = covers
              .slice(0, 3)
              .map((cover) => cover.getBoundingClientRect().height);
            return Math.max(...heights) - Math.min(...heights);
          }),
        )
        .toBeLessThan(1);
    }
    for (const theme of ["light", "dark"]) {
      await page
        .getByRole("combobox", { name: "Color theme" })
        .selectOption(theme);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBe(width);
    }
    for (const [slug, status] of cases) {
      await page.goto(production + "/projects/" + slug);
      await expect(
        page.locator(".case-intro").getByText(status, { exact: true }),
      ).toBeVisible();
      for (const theme of ["light", "dark"]) {
        await page
          .getByRole("combobox", { name: "Color theme" })
          .selectOption(theme);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await expect
          .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
          .toBe(width);
        if (slug === "wordwalk" || slug === "oddswise") {
          const gallery = page.getByRole("region", {
            name: "Project screenshots",
          });
          const buttons = gallery.getByRole("button", { name: /Enlarge/ });
          await expect(buttons).toHaveCount(slug === "wordwalk" ? 5 : 3);
          const first = buttons.first();
          await first.scrollIntoViewIfNeeded();
          await expect
            .poll(() =>
              first
                .locator("img")
                .evaluate((img) =>
                  img instanceof HTMLImageElement ? img.naturalWidth : 0,
                ),
            )
            .toBeGreaterThan(0);
          if (theme === "dark") {
            await first.focus();
            await page.keyboard.press("Enter");
            const dialog = page.getByRole("dialog", {
              name: "Screenshot preview",
            });
            await expect(dialog).toBeVisible();
            await page.keyboard.press("ArrowRight");
            await expect(dialog.getByText(/Image 2 of/)).toBeVisible();
            await page.keyboard.press("Escape");
            await expect(first).toBeFocused();
          }
        } else {
          await expect(
            page.locator(".case-intro").getByText("Project artwork"),
          ).toBeVisible();
        }
      }
    }
    expect(failures).toEqual([]);
  });
}

test("production publishes only the approved project derivatives and exact demo actions", async ({
  page,
}) => {
  test.setTimeout(90_000);
  const allowed = {
    "ww-d-history.webp":
      "3a05b4466229b9de004ec4a9e99bcadac5285df986ac989f98af7cc12bbd3aa8",
    "ww-d-plan.webp":
      "14f8a9ef4fc671676468f9154ebb25f7f4d19b5a934e9849e4439ec129729bac",
    "ww-d-progress.webp":
      "242ab8a9c3294cd0f12985e8efa253fb1da25ed29bf7118c1b23e4a9c75dd287",
    "ww-d-timer.webp":
      "f15e06913b26c7a26da5e1cf53962bd61698efebf19dde292121d485ed292bb2",
    "ww-m-reader.webp":
      "1156f5da28a09741f2647016c16b49fdc0f56390acbfbea984dc4ac86a990197",
    "ow-d-detail.webp":
      "ddda527c97a2aa35448218e020b749d5cf515c7f516b4d53244755d6b51321de",
    "ow-d-matches.webp":
      "398fb921017ff7354d3e4141ec7fcb3ccf23c94a39a21c55001ba6668665ccc7",
    "ow-m-matches.webp":
      "ccba61869b025c1dcd415b886e9b3b2bc76e23a704c7cc324a86861783e19afb",
  };
  const paths = await readdir("dist", { recursive: true });
  const mediaFiles = await readdir(resolve("dist/media/projects"));
  expect(mediaFiles.sort()).toEqual(Object.keys(allowed).sort());
  for (const [name, expected] of Object.entries(allowed)) {
    const bytes = await readFile(resolve("dist/media/projects", name));
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(expected);
  }
  const bundle = (
    await Promise.all(
      paths
        .filter((name) => /\.(html|js|css|json)$/.test(name))
        .map((name) => readFile(resolve("dist", name), "utf8")),
    )
  ).join("\n");
  for (const marker of [
    "asset-register.json",
    "phase-6c-replacement-review",
    "phase-6c-integrated-assets",
    "AdewalePortfolioAssets",
    "ow-d-explanation",
    "ww-d-reader",
    "github.com/adevahtechltd-sys/WordWalk",
  ])
    expect(bundle).not.toContain(marker);
  await page.goto(production + "/projects");
  const actions = page.getByRole("link", { name: "View Demo" });
  expect(
    await actions.evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")),
    ),
  ).toEqual([
    "https://bdj-exclusive-roofing.arcticelm4.chatgpt.site/",
    "https://stockpilot.bolrachapps.chatgpt.site/",
    "https://scamshield-ai-blond.vercel.app/",
    "https://fixnear-ng-marketplace.bolrachapps.chatgpt.site/",
    "https://ludo-arena-ng.bolrachapps.chatgpt.site/",
    "https://ajomanager-app.bolrachapps.chatgpt.site/",
  ]);
  const routes = await page
    .getByRole("link", { name: /View case study:/ })
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(new Set(routes).size).toBe(15);
  const demos: Record<string, string> = {
    "safivue-ai": "https://scamshield-ai-blond.vercel.app/",
    fixnear: "https://fixnear-ng-marketplace.bolrachapps.chatgpt.site/",
    ludomonie: "https://ludo-arena-ng.bolrachapps.chatgpt.site/",
    ajomonie: "https://ajomanager-app.bolrachapps.chatgpt.site/",
    stockpilot: "https://stockpilot.bolrachapps.chatgpt.site/",
    "bdj-exclusive-roofing-tiles":
      "https://bdj-exclusive-roofing.arcticelm4.chatgpt.site/",
  };
  for (const route of routes) {
    await page.goto(production + route);
    await expect(page.locator(".case-intro h1")).toBeVisible();
    const expected = demos[route?.split("/").at(-1) ?? ""];
    const action = page.getByRole("link", { name: "View Demo" });
    if (expected) await expect(action).toHaveAttribute("href", expected);
    else await expect(action).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Source repository" }),
    ).toHaveCount(0);
  }
});

if (process.env.PHASE_6C_CAPTURES) {
  test("capture the Phase 6C production catalogue and all featured case studies", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const dir = resolve(
      process.env.PHASE_6C_CAPTURES ?? "test-results/phase-6c",
    );
    await mkdir(dir, { recursive: true });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 980 });
    for (const route of [
      "/projects",
      ...cases.slice(0, 6).map(([slug]) => "/projects/" + slug),
    ]) {
      await page.goto(production + route);
      await page
        .getByRole("combobox", { name: "Color theme" })
        .selectOption("dark");
      await page.evaluate(() => document.fonts.ready);
      await page.locator("main img").evaluateAll((images) =>
        Promise.all(
          images.map((img) => {
            if (!(img instanceof HTMLImageElement)) return;
            img.loading = "eager";
            return img.decode();
          }),
        ),
      );
      await page.screenshot({
        path: resolve(
          dir,
          (route.split("/").at(-1) === "projects"
            ? "catalogue"
            : route.split("/").at(-1)) + "-desktop-dark.png",
        ),
        fullPage: true,
        animations: "disabled",
      });
    }
    for (const [route, name] of [
      ["/projects", "catalogue"],
      ["/projects/wordwalk", "wordwalk"],
      ["/projects/oddswise", "oddswise"],
    ]) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(production + route);
      await page
        .getByRole("combobox", { name: "Color theme" })
        .selectOption("light");
      await page.evaluate(() => document.fonts.ready);
      await page.locator("main img").evaluateAll((images) =>
        Promise.all(
          images.map((img) => {
            if (!(img instanceof HTMLImageElement)) return;
            img.loading = "eager";
            return img.decode();
          }),
        ),
      );
      await page.screenshot({
        path: resolve(dir, name + "-mobile-light.png"),
        fullPage: true,
        animations: "disabled",
      });
    }
    const gallery = page.getByRole("region", { name: "Project screenshots" });
    await gallery
      .getByRole("button", { name: /Enlarge/ })
      .first()
      .click();
    await page.getByRole("dialog").waitFor();
    await page.screenshot({
      path: resolve(dir, "oddswise-mobile-gallery.png"),
      animations: "disabled",
    });
  });
}
