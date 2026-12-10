import { expect, test } from "@playwright/test";

const base = "http://127.0.0.1:4174";
test("indexable production routes contain real content and unique metadata without JavaScript", async ({
  request,
  browser,
}) => {
  const sitemap = await request.get(base + "/sitemap.xml");
  const xml = await sitemap.text();
  const routes = Array.from(
    xml.matchAll(/<loc>(.*?)<\/loc>/g),
    (match) => new URL(match[1]!).pathname,
  );
  expect(routes).toHaveLength(23);
  expect(new Set(routes).size).toBe(23);
  const titles = new Set<string>();
  for (const path of routes) {
    const response = await request.get(base + path);
    expect(response.ok()).toBe(true);
    const body = await response.text();
    expect(body).toMatch(/<main\b[\s\S]+<h1\b/);
    expect(body.match(/rel="canonical"/g)).toHaveLength(1);
    expect(body).toContain(
      'href="https://adewalesunday.netlify.app' + path + '"',
    );
    const title = body.match(/<title>(.+)<\/title>/)?.[1] ?? "";
    expect(title).not.toBe("");
    titles.add(title);
  }
  expect(titles.size).toBe(routes.length);
  const error = await request.get(base + "/404.html");
  expect(await error.text()).toContain("noindex,follow");
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(base + "/projects/wordwalk");
    await expect(
      page.getByRole("heading", { name: "WordWalk", level: 1 }),
    ).toBeVisible();
  } finally {
    await context.close();
  }
});
