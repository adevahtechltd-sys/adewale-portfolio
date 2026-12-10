import { expect, it } from "vitest";
import { filterProjects, projects, publicProjects } from "../../src/projects";

it("searches across title, description, category and technology", () => {
  expect(
    filterProjects(projects, { query: "  WALK " }).map(({ id }) => id),
  ).toEqual(["wordwalk"]);
  expect(
    filterProjects(projects, { query: "local-first REACT" }).map(
      ({ id }) => id,
    ),
  ).toEqual(["wordwalk"]);
  expect(
    filterProjects(projects, { query: "Sports Analytics" }).map(({ id }) => id),
  ).toEqual(["oddswise"]);
});

it("combines filters and preserves featured-first order", () => {
  expect(
    filterProjects(projects, {
      category: "Education",
      status: "In Development",
    }).map(({ id }) => id),
  ).toEqual(["wordwalk"]);
  expect(
    filterProjects(projects, {
      category: "Education",
      status: "Client Website Demonstration",
    }),
  ).toEqual([]);
  expect(
    filterProjects(projects, {}).findIndex(({ featured }) => !featured),
  ).toBe(6);
  expect(new Set(projects.map(({ id }) => id)).size).toBe(15);
});

it("excludes draft and confidential records, even when featured", () => {
  const records = [
    {
      id: "draft",
      slug: "draft",
      title: "Draft",
      publication: "draft",
      featured: true,
    },
    {
      id: "private",
      slug: "private",
      title: "Private",
      publication: "confidential",
      featured: true,
    },
    ...projects,
  ] as const;
  expect(publicProjects(records)).toEqual(projects);
  expect(filterProjects(records, { query: "private" })).toEqual([
    projects.find(({ id }) => id === "oddswise"),
  ]);
});
