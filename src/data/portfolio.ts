export interface SpatialPin {
  id: string;
  label: string;
  category: string;
  detail: string;
  xPercent: number;
  yPercent: number;
  accent: "crimson" | "teal" | "gold" | "emerald" | "cobalt";
}

export interface DepthRealm {
  index: number;
  id: string;
  code: string;
  depthLabel: string;
  depthMeters: string;
  compassTitle: string;
  eyebrow: string;
  title: string;
  company: string;
  role: string;
  period: string;
  artwork: string;
  artworkAlt: string;
  accentHex: string;
  accentName: "crimson" | "teal" | "emerald" | "cobalt";
  overview: string;
  highlights: string[];
  stack: string[];
  pins: SpatialPin[];
  simulatorType?: "detention" | "gateway" | "supply-chain";
}

export interface TimelineMilestone {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: "engineering" | "internship" | "education";
  summary: string;
  highlights: string[];
  stack: string[];
  badge?: string;
}

export type ArsenalCategory =
  | "All"
  | "Frontend"
  | "Backend"
  | "API & Integration"
  | "Database"
  | "Tools & Reporting"
  | "Other";

export interface ArsenalSkill {
  name: string;
  category: Exclude<ArsenalCategory, "All">;
  focus: string;
  organizations: string[];
  accent: "crimson" | "teal" | "emerald" | "gold" | "cobalt";
}

export interface EngineeringPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  anchorDomain: string;
}

export const PROFILE = {
  name: "Muhammad Fajar Alhanief, S.Kom",
  shortName: "FAJAR",
  monogram: "FAJAR // STUDIO.ENG",
  displayHeadline: "CODE IS ARCHITECTURE. I BRING SYSTEMS TO LIFE.",
  eyebrow: "FULLSTACK SOFTWARE ENGINEER",
  roleSubtitle:
    "Fullstack Software Engineer — Enterprise Billing, Logistics & API Architecture",
  experience: "4+ Years Professional Experience",
  location: "Indonesia",
  phone: "+62 812-2084-9807",
  whatsappUrl: "https://wa.me/6281220849807",
  email: "fajaralhanief@gmail.com",
  summary:
    "Fullstack Software Engineer with 4+ years of professional experience developing, maintaining, and enhancing web applications for business and enterprise environments. Experienced in React.js, TypeScript, Node.js, NestJS, PHP, SQL, REST APIs, and GraphQL. Skilled in building business applications, implementing complex business logic, integrating systems, and improving database performance and application maintainability.",
  heroMetrics: [
    { label: "EXPERIENCE", value: "4+ YRS EXPERIENCE" },
    { label: "DOMAIN FOCUS", value: "MARITIME & ENTERPRISE SYSTEMS" },
    { label: "CORE STACK", value: "REACT / TS / NESTJS / .NET / SQL" },
    { label: "ACADEMIC ROOT", value: "GPA 3.49 TELKOM UNIVERSITY" },
  ],
} as const;

export const GATE_ARTWORK = {
  src: "/art/gate-sanctuary-fg.png",
  alt: "Painterly ArenaNet-style foreground ink archway framing the sanctuary horizon",
} as const;

