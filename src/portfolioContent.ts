import type { ProjectImage } from "./projects";

export const creativeCategories = [
  "Logo design and brand identity",
  "Corporate branding",
  "Flyers and promotional graphics",
  "Printing and product mockups",
  "Social media designs",
  "Digital content and animation",
  "Website and application interface design",
  "Graphic design",
  "Advertising and social media",
  "Commercial printing",
  "UI/UX design",
  "AI video and multimedia",
  "Event and media design",
] as const;

export const qaCategories = [
  "Functional testing",
  "Web application testing",
  "Mobile application testing",
  "Responsive design testing",
  "Usability and UI/UX",
  "Defect identification and documentation",
  "Media and playback",
  "Regression testing",
] as const;

export type CreativeCategory = (typeof creativeCategories)[number];
export type QaCategory = (typeof qaCategories)[number];

type Publication = {
  eligibility: "public" | "draft" | "confidential";
  authorization: "confirmed" | "pending" | "denied";
};

export type ApprovedImage = ProjectImage & {
  authorization: Publication["authorization"];
};

export type PortfolioVideo = {
  src: string;
  mimeType: string;
  description: string;
  poster?: string;
  caption?: string;
  captionsFile?: string;
  authorization: Publication["authorization"];
};

export type PortfolioRecord<Category extends string> = {
  id: string;
  slug: string;
  title: string;
  category: Category;
  summary?: string;
  publication: Publication;
  related?: readonly string[];
};

export type CreativeWork = PortfolioRecord<CreativeCategory> & {
  brief?: string;
  objective?: string;
  contribution?: string;
  process?: string;
  deliverables?: readonly string[];
  tools?: readonly string[];
  date?: string;
  client?: { displayName: string; permission: "confirmed" | "pending" };
  status?:
    | "Design concept"
    | "Mockup"
    | "Personal project"
    | "Completed creative work"
    | "Client-commissioned work";
  aiDisclosure?: string;
  featured?: boolean;
  images?: readonly ApprovedImage[];
  videos?: readonly PortfolioVideo[];
};

type Assessment = {
  label: string;
  basis: "Estimated" | "Officially assigned";
};

export type QaCase = PortfolioRecord<QaCategory> & {
  platformName?: string;
  platformType?: string;
  featureArea?: string;
  issue?: string;
  expected?: string;
  actual?: string;
  impact?: string;
  severity?: Assessment;
  priority?: Assessment;
  images?: readonly ApprovedImage[];
  recommendation?: string;
  resolution?: { summary: string; verified: boolean };
  retest?: { summary: string; verified: boolean };
  contribution?: string;
  disclosure: "anonymized" | "illustrative" | "restricted";
};

export const creativeWork: readonly CreativeWork[] = [];
export const qaCases: readonly QaCase[] = [];

export function visibleRecords<T extends PortfolioRecord<string>>(
  records: readonly T[],
) {
  return records.filter(
    (item) =>
      item.publication.eligibility === "public" &&
      item.publication.authorization === "confirmed" &&
      (!("disclosure" in item) ||
        item.disclosure === "anonymized" ||
        item.disclosure === "illustrative"),
  );
}

export function approvedMedia<
  T extends { authorization: Publication["authorization"] },
>(media?: readonly T[]) {
  return (media ?? []).filter((asset) => asset.authorization === "confirmed");
}

export function searchPortfolio<T extends PortfolioRecord<string>>(
  records: readonly T[],
  query: string,
  category: string,
) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return visibleRecords(records).filter((item) => {
    const searchable = [item.title, item.summary, item.category]
      .join(" ")
      .toLowerCase();
    return (
      (!category || item.category === category) &&
      terms.every((term) => searchable.includes(term))
    );
  });
}

export const creativeExpertise = [
  {
    title: "Identity and campaign design",
    text: "Branding, graphic design and promotional content across digital and print formats.",
  },
  {
    title: "Print and event media",
    text: "Commercial printing experience with Direct Imaging and large-format equipment, alongside an interest in event graphics and typography.",
  },
  {
    title: "Interfaces and multimedia",
    text: "UI/UX, digital content, video editing and AI-assisted content creation.",
  },
] as const;

export const qaCompetencies = [
  {
    title: "Functional and web testing",
    text: "Check application journeys, controls and expected responses.",
  },
  {
    title: "Mobile and interface evaluation",
    text: "Review responsive layouts, navigation, usability and interface consistency across desktop and mobile.",
  },
  {
    title: "Defect identification and documentation",
    text: "Describe the issue, expected and actual behaviour, user impact and supporting evidence.",
  },
  {
    title: "Regression testing and recommendations",
    text: "Retest affected workflows after changes and document the result when evidence is available.",
  },
] as const;

export const qaMethod = [
  {
    title: "Define the expected result",
    text: "Identify the user task and the behaviour the feature is expected to support.",
  },
  {
    title: "Observe and document",
    text: "Compare expected and actual behaviour. Record the context, impact and shareable evidence.",
  },
  {
    title: "Recommend and retest when evidence is available",
    text: "Propose a specific improvement and record a retest or resolution only when there is confirmation.",
  },
] as const;
