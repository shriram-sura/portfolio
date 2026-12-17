export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface FlagshipProject {
  slug: "yield" | "retainiq" | "smart-canteen";
  index: string;
  title: string;
  subtitle: string;
  category: string;
  accentNote: string;
  tagline: string;
  problemShort: string;
  solutionShort: string;
  summary: string;
  githubUrl: string;
  docsUrl?: string;
  stack: string[];
  featured: boolean;
  metrics: ProjectMetric[];
  qualification: string;
  highlights: string[];
  collaboration?: string;
}

export interface SecondaryProject {
  title: string;
  repoName: string;
  subtitle: string;
  category: string;
  githubUrl: string;
  stack: string[];
  description: string;
  note: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  duration: string;
  status: "ongoing" | "completed";
  statusLabel: string;
  summary: string;
  responsibilities: string[];
}

export interface SkillCategory {
  title: string;
  iconKey:
    | "code"
    | "layout"
    | "server"
    | "database"
    | "cpu"
    | "wrench"
    | "book"
    | "compass";
  mode: "established" | "exploring";
  items: string[];
}

export interface AchievementItem {
  title: string;
  badge: string;
  year: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  note?: string;
}

const RAW_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const SITE_URL = RAW_SITE_URL || "http://localhost:3000";
export const HAS_CONFIRMED_PRODUCTION_URL = Boolean(RAW_SITE_URL);
export const IS_PREVIEW_DEPLOYMENT =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false";