export const DEPTH_REALMS: DepthRealm[] = [
  {
    index: 0,
    id: "realm-00",
    code: "REALM 00",
    depthLabel: "DEPTH 00m // SANCTUARY",
    depthMeters: "00m",
    compassTitle: "SANCTUARY",
    eyebrow: "FULLSTACK SOFTWARE ENGINEER",
    title: "CODE IS ARCHITECTURE. I BRING SYSTEMS TO LIFE.",
    company: "Muhammad Fajar Alhanief, S.Kom",
    role: "Fullstack Software Engineer — Enterprise Billing, Logistics & API Architecture",
    period: "4+ Years Professional Experience · Indonesia",
    artwork: "/art/realm0-architect-vista.png",
    artworkAlt:
      "Living concept art of a grand digital architect's sanctuary overlooking painted white clouds",
    accentHex: "#E02B20",
    accentName: "crimson",
    overview: PROFILE.summary,
    highlights: [
      "4+ years engineering production enterprise billing, maritime shipping, HRIS, CMS, and FMCG distribution systems.",
      "Deep command of React.js, TypeScript, Node.js, NestJS, PHP, .NET/C#, SQL/MySQL, REST APIs, and GraphQL.",
      "Focused on complex business-rule precision, multi-entity database optimization, and long-term maintainability.",
    ],
    stack: ["React.js", "TypeScript", "Node.js", "NestJS", "PHP", ".NET", "SQL", "GraphQL"],
    pins: [],
  },
  {
    index: 1,
    id: "realm-01",
    code: "REALM 01",
    depthLabel: "DEPTH 1,200m // MARITIME STRAIT",
    depthMeters: "1,200m",
    compassTitle: "MARITIME STRAIT",
    eyebrow: "OCT 2024 – PRESENT · SAMUDERA INDONESIA GROUP",
    title: "INTERNATIONAL SHIPPING BILLING & CONTAINER LIFECYCLE ENGINE",
    company: "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
    role: "Application Engineering Specialist",
    period: "Oct 2024 – Present",
    artwork: "/art/realm1-samudera-harbor.png",
    artworkAlt:
      "Painterly Guild Wars 2 style concept art of a colossal international container vessel and harbor gantry cranes",
    accentHex: "#0D9488",
    accentName: "teal",
    overview:
      "Enterprise-scale billing and logistics applications supporting international shipping operations, governing container lifecycle tracking and Bill of Lading (BL) workflows.",
    highlights: [
      "Built and enhanced end-to-end billing workflows covering charge calculations, invoicing, payment processing, credit notes, and tax validations.",
      "Engineered detention and storage charge calculations based on freetime, usage duration, live container status, and payment history.",
      "Managed container-level data and dynamic billing periods while optimizing complex multi-entity SQL queries across BL, containers, tariffs, schedules, and taxes.",
      "Integrated external financial platforms via REST APIs and CSV-based data exchange, generated dynamic invoices via JasperReports, refactored legacy PHP/MySQL into modular structures, and contributed to modern API-driven React & Node.js applications.",
    ],
    stack: [
      "React",
      "Node.js",
      "PHP",
      "MySQL",
      "SQL",
      "JavaScript",
      "jQuery",
      "REST API",
      "JasperReports",
    ],
    simulatorType: "detention",
    pins: [
      {
        id: "samudera-bl",
        label: "End-to-End Billing & BL Engine",
        category: "WORKFLOW CORE",
        detail:
          "Governs Bill of Lading workflows across charge calculation, invoicing, payment reconciliation, credit notes, and tax validation rules.",
        xPercent: 22,
        yPercent: 36,
        accent: "crimson",
      },
      {
        id: "samudera-detention",
        label: "Detention & Freetime Logic",
        category: "BUSINESS RULES",
        detail:
          "Computes container detention and storage charges dynamically from freetime windows, usage duration, live container status, and payment history.",
        xPercent: 48,
        yPercent: 52,
        accent: "teal",
      },
      {
        id: "samudera-sql",
        label: "Multi-Entity SQL Optimizer",
        category: "DATABASE PERFORMANCE",
        detail:
          "Refactored and tuned complex relational queries joining Bills of Lading, container registries, tiered tariffs, vessel schedules, and tax tables.",
        xPercent: 64,
        yPercent: 74,
        accent: "gold",
      },
      {
        id: "samudera-jasper",
        label: "REST / CSV & JasperReports",
        category: "EXTERNAL INTEGRATION",
        detail:
          "Exchanges financial settlements with external platforms via REST APIs and CSV pipelines while generating dynamic multi-currency invoices via JasperReports.",
        xPercent: 78,
        yPercent: 34,
        accent: "cobalt",
      },
    ],
  },
  {
    index: 2,
    id: "realm-02",
    code: "REALM 02",
    depthLabel: "DEPTH 2,400m // MODULAR CITADEL",
    depthMeters: "2,400m",
    compassTitle: "MODULAR CITADEL",
    eyebrow: "JAN 2022 – OCT 2024 · PT SHAPE UP INDONESIA",
    title: "SCALABLE BUSINESS ECOSYSTEM: HRIS, CMS & CORPORATE PLATFORMS",
    company: "PT Shape Up Indonesia",
    role: "Software Engineer",
    period: "Jan 2022 – Oct 2024",
    artwork: "/art/realm2-shapeup-citadel.png",
    artworkAlt:
      "Painterly emerald, warm-ochre, and crimson concept art of interconnected modular architectural citadels linked by luminous bridges",
    accentHex: "#059669",
    accentName: "emerald",
    overview:
      "Production-ready fullstack business operations platforms built with type-safe React/TypeScript components and structured NestJS backend architecture.",
    highlights: [
      "Developed and maintained fullstack web applications including HRIS (Human Resource Information System), CMS (Content Management System), and company profile platforms.",
      "Designed and implemented RESTful and GraphQL APIs enabling reliable data communication across system layers.",
      "Applied reusable components, software design patterns, peer code reviews, and Git-based workflows to maximize maintainability and team velocity.",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "NestJS",
      "GraphQL",
      "REST API",
      "JavaScript",
      "Git",
    ],
    simulatorType: "gateway",
    pins: [
      {
        id: "shapeup-hris",
        label: "HRIS Operations Platform",
        category: "ENTERPRISE APP",
        detail:
          "Built modular human resource workflows with strict TypeScript contracts, predictable state flows, and reusable React UI architecture.",
        xPercent: 27,
        yPercent: 48,
        accent: "emerald",
      },
      {
        id: "shapeup-graphql",
        label: "GraphQL & REST API Layer",
        category: "API GATEWAY",
        detail:
          "Designed and shipped structured GraphQL schemas alongside RESTful endpoints connecting frontend clients cleanly to NestJS services.",
        xPercent: 50,
        yPercent: 41,
        accent: "gold",
      },
      {
        id: "shapeup-cms",
        label: "CMS & Corporate Portals",
        category: "WEB PLATFORMS",
        detail:
          "Engineered maintainable content management dashboards and public corporate web platforms designed for fast editorial iteration.",
        xPercent: 74,
        yPercent: 49,
        accent: "crimson",
      },
      {
        id: "shapeup-patterns",
        label: "Design Patterns & Reviews",
        category: "CODE CRAFT",
        detail:
          "Elevated codebase quality through reusable component libraries, NestJS dependency injection patterns, Git workflows, and peer reviews.",
        xPercent: 50,
        yPercent: 64,
        accent: "teal",
      },
    ],
  },
  {
    index: 3,
    id: "realm-03",
    code: "REALM 03",
    depthLabel: "DEPTH 3,600m // ARCHIPELAGO ARTERIES",
    depthMeters: "3,600m",
    compassTitle: "ARCHIPELAGO ARTERIES",
    eyebrow: "JUN 2021 – AUG 2021 · PT BOSNET DISTRIBUTION INDONESIA",
    title: "BOSNET ENTERPRISE FMCG DISTRIBUTION CORE",
    company: "PT Bosnet Distribution Indonesia",
    role: "Software Developer",
    period: "Jun 2021 – Aug 2021",
    artwork: "/art/bosnet-fmcg-ecosystem.jpg",
    artworkAlt:
      "Sumi-e ink and watercolor concept art of an FMCG distribution ecosystem connecting a principal plant, command tower mega-WMS, regional fleet depot, and retail cluster via crimson, cobalt, and amber-gold highway arteries",
    accentHex: "#1D4ED8",
    accentName: "cobalt",
    overview:
      "Core enterprise distribution system used by FMCG principals to manage end-to-end Order-to-Cash and Procure-to-Pay cycles.",
    highlights: [
      "Developed, tested, and maintained enterprise software modules using .NET and C#.",
      "Supported API validation, testing, and documentation using Postman.",
      "Improved codebase performance, stability, and maintainability through refactoring, Git workflows, and code reviews.",
    ],
    stack: [".NET", "C#", "SQL", "REST API", "Postman", "Git"],
    simulatorType: "supply-chain",
    pins: [
      {
        id: "bosnet-p2p",
        label: "Procure-to-Pay Cycle",
        category: "SUPPLY CHAIN",
        detail:
          "Enterprise procurement and inventory replenishment modules powering regional FMCG principal distribution depots.",
        xPercent: 32,
        yPercent: 27,
        accent: "crimson",
      },
      {
        id: "bosnet-dotnet",
        label: ".NET & C# Core Modules",
        category: "BACKEND CORE",
        detail:
          "Engineered, refactored, and stabilized mission-critical C# / .NET business modules backed by relational SQL storage.",
        xPercent: 68,
        yPercent: 27,
        accent: "cobalt",
      },
      {
        id: "bosnet-postman",
        label: "Postman API Validation",
        category: "QUALITY ASSURANCE",
        detail:
          "Supported thorough REST endpoint verification, regression collections, and technical API documentation via Postman.",
        xPercent: 26,
        yPercent: 58,
        accent: "gold",
      },
      {
        id: "bosnet-o2c",
        label: "Order-to-Cash Fulfillment",
        category: "DISTRIBUTION ENGINE",
        detail:
          "Maintained high-reliability order execution, dispatch, and settlement workflows across archipelago distribution networks.",
        xPercent: 73,
        yPercent: 66,
        accent: "teal",
      },
    ],
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    index: "01",
    title: "Domain-Accurate Business Logic",
    subtitle: "ZERO AMBIGUITY UNDER COMPLEX RULES",
    description:
      "From maritime container detention tariffs and freetime windows to tax validations, credit notes, and Order-to-Cash cycles, software must encode real-world operational rules cleanly without brittle workarounds.",
    anchorDomain: "Billing · Maritime Logistics · Enterprise Finance",
  },
  {
    index: "02",
    title: "Modular, Maintainable Systems",
    subtitle: "BUILT FOR TEAMS TO EVOLVE WITH CONFIDENCE",
    description:
      "Whether refactoring legacy PHP/MySQL platforms into clean modules or architecting React, TypeScript, and NestJS applications from scratch, disciplined design patterns and peer code reviews keep velocity high long after launch.",
    anchorDomain: "React · TypeScript · NestJS · Legacy Modernization",
  },
  {
    index: "03",
    title: "High-Integrity Data & APIs",
    subtitle: "FAST QUERIES & RELIABLE SYSTEM BOUNDARIES",
    description:
      "Complex enterprise ecosystems depend on tuned multi-entity SQL queries, predictable REST and GraphQL contracts, verified Postman collections, and dependable external integrations across financial and reporting pipelines.",
    anchorDomain: "SQL Optimization · REST · GraphQL · JasperReports",
  },
];

