export interface Project {
  title: string;
  desc: string;
  href: string;
  liveUrl?: string;
  meta: string;
  tech: string[];
  categories: string[];
}

export interface FounderFocusItem {
  title: string;
  desc: string;
}

export interface ExperienceItem {
  company: string;
  href?: string;
  role: string;
  years: string;
  summary?: string;
  highlights?: string[];
}

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : `https://himanlabs.github.io${basePath}`);

export const profile = {
  name: "Himanshu Joshi",
  title: "Backend & AI Systems Engineer",
  tagline:
    "I design and ship Go & Python microservices, event-driven Kafka systems on Kubernetes, and production AI agents built to survive real traffic.",
  resume: "/HimanshuJoshi_2027.pdf",
  keywords: [
    "Himanshu Joshi",
    "himanlabs",
    "Backend Software Engineer",
    "AI Software Engineer",
    "Golang Developer",
    "Python Developer",
    "Distributed Systems",
    "Apache Kafka",
    "Kubernetes",
    "LangGraph",
    "Model Context Protocol",
    "MCP",
    "Stenix",
  ],
  email: "joshihimanshu245@gmail.com",
  github: "https://github.com/himanlabs",
  githubHandle: "himanlabs",
  linkedin: "https://www.linkedin.com/in/himanshujoshi011",
  bio: [
    "I'm a Software Engineer with 3+ years of experience owning backend systems end-to-end—from architecture and database schemas to Kubernetes deployment and production AI workflows.",
    "I started by shipping full-stack B2B SaaS and micro-SaaS products with Next.js, TypeScript, Node.js, PostgreSQL, and Prisma before going deeper into distributed systems, Go, gRPC, Kafka, and Kubernetes.",
    "Most recently I've focused on reliable AI infrastructure: LangGraph and DSPy agents, Model Context Protocol (MCP) tools with strict schema validation and human-in-the-loop guards, and open-source tooling like Stenix.",
  ],
  story: [
    "I completed my B.Tech in Computer Science & Engineering at Rajasthan Technical University (2020–2024, 8.5/10 CGPA) and got an early start in open source as a Cloud Native Computing Foundation (CNCF) Mentee in the Zero to Merge Incubator.",
    "At Alphaloop IT Pvt. Ltd., I grew from Software Engineer Intern to Software Developer, shipping a full-stack B2B SaaS platform end-to-end with Supabase, PostgreSQL, Prisma, Next.js, and TypeScript, integrating idempotent Razorpay billing webhooks, and cutting deployment time by 90% with GitHub Actions CI/CD.",
    "At Terragrit, I worked across Go (Gin) microservices, Apache Kafka event-driven pipelines, Kubernetes, and Python simulation/ML systems—parallelizing multi-sheet XLSX processing in Go for an 80x speedup (8 minutes to 6 seconds), refactoring AutoGluon pipelines with MLflow tracking, and building Temporal SSE job notifications.",
    "On the AI engineering side, I design and ship production Python agents using LangGraph and DSPy, expose backend APIs as MCP tools with strict schema validation and confirmation guards, and build open-source AI infrastructure like Stenix.",
  ],
  education: [
    "Rajasthan Technical University — B.Tech, Computer Science & Engineering (8.5/10 CGPA, 2020–2024)",
    "Cloud Native Computing Foundation (CNCF) — Zero to Merge Incubator Mentee (2023)",
  ],
  certifications: [
    "Microsoft Azure AI Certificate",
    "Google Cloud Ready Facilitator Program (2021)",
    "Integrate with Machine Learning APIs",
    "Introduction to SQL",
    "SNACKQL21",
  ],
};

export const founderFocus: FounderFocusItem[] = [
  {
    title: "Bottlenecks to measurable speed",
    desc: "Finding slow paths with Go concurrency, Kafka queues, and disciplined CI/CD instead of throwing larger instances at the problem.",
  },
  {
    title: "Guardrailed AI in production",
    desc: "LangGraph and MCP tooling with schema validation, fallback paths, and human-in-the-loop checks rather than brittle prompt demos.",
  },
];

export const projects: Project[] = [
  {
    title: "Stenix",
    desc: "Open-source Go LLM proxy (<1 ms) with KV-cache-safe JSON/HTML pruning, prompt-injection scanning, and a Next.js control plane.",
    href: "https://github.com/himanlabs/stenix",
    meta: "Open source · <1 ms",
    tech: ["Go", "Next.js", "SQLite"],
    categories: ["Go", "AI"],
  },
  {
    title: "EmailMarketing",
    desc: "Concurrent email queuing, delivery, and real-time open-rate tracking service built with BullMQ, Redis, and MongoDB.",
    href: "https://github.com/himanlabs/EmailMarketing",
    meta: "Async queue service",
    tech: ["Node.js", "BullMQ", "Redis", "MongoDB"],
    categories: ["Backend", "Node.js"],
  },
  {
    title: "AstroGenius",
    desc: "Astrology and birth-chart web app generating personalized horoscopes, planetary breakdowns, and cosmic reports.",
    href: "https://github.com/himanlabs/AstroGenius",
    liveUrl: "https://astro-gen.vercel.app/",
    meta: "Full-stack web app",
    tech: ["TypeScript", "Next.js", "AI"],
    categories: ["TypeScript", "AI"],
  },
  {
    title: "FinTrack",
    desc: "Containerized full-stack personal finance tracker with Spring Boot, JWT auth, React, and MySQL.",
    href: "https://github.com/himanlabs/FinTrack",
    meta: "Containerized full-stack",
    tech: ["Spring Boot", "React", "MySQL", "Docker"],
    categories: ["Backend", "Java"],
  },
];

