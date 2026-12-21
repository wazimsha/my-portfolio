// All portfolio content lives here. Source: Sharoon's CV (Shopify Developer CV, 2026).
// Edit this file to update text on the site — no need to touch the components.

export const PROFILE = {
  name: "Sharoon Wazim K",
  firstName: "Sharoon",
  lastName: "Wazim K",
  role: "Senior Shopify Developer",
  roleLong: "Senior Shopify Developer & Project Lead",
  location: "Kerala, India",
  url: "https://sharoonwazimk.vercel.app",
  email: "sharoonwazimk@gmail.com",
  linkedin: "https://www.linkedin.com/in/sharoon-wazim-k/",
  github: "https://github.com/wazimsha",
  cv: "/Sharoon_Wazim_K_Shopify_Developer_CV.pdf",
  photo: "/sharoon-profile.jpg",
  headline:
    "I build and lead enterprise Shopify Plus storefronts, from custom Liquid themes to embedded Remix apps, Admin API integrations and lifecycle automation.",
  summary: [
    "Senior Shopify Developer and Project Lead with nearly 4 years in software development, 2.5 of them hands-on with Shopify and Shopify Plus.",
    "Today I lead five concurrent enterprise e-commerce projects, run weekly client communication and mentor two junior developers, while still shipping code every day.",
    "My work spans custom themes (Liquid, Dawn), Shopify Remix apps, Admin and Storefront APIs (GraphQL, REST), Shopify Flow, webhooks, metafields, and email and SMS automation. I use Claude (Anthropic) daily to speed up coding, review and workflow automation.",
  ],
} as const;

export const STATS = [
  { value: 4, prefix: "~", suffix: " yrs", label: "Software development" },
  { value: 2.5, prefix: "", suffix: " yrs", label: "Shopify & Shopify Plus" },
  { value: 5, prefix: "", suffix: "", label: "Concurrent enterprise stores led" },
  { value: 30, prefix: "", suffix: "%", label: "Faster page loads delivered" },
] as const;

export type Store = {
  name: string;
  region: string;
  tag: string;
  accent: [string, string];
  points: string[];
};

// The five enterprise stores currently led at Codilar Technologies.
export const STORES: Store[] = [
  {
    name: "Reebok",
    region: "United Arab Emirates",
    tag: "Shopify Plus · Project Lead",
    accent: ["#ef4444", "#7f1d1d"],
    points: ["Custom theme & sections", "Shopify Flow automation", "Lifecycle email & SMS"],
  },
  {
    name: "Reebok",
    region: "Saudi Arabia",
    tag: "Shopify Plus · Project Lead",
    accent: ["#f97316", "#7c2d12"],
    points: ["Regional storefront", "Shopify Markets", "Client delivery & QA"],
  },
  {
    name: "Oakley",
    region: "Enterprise storefront",
    tag: "Shopify Plus · Project Lead",
    accent: ["#38bdf8", "#0c4a6e"],
    points: ["Production-ready custom theme", "Tailored UI/UX", "Release quality checks"],
  },
  {
    name: "Beyond the Beach",
    region: "Lifestyle e-commerce",
    tag: "Shopify · Project Lead",
    accent: ["#2dd4bf", "#134e4a"],
    points: ["Dawn → fully custom theme", "Custom sections", "Store operations automation"],
  },
  {
    name: "Makesy",
    region: "United States",
    tag: "Shopify · Project Lead",
    accent: ["#a3e635", "#365314"],
    points: ["Abandoned cart & browse flows", "Order & welcome emails", "SMS templates & flows"],
  },
];

export type Build = {
  title: string;
  kicker: string;
  description: string;
  stack: string[];
  highlight?: string;
};

// Products & systems built (Nishtech Digital + Codilar).
export const BUILDS: Build[] = [
  {
    title: "SPECX",
    kicker: "Embedded Shopify app · Bulk import",
    description:
      "A bulk product import app: CSV upload with variants and images, inventory sync and row-level error reporting, processing thousands of SKUs through background job queues.",
    stack: ["Remix", "Polaris", "App Bridge", "BullMQ", "Node.js", "PostgreSQL"],
    highlight: "Thousands of SKUs per run",
  },
  {
    title: "ERO",
    kicker: "Admin API integration",
    description:
      "Admin API (GraphQL and REST) integrations for metafields, products, inventory and orders, with webhooks that keep the storefront and backend in sync.",
    stack: ["Admin API", "GraphQL", "REST", "Webhooks", "Metafields"],
    highlight: "Real-time data consistency",
  },
  {
    title: "Headless Hydrogen",
    kicker: "Headless storefront",
    description:
      "A headless storefront built on Shopify Hydrogen and the Storefront API, deployed to Oxygen, with code splitting, lazy loading and memoization for speed.",
    stack: ["Hydrogen", "Storefront API", "Oxygen", "React"],
    highlight: "Up to 30% faster loads",
  },
  {
    title: "AI Product Copy",
    kicker: "AI automation",
    description:
      "TogetherAI integration that generates SEO-friendly product descriptions in bulk, cutting down the manual content work for merchandising teams.",
    stack: ["TogetherAI", "Node.js", "BullMQ", "Admin API"],
    highlight: "Bulk SEO content",
  },
  {
    title: "Lifecycle Automation",
    kicker: "Email · SMS · Flow",
    description:
      "Welcome, order confirmation, abandoned cart and abandoned browse emails, plus SMS templates and flows, wired to Shopify Flow for customer engagement and recovery.",
    stack: ["Shopify Flow", "Email templates", "SMS flows", "Webhooks"],
    highlight: "Recovery & retention",
  },
];

