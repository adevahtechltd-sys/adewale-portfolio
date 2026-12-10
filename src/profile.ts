type Portrait = { mobile: string; desktop: string; alt: string };
type SocialLink = { label: string; href: string };
type Profile = {
  name: string;
  initials: string;
  positioning: string;
  location: string;
  careerStartYear: number;
  multidisciplinaryExperience: string;
  freelanceExperience: string;
  experienceAsOf: string;
  availability: readonly string[];
  portrait?: Portrait;
  socials: readonly SocialLink[];
};

// Reserved for résumé data. Public routes use profile.name.
export const resumeIdentity = { legalName: "Adewale Alonge Sunday" } as const;

export const profile: Profile = {
  name: "Adewale Sunday",
  initials: "AS",
  portrait: {
    mobile: "images/profile/portrait-mobile.webp",
    desktop: "images/profile/portrait-desktop.webp",
    alt: "Portrait of Adewale Sunday",
  },
  positioning: "Digital Product Developer & Creative Technologist",
  location: "Lagos, Nigeria",
  careerStartYear: 2019,
  multidisciplinaryExperience: "About 7 years",
  freelanceExperience: "3+ years",
  experienceAsOf: "December 2026",
  availability: [
    "Remote employment",
    "Freelance projects",
    "Contract opportunities",
    "Business collaborations",
    "Technology education and consultation",
  ],
  socials: [{ label: "GitHub", href: "https://github.com/adevahtechltd-sys" }],
};

export const biography = {
  preview:
    "I build practical digital solutions across web development, design and software quality assurance, with a focus on usability and business needs.",
  paragraphs: [
    "I'm Adewale Sunday, a Digital Product Developer and Creative Technologist based in Lagos, Nigeria, passionate about building practical solutions through technology, design and innovation.",
    "My professional journey began in 2019 and has evolved across business administration, graphic design, commercial printing, software quality assurance, web development, digital content and technology education.",
    "With approximately seven years of multidisciplinary professional experience and over three years of freelance web development and digital design experience, I bring together technical problem-solving, creative thinking and an understanding of business needs.",
    "At DaPsalmy GROUP, I contribute to software testing, digital content operations and the continuous improvement of digital platforms. My independent projects explore web applications, business management solutions, AI-assisted products and user-focused digital experiences.",
    "My experience as a Coding and Artificial Intelligence Instructor at Honeyland Schools has strengthened my ability to simplify complex technical concepts, communicate effectively and guide learners through practical problem-solving.",
    "I am currently pursuing a Bachelor of Science in Computer Science at the University of the People, further strengthening my academic and technical foundation.",
    "My goal is to create meaningful digital solutions that solve real problems, improve user experiences and help businesses embrace technology effectively.",
    "I am open to remote employment, freelance projects, contract opportunities and professional collaborations.",
  ],
  approach: [
    "I believe technology should solve problems, design should communicate purpose, and every digital product should deliver meaningful value to its users.",
    "My approach combines understanding the problem, thoughtful planning, creative execution, continuous testing and improvement.",
    "Whether developing a website, designing a brand identity or evaluating a software application, I focus on functionality, usability, quality and practical results.",
  ],
  vision:
    "To lead, innovate and solve problems by creating digital solutions that make technology more accessible, useful and impactful for individuals and businesses.",
  values: [
    "Innovation and creativity.",
    "Quality and attention to detail.",
    "Integrity and professionalism.",
    "Continuous learning.",
    "Practical problem-solving.",
    "Collaboration and meaningful impact.",
  ],
} as const;

type Role = {
  organization: string;
  title: string;
  location?: string;
  dates?: string;

  duration?: string;
  responsibilities?: string;
};

export const experience: Record<"dated" | "earlier", readonly Role[]> = {
  dated: [
    {
      organization: "DaPsalmy GROUP",
      title: "Software Testing & Digital Content Operations",
      dates: "March 2024 – Present",
      location: profile.location,
      responsibilities:
        "Functional and usability testing, bug reporting, software quality assurance, UI/UX evaluation, digital content creation and online community operations.",
    },
    {
      organization: "Self-employed / Freelance",
      title: "Freelance Web Developer & Digital Designer",
      dates: "September 2023 – Present",
      location: profile.location,
      responsibilities:
        "Website development, digital product prototyping, graphic design, branding and AI-powered digital solutions.",
    },
    {
      organization: "Honeyland Schools",
      title: "Coding & Artificial Intelligence Instructor",
      dates: "September 2024 – August 2025",
      location: profile.location,
      responsibilities:
        "Programming instruction, artificial intelligence education, digital literacy and practical technology projects.",
    },
  ],
  earlier: [
    {
      organization: "XINI Communications",
      title: "Office Manager",
      dates: "2019–2020",
    },
    {
      organization: "CHGRACOM Nigeria Limited",
      title: "Graphic Designer",
      location: "Iyana Ipaja, Lagos, Nigeria",
      duration: "Two years",
      dates: "2020–2022",
    },

    {
      organization: "JKB Lagos Printing Press",
      title: "Printing Machine Operator",
      duration: "One year",
      dates: "2022–2023",
      responsibilities:
        "Operated Direct Imaging (DI) printing machines and 6-foot and 10-foot large-format printing machines.",
    },
  ],
};

export const education = [
  {
    school: "University of the People",
    program: "Bachelor of Science in Computer Science",
    status: "Currently studying",
    dates: "November 2026 – Present",
  },
  {
    school: "St. Lawrence Graither Height",
    program: "Secondary education",
    status: undefined,
    dates: "Completed in 2017",
  },
] as const;

export const expertise = [
  {
    title: "Web & digital product development",
    description:
      "Websites, web application prototypes and tools for business workflows.",
  },
  {
    title: "Software testing & QA",
    description:
      "Functional and usability testing, bug reporting and software quality assurance.",
  },
  {
    title: "UI/UX & graphic design",
    description: "Interface evaluation, visual design and branding.",
  },
  {
    title: "AI-powered digital solutions",
    description: "AI-assisted product prototypes and content workflows.",
  },
  {
    title: "Digital content & multimedia",
    description:
      "Digital content, video editing and online community operations.",
  },
  {
    title: "Coding & technology education",
    description:
      "Programming, AI and digital literacy taught through practical projects.",
  },
  {
    title: "Office administration",
    description: "Earlier professional experience as an office manager.",
  },
  {
    title: "Commercial printing",
    description: "Direct Imaging (DI) and large-format print production.",
  },
] as const;

export const tools = [
  {
    discipline: "Development",
    names: ["VS Code", "Git", "GitHub", "Netlify", "Chrome DevTools"],
  },
  {
    discipline: "Artificial intelligence",
    names: ["ChatGPT", "OpenAI Codex", "Google Flow"],
  },
  {
    discipline: "Creative design",
    names: ["Adobe Photoshop", "CorelDRAW", "Canva", "Figma"],
  },
  { discipline: "Multimedia", names: ["CapCut"] },
  { discipline: "Productivity", names: ["Microsoft Excel", "Microsoft Word"] },
] as const;
