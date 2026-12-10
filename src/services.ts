type Service = {
  id: string;
  title: string;
  summary: string;
  deliverables: readonly string[];
};

export const services = [
  {
    id: "web-development",
    title: "Website and Digital Product Development",
    summary:
      "Develop or maintain websites and turn product ideas into web application prototypes.",
    deliverables: [
      "Business websites",
      "Personal portfolios",
      "Landing pages",
      "Web application prototypes",
      "Digital product development",
      "Website maintenance",
    ],
  },
  {
    id: "software-qa",
    title: "Software Testing and Quality Assurance",
    summary:
      "Review how a web or mobile product behaves and document findings that teams can act on.",
    deliverables: [
      "Functional testing",
      "Web application testing",
      "Mobile application testing",
      "Defect documentation",
      "Usability evaluation",
      "Product improvement recommendations",
    ],
  },
  {
    id: "branding",
    title: "Graphic Design and Corporate Branding",
    summary:
      "Develop a visual identity and adapt it to business, advertising and promotional materials.",
    deliverables: [
      "Corporate identity concepts",
      "Business stationery",
      "Advertising materials",
      "Promotional graphics",
      "Branded merchandise designs",
    ],
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    summary:
      "Map user flows and design interfaces for websites, applications and operational dashboards.",
    deliverables: [
      "Website interfaces",
      "Mobile application interfaces",
      "Dashboard concepts",
      "User flows",
      "Digital product prototypes",
    ],
  },
  {
    id: "ai-solutions",
    title: "AI-Powered Digital Solutions",
    summary:
      "Explore practical AI assistance for creating content, testing an idea or planning a workflow.",
    deliverables: [
      "AI-assisted content creation",
      "Digital product prototyping",
      "Creative technology solutions",
      "AI-assisted workflow concepts",
    ],
  },
  {
    id: "video-advertising",
    title: "Video Editing and AI Advertising",
    summary:
      "Develop concepts, plan storyboards and edit multimedia for promotional use.",
    deliverables: [
      "Promotional video concepts",
      "Advertisement storyboarding",
      "AI-assisted animation",
      "Video editing",
      "Multimedia content",
    ],
  },
  {
    id: "print-design",
    title: "Commercial Printing and Print Design",
    summary:
      "Prepare artwork for print and advise on production requirements for a separate print provider.",
    deliverables: [
      "Print-ready artwork",
      "Large-format designs",
      "Corporate printing consultation",
      "Print production support",
    ],
  },
  {
    id: "technology-education",
    title: "Coding and AI Education",
    summary:
      "Teach programming, AI and digital literacy through practical instruction and workshops.",
    deliverables: [
      "Programming instruction",
      "Artificial intelligence education",
      "Digital literacy",
      "Practical technology workshops",
    ],
  },
  {
    id: "digital-content",
    title: "Digital Content and Community Management",
    summary:
      "Create digital materials and support publishing and online community operations.",
    deliverables: [
      "Digital content creation",
      "Online community operations",
      "Social media graphics",
      "Digital publishing support",
    ],
  },
] as const satisfies readonly Service[];

export type ServiceId = (typeof services)[number]["id"];

export function findService(value: string | null | undefined) {
  return services.find(({ id }) => id === value);
}

export const workflow = [
  {
    title: "Discovery and consultation",
    detail: "Clarify the problem, audience and intended outcome.",
  },
  {
    title: "Planning and proposal",
    detail: "Agree on scope, deliverables, review points and cost.",
  },
  {
    title: "Design and development",
    detail: "Create the agreed materials, interfaces or product work.",
  },
  {
    title: "Testing and review",
    detail: "Check the work against the brief and review it together.",
  },
  {
    title: "Delivery and handover",
    detail: "Transfer the agreed files and any handover information.",
  },
  {
    title: "Ongoing support where agreed",
    detail: "Agree separately on any maintenance or follow-up work.",
  },
] as const;

export const engagementOptions = [
  "Project-based work",
  "Freelance assignments",
  "Contract projects",
  "Remote employment",
  "Business collaboration",
] as const;

export const serviceQuestions = [
  {
    question: "How is pricing determined?",
    answer:
      "Pricing depends on the project requirements and the agreed scope. Discovery is used to clarify the work before a proposal is prepared.",
  },
  {
    question: "Can you work on an existing website or application?",
    answer:
      "Yes. Share what is already in place and the changes or testing you need so we can discuss the scope.",
  },
  {
    question: "What should I include in an enquiry?",
    answer:
      "Describe your goal, audience and what you need help with. Add a budget or timing expectation if you already have one.",
  },
] as const;
