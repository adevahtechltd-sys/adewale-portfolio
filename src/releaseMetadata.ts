import { projects } from "./projects";
import { creativeWork, qaCases, visibleRecords } from "./portfolioContent";

const pages: Record<string, [string, string]> = {
  "/": [
    "Digital Product Developer",
    "Adewale Sunday is an independent digital product developer and creative technologist in Lagos, Nigeria, working across web development, software QA and digital design.",
  ],
  "/about": [
    "About",
    "Meet Adewale Sunday and explore his multidisciplinary career, education and approach to digital products.",
  ],
  "/projects": [
    "Projects",
    "Explore Adewale Sunday’s software projects and website demonstrations by name, discipline and stage of development.",
  ],
  "/creative": [
    "Creative Portfolio",
    "Explore Adewale Sunday’s creative practice across identity, campaigns, print, interface design and digital media.",
  ],
  "/qa": [
    "QA Portfolio",
    "Explore Adewale Sunday’s approach to functional testing, responsive layouts, defect documentation and regression testing.",
  ],
  "/services": [
    "Services",
    "Explore web development, digital design and software QA services from Adewale Sunday.",
  ],
  "/resume": [
    "Résumé",
    "Read Adewale Sunday’s professional experience, education and skills or download the approved PDF and Word CV.",
  ],
  "/contact": [
    "Contact",
    "Contact Adewale Sunday about employment, freelance projects, technical collaboration and remote opportunities.",
  ],
};

const details = Object.fromEntries([
  ...projects.map(({ slug, title, description }) => [
    "/projects/" + slug,
    [title, description ?? title + " in Adewale Sunday’s project portfolio."],
  ]),
  ...visibleRecords(creativeWork).map(({ slug, title, summary }) => [
    "/creative/" + slug,
    [title, summary ?? title + " in Adewale Sunday’s creative portfolio."],
  ]),
  ...visibleRecords(qaCases).map(({ slug, title, summary }) => [
    "/qa/" + slug,
    [title, summary ?? title + " in Adewale Sunday’s QA portfolio."],
  ]),
]) as typeof pages;

export const releasePaths = [...Object.keys(pages), ...Object.keys(details)];

export function releaseMetadata(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = pages[path] ?? details[path];
  return {
    path,
    indexable: Boolean(page),
    title: (page?.[0] ?? "Page unavailable") + " | Adewale Sunday",
    description: page?.[1] ?? "This portfolio page is unavailable.",
  };
}
