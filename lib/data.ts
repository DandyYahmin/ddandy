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
} as const;

export const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Project", href: "#project" },
  { label: "Certifications", href: "#certifications" },
] as const;

export const stats = [
  { value: "3.91", label: "GPA — Informatics Engineering" },
  { value: "8+", label: "Production systems shipped" },
  { value: "2", label: "Professional certifications" },
] as const;

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Frameworks",
    description: "Day-to-day tools for building services and interfaces.",
    items: [
      "PHP",
      "JavaScript",
      "TypeScript",
      "ReactJS",
      "NextJS",
      "Express",
      "Laravel",
    ],
  },
  {
    title: "Databases & Tooling",
    description: "Data modelling, persistence and collaboration workflow.",
    items: ["MySQL", "Oracle Database", "Git"],
  },
];

export const education = {
  degree: "Sarjana Komputer (S.Kom), Teknik Informatika",
  concentration: "Artificial Intelligence",
  institution: "Universitas Budi Luhur",
  gpa: "3.91 / 4.00",
} as const;

export type Experience = {
  company: string;
  role: string;
  employment: string;
  period: string;
  current: boolean;
  summary: string;
  highlights: { title: string; body: string }[];
};

export const experiences: Experience[] = [
  {
    company: "Gama Integrasi",
    role: "Software Engineer",
    employment: "Contract",
    period: "April 2026 — Present",
    current: true,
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
  },
  {
    company: "Budi Luhur University",
    role: "Software Engineer",
    employment: "Contract",
    period: "February 2024 — Present",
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
        title: "Data-driven content & keyword strategy",
        body: "Created SEO articles on Blogger and WordPress, refining keyword strategies to grow organic search traffic measurably.",
      },
    ],
  },
];

export const featuredProject = {
  title: "Restoran Nasi Liwet Keprabon Bu Darmi",
  client: "CV. Yasa Piranti Dalem",
  date: "September 2025",
  subtitle: "End-to-End Financial Information Web API System",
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
      body: "Multi-branch data master management with flexible multi-filter sales reporting across date ranges, branches and payment methods, plus Excel export.",
    },
    {
      icon: "check",
      title: "Full SDLC Ownership",
      body: "Managed the lifecycle end to end — from ERD and schema design through implementation to rigid Black-box testing before handover.",
    },
  ],
  stack: ["HMAC-SHA256", "REST Web API", "SES Forecasting", "MySQL", "Excel Export"],
} as const;

export const certifications = [
  {
    title: "Qualification II — Software Engineering",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    meta: "National competency certification",
  },
  {
    title: "Test of English for International Communication (TOEIC)",
    issuer: "International Test Center",
    meta: "Score: 605",
  },
] as const;