export const ARSENAL_CATEGORIES: ArsenalCategory[] = [
  "All",
  "Frontend",
  "Backend",
  "API & Integration",
  "Database",
  "Tools & Reporting",
  "Other",
];

export const TECHNICAL_ARSENAL: ArsenalSkill[] = [
  {
    name: "React.js",
    category: "Frontend",
    focus: "Reusable enterprise UI architecture, HRIS, CMS, and modern API-driven shipping dashboards.",
    organizations: [
      "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
      "PT Shape Up Indonesia",
    ],
    accent: "teal",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    focus: "Type-safe fullstack domain contracts across React components, GraphQL clients, and NestJS modules.",
    organizations: ["PT Shape Up Indonesia"],
    accent: "cobalt",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    focus: "Interactive browser workflows, billing form validations, and dynamic enterprise frontends.",
    organizations: [
      "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
      "PT Shape Up Indonesia",
    ],
    accent: "gold",
  },
  {
    name: "jQuery",
    category: "Frontend",
    focus: "Maintaining and modernizing interactive legacy shipping billing modules and dynamic table controls.",
    organizations: ["PT Praweda Sarana Informatika (Samudera Indonesia Group)"],
    accent: "crimson",
  },
  {
    name: "Node.js",
    category: "Backend",
    focus: "Modern API-driven backend services supporting shipping operations and modular web platforms.",
    organizations: [
      "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
      "PT Shape Up Indonesia",
    ],
    accent: "emerald",
  },
  {
    name: "NestJS",
    category: "Backend",
    focus: "Structured, modular backend services applying dependency injection, REST, and GraphQL architecture.",
    organizations: ["PT Shape Up Indonesia"],
    accent: "crimson",
  },
  {
    name: "PHP",
    category: "Backend",
    focus: "Core maritime billing engine enhancement and modular refactoring of legacy shipping systems.",
    organizations: ["PT Praweda Sarana Informatika (Samudera Indonesia Group)"],
    accent: "teal",
  },
  {
    name: ".NET",
    category: "Backend",
    focus: "Enterprise FMCG distribution modules and sustainable internal web/API development.",
    organizations: ["PT Bosnet Distribution Indonesia", "PT Biofarma"],
    accent: "cobalt",
  },
  {
    name: "C#",
    category: "Backend",
    focus: "Order-to-Cash and Procure-to-Pay core module development, testing, and stability refactoring.",
    organizations: ["PT Bosnet Distribution Indonesia", "PT Biofarma"],
    accent: "cobalt",
  },
  {
    name: "REST API",
    category: "API & Integration",
    focus: "External financial platform integration, cross-layer service APIs, and documented endpoint contracts.",
    organizations: [
      "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
      "PT Shape Up Indonesia",
      "PT Bosnet Distribution Indonesia",
      "PT Biofarma",
    ],
    accent: "crimson",
  },
  {
    name: "GraphQL",
    category: "API & Integration",
    focus: "Flexible schema design and query orchestration across HRIS, CMS, and corporate web layers.",
    organizations: ["PT Shape Up Indonesia"],
    accent: "emerald",
  },
  {
    name: "SQL",
    category: "Database",
    focus: "Complex multi-entity query optimization across Bills of Lading, containers, tariffs, schedules, and taxes.",
    organizations: [
      "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
      "PT Bosnet Distribution Indonesia",
    ],
    accent: "gold",
  },
  {
    name: "MySQL",
    category: "Database",
    focus: "Relational schema management, billing period data integrity, and legacy query performance tuning.",
    organizations: ["PT Praweda Sarana Informatika (Samudera Indonesia Group)"],
    accent: "teal",
  },
  {
    name: "Git",
    category: "Tools & Reporting",
    focus: "Branching strategies, peer code reviews, and collaborative team release discipline.",
    organizations: [
      "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
      "PT Shape Up Indonesia",
      "PT Bosnet Distribution Indonesia",
    ],
    accent: "crimson",
  },
  {
    name: "Postman",
    category: "Tools & Reporting",
    focus: "API validation, automated testing suites, and structured endpoint documentation.",
    organizations: [
      "PT Bosnet Distribution Indonesia",
      "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
    ],
    accent: "gold",
  },
  {
    name: "JasperReports",
    category: "Tools & Reporting",
    focus: "Dynamic enterprise invoice and shipping billing document generation with tax compliance.",
    organizations: ["PT Praweda Sarana Informatika (Samudera Indonesia Group)"],
    accent: "teal",
  },
  {
    name: "Python",
    category: "Other",
    focus: "Data scripting, algorithmic foundations, and backend problem-solving versatility.",
    organizations: ["Telkom University (Bachelor of Informatics)"],
    accent: "emerald",
  },
];