export const PROFILE = {
  name: "Shriram Sura",
  monogram: "SS",
  headlineRole: "Aspiring Software Engineer | AI & Full-Stack Development",
  heroHeadline: "I build software. I make it intelligent.",
  heroSupporting:
    "B.Tech Information Technology student at CBIT focused on AI systems, scalable backends, and reliable full-stack products.",
  statusSummary: "B.Tech IT '28 · CBIT, Hyderabad",
  portraitSubtitle: "Aspiring Software Engineer · CBIT '28",
  location: "Hyderabad, India",
  email: "shriramsura@gmail.com",
  github: "https://github.com/shriram-sura",
  githubUsername: "shriram-sura",
  linkedin: "https://www.linkedin.com/in/shriram-sura-a93453271/",
  resumePath: "/Shriram_Sura_Resume.pdf",
  resumeFilename: "Shriram_Sura_Resume.pdf",
  portraitPath: "/images/shriram-portrait.jpg",
  contactHeadline: "Have an interesting problem to solve? Let's connect.",
  contactDescription:
    "I'm interested in connecting with people working on AI, software engineering and meaningful technology products.",
  education: {
    institution: "Chaitanya Bharathi Institute of Technology (CBIT)",
    shortInstitution: "CBIT, Hyderabad",
    degree: "Bachelor of Technology — Information Technology",
    duration: "2024–2028",
    graduationYear: "Expected 2028",
    cgpa: "8.2 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
      "Machine Learning",
      "Web Technologies",
      "Digital Logic",
    ],
  },
  about: {
    paragraphs: [
      "I'm Shriram, a third-year Information Technology student at Chaitanya Bharathi Institute of Technology, Hyderabad.",
      "I enjoy building software that combines intelligence, thoughtful design and practical engineering. My interests span AI-powered applications, machine learning, backend development and full-stack product development.",
      "Through software projects, hackathons and hands-on engineering work, I'm developing the skills to turn ideas into reliable and useful products.",
      "I believe good engineering is not just about writing code. It's about understanding the problem, making thoughtful technical decisions and delivering solutions that work.",
    ],
    quickFacts: [
      { label: "Degree", value: "B.Tech Information Technology" },
      { label: "University", value: "CBIT · Class of 2028" },
      { label: "CGPA", value: "8.2 / 10" },
      { label: "Location", value: "Hyderabad, India" },
      { label: "Focus", value: "AI & Full-Stack Development" },
    ],
  },
} as const;

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "yield",
    index: "01",
    title: "Yield",
    subtitle: "Cost-aware LLM Routing & Optimization",
    category: "AI Engineering / Full-Stack",
    accentNote: "Predictive routing · Atomic spend accounting",
    tagline:
      "Routes prompts across four language models using calibrated success, cost and latency predictors—with hard limits and intelligent abstention.",
    problemShort:
      "Always defaulting to the largest language model inflates cost when smaller candidates solve tasks reliably within latency and spend budgets.",
    solutionShort:
      "Evaluates four candidate models per prompt, enforces hard budget/latency/quality constraints, reserves spend atomically, and abstains safely when no candidate qualifies.",
    summary:
      "Yield compares four candidate language models per request using calibrated pass probabilities, cost and latency estimates, recommends eligible models under user-defined limits, and abstains when constraints are not met.",
    githubUrl: "https://github.com/shriram-sura/yield",
    docsUrl: "https://github.com/shriram-sura/yield/blob/main/docs/research.md",
    stack: [
      "Python",
      "FastAPI",
      "React",
      "SQLite",
      "scikit-learn",
      "GitHub Actions",
    ],
    featured: true,
    metrics: [
      {
        label: "Tasks Evaluated",
        value: "516",
        note: "500 MBPP + 16 HumanEval (xRouteBench)",
      },
      {
        label: "Passes vs. Strong",
        value: "360 / 346",
        note: "Yield vs. fixed GPT-OSS 120B",
      },
      {
        label: "Est. Cost / Success",
        value: "-8.24%",
        note: "Lower in historical replay",
      },
      {
        label: "Local API p95",
        value: "66.9 ms",
        note: "151.7 req/s · excludes LLM execution",
      },
    ],
    qualification:
      "Historical replay of 516 Python tasks with strong-model fallback on 24 abstentions; loopback API benchmark excludes model execution and does not establish live savings.",
    highlights: [
      "Calibrated per-model logistic success prediction + log-scale Ridge cost/latency models",
      "Hard constraints for pass rate, latency, and spend with explicit abstention",
      "Atomic microdollar spend reservations (BEGIN IMMEDIATE), idempotency keys, and scoped API keys",
      "29 automated tests across pytest, Node policy parity checks, and headless browser smoke verification",
    ],
  },
  {
    slug: "retainiq",
    index: "02",
    title: "RetainIQ",
    subtitle: "Customer Churn Prediction & Retention Analytics",
    category: "Machine Learning / Full-Stack",
    accentNote: "Interpretable ML · Retention campaign simulator",
    tagline:
      "Identifies telecom subscribers at risk of churning, surfaces linear risk drivers, and simulates budget-bound retention outreach.",
    problemShort:
      "Telecom retention teams need early churn detection with transparent risk factors rather than opaque black-box scores.",
    solutionShort:
      "Combines a calibrated Logistic Regression pipeline with coefficient-level risk explanations and a budget-constrained campaign planner.",
    summary:
      "A co-developed machine learning platform that identifies telecom customers at risk of leaving, explains linear risk drivers behind predictions, and helps plan targeted retention campaigns.",
    githubUrl: "https://github.com/shriram-sura/retainiq",
    docsUrl: "https://github.com/shriram-sura/retainiq/blob/main/docs/MODEL_CARD.md",
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "SQLite",
      "scikit-learn",
      "pandas",
      "NumPy",
    ],
    featured: false,
    collaboration: "Co-developed with Koushik Reddy",
    metrics: [
      {
        label: "Dataset Size",
        value: "7,043",
        note: "IBM Telco customer records",
      },
      {
        label: "Held-out Split",
        value: "1,409",
        note: "Stratified 80/20 evaluation",
      },
      {
        label: "Held-out Recall",
        value: "90.11%",
        note: "Logistic Regression @ 0.35 threshold",
      },
      {
        label: "ROC-AUC",
        value: "0.8457",
        note: "44.81% precision (recall priority)",
      },
    ],
    qualification:
      "Threshold 0.35 prioritizes catching at-risk churners (90.11% recall) at the cost of additional false positives (44.81% precision on held-out test records).",
    highlights: [
      "Compared Logistic Regression against Gradient Boosting using 5-fold stratified cross-validation",
      "Feature engineering for add-on count, average monthly spend, and new-customer indicator",
      "Coefficient-based churn risk explanations and customer risk segmentation",
      "Interactive budget-based retention campaign planner and CSV export",
    ],
  },
  {
    slug: "smart-canteen",
    index: "03",
    title: "Smart Canteen",
    subtitle: "Intelligent Campus Food Ordering Platform",
    category: "Full-Stack Development",
    accentNote: "Role-based workflows · Server-authoritative pricing",
    tagline:
      "Simplifies campus meal discovery, cart checkout, live order tracking, and staff kitchen operations with role-based access.",
    problemShort:
      "Campus canteens suffer from peak-hour queues, inconsistent order status visibility, and manual menu availability updates.",
    solutionShort:
      "Provides instant menu filtering, JWT role-protected Kitchen Studio controls, server-verified paise pricing, and an inventory-aware concierge.",
    summary:
      "A campus food-ordering application connecting students and kitchen staff across menu discovery, checkout, order tracking, and role-based kitchen management.",
    githubUrl: "https://github.com/shriram-sura/smart-canteen",
    stack: [
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    featured: false,
    metrics: [
      {
        label: "Sample Catalogue",
        value: "44 items",
        note: "Categorized dishes & drinks",
      },
      {
        label: "Automated Tests",
        value: "19 tests",
        note: "Order pricing, stock & rate limits",
      },
      {
        label: "Pricing Integrity",
        value: "Server-side",
        note: "Integer paise rounding from DB",
      },
      {
        label: "Kitchen Access",
        value: "Role-based",
        note: "JWT-gated Kitchen Studio",
      },
    ],
    qualification:
      "Repository screenshots were rendered from actual frontend views with fixture API responses; checkout records simulated payment preferences only.",
    highlights: [
      "JWT authentication and role-based authorization separating student checkout and Kitchen Studio",
      "Server-side order total computation from authoritative MongoDB prices to prevent client tampering",
      "Deterministic inventory-aware menu concierge with optional local Ollama commentary",
      "19 automated unit tests covering pricing, availability, rate limiting, and catalogue validation",
    ],
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    title: "FleetIQ (nimble-drive-ai)",
    repoName: "nimble-drive-ai",
    subtitle: "Fleet Operations & Route Dashboard",
    category: "Full-Stack Web App",
    githubUrl: "https://github.com/shriram-sura/nimble-drive-ai",
    stack: ["TypeScript", "React", "TanStack Start", "Tailwind CSS", "Supabase"],
    description:
      "Role-separated fleet management prototype featuring authenticated routes for dispatchers, drivers, vehicles, route planning, analytics, and tracking.",
    note: "Verified from public repository source routes and package dependencies.",
  },
  {
    title: "Event Management System",
    repoName: "Event-Management-System",
    subtitle: "Real-Time Event & QR Ticketing Platform",
    category: "Collaborative Build (Fork)",
    githubUrl: "https://github.com/shriram-sura/Event-Management-System",
    stack: ["React", "Express.js", "MongoDB", "Socket.IO", "QRCode"],
    description:
      "Forked collaborative event platform supporting JWT authentication, QR ticketing, scheduled reminders, sentiment inspection, and Socket.IO updates.",
    note: "Forked from Addagudi-Sathvik/Event-Management-System.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Mygo Consulting India Pvt. Ltd.",
    role: "Intern — AI Consulting Team",
    location: "Hyderabad, India",
    duration: "December 2026 – January 2027 (One-month internship)",
    status: "ongoing",
    statusLabel: "Ongoing · Dec 2026 – Jan 2027",
    summary:
      "Working with the AI Consulting Team on software and AI-oriented product development initiatives.",
    responsibilities: [
      "Supporting software and AI-oriented product development activities.",
      "Assisting the consulting team with assigned technical projects.",
      "Contributing to development, testing and documentation.",
      "Gaining practical experience with enterprise software development and AI applications.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconKey: "code",
    mode: "established",
    items: ["C++", "Python", "Java", "JavaScript", "C", "SQL"],
  },
  {
    title: "Frontend Development",
    iconKey: "layout",
    mode: "established",
    items: ["React", "Next.js", "HTML", "CSS"],
  },
  {
    title: "Backend Development",
    iconKey: "server",
    mode: "established",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    title: "Databases",
    iconKey: "database",
    mode: "established",
    items: ["MySQL", "MongoDB", "SQLite"],
  },
  {
    title: "AI & Machine Learning",
    iconKey: "cpu",
    mode: "established",
    items: [
      "scikit-learn",
      "pandas",
      "NumPy",
      "Classification",
      "Predictive Modelling",
      "Model Evaluation",
      "LLM Routing",
    ],
  },
  {
    title: "Developer Tools",
    iconKey: "wrench",
    mode: "established",
    items: ["Git", "GitHub", "GitHub Actions"],
  },
  {
    title: "CS Fundamentals",
    iconKey: "book",
    mode: "established",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    title: "Currently Exploring",
    iconKey: "compass",
    mode: "exploring",
    items: [
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "LLM Applications",
      "System Design",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Smart India Hackathon 2026",
    badge: "CBIT Internal Qualifier",
    year: "2026",
    description:
      "Qualified in CBIT's internal round with TerraFlow, a proposed flood decision-support system based on hydrodynamic modelling.",
  },
  {
    title: "ISRO Bharatiya Antariksh Hackathon 2026",
    badge: "Participant",
    year: "2026",
    description:
      "Participated with a proposed satellite-image-based infrastructure damage assessment solution.",
  },
  {
    title: "Computer Society of India — CBIT",
    badge: "Member & Event Coordinator",
    year: "2026",
    description:
      "Member and event coordinator; helped coordinate events during Sudhee 2026, CBIT's annual festival.",
  },
  {
    title: "Smart India Hackathon 2025",
    badge: "Participant",
    year: "2025",
    description:
      "Contributed to CivicPulse, a proposed GPS-based civic issue reporting and tracking platform.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle University",
    date: "April 2026",
  },
  {
    title: "Introduction to Prompt Engineering with GitHub Copilot",
    issuer: "Microsoft via Simplilearn",
    date: "August 2025",
  },
];

export const CURRENTLY_LEARNING = [
  "Strengthening Data Structures and Algorithms using C++.",
  "Developing deeper full-stack and backend engineering skills.",
  "Exploring AI agents, RAG and intelligent applications.",
  "Learning scalable software architecture and system design.",
  "Building measurable evaluation suites for ML and LLM systems.",
];
