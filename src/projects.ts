export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  viewport?: "Desktop" | "Mobile";
};

export type ProjectLink = {
  href: string;
  kind: "source" | "demo";
  approved: boolean;
  verified: boolean;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  publication: "public" | "draft" | "confidential";
  featured?: boolean;
  category?: string;
  tags?: readonly string[];
  status?:
    | "In Development"
    | "Client Website Demonstration"
    | "Web Application Demonstration"
    | "Inventory Management Demonstration"
    | "Marketplace Demonstration"
    | "Game Application Demonstration"
    | "Early-Access Demonstration"
    | "Product Concept"
    | "Prototype"
    | "Completed"
    | "Live";
  description?: string;
  overview?: string;
  role?: string;
  problem?: string;
  audience?: string;
  solution?: string;
  implemented?: readonly string[];
  demonstrated?: readonly string[];
  sourceDocumented?: readonly string[];
  planned?: readonly string[];
  technologies?: readonly string[];
  architecture?: string;
  milestones?: readonly string[];
  testing?: readonly string[];
  limitations?: readonly string[];
  images?: readonly ProjectImage[];
  links?: readonly ProjectLink[];
  related?: readonly string[];
  evidence?: readonly {
    kind: "Owner brief" | "Repository review";
    note: string;
  }[];
  confidentiality?: "Public summary only";
};