export const stack = [
  "Go",
  "Python",
  "Kafka",
  "PostgreSQL",
  "Kubernetes",
  "Docker",
  "TypeScript",
  "Next.js",
] as const;

export type StackItem = (typeof stack)[number];

export const stackDetails: Record<StackItem, string> = {
  Go: "Built Gin REST/gRPC microservices on Kubernetes, parallelized XLSX processing (80x faster: 8 min to 6s), and built the Stenix LLM proxy.",
  Python: "Shipped production LangGraph & DSPy AI agents with MCP tools, SimPy discrete event simulations, and AutoGluon + MLflow pipelines.",
  Kafka: "Engineered event-driven producers and consumers for reliable asynchronous data exchange across Go and Python services.",
  PostgreSQL: "Designed schemas and optimized queries for Go microservices, multi-tenant B2B SaaS platforms, and Prisma ORM backends.",
  Kubernetes: "Deployed and maintained production Go and Python microservices with CI/CD pipelines and service reliability practices.",
  Docker: "Containerized backend microservices, Spring Boot + MySQL applications (FinTrack), and multi-service dev environments.",
  TypeScript: "Built end-to-end Next.js B2B SaaS frontends, typed REST APIs, and full-stack AI apps like AstroGenius.",
  "Next.js": "Shipped full-stack SaaS products, micro-SaaS MVPs with Prisma/Supabase, and the Stenix control plane dashboard.",
};

export const experience: ExperienceItem[] = [
  {
    company: "Terragrit",
    href: "https://terragrit.com",
    role: "Software Developer",
    years: "Jun 2025 – Dec 2026",
    summary:
      "Go (Gin) microservices, Kafka, PostgreSQL, Kubernetes, SimPy/AutoGluon/MLflow pipelines, Temporal SSE, and LangGraph + MCP AI agents.",
    highlights: [
      "Parallelized multi-sheet XLSX processing in Go with goroutines, channels, and GOMAXPROCS worker pools (100K×5 rows from ~8 min to 6s, 80x faster).",
      "Engineered Go (Gin) microservices on Kubernetes exposing REST & gRPC APIs backed by PostgreSQL and Apache Kafka.",
      "Built and shipped a Python AI agent using LangGraph & DSPy, exposing simulation APIs as MCP tools with schema validation and human-in-the-loop guards.",
      "Integrated AutoGluon training with MLflow tracking, extended Python SimPy simulations, and built Temporal SSE real-time notifications.",
    ],
  },
  {
    company: "Alphaloop IT Pvt. Ltd.",
    role: "Software Developer",
    years: "Jan 2024 – May 2025",
    summary:
      "Full-stack B2B & micro-SaaS products with Next.js, TypeScript, Supabase, PostgreSQL, Prisma, Razorpay webhooks, and GitHub Actions CI/CD.",
    highlights: [
      "Shipped a full-stack B2B SaaS product end-to-end from Supabase & PostgreSQL auth/schema to Next.js & TypeScript frontends.",
      "Engineered backend REST APIs for micro-SaaS MVPs using Next.js, PostgreSQL, and Prisma ORM.",
      "Integrated Razorpay payment gateways with idempotent webhook handlers for subscriptions, quotas, and billing states.",
      "Set up GitHub Actions CI/CD reducing deployment time by 90% and added OpenAI text-processing pipelines with fallback error handling.",
    ],
  },
  {
    company: "Alphaloop IT Pvt. Ltd.",
    role: "Software Engineer Intern",
    years: "Aug 2023 – Dec 2023",
  },
  {
    company: "Cloud Native Computing Foundation (CNCF)",
    role: "CNCF Mentee · Zero to Merge Incubator",
    years: "Aug 2023 – Oct 2023",
  },
];

export const skills = [
  "Go (Golang), Python, SQL, TypeScript, JavaScript, Java",
  "Microservices, Distributed Systems, REST APIs, gRPC",
  "Apache Kafka, Event-Driven Architecture, SSE, Concurrency",
  "MCP (Model Context Protocol), LangGraph, DSPy, AutoGluon",
  "OpenAI APIs, LLM Integration, MLflow, SimPy",
  "PostgreSQL, MySQL, MongoDB, Redis, Supabase, Prisma ORM",
  "Kubernetes, Docker, CI/CD, GitHub Actions, TDD",
  "Gin, Node.js, Next.js, React.js, Spring Boot, Tailwind CSS",
];
