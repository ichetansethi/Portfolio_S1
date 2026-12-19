export const profile = {
  name: "Chetan Sethi",
  first: "chetan",
  tagline: "engineer · builder · forward deployed @ greylabs ai",
  email: "chetansethi58@gmail.com",
  phone: "+91 80779 48757",
  phoneHref: "tel:+918077948757",
  location: "New Delhi, India",
  github: "https://github.com/ichetansethi",
  linkedin: "https://www.linkedin.com/in/chetansethi23",
  bio: [
    "I started in physics, spent a few years debugging other people's production issues in support, and then moved into engineering. That path is why I like working close to real systems and the people who depend on them.",
    "Today I'm a Forward Deployed Engineer at GreyLabs AI. I sit with customers, work out what they actually need, and ship it. Before that I spent two and a half years building backend systems for a global beverage bottler's sales platform: Java, Kafka, Flink and a lot of SQL.",
  ],
};

export const now = {
  status: "Embedded with customers, shipping AI systems to production at GreyLabs AI.",
  learning: ["voice & agentic AI systems", "stream processing at scale", "turning vague asks into shipped software"],
};

export const stats = [
  { value: 20, suffix: "x", label: "API latency cut", sub: "2s → 100ms" },
  { value: 50, suffix: "K+", label: "daily transactions", sub: "promotions engine, <200ms" },
  { value: 100, suffix: "K+", label: "events / day", sub: "Kafka + Flink pipelines" },
  { value: 4, suffix: "+", label: "years in tech", sub: "support → backend → FDE" },
];

export const experience = [
  {
    company: "GreyLabs AI",
    role: "Forward Deployed Engineer",
    period: "Jun 2026 – Present",
    place: "Mumbai",
    current: true,
    points: [
      "Embedded with customers to understand their workflows, scope the problem and deploy AI-powered solutions in production.",
      "Own client integrations end to end: REST APIs, webhooks, credentials and environment setup, from kickoff to go-live.",
      "Own end-to-end use cases for BFSI and NBFC clients, from scoping to production, cutting the effort their human agents spend on repetitive work.",
      "Productize and automate redundant delivery tasks, reducing the workload and manual effort of fellow FDEs.",
      "Reworked the lead ingestion pipeline to support both S3 and SFTP delivery, so clients onboard with whichever method fits their stack.",
      "Built a microservice that books callback slots for leads, automating scheduling that used to be handled by hand.",
      "Created an internal microservice that masks sensitive keys, secrets and URLs so they are never exposed to clients.",
    ],
  },
  {
    company: "SalesCode.ai",
    role: "Software Engineer",
    period: "Dec 2023 – May 2026",
    place: "Gurugram",
    points: [
      "Worked on an enterprise B2B sales-force-automation platform whose flagship client is one of the world's largest beverage bottlers.",
      "Cut API latency 20x (2s → 100ms) with LZ4 streaming decompression, ending sync failures for field sales teams.",
      "Designed a promotional schemes engine handling 50K+ daily transactions at sub-200ms (Java / Spring Boot).",
      "Built real-time Kafka + Flink pipelines processing 100K+ events/day, and rewrote slow SQL from 30s+ to sub-second on multi-million row tables.",
    ],
  },
  {
    company: "Extramarks Education",
    role: "Technical Project Associate",
    period: "Aug 2022 – Dec 2023",
    place: "Noida",
    points: [
      "Diagnosed authentication, data-consistency and system-behaviour issues and escalated root causes to engineering.",
      "Analysed recurring incident patterns in Salesforce and Freshdesk to improve resolution time and reliability.",
      "Acted as the first line of defence for live production issues, reproducing bugs and writing clear, evidence-backed reports that helped engineers fix them faster.",
    ],
  },
];

export const projects = [
  {
    name: "CallBack",
    blurb: "Mock-interview practice as Spring Boot microservices. Upload a JD and resume, get a gap analysis and tailored questions, then take a spoken interview over WebSocket.",
    tags: ["Java", "Spring Boot", "Kafka", "Redis", "Postgres", "Docker"],
    href: "https://github.com/ichetansethi/CallBack-InterviewAI",
  },
  {
    name: "Master Data Management",
    blurb: "Async FastAPI platform for lead ingestion and call reporting: S3 ingestion, batch tracking, a Kafka call-outcome consumer, ClickHouse analytics and Alembic-managed schemas.",
    tags: ["Python", "FastAPI", "Kafka", "ClickHouse", "Postgres", "S3"],
    href: "https://github.com/ichetansethi/master-data-management",
  },
  {
    name: "Personal Finance Tracker",
    blurb: "Full-stack budgeting app with JWT auth, category budgets, alerts and a Chart.js monthly dashboard.",
    tags: ["Java 17", "Spring Security", "PostgreSQL", "JWT"],
    href: "https://github.com/ichetansethi/personal-finance-tracker",
  },
];

export const skills = [
  { group: "Languages", items: ["Java", "Python", "SQL", "JavaScript", "TypeScript"] },
  { group: "Backend", items: ["Spring Boot", "FastAPI", "Django REST", "Microservices", "REST APIs"] },
  { group: "Data & Streaming", items: ["Apache Kafka", "Apache Flink", "PostgreSQL", "MySQL", "DuckDB", "NoSQL", "Redis"] },
  { group: "Cloud & DevOps", items: ["AWS ECS/Fargate", "Docker", "Jenkins", "CI/CD", "IAM"] },
  { group: "AI & LLMs", items: ["LLM APIs", "Prompt engineering", "RAG & vector search", "Agents & tool calling", "Evals & guardrails", "Gemini", "Multimodal RAG", "Streamlit"] },
  { group: "Voice AI", items: ["Speech-to-text", "Text-to-speech", "Real-time WebSockets", "Call flows & callbacks"] },
  { group: "Client Delivery", items: ["Client integrations", "S3 & SFTP onboarding", "Webhooks & REST", "Secrets & access hygiene", "Production debugging", "Solution scoping", "Docs & demos"] },
];

export const certs = [
  "Build Real World AI Applications with Gemini and Imagen",
  "Develop GenAI Apps with Gemini and Streamlit",
  "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
  "Introduction to Machine Learning",
  "AI Fluent Tech Professional",
];

export const education = [
  { school: "MJP Rohilkhand University", degree: "M.Sc. Theoretical & Mathematical Physics", years: "2019 – 2021" },
  { school: "MJP Rohilkhand University", degree: "B.Sc. Physics", years: "2016 – 2019" },
];
