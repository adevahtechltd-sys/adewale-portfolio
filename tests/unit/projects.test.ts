import { expect, it } from "vitest";
import { featuredProjects, projects, projectLinks } from "../../src/projects";
import { education, experience, profile } from "../../src/profile";

it("keeps inventory records unique and features only selected projects", () => {
  expect(projects).toHaveLength(15);
  expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length);
  expect(featuredProjects.map(({ slug }) => slug)).toEqual([
    "wordwalk",
    "bdj-exclusive-roofing-tiles",
    "stockpilot",
    "oddswise",
    "safivue-ai",
    "fixnear",
  ]);
  expect(featuredProjects.map(({ status }) => status)).toEqual([
    "In Development",
    "Client Website Demonstration",
    "Inventory Management Demonstration",
    "In Development",
    "Web Application Demonstration",
    "Marketplace Demonstration",
  ]);
});

it("allows external links only when approved and verified", () => {
  const project = projects.find(({ slug }) => slug === "stockpilot");
  const link = project?.links?.[0];
  if (!project || !link) throw new Error("Missing approved demo link");
  expect(projectLinks(project)).toEqual([link]);
  expect(projectLinks({ ...project, links: undefined })).toEqual([]);
  expect(
    projectLinks({ ...project, links: [{ ...link, verified: false }] }),
  ).toEqual([]);
  expect(
    projectLinks({ ...project, links: [{ ...link, approved: false }] }),
  ).toEqual([]);
  expect(
    projects.filter((item) => projectLinks(item).length).map((item) => item.id),
  ).toEqual([
    "bdj-exclusive-roofing-tiles",
    "stockpilot",
    "safivue-ai",
    "fixnear",
    "ludomonie",
    "ajomonie",
  ]);
});

it("keeps recent and earlier career eras distinct", () => {
  expect(profile.careerStartYear).toBe(2019);
  expect(profile.multidisciplinaryExperience).toBe("About 7 years");
  expect(profile.freelanceExperience).toBe("3+ years");
  expect(experience.dated).toHaveLength(3);
  expect(experience.earlier).toHaveLength(3);
  expect(experience.earlier.map(({ dates }) => dates)).toEqual([
    "2019–2020",
    "2020–2022",
    "2022–2023",
  ]);
  expect(experience.earlier.map(({ duration }) => duration)).toEqual([
    undefined,
    "Two years",
    "One year",
  ]);
  expect(education[0].dates).toBe("November 2026 – Present");
});
