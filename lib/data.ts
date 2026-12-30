/**
 * Single source of truth for every piece of copy on the site.
 * Editing content should never require touching a component.
 */

export const profile = {
  name: "Dandy Darmawan Al Yahmin",
  role: "Software Engineer",
  tagline: "Building Robust Backend Systems & Full-Stack Solutions",
  bio: "I design and ship production systems where correctness is non-negotiable — multi-tenant HRIS engines with automated payroll and tax computation, complex financial integrations secured end to end, and academic tracking platforms that run an entire university faculty's lifecycle.",
  email: "dandydarmawanalyahmin@gmail.com",
  linkedin: "https://www.linkedin.com/in/dandydarmawanalyahmin/",
  location: "Jakarta, Indonesia",
  /** Lives in `public/`; replace the file to update the CV. */
  cv: "/CV-Dandy_Darmawan_Al_Yahmin.pdf",
} as const;

/** Opens a new Gmail message addressed to the profile email. */
export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

export const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#project" },
] as const;

export const stats = [
  { value: "3.91", label: "GPA — Informatics Engineering" },
  { value: "8+", label: "Production systems shipped" },
] as const;

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    description: "What the services, interfaces and scripts are written in.",
    items: [
      "PHP",
      "JavaScript",
      "TypeScript",
      "Python",
      "Go",
      "C",
      "C++",
      "SQL",
      "HTML",
    ],
  },
  {
    title: "Frameworks & Libraries",
    description: "Day-to-day tools for building services and interfaces.",
    items: [
      "Laravel",
      "ReactJS",
      "NextJS",
      "Express",
      "ASP.NET Core",
      "Astro",
      "Tailwind CSS",
      "Three.js",
      "Dapper ORM",
    ],
  },
  {
    title: "Databases & System Design",
    description: "Data modelling, persistence and API contracts.",
    items: [
      "MySQL",
      "PostgreSQL",
      "Oracle Database",
      "REST API",
      "ERD",
      "Algorithms",
      "Flowchart",
    ],
  },
  {
    title: "Tools & Platforms",
    description: "Collaboration workflow, testing and infrastructure.",
    items: ["Git", "Bitbucket", "Postman API", "JetBrains DataGrip", "Linux", "Cloudflare"],
  },
  {
    title: "Data & SEO",
    description: "Turning data into decisions and content into search visibility.",
    items: [
      "Data Analytics",
      "Tableau",
      "Microsoft Excel",
      "On-Page SEO",
      "Keyword Research",
      "Copywriting",
    ],
  },
];

export const education = {
  degree: "Sarjana Komputer (S.Kom), Teknik Informatika",
  concentration: "Artificial Intelligence",
  institution: "Universitas Budi Luhur",
  period: "September 2023 — February 2027",
  gpa: "3.91 / 4.00",
  previous: {
    institution: "SMK Telkom Jakarta",
    major: "Software Engineering",
    period: "July 2020 — July 2023",
  },
} as const;

export type Experience = {
  company: string;
  role: string;
  employment: string;
  period: string;
  current: boolean;
  summary: string;
  highlights: { title: string; body: string }[];
  images?: ProjectImage[];
};