export const CAREER_TIMELINE: TimelineMilestone[] = [
  {
    id: "praweda-samudera",
    period: "Oct 2024 – Present",
    role: "Application Engineering Specialist",
    organization: "PT Praweda Sarana Informatika (Samudera Indonesia Group)",
    type: "engineering",
    badge: "CURRENT ROLE",
    summary:
      "Engineering enterprise-scale international shipping billing, container lifecycle, and Bill of Lading systems across legacy PHP/MySQL modernization and modern React/Node.js applications.",
    highlights: [
      "Built and enhanced end-to-end billing workflows: charge calculation, invoicing, payment processing, credit notes, and tax validation.",
      "Engineered detention & storage calculations governed by freetime windows, usage duration, live container status, and payment history.",
      "Optimized multi-entity SQL queries across BL, containers, tariffs, schedules, and taxes; integrated external finance platforms via REST APIs, CSV exchange, and JasperReports.",
    ],
    stack: ["React", "Node.js", "PHP", "MySQL", "SQL", "JavaScript", "jQuery", "REST API", "JasperReports"],
  },
  {
    id: "shape-up",
    period: "Jan 2022 – Oct 2024",
    role: "Software Engineer",
    organization: "PT Shape Up Indonesia",
    type: "engineering",
    summary:
      "Architected and maintained production business platforms including HRIS, CMS, and corporate web ecosystems using React.js, TypeScript, and NestJS.",
    highlights: [
      "Designed and implemented RESTful and GraphQL APIs connecting frontend applications reliably to backend domain layers.",
      "Applied reusable component architecture, software design patterns, peer code reviews, and Git workflows for long-term team maintainability.",
    ],
    stack: ["React.js", "TypeScript", "NestJS", "GraphQL", "REST API", "JavaScript", "Git"],
  },
  {
    id: "bosnet",
    period: "Jun 2021 – Aug 2021",
    role: "Software Developer",
    organization: "PT Bosnet Distribution Indonesia",
    type: "engineering",
    summary:
      "Contributed to the BOSNET enterprise FMCG distribution platform supporting Order-to-Cash and Procure-to-Pay business cycles.",
    highlights: [
      "Developed, tested, and maintained core enterprise modules in .NET and C# backed by SQL.",
      "Supported API validation, testing, and documentation with Postman while improving stability through refactoring and peer reviews.",
    ],
    stack: [".NET", "C#", "SQL", "REST API", "Postman", "Git"],
  },
  {
    id: "biofarma",
    period: "Jun 2019 – Aug 2019",
    role: "Fullstack Developer Intern",
    organization: "PT Biofarma",
    type: "internship",
    badge: "INTERNSHIP",
    summary:
      "Developed sustainable .NET code and APIs, documented technical requirements, and proposed practical software improvements in an enterprise pharmaceutical environment.",
    highlights: [
      "Built maintainable .NET application components and internal APIs aligned with engineering standards.",
      "Authored clear technical requirement documentation and collaborated on actionable system improvement proposals.",
    ],
    stack: [".NET", "C#", "REST API", "Technical Documentation"],
  },
  {
    id: "telkom-university",
    period: "Aug 2016 – Sep 2020",
    role: "Bachelor of Informatics (S.Kom)",
    organization: "Telkom University",
    type: "education",
    badge: "GPA: 3.49 / 4.00",
    summary:
      "Completed undergraduate studies in Informatics with strong foundations in software engineering, database systems, algorithms, and distributed web applications.",
    highlights: [
      "Graduated with Bachelor of Informatics (S.Kom) — GPA: 3.49 / 4.00.",
      "Built core foundations across algorithms, relational databases, software architecture, and Python/web engineering.",
    ],
    stack: ["Software Engineering", "Databases", "Algorithms", "Python"],
  },
];