const inventory: readonly Project[] = [
  {
    id: "wordwalk",
    slug: "wordwalk",
    title: "WordWalk",
    publication: "public",
    featured: true,
    category: "Education",
    status: "In Development",
    description:
      "A local-first Bible study PWA with an offline KJV reader, adaptive reading schedules, a study timer and progress tracking.",
    overview:
      "WordWalk brings a Bible reader, an adaptive reading plan and a timed study session into one personal workspace. The reading plan starts in Genesis and works through the Bible in canonical order.",
    problem:
      "Bible study needs a way to plan reading, track changes in pace and continue without a connection.",
    audience: "Readers building a structured, self-paced study routine.",
    solution:
      "Combine a locally provisioned reader with a reading plan and a separate study timer.",
    role: "I planned, designed and developed the Bible reading and study workflow using AI-assisted development tools.",
    demonstrated: [
      "Provisioned KJV passage rendered after an offline reload.",
      "The study timer started, paused and resumed, and the finished session appeared in history.",
      "The reading plan setup, progress screen and mobile reader rendered in a clean profile.",
    ],
    sourceDocumented: [
      "Adaptive pacing and explicit chapter completion. The tracked corpus validation records 66 books, 1,189 chapters and 31,102 verses.",
    ],
    technologies: ["React", "TypeScript", "Vite", "IndexedDB"],
    limitations: [
      "Offline reading requires prior provisioning. The hands-on review did not exercise schedule adaptation or recording chapter completion.",
    ],
    architecture:
      "The service worker caches the application shell. IndexedDB persists reading and study records in the browser. The locally provisioned KJV corpus is loaded separately.",
    implemented: [
      "Timed reading, study, meditation and prayer stages, with a saved session history.",
    ],
    images: [
      {
        src: import.meta.env.BASE_URL + "media/projects/ww-d-plan.webp",
        alt: "WordWalk reading plan setup with a chapters-per-day selector",
        caption: "Default reading schedule setup in a fresh browser profile.",
        width: 1440,
        height: 980,
        viewport: "Desktop",
      },
      {
        src: import.meta.env.BASE_URL + "media/projects/ww-d-timer.webp",
        alt: "WordWalk study timer paused at one second",
        caption:
          "A disposable study session paused during the verification run.",
        width: 1440,
        height: 980,
        viewport: "Desktop",
      },
      {
        src: import.meta.env.BASE_URL + "media/projects/ww-d-history.webp",
        alt: "WordWalk study history showing one completed session",
        caption: "One completed study session created during verification.",
        width: 1440,
        height: 980,
        viewport: "Desktop",
      },
      {
        src: import.meta.env.BASE_URL + "media/projects/ww-d-progress.webp",
        alt: "WordWalk progress overview in a fresh browser profile",
        caption:
          "Reading and study progress panels before any records were added.",
        width: 1440,
        height: 980,
        viewport: "Desktop",
      },
      {
        src: import.meta.env.BASE_URL + "media/projects/ww-m-reader.webp",
        alt: "WordWalk mobile KJV reader with translation and chapter controls",
        caption: "Controls for choosing a translation, book and chapter.",
        width: 390,
        height: 844,
        viewport: "Mobile",
      },
    ],
  },
  {
    id: "bdj-exclusive-roofing-tiles",
    slug: "bdj-exclusive-roofing-tiles",
    title: "BDJ Exclusive Roofing Tiles",
    publication: "public",
    featured: true,
    category: "Client Websites",
    status: "Client Website Demonstration",
    description:
      "A responsive corporate website demonstration that showcases roofing products, services and customer enquiry opportunities.",
    overview:
      "The demonstration presents the product range and customer enquiry paths for a roofing materials business.",
    problem:
      "Prospective customers need a way to explore roofing products, services and enquiry options.",
    audience: "People comparing roofing materials and services.",
    solution:
      "Organize the product collection, project gallery and enquiry entry points in a responsive website.",
    role: "I planned, designed and developed the roofing website demonstration using AI-assisted development tools.",
    demonstrated: [
      "The desktop and mobile demonstration pages present the roofing collection, roof visualisation entry point, gallery and quote controls.",
    ],
    limitations: [
      "Enquiry delivery, commissioning, purchase and commercial deployment remain unconfirmed.",
    ],
    links: [
      {
        href: "https://bdj-exclusive-roofing.arcticelm4.chatgpt.site/",
        kind: "demo",
        approved: true,
        verified: true,
      },
    ],
  },
  {
    id: "stockpilot",
    slug: "stockpilot",
    title: "StockPilot",
    publication: "public",
    featured: true,
    category: "Business Tools",
    status: "Inventory Management Demonstration",
    description:
      "An inventory management demonstration for small businesses, presenting a workspace concept for products, stock, sales and reports.",
    overview:
      "StockPilot presents a small-business inventory workspace concept through a public landing page.",
    problem:
      "Small businesses need a clear way to explore how products, stock and sales could be managed together.",
    audience: "Small business owners and staff handling inventory.",
    solution:
      "Present the workspace concept alongside onboarding and app-launch entry points.",
    role: "I planned, designed and developed the inventory product concept and its demonstration interface using AI-assisted development tools.",
    demonstrated: [
      "The landing page shows onboarding, sign-in and app-launch controls and an illustrative dashboard.",
    ],
    limitations: [
      "Stock operations, persistence, reporting, security and use by businesses remain unverified. Dashboard values appear in a landing-page illustration.",
    ],
    links: [
      {
        href: "https://stockpilot.bolrachapps.chatgpt.site/",
        kind: "demo",
        approved: true,
        verified: true,
      },
    ],
  },
  {
    id: "oddswise",
    slug: "oddswise",
    title: "ODDSWISE",
    publication: "public",
    featured: true,
    category: "Sports Analytics",
    status: "In Development",
    description:
      "A football analytics and betting research application featuring a private match research workspace, simulated demonstrations and bookmaker odds filtering.",
    overview:
      "A private workspace for inspecting football fixtures and prices, with a fictional demonstration for development.",
    problem:
      "Football match context and bookmaker prices can be difficult to compare across sources.",
    audience:
      "People researching football fixtures and prices in a private workspace.",
    solution:
      "Bring match detail and market research into one workspace, with a fictional demonstration for development.",
    role: "I planned, designed and developed the private match research workspace using AI-assisted development tools.",
    demonstrated: [
      "The isolated demonstration rendered a fictional match list and detail. The match list also rendered on mobile.",
    ],
    sourceDocumented: [
      "A tracked browser test covers bookmaker filtering with mocked responses.",
    ],
    limitations: [
      "The captures use simulated fixtures with the live provider disabled. Live integration, probability modelling and coupon validation remain unverified.",
    ],
    technologies: ["React", "TypeScript", "Vite"],
    images: [
      {
        src: import.meta.env.BASE_URL + "media/projects/ow-d-matches.webp",
        alt: "ODDSWISE fictional match list with a simulation notice",
        caption:
          "Built-in fictional match list with the live provider disabled.",
        width: 1440,
        height: 980,
        viewport: "Desktop",
      },
      {
        src: import.meta.env.BASE_URL + "media/projects/ow-d-detail.webp",
        alt: "ODDSWISE fictional fixture detail with a simulation notice",
        caption: "A fictional fixture opened from the simulation.",
        width: 1440,
        height: 980,
        viewport: "Desktop",
      },
      {
        src: import.meta.env.BASE_URL + "media/projects/ow-m-matches.webp",
        alt: "ODDSWISE mobile fictional match list with a simulation notice",
        caption: "Mobile view of the built-in fictional fixture workspace.",
        width: 390,
        height: 844,
        viewport: "Mobile",
      },
    ],
  },
  {
    id: "safivue-ai",
    slug: "safivue-ai",
    title: "SafiVue AI",
    publication: "public",
    featured: true,
    category: "Safety Tools",
    status: "Web Application Demonstration",
    description:
      "A web application demonstration designed to help people review suspicious messages, conversations, screenshots and website links.",
    overview:
      "SafiVue AI presents a public demonstration of ways to submit suspicious digital content for review.",
    problem:
      "Suspicious messages and links can be difficult to assess before someone responds or clicks.",
    audience:
      "People who want to review potentially suspicious digital content.",
    solution: "Provide an input interface organized by content type.",
    role: "I planned, designed and developed the suspicious-content review concept and its demonstration interface using AI-assisted development tools.",
    demonstrated: [
      "The demonstration presents input modes for messages or email, conversations, screenshots and website links.",
    ],
    limitations: [
      "AI integration, scam detection accuracy, external verification and usage metrics remain unverified.",
    ],
    links: [
      {
        href: "https://scamshield-ai-blond.vercel.app/",
        kind: "demo",
        approved: true,
        verified: true,
      },
    ],
  },
  {
    id: "fixnear",
    slug: "fixnear",
    title: "FixNear",
    publication: "public",
    featured: true,
    category: "Marketplaces",
    status: "Marketplace Demonstration",
    description:
      "A local-services marketplace demonstration that helps people explore how they could find tradespeople and other service providers.",
    overview:
      "FixNear explores how customers could discover nearby service providers in one marketplace.",
    problem:
      "Customers often need a clear starting point for finding nearby services.",
    audience: "People looking for local tradespeople and services.",
    solution:
      "Present service and location inputs alongside service categories and provider discovery controls.",
    role: "I planned, designed and developed the local-services discovery concept and its demonstration interface using AI-assisted development tools.",
    demonstrated: [
      "The demonstration displays service and location inputs, categories and professional discovery controls.",
    ],
    limitations: [
      "Search results, provider verification, bookings, payments and customer activity remain unverified.",
    ],
    links: [
      {
        href: "https://fixnear-ng-marketplace.bolrachapps.chatgpt.site/",
        kind: "demo",
        approved: true,
        verified: true,
      },
    ],
  },
  {
    id: "ludomonie",
    slug: "ludomonie",
    title: "LudoMonie (Ludo Arena)",
    publication: "public",
    category: "Games",
    status: "Game Application Demonstration",
    description:
      "A competitive Ludo product demonstration that presents friend challenges and tournament concepts.",
    overview:
      "LudoMonie, presented as Ludo Arena in the demonstration, explores competitive board-game experiences.",
    problem:
      "A competitive Ludo concept needs a way to explain challenges and tournaments to prospective players.",
    audience: "People interested in competitive Ludo.",
    solution:
      "Present the competition concept with challenge and tournament entry points.",
    role: "I planned, designed and developed the competitive Ludo concept and its demonstration interface using AI-assisted development tools.",
    demonstrated: [
      "The demonstration presents challenges, tournaments and game illustrations under the Ludo Arena name.",
    ],
    limitations: [
      "Gameplay, beta distribution, fair play, prizes and withdrawals remain unverified.",
    ],
    links: [
      {
        href: "https://ludo-arena-ng.bolrachapps.chatgpt.site/",
        kind: "demo",
        approved: true,
        verified: true,
      },
    ],
  },
  {
    id: "ajomonie",
    slug: "ajomonie",
    title: "AjoMonie",
    publication: "public",
    category: "Finance",
    status: "Early-Access Demonstration",
    description:
      "A group thrift and savings concept for people who want to organize contributions and keep a shared record.",
    overview:
      "AjoMonie presents a group thrift concept and an early-access landing page.",
    problem:
      "People organizing group thrift need a way to track contributions and shared records.",
    audience: "People organizing personal savings or group thrift.",
    solution:
      "Present a group savings concept with contribution records and an early-access entry point.",
    role: "I planned, designed and developed the group savings concept and its early-access demonstration using AI-assisted development tools.",
    demonstrated: [
      "The landing page shows personal and group savings concepts and an example contribution record.",
    ],
    limitations: [
      "Live wallet activity, automatic payouts, verification and money protection remain unverified.",
    ],
    links: [
      {
        href: "https://ajomanager-app.bolrachapps.chatgpt.site/",
        kind: "demo",
        approved: true,
        verified: true,
      },
    ],
  },
  {
    id: "debtbook-ng",
    slug: "debtbook-ng",
    title: "DebtBook NG",
    publication: "public",
    category: "Finance",
    status: "Product Concept",
    description:
      "A debt-tracking concept that presents repayment reminders for people managing informal debts.",
    overview: "DebtBook NG is a product concept listed in the ADEVAH showcase.",
    problem:
      "Informal debts and repayment dates can be difficult to keep track of.",
    audience: "People managing informal debts.",
    solution:
      "Explore debt records and repayment reminders in a single concept.",
    role: "I planned, designed and developed the debt-tracking project using AI-assisted development tools.",
    sourceDocumented: [
      "The ADEVAH showcase lists the debt-tracking and reminder concept.",
    ],
    limitations: [
      "Reminder delivery and a working product workflow remain unverified.",
    ],
  },
  {
    id: "invoiceflow-ng",
    slug: "invoiceflow-ng",
    title: "InvoiceFlow NG",
    publication: "public",
    category: "Business Tools",
    status: "Product Concept",
    description:
      "An invoicing concept for independent businesses that need to prepare professional invoices.",
    overview:
      "InvoiceFlow NG is an invoicing concept listed in the ADEVAH showcase.",
    problem:
      "Independent businesses need a clear way to prepare professional invoices.",
    audience: "Independent businesses that issue invoices.",
    solution: "Explore a tool for preparing and presenting invoices.",
    role: "I planned, designed and developed the invoicing project using AI-assisted development tools.",
    sourceDocumented: ["The ADEVAH showcase lists the invoicing concept."],
    limitations: [
      "Invoice generation and a working product workflow remain unverified.",
    ],
  },
  {
    id: "pricecheck-ng",
    slug: "pricecheck-ng",
    title: "PriceCheck NG",
    publication: "public",
  },
  {
    id: "autocare-ng",
    slug: "autocare-ng",
    title: "AutoCare NG",
    publication: "public",
  },
  {
    id: "artisanpage",
    slug: "artisanpage",
    title: "ArtisanPage",
    publication: "public",
  },
  {
    id: "stockbook-ng",
    slug: "stockbook-ng",
    title: "StockBook NG",
    publication: "public",
  },
  {
    id: "paychaser",
    slug: "paychaser",
    title: "PayChaser",
    publication: "public",
  },
];

export function publicProjects(records: readonly Project[]) {
  return records.filter(({ publication }) => publication === "public");
}

export const projects = publicProjects(inventory);
export const featuredProjects = projects.filter(({ featured }) => featured);

export function projectLinks(project: Project) {
  return (
    project.links?.filter(({ approved, verified }) => approved && verified) ??
    []
  );
}

export function filterProjects(
  records: readonly Project[],
  {
    query = "",
    category = "",
    status = "",
  }: { query?: string; category?: string; status?: string },
) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return publicProjects(records)
    .filter((project) => {
      const searchable = [
        project.title,
        project.description,
        project.category,
        ...(project.technologies ?? []),
        ...(project.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!category || (project.category ?? "Uncategorized") === category) &&
        (!status || (project.status ?? "Unconfirmed") === status) &&
        terms.every((term) => searchable.includes(term))
      );
    })
    .sort(
      (left, right) =>
        Number(Boolean(right.featured)) - Number(Boolean(left.featured)),
    );
}