export const experiences: Experience[] = [
  {
    company: "Gama Integrasi",
    role: "Software Engineer",
    employment: "Contract",
    period: "April 2026 — December 2026",
    current: false,
    summary:
      "Backend Developer for a robust, multi-tenant HRIS (Human Resource Information System) serving multiple client organisations from a single engine.",
    highlights: [
      {
        title: "Architecture & core systems",
        body: "Implemented a strict Layered Architecture in Laravel — Controller, Service, Repository and Resource — keeping business rules isolated, testable and safely reusable across tenants.",
      },
      {
        title: "Identity, attendance & scheduling",
        body: "Built encrypted identity storage for sensitive employee data, plus geofencing-validated attendance with full shift scheduling and a dedicated overtime engine.",
      },
      {
        title: "Automated payroll & tax",
        body: "Engineered comprehensive automated payroll covering basic salary, allowances, BPJS, kasbon deductions and complex PPh 21 handling through both TER and annual calculation methods.",
      },
      {
        title: "Workflow automation",
        body: "Automated quota deduction for leave and reimbursement requests, and dynamic client invoicing generated directly from finalised payroll data.",
      },
    ],
    images: [
      {
        src: "/experience-hris.webp",
        alt: "Sign-in page of the HRIS with employee number and password fields beside the headline Empower Your HR",
        width: 2559,
        height: 1342,
        caption: "HRIS — employee sign-in page",
      },
    ],
  },
  {
    company: "Budi Luhur University",
    role: "Software Engineer",
    employment: "Contract",
    period: "February 2024 — February 2027",
    current: true,
    summary:
      "Full-stack and backend engineer across five institutional platforms used daily by directorates, faculty secretariats and finance units.",
    highlights: [
      {
        title: "IT Directorate Monitoring & Ticketing",
        body: "Full-stack developer for a centralised ticket lifecycle tracker: intake, screening, scoping, multi-PIC assignment, progress review and final unit validation.",
      },
      {
        title: "Doctoral Secretariat System (S3)",
        body: "Full-stack developer managing the entire S3 academic cycle — student onboarding, active databases, curriculum control, scheduling, grading and advanced filtering tools.",
      },
      {
        title: "Institutional Partnership System",
        body: "Built document tracking for inter-institutional agreements, monitoring contract durations with automated renewal alerts ahead of expiry.",
      },
      {
        title: "Financial System",
        body: "Backend developer for university employee honorarium management, integrating workload tracking, multi-stage validation, approval gates and transparent reporting.",
      },
      {
        title: "Event System",
        body: "Backend infrastructure for scheduling unit activities, seminar and workshop ticketing, registration workflows and an admin management cockpit.",
      },
    ],
    images: [
      {
        src: "/experience-ubl-monitoring.webp",
        alt: "Sign-in page of the IT Directorate monitoring system with a link to the ticket monitoring board",
        width: 2559,
        height: 1344,
        caption: "IT Directorate Monitoring & Ticketing",
      },
      {
        src: "/experience-ubl-doctoral.webp",
        alt: "Sign-in page of the Doctoral Secretariat website",
        width: 1600,
        height: 792,
        caption: "Doctoral Secretariat System (S3)",
      },
      {
        src: "/experience-ubl-partnership.webp",
        alt: "Sign-in page of SIKERMA, the Budi Luhur partnership system",
        width: 1600,
        height: 792,
        caption: "Institutional Partnership System",
      },
      {
        src: "/experience-ubl-finance.webp",
        alt: "Sign-in page of the university finance website",
        width: 1600,
        height: 756,
        caption: "Financial System — finance unit",
      },
      {
        src: "/experience-ubl-budget.webp",
        alt: "Sign-in page of the university budget website",
        width: 1600,
        height: 756,
        caption: "Financial System — budgeting",
      },
      {
        src: "/experience-ubl-event.webp",
        alt: "Sign-in page of the university event website",
        width: 1600,
        height: 792,
        caption: "Event System",
      },
    ],
  },
  {
    company: "PT. SARI Teknologi",
    role: "Search Engine Optimizer",
    employment: "Internship",
    period: "February 2022 — July 2022",
    current: false,
    summary:
      "Content and search performance for the company's owned publishing channels.",
    highlights: [
      {
        title: "SEO content production",
        body: "Wrote original articles covering company information with internal and external backlinks to the main website, meeting SEO standards.",
      },
      {
        title: "Brand & website optimisation",
        body: "Worked with Tokoh Digital Marketing Indonesia to advertise the brand and optimise the company website to appear on the first page of search results.",
      },
      {
        title: "Consistent publishing",
        body: "Published 3 to 5 articles per day across the company's Blogger and WordPress channels.",
      },
    ],
  },
];

