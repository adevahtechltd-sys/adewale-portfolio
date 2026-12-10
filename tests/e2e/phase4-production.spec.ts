import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

test("production artifacts omit fixtures, private register and evidence markers", async () => {
  const paths = await readdir("dist", { recursive: true });
  const sources = paths.filter((path) => /\.(html|js|css|json)$/.test(path));
  const build = (
    await Promise.all(
      sources.map((path) => readFile(join("dist", path), "utf8")),
    )
  ).join("\n");
  expect(sources.length).toBeGreaterThan(0);
  for (const marker of [
    "DRAFT_CREATIVE_SENTINEL",
    "UNAUTHORIZED_QA_SENTINEL",
    "UNAUTHORIZED_MEDIA_SENTINEL",
    "UNVERIFIED_RESOLUTION_SENTINEL",
    "Editorial layout fixture",
    "Narrow layout overflow fixture",
    "Twelve31Beddings",
    "privateReferences",
    "authorizationRecord",
    "Adewale Alonge Sunday",
    "BOLRAHAPPS",
  ])
    expect(build).not.toContain(marker);
  expect(
    paths.some((path) =>
      /fixture|CREATIVE_QA_EVIDENCE|portfolio-evidence/i.test(path),
    ),
  ).toBe(false);
});
