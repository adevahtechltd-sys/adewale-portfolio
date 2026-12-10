import { expect, it } from "vitest";
import {
  approvedMedia,
  creativeWork,
  qaCases,
  searchPortfolio,
  visibleRecords,
} from "../../src/portfolioContent";
import type { CreativeWork, QaCase } from "../../src/portfolioContent";

const allowed = { eligibility: "public", authorization: "confirmed" } as const;
const creative: CreativeWork = {
  id: "one",
  slug: "one",
  title: "Poster layout",
  category: "Graphic design",
  summary: "An event typography exercise",
  publication: allowed,
};
const qa: QaCase = {
  id: "two",
  slug: "two",
  title: "Mobile flow",
  category: "Functional testing",
  publication: allowed,
  disclosure: "anonymized",
};

it("keeps the public inventory empty until approved records are supplied", () => {
  expect(visibleRecords(creativeWork)).toEqual([]);
  expect(visibleRecords(qaCases)).toEqual([]);
});

it("requires publication eligibility and authorization, even for anonymized QA cases", () => {
  expect(
    visibleRecords([
      qa,
      {
        ...qa,
        publication: { eligibility: "draft", authorization: "confirmed" },
      },
      {
        ...qa,
        publication: {
          eligibility: "confidential",
          authorization: "confirmed",
        },
      },
      {
        ...qa,
        publication: { eligibility: "public", authorization: "pending" },
      },
      { ...qa, disclosure: "restricted" },
    ]),
  ).toEqual([qa]);
});

it("filters by case-insensitive terms and combines search with category", () => {
  expect(searchPortfolio([creative], "EVENT poster", "Graphic design")).toEqual(
    [creative],
  );
  expect(
    searchPortfolio([creative], "EVENT poster", "Commercial printing"),
  ).toEqual([]);
  expect(
    searchPortfolio([qa], "functional mobile", "Functional testing"),
  ).toEqual([qa]);
});

it("filters out unapproved images and video independently and handles missing media", () => {
  const allowedImage = {
    authorization: "confirmed",
    src: "/reviewed.png",
  } as const;
  expect(
    approvedMedia([
      allowedImage,
      { authorization: "pending", src: "/private.png" },
    ]),
  ).toEqual([allowedImage]);
  expect(
    approvedMedia([{ authorization: "denied", src: "/private.webm" }]),
  ).toEqual([]);
  expect(approvedMedia()).toEqual([]);
});