export const featuredProject = {
  title: "Restoran Nasi Liwet Keprabon Bu Darmi",
  client: "CV. Yasa Piranti Dalem",
  date: "November 2025 — February 2026",
  subtitle: "Sales Recording & Forecasting System",
  intro:
    "A complete financial backbone for a multi-branch restaurant group — secured transport, forecast-aware analytics and reporting built for real accounting scrutiny.",
  pillars: [
    {
      icon: "shield",
      title: "Security",
      body: "High-level Web API security protocols built on HMAC-SHA256 signing, guaranteeing absolute financial data integrity and authenticated request verification on every call.",
    },
    {
      icon: "trending",
      title: "Smart Analytics",
      body: "A smart data analysis module using the Simple Exponential Smoothing (SES) method to forecast future sales patterns from historical transaction data.",
    },
    {
      icon: "layers",
      title: "Operations & Reporting",
      body: "Multi-branch master data management with dynamic sales reporting filtered by date range and branch, plus Excel export for audit and financial documentation.",
    },
    {
      icon: "check",
      title: "Frontend to Testing",
      body: "Responsible for frontend development through functional Black-box testing, confirming the system was stable before rollout.",
    },
  ],
  stack: [
    "Laravel",
    "ReactJS",
    "MySQL",
    "HMAC-SHA256",
    "REST Web API",
    "SES Forecasting",
    "Excel Export",
  ],
} as const;

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type Project = {
  title: string;
  context: string;
  date: string;
  intro: string;
  highlights: { title: string; body: string }[];
  stack: string[];
  images: ProjectImage[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    title: "Web-Based ERP & Company Profile",
    context: "PT Mandiri Buana Sertifikasi",
    date: "August 2026 — October 2026",
    intro:
      "An internal ERP and the official company website for a technical inspection body serving the oil, gas and industrial sectors, designed and built independently.",
    highlights: [
      {
        title: "Architecture & access control",
        body: "A .NET 10 REST API separated from a React frontend, with cookie-based JWT authentication, token revocation and role-based access control.",
      },
      {
        title: "Finance & operations",
        body: "Inspection jobs and assignments, invoicing and payments, and vouchers with multi-level approval and automatic document numbering.",
      },
      {
        title: "HR & payroll",
        body: "Employee data, attendance and holidays feeding payroll runs with JKK/BPJS rates, PPh 21 calculation and Year-to-Date opening balances.",
      },
      {
        title: "End-to-end delivery",
        body: "From PostgreSQL schema design with Dapper, FluentValidation and OpenAPI documentation to production deployment on Windows Server (IIS).",
      },
    ],
    stack: ["ASP.NET Core", "ReactJS", "TypeScript", "Vite", "PostgreSQL", "Dapper ORM"],
    images: [
      {
        src: "/project-mbs-website.webp",
        alt: "PT Mandiri Buana Sertifikasi website homepage with the headline Menjamin Kualitas, Keselamatan, dan Kepatuhan beside a refinery photo",
        width: 2535,
        height: 1342,
        caption: "Company website — bilingual public profile for the inspection and certification services.",
      },
      {
        src: "/project-mbs-erp.webp",
        alt: "Sign-in page of the internal ERP with the Mandiri Buana Sertifikasi logo and username and password fields",
        width: 2559,
        height: 1341,
        caption: "Internal ERP — sign-in page, the entry point to role-based access.",
      },
    ],
    link: { label: "Visit website", href: "https://mbsertifikasi.co.id/" },
  },
  {
    title: "COMPASS: Game-Based Computer Learning",
    context: "Collaborative project",
    date: "May 2026 — July 2026",
    intro:
      "Computer Procedural Assessment and Skill Simulator — a web platform that turns computer science material into a game of virtual museums, artefacts, quizzes and puzzles.",
    highlights: [
      {
        title: "Game & learning",
        body: "Players explore a museum maze through five generations of computers, inspect 3D models such as ENIAC and the IBM System/360 in the browser, then complete a timeline puzzle.",
      },
      {
        title: "Backend & data",
        body: "A layered REST API (Route, Service, Repository) with Zod validation and Drizzle ORM on Turso, storing each student's progress, inventory and attempts.",
      },
      {
        title: "Authentication & security",
        body: "Email and Google OAuth 2.0 login, httpOnly cookie sessions with hashed tokens, rate limiting and time-limited signed URLs for 3D assets on Cloudflare R2.",
      },
      {
        title: "Controls & languages",
        body: "Keyboard and touch controls, with the interface available in Indonesian and English.",
      },
    ],
    stack: ["NextJS", "ReactJS", "TypeScript", "Three.js", "Drizzle ORM", "Turso (SQLite)", "Cloudflare R2"],
    images: [
      {
        src: "/project-compass.webp",
        alt: "COMPASS title screen set in an illustrated classroom, with Play, Register and Language buttons",
        width: 2559,
        height: 1342,
        caption: "Title screen — play, register or switch between Indonesian and English.",
      },
      {
        src: "/project-compass-courses.webp",
        alt: "COMPASS course selection with Computer History open and three further courses marked coming soon",
        width: 2529,
        height: 1344,
        caption: "Course selection — Computer History is playable, with more courses on the way.",
      },
      {
        src: "/project-compass-roadmap.webp",
        alt: "Computer History roadmap: seven numbered levels on a path through an illustrated computer museum, with level one active",
        width: 2554,
        height: 1342,
        caption: "Level roadmap — a path through the computer museum, one level at a time.",
      },
      {
        src: "/project-compass-profile.webp",
        alt: "COMPASS player profile card with account details, an edit button, a language switch and sign out",
        width: 2559,
        height: 1341,
        caption: "Player profile — account details, language switch and Google-managed sign-in.",
      },
    ],
    link: { label: "Visit website", href: "https://playcompass.my.id/" },
  },
];
