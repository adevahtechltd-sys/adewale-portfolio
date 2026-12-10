import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

test("production assets exclude private contact, unapproved CVs and source maps", async () => {
  const paths = await readdir("dist", { recursive: true });
  const files = paths.filter((path) => /\.(html|js|css|json|map)$/.test(path));
  const bundle = (
    await Promise.all(files.map((path) => readFile(join("dist", path), "utf8")))
  ).join("\n");
  const approvals = JSON.parse(
    await readFile("content/resume-approvals.json", "utf8"),
  ) as { filename: string; approved: boolean }[];
  for (const marker of [
    "demo+portfolio@example.invalid",
    "12025550100",
    "BOLRAHAPPS",
    "content/resume-files",
    "CREATIVE_QA_EVIDENCE",
  ])
    expect(bundle).not.toContain(marker);
  expect(paths.some((path) => path.endsWith(".map"))).toBe(false);
  expect(bundle).toContain("hardymie4luv98@gmail.com");
  expect(bundle).toContain("+2349167327514");
  const approved = approvals
    .filter(({ approved }) => approved)
    .map(({ filename }) =>
      filename.endsWith(".pdf")
        ? "adewale-sunday-cv.pdf"
        : "adewale-sunday-cv.docx",
    );
  for (const path of paths.filter((value) => /\.(pdf|docx)$/i.test(value))) {
    expect(approved).toContain(path.split(/[\\/]/).at(-1));
  }
  expect(paths.filter((value) => /\.(pdf|docx)$/i.test(value))).toHaveLength(
    approved.length,
  );
  if (!approved.length)
    expect(bundle).not.toContain("Adewale_Alonge_Sunday_CV");
});
