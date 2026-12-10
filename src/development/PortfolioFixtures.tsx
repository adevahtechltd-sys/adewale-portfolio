import {
  CreativeDetail,
  CreativePortfolio,
  QaDetail,
  QaPortfolio,
} from "../PortfolioPages";
import type { CreativeWork, QaCase } from "../portfolioContent";
import landscape from "./media/landscape-fixture.png";
import portrait from "./media/portrait-fixture.png";
import square from "./media/square-fixture.png";
import motion from "./media/motion-fixture.webm";
import poster from "./media/motion-poster.png";

const visible = { eligibility: "public", authorization: "confirmed" } as const;

const creativeFixtures: readonly CreativeWork[] = [
  {
    id: "fixture-editorial",
    slug: "fixture-editorial",
    title: "Editorial layout fixture",
    category: "Graphic design",
    status: "Design concept",
    featured: true,
    publication: visible,
    summary:
      "Geometric artwork used to test mixed image sizes and video playback.",
    brief:
      "An independent visual fixture for checking a creative portfolio layout.",
    objective:
      "Confirm that the gallery can handle landscape, portrait and square artwork.",
    process:
      "Render calibration artwork with geometric shapes and readable labels.",
    deliverables: [
      "Landscape, portrait and square calibration images",
      "Silent motion test clip",
    ],
    images: [
      {
        src: landscape,
        alt: "Blue geometric landscape fixture",
        caption: "Landscape format test",
        width: 720,
        height: 450,
        authorization: "confirmed",
      },
      {
        src: portrait,
        alt: "Purple geometric portrait fixture",
        caption: "Portrait format test",
        width: 460,
        height: 650,
        authorization: "confirmed",
      },
      {
        src: square,
        alt: "Green geometric square fixture",
        caption: "Square format test",
        width: 500,
        height: 500,
        authorization: "confirmed",
      },
    ],
    videos: [
      {
        src: motion,
        mimeType: "video/webm",
        poster,
        description:
          "Silent clip showing a blue rectangle moving across a navy canvas.",
        authorization: "confirmed",
      },
    ],
    related: ["fixture-print"],
  },
  {
    id: "fixture-print",
    slug: "fixture-print",
    title: "Print layout fixture",
    category: "Commercial printing",
    status: "Mockup",
    summary: "A case used to verify the layout when media is absent.",
    publication: visible,
  },
  {
    id: "fixture-creative-draft",
    slug: "fixture-creative-draft",
    title: "DRAFT_CREATIVE_SENTINEL",
    category: "Graphic design",
    publication: { eligibility: "draft", authorization: "confirmed" },
  },
];

const qaFixtures: readonly QaCase[] = [
  {
    id: "fixture-layout",
    slug: "fixture-layout",
    title: "Narrow layout overflow fixture",
    category: "Mobile application testing",
    publication: visible,
    disclosure: "illustrative",
    summary:
      "A synthetic scenario for comparing responsive layout expectations with an observed symptom.",
    platformName: "Layout evaluation fixture",
    platformType: "Web",
    featureArea: "Responsive toolbar",
    issue:
      "An illustrative toolbar uses a fixed-width control group in a narrow container.",
    expected:
      "Controls remain within the viewport and wrap onto a new row when space is limited.",
    actual:
      "In this illustrative scenario, the fixed-width control group extends past the right edge.",
    impact: "A user may need to scroll sideways to reach the final control.",
    severity: { label: "Moderate", basis: "Estimated" },
    recommendation:
      "Allow the toolbar to wrap and verify that controls stay reachable at narrow widths.",
    resolution: { summary: "UNVERIFIED_RESOLUTION_SENTINEL", verified: false },
    images: [
      {
        src: square,
        alt: "UNAUTHORIZED_MEDIA_SENTINEL",
        width: 500,
        height: 500,
        authorization: "pending",
      },
    ],
    related: ["fixture-navigation"],
  },
  {
    id: "fixture-navigation",
    slug: "fixture-navigation",
    title: "Navigation focus fixture",
    category: "Usability and UI/UX",
    publication: visible,
    disclosure: "illustrative",
    summary: "A synthetic case used to verify optional fields.",
    expected: "Keyboard focus remains visible on the active navigation item.",
  },
  {
    id: "fixture-qa-restricted",
    slug: "fixture-qa-restricted",
    title: "UNAUTHORIZED_QA_SENTINEL",
    category: "Functional testing",
    publication: { eligibility: "public", authorization: "pending" },
    disclosure: "anonymized",
  },
];

export function PortfolioFixtures({
  section,
  detail,
}: {
  section: "creative" | "qa";
  detail: boolean;
}) {
  if (section === "creative")
    return detail ? (
      <CreativeDetail records={creativeFixtures} preview />
    ) : (
      <CreativePortfolio records={creativeFixtures} preview />
    );
  return detail ? (
    <QaDetail records={qaFixtures} preview />
  ) : (
    <QaPortfolio records={qaFixtures} preview />
  );
}