export type Role = {
  title: string;
  company: string;
  period: string;
  current?: boolean;
  points: string[];
  tags: string[];
};

export const EXPERIENCE: Role[] = [
  {
    title: "Senior Software Engineer: Shopify Developer & Project Lead",
    company: "Codilar Technologies",
    period: "Jul 2026 – Present",
    current: true,
    points: [
      "Lead 5 concurrent Shopify e-commerce projects: Reebok UAE, Reebok Saudi, Oakley, Beyond the Beach and Makesy (US).",
      "Run weekly client meetings and status updates, gather requirements, and manage delivery timelines and risks.",
      "Manage and mentor 2 junior developers through task allocation, code reviews and pre-release quality checks.",
      "Built complete storefronts from Dawn to fully custom, production-ready themes with tailored UI/UX and custom sections.",
      "Automate store operations with Shopify Flow; built email (Welcome, Order Confirmation, Abandoned Cart, Abandoned Browse) and SMS flows.",
    ],
    tags: ["Shopify Plus", "Liquid", "Shopify Flow", "Leadership", "Claude"],
  },
  {
    title: "Shopify Developer / Associate Software Engineer",
    company: "Nishtech Digital India Pvt Ltd",
    period: "Jan 2023 – Feb 2026",
    points: [
      "Built custom embedded Shopify apps with Remix, Polaris, App Bridge, session tokens and OAuth 2.0.",
      "Developed SPECX, a bulk product import app processing thousands of SKUs through BullMQ job queues.",
      "Built Admin API (GraphQL, REST) integrations and webhooks for the ERO project.",
      "Integrated TogetherAI for bulk SEO product descriptions; built a headless Hydrogen storefront on Oxygen.",
      "Improved page load times by up to 30% through code splitting, lazy loading and memoization.",
    ],
    tags: ["Remix", "Admin API", "Hydrogen", "BullMQ", "Sitecore", "Optimizely"],
  },
  {
    title: "Frontend / Full Stack Intern",
    company: "Inmakes Infotech",
    period: "Nov 2021 – Dec 2021",
    points: [
      "Built web applications with Python Django, HTML5, CSS3 and JavaScript, and integrated the Google Translation API.",
    ],
    tags: ["Django", "JavaScript", "HTML5", "CSS3"],
  },
];

export const SKILLS: { group: string; icon: string; items: string[] }[] = [
  {
    group: "Shopify",
    icon: "bag",
    items: [
      "Shopify Plus", "Liquid", "Dawn", "Custom Themes", "Shopify Flow", "Shopify Apps",
      "App Extensions", "Shopify CLI", "Hydrogen", "Oxygen", "Polaris", "Metafields",
      "Metaobjects", "Shopify Markets",
    ],
  },
  {
    group: "APIs & Integrations",
    icon: "plug",
    items: [
      "Admin API (GraphQL)", "Admin API (REST)", "Storefront API", "Bulk Operations API",
      "Webhooks", "OAuth 2.0", "App Bridge", "Session Tokens",
    ],
  },
  {
    group: "Frontend",
    icon: "code",
    items: [
      "TypeScript", "JavaScript (ES6+)", "React", "Redux", "Next.js", "Remix",
      "Tailwind CSS", "SASS", "HTML5", "CSS3",
    ],
  },
  {
    group: "Backend & DevOps",
    icon: "server",
    items: [
      "Node.js", "Express", "BullMQ", "PostgreSQL", "MongoDB", "GraphQL",
      "GitHub Actions", "Docker", "Vite", "Webpack",
    ],
  },
  {
    group: "Automation & AI",
    icon: "spark",
    items: [
      "Email lifecycle", "SMS flows", "Customer lifecycle", "Claude (Anthropic)",
      "TogetherAI", "Optimizely", "Sitecore 10", "Sitecore XM Cloud",
    ],
  },
  {
    group: "Leadership",
    icon: "team",
    items: [
      "Project Lead", "Client Management", "Team Mentoring", "Agile / Scrum",
      "Sprint Planning", "Code Reviews",
    ],
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    text: "Weekly client syncs, clear requirements, and an honest view of timelines and risks from day one.",
  },
  {
    step: "02",
    title: "Architect",
    text: "Theme vs. headless, metafields and metaobjects, app or extension: the right Shopify primitives for the job.",
  },
  {
    step: "03",
    title: "Build & Automate",
    text: "Custom sections, Remix apps and API integrations, with Flow, webhooks and lifecycle messaging doing the repetitive work.",
  },
  {
    step: "04",
    title: "Review & Ship",
    text: "Code reviews, mentoring and pre-release QA so the team ships production-ready stores, every release.",
  },
];

export const MARQUEE = [
  "Reebok UAE", "Reebok Saudi", "Oakley", "Beyond the Beach", "Makesy US",
  "SPECX", "Shopify Plus", "Hydrogen", "Remix Apps", "Shopify Flow",
];
