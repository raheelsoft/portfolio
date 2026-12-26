/**
 * All site content lives here. Edit this file to change what the site says.
 */

export const profile = {
  name: "Raheel Butt",
  title: "Associate Architect",
  company: "Pikes Soft",
  location: "Lahore, Pakistan (UTC+5)",
  email: "buttraheel6@gmail.com",
  phone: "+92 312 0462986",
  whatsapp: "923120462986",
  availability: "Open to remote senior and lead roles",
  notice: "15 days",
  hours: "Full working-day overlap in any time zone",
  resumeUrl: "/Raheel-Butt-CV.pdf",
  /** Files in client/public. */
  photo: "/raheel.jpg",
  avatar: "/raheel-avatar.jpg",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/raheelsoft" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/raheel-butt-fullstack-ai-engineer" },
  { label: "Medium", href: "https://medium.com/@buttraheel6" },
] as const;

export type LensId = "fullstack" | "payments" | "ai";

export interface Lens {
  id: LensId;
  label: string;
  headline: string;
  pitch: string;
  /** Six diagram nodes: client, edge, service, queue, worker, store. */
  nodes: { name: string; note: string }[];
}

export const lenses: Lens[] = [
  {
    id: "fullstack",
    label: "Full-stack",
    headline: "I build products from the database to the screen.",
    pitch:
      "Node.js and NestJS back ends, React, Next.js and React Native front ends, and the AWS infrastructure under them.",
    nodes: [
      { name: "React apps", note: "React and Next.js on the web, React Native on mobile." },
      { name: "REST API", note: "Schemas and APIs designed around how the data is used." },
      { name: "NestJS service", note: "Typed modules with role-based access and audit logging." },
      { name: "Job queue", note: "Background jobs on Redis-backed queues." },
      { name: "Workers", note: "Slow work runs off the request path and retries safely." },
      { name: "PostgreSQL", note: "Relational models with Prisma or TypeORM." },
    ],
  },
  {
    id: "payments",
    label: "Payments and real-time",
    headline: "I keep money and messages moving when load peaks.",
    pitch:
      "Event-driven payment flows on AWS SQS and Lambda that reached 99.9% uptime, with Stripe and banking-as-a-service integrations.",
    nodes: [
      { name: "Checkout", note: "Stripe and Stripe Radar for secure payment collection." },
      { name: "API", note: "Signed requests, JWT and RBAC at the door." },
      { name: "Payment service", note: "Transaction, redemption and profile logic." },
      { name: "AWS SQS", note: "Queues absorb spikes so nothing is dropped." },
      { name: "Lambda", note: "Workers process transactions asynchronously." },
      { name: "Ledger", note: "A schema built to be traced and audited." },
    ],
  },
  {
    id: "ai",
    label: "AI engineering",
    headline: "I turn AI agents into a delivery pipeline you can trust.",
    pitch:
      "Claude Code plugins and agentic workflows that take a ticket through planning, review and release, with deterministic gates between stages.",
    nodes: [
      { name: "Ticket", note: "Work starts from the tracker, with triage first." },
      { name: "Planner", note: "A plan, then an independent check of that plan." },
      { name: "Build agent", note: "Implementation in its own agent with state on disk." },
      { name: "Gates", note: "Hooks and checks that must pass before moving on." },
      { name: "Reviewer", note: "An unbiased review of the pull request." },
      { name: "Release", note: "Merge, release and acceptance." },
    ],
  },
];

export const metrics = [
  { value: 7, suffix: "+", label: "years building software" },
  { value: 99.9, suffix: "%", decimals: 1, label: "uptime on payment flows" },
  { value: 70, prefix: "~", suffix: "%", label: "shorter release cycles" },
  { value: 100, prefix: "$", suffix: "K+", label: "processed by a gifting platform I led" },
];

export const stackTicker = [
  "TypeScript", "Node.js", "NestJS", "React", "Next.js", "React Native", "PostgreSQL",
  "MongoDB", "Redis", "Async workflows", "Kafka", "AWS Lambda", "SQS", "Terraform", "Docker",
  "GitHub Actions", "Stripe", "Strapi", "GraphQL", "Claude Code",
];

export const capabilities: { title: string; text: string; tag: Tag }[] = [
  { title: "Web platforms", text: "React and Next.js products and public sites.", tag: "Web" },
  { title: "Mobile apps", text: "React Native apps sharing one API and language.", tag: "Mobile" },
  { title: "Admin dashboards", text: "Role-based panels, approvals and CRM workflows.", tag: "Dashboard" },
  { title: "Headless CMS", text: "Strapi and content systems that staff publish from.", tag: "CMS" },
  { title: "Back-end APIs", text: "NestJS and Node.js services with payments and queues.", tag: "API" },
  { title: "AI features", text: "LLM integrations and agent workflows.", tag: "AI" },
];

export const TAGS = ["Web", "Mobile", "Dashboard", "CMS", "API", "AI", "DevOps"] as const;
export type Tag = (typeof TAGS)[number];

export interface Project {
  slug: string;
  title: string;
  domain: string;
  /** Leave empty when there are no dates to show. */
  period: string;
  featured?: boolean;
  /** Colour of this project's artwork, as a hue from 0 to 360. */
  hue: number;
  tags: Tag[];
  summary: string;
  role?: string;
  /** Stages a request or a unit of work passes through. */
  flow: string[];
  work: string[];
  /** Shown on the case study page. */
  problem?: string;
  outcome?: string;
  result?: string;
  /** Public address of the running product. */
  link?: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    slug: "ai-saas-platform",
    hue: 285,
    title: "Multi-tenant AI SaaS Platform",
    domain: "AI engineering",
    period: "In development",
    tags: ["AI", "Web", "API"],
    role: "Architect and lead engineer",
    summary: "An AI product for businesses that I am building. Details stay private until launch.",
    flow: ["Web app", "API", "Adapters", "AI providers"],
    work: [
      "Built with AI coding agents (Claude Code) under my direction.",
      "Put every outside service behind an interface, so AI providers can be swapped, enforced by an architecture test.",
      "Kept business-critical values in code instead of leaving them to the model.",
      "Built workspaces with custom roles, permission checks on every route and a second-person approval step.",
      "Put every paid AI call under one monthly spending cap, with tenant keys stored encrypted.",
    ],
    stack: ["TypeScript", "NestJS", "PostgreSQL", "Drizzle ORM", "Zod", "Next.js", "React", "Vitest", "Playwright", "Docker", "AWS EC2"],
  },
  {
    slug: "ticket-to-release",
    hue: 262,
    title: "Ticket-to-Release Pipeline for AI Agents",
    domain: "AI engineering",
    period: "Sep 2026 – Present",
    featured: true,
    tags: ["AI", "DevOps"],
    summary: "A Claude Code plugin that carries a tracker ticket all the way to accepted work.",
    problem: "Work done by AI coding agents needs checks and saved state before it can be trusted to ship.",
    outcome: "Tickets go from pickup to accepted work through checked stages, run in parallel and resume after a stop.",
    flow: ["Triage", "Plan", "Build", "Review", "Release"],
    work: [
      "Each stage runs in its own agent, with state kept on disk so runs resume.",
      "Plans are checked and pull requests reviewed by independent agents.",
      "Deterministic gates and hooks, a day planner, status board and inbox.",
      "An unattended workflow runner and on-demand evals. Tickets run in parallel.",
    ],
    stack: ["Claude Code", "Agentic workflows", "JSON Schema"],
  },
  {
    slug: "aws-delivery",
    hue: 22,
    title: "AWS CI/CD and Security Automation",
    domain: "DevOps",
    period: "Aug 2026 – Present",
    tags: ["DevOps", "AI"],
    summary: "A Claude Code skill that provisions AWS and ships Node.js apps safely.",
    flow: ["Commit", "Pipeline", "SSM", "EC2", "Alarms"],
    work: [
      "Deploys to EC2 through SSM RunCommand with rollback and zero-downtime restarts.",
      "Staging with its own Parameter Store tree, RDS or encrypted Postgres backups to S3, and alarms.",
      "Security audits and incident-response checks on existing instances.",
    ],
    stack: ["AWS EC2", "SSM", "RDS", "S3", "CloudWatch", "NestJS", "Next.js"],
  },
  {
    slug: "digital-gifting",
    hue: 345,
    title: "Digital Gifting Platform",
    domain: "Fintech and e-commerce",
    period: "Oct 2024 – Present",
    featured: true,
    tags: ["Web", "Mobile", "Dashboard", "CMS", "API"],
    role: "Team lead and full-stack engineer",
    summary: "Send, receive and track digital gifts in real time, with real money behind each one.",
    problem: "Every gift carries real money, so transactions have to stay correct when traffic peaks.",
    flow: ["Mobile app", "API", "SQS", "Lambda", "Stripe"],
    work: [
      "Designed the database schema and REST APIs for gift transactions, user profiles and redemption.",
      "Integrated Stripe and a banking-as-a-service provider for secure gift issuance and redemption.",
      "Built event-driven transaction handling on SQS and Lambda for reliable concurrency at peak load.",
      "Added HLS video streaming and image prefetching for media-rich gifts, and Strapi as a headless CMS.",
      "Set up monitoring with Sentry, Winston and CloudWatch, and zero-downtime CI/CD with GitHub Actions.",
    ],
    result: "$100K+ in transactions processed.",
    stack: ["React Native", "Node.js", "MySQL", "Stripe", "AWS SQS", "Lambda", "Strapi", "HLS", "Sentry", "GitHub Actions"],
  },
  {
    slug: "real-estate-crm",
    hue: 168,
    title: "Real Estate CRM",
    domain: "Real estate",
    period: "Jun 2026 – Present",
    featured: true,
    tags: ["Web", "Dashboard", "API"],
    role: "Back-end and full-stack engineer",
    summary: "A brokerage CRM covering leads, listings, viewings, attendance and leave.",
    problem: "A property brokerage needs leads, agents, listings, viewings and attendance in one place, with slow follow-ups visible.",
    outcome: "One system with SLA-tracked lead stages, listings published to Property Finder and Bayut, a web admin and an API for the mobile app.",
    flow: ["Lead", "Routing", "Agent", "Viewing", "Portals"],
    work: [
      "Lead pipeline with state-machine-governed stages, SLA tracking and assignment routing.",
      "Listings published to Property Finder and Bayut.",
      "Security hardening with refresh-token rotation and an office IP policy.",
      "A Next.js web admin, a REST API for the mobile app and the delivery pipeline on AWS.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Queues", "Redis", "Firebase", "Next.js", "AWS CodePipeline"],
  },
  {
    slug: "discovery-town",
    hue: 100,
    title: "Discovery Town Booking Platform",
    domain: "Booking and events",
    period: "",
    tags: ["Web", "Dashboard", "API"],
    summary: "A booking platform for a family play venue: play, class and event bookings, event packages, memberships and waivers, plus café, shop, gift and rental sales.",
    flow: ["Customer", "Booking", "Payment", "Admin"],
    work: [
      "Worked on the NestJS API and the Next.js customer and admin app.",
      "Worked with role-based permissions and multi-tenant data.",
    ],
    link: "https://app.discoverytown.com",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "Socket.IO", "Next.js", "Redux Toolkit", "Stripe", "AWS S3", "SES"],
  },
  {
    slug: "maas-ubuntu",
    hue: 12,
    title: "MaaS Ubuntu Server Provisioning",
    domain: "DevOps",
    period: "",
    tags: ["DevOps", "Web", "API"],
    summary: "A web platform that bootstraps a new server and installs an operating system and applications on it, similar to launching an AWS EC2 instance.",
    flow: ["Order", "Payment", "Queue", "MAAS", "Server"],
    work: [
      "Built around server tiers, orders and payments.",
      "Provisioning jobs run with retries, and servers can be restarted and reinstalled.",
      "Role-based access, encrypted credentials and audit logging.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "Canonical MAAS", "Next.js"],
  },
  {
    slug: "hospital-operations",
    hue: 205,
    title: "Hospital Operations Platform",
    domain: "Healthcare",
    period: "Jul 2021 – Jan 2023",
    featured: true,
    tags: ["Web", "Mobile", "Dashboard", "API"],
    role: "Architecture owner, team lead from 2022",
    summary: "Attendance, vehicle workshop and accommodation maintenance for one healthcare client.",
    problem: "A healthcare client needed attendance that could not be punched by a colleague, and tracked workshop and maintenance requests.",
    flow: ["Face or QR", "Geofence", "API", "Records"],
    work: [
      "Built a React Native attendance app with QR-code and face-recognition check-in on AWS Rekognition, plus geofence validation.",
      "Delivered a workshop system with service requests, job cards, repair tracking and parts inventory.",
      "Built a maintenance platform with request submission, approval workflows and status tracking.",
      "Designed the schemas, REST APIs and admin dashboards for all three, with Jenkins pipelines and monitoring.",
    ],
    result: "Three connected systems delivered over eighteen months.",
    stack: ["NestJS", "Next.js", "React Native", "AWS Rekognition", "Jenkins", "Sentry", "CloudWatch"],
  },
  {
    slug: "e-procurement",
    hue: 32,
    title: "E-Procurement Platform",
    domain: "Enterprise",
    period: "Jan 2023 – Jun 2024",
    featured: true,
    tags: ["Web", "Dashboard", "API"],
    role: "Team lead",
    summary: "Purchase requests, bidding and multi-level approvals, synced with the ERP.",
    problem: "Purchase requests, bidding and approvals had to be audit-ready and stay in step with the ERP, within 10 months.",
    outcome: "Multi-level approvals with vendor, inventory and purchase order data synced to Sage 300 in real time.",
    flow: ["Request", "Bids", "Approvals", "Sage 300"],
    work: [
      "Led the cross-functional team under a 10-month deadline.",
      "Designed back-end APIs and relational schemas for dynamic, audit-ready procurement flows.",
      "Integrated Sage 300 ERP to synchronize vendor, inventory and purchase order data.",
      "Built CI/CD with Jenkins pipeline-as-code and set up monitoring.",
    ],
    stack: ["NestJS", "Next.js", "PostgreSQL", "Sage 300 ERP", "Jenkins", "Sentry", "CloudWatch"],
  },
  {
    slug: "lab-reports",
    hue: 190,
    title: "DigiLab Laboratory Report Management",
    domain: "Healthcare",
    period: "Jun 2024 – Oct 2024",
    tags: ["Web", "Dashboard"],
    role: "Team lead",
    summary: "Digitized the full lab report lifecycle for a clinical client.",
    flow: ["Upload", "Review", "Approve", "Archive"],
    work: [
      "Real-time report uploads, approval hierarchies and role-based access.",
      "Dynamic form builders, PDF uploads and folder management with move, copy and archive.",
      "Workflows designed around accuracy, traceability and auditability.",
    ],
    result: "The client reported about $150K in annual savings from faster lab turnaround.",
    stack: ["NestJS", "Next.js", "PostgreSQL", "AWS S3", "Jenkins"],
  },
  {
    slug: "developer-tooling",
    hue: 230,
    title: "Developer Tooling and Automation",
    domain: "DevOps",
    period: "Sep 2024 – Present",
    tags: ["DevOps"],
    summary: "Small tools that remove repeated work from a team's day.",
    flow: ["Parameters", "Terraform", "AWS"],
    work: [
      "A GitHub Action that syncs repositories across separate accounts, keeping commit history.",
      "Bash tooling that collects deployment parameters and generates Terraform configurations.",
      "Better Git workflows across branching, pull request review and releases.",
    ],
    stack: ["GitHub Actions", "Bash", "Terraform", "AWS"],
  },
  {
    slug: "sandseekers",
    hue: 44,
    title: "Sandseekers Public Website",
    domain: "Web and content",
    period: "Aug 2026 – Jan 2027",
    tags: ["Web", "CMS"],
    summary: "A public-facing website with its content managed in a headless CMS.",
    flow: ["Editor", "Strapi", "Website"],
    work: ["Built the public website and connected it to Strapi."],
    stack: ["Strapi", "Headless CMS"],
  },
  {
    slug: "git-extension",
    hue: 140,
    title: "Git Extension",
    domain: "DevOps",
    period: "Jun 2023 – Sep 2023",
    tags: ["DevOps"],
    summary: "Git Flow branching, hotfixes and releases, automated.",
    flow: ["Branch", "Merge", "Release"],
    work: [
      "Automated branching, merging, hotfixes and releases to standardize version control across teams.",
      "Integrated it into CI/CD, reducing merge conflicts and onboarding time.",
    ],
    stack: ["Bash", "Git Flow", "CI/CD"],
  },
  {
    slug: "truepartner",
    hue: 215,
    title: "TruePartner Lead Generation",
    domain: "Lead generation",
    period: "Jan 2021 – Jul 2021",
    tags: ["Web", "Dashboard", "API"],
    role: "React developer",
    summary: "A lead-generation product with a React interface and a Chrome extension.",
    flow: ["Extension", "API", "Dashboard"],
    work: [
      "Built the responsive React interface with role-based access.",
      "Developed a Chrome extension that automated prospect data collection.",
    ],
    stack: ["React", "Chrome extension", "REST APIs"],
  },
];

export const steps = [
  { title: "A first call", text: "We talk through the problem, the users, the constraints and what done looks like." },
  { title: "A written plan", text: "Scope, architecture, risks and milestones on paper before code." },
  { title: "Working milestones", text: "Small releases you can try, with tests and code review from the start." },
  { title: "Release and handover", text: "Automated deployment, monitoring, alerts and notes the next engineer can use." },
];

export const specialties = ["Node.js and NestJS APIs", "Next.js web apps", "React Native apps", "Admin dashboards and CRMs", "Headless CMS", "AWS and DevOps", "Payment integrations", "AI agent workflows"];

export const markets = ["UAE, Saudi Arabia and the Gulf", "UK and Europe", "USA and Canada"];

export const proof = [
  { figure: "$150K", title: "Yearly savings a client reported", text: "From faster lab turnaround after digitizing laboratory reports." },
  { figure: "3–5%", title: "Monthly error rate", text: "Down from about 30% after introducing SNS-based logging and alerting." },
  { figure: "25 days", title: "To clear technical debt", text: "About 190 days of SonarQube-estimated debt, through debugging and refactoring." },
  { figure: "6 months", title: "From start to live", text: "Led a cross-functional team that launched a high-stakes application on deadline." },
  { figure: "18 months", title: "Three connected systems", text: "Attendance, workshop and maintenance platforms for one healthcare client." },
  { figure: "2022", title: "Leading teams since", text: "Cross-functional teams across healthcare, procurement and fintech." },
];

export const experience = [
  {
    role: "Associate Architect", company: "Pikes Soft", period: "Jul 2026 – Present",
    points: [
      "Own architecture and technical direction across platform work: service design, AWS infrastructure and delivery pipelines.",
      "Lead delivery on payment and real-time systems built with Node.js, NestJS, React and AWS.",
      "Embed security in platform design: Auth0/JWT, RBAC, audit logging, Cloudflare, Stripe Radar.",
      "Drive adoption of AI-assisted development, including internal training.",
    ],
  },
  {
    role: "Technical Lead", company: "Pikes Soft", period: "Aug 2024 – Jul 2026",
    points: [
      "Led a cross-functional team that launched a high-stakes live application within 6 months.",
      "Automated CI/CD with GitHub Actions, cutting release cycle times by about 70%.",
      "Introduced SNS-based logging and alerting, reducing monthly error rates from about 30% to 3–5%.",
      "Reached 99.9% uptime for payment flows with fault-tolerant SQS and Lambda services.",
    ],
  },
  {
    role: "Software Engineer", company: "Pikes Soft", period: "Jan 2022 – Aug 2024",
    points: [
      "Led cross-functional teams from 2022, including the hospital operations and e-procurement platforms.",
      "Built REST APIs, database schemas and a real-time socket-based chat.",
      "Cleared about 190 days of SonarQube-estimated technical debt in 25 days.",
    ],
  },
  {
    role: "Full Stack Developer", company: "Pikes Soft", period: "Oct 2021 – Dec 2021",
    points: ["Designed schemas and REST APIs from scratch and integrated them with modern front ends."],
  },
  {
    role: "React Developer", company: "Pikes Soft", period: "Jan 2021 – Sep 2021",
    points: ["Built role-based admin panels in React and a Chrome extension for prospect data collection."],
  },
  {
    role: "Intern", company: "Pikes Soft", period: "Sep 2020 – Dec 2020",
    points: ["Built React interfaces with efficient state management across several modules."],
  },
  {
    role: "Android Developer", company: "Digital Innovation, Lahore", period: "Nov 2019 – Sep 2020",
    points: ["Built a restaurant management app covering ordering, kitchen workflow and reporting."],
  },
];

export const skillGroups = [
  { name: "Languages and back end", skills: ["TypeScript", "JavaScript", "Node.js", "NestJS", "Express.js", "REST", "GraphQL", "Prisma", "TypeORM", "Kafka", "Queues and async workflows", "Event-driven design", "Strapi"] },
  { name: "Front end and mobile", skills: ["React", "Next.js", "React Native", "Redux", "React Query", "Tailwind CSS", "HTML", "CSS"] },
  { name: "Data", skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Supabase"] },
  { name: "Cloud and DevOps", skills: ["AWS Lambda", "SQS", "SNS", "EC2", "RDS", "S3", "SSM", "CloudWatch", "CodePipeline", "Docker", "Terraform", "GitHub Actions", "Jenkins", "Nginx", "Cloudflare"] },
  { name: "Security and payments", skills: ["Auth0", "JWT", "RBAC", "HMAC signatures", "SSL pinning", "Snyk", "Stripe", "Stripe Radar", "Weavr"] },
  { name: "AI engineering", skills: ["LLM integrations", "Agentic workflows", "Claude Code plugins", "Cursor", "GitHub Copilot"] },
  { name: "Testing and monitoring", skills: ["Unit and integration testing", "Jest", "React Testing Library", "Sentry", "Bugsnag", "Winston", "SonarQube", "New Relic"] },
];

export const certification = {
  title: "Claude Certified Architect – Foundations",
  date: "Sep 2026",
  href: "https://www.credly.com/badges/bebf08f4-495d-4f74-9406-bdeb68fb9a3b/linked_in_profile",
};

export const writing = [
  "Syncing GitHub Repositories Across Accounts Automatically - The Right Way",
  "Strengthen Your API Security with HMAC Signatures in NestJS",
  "As Developers, We Build APIs Every Day - But Do We Know What an API Is?",
  "Integrating Kafka with Node.js: Building Real-time Applications",
  "Under Development API Downtime",
];

export const education = [
  { degree: "BS Information Technology", school: "University of the Punjab", period: "2015 – 2019" },
];

export const faqs = [
  { q: "Do you work remotely?", a: "Yes. I have worked remotely with clients in Europe, North America and the Gulf." },
  { q: "Which hours can you overlap?", a: "A full working day in any time zone. I am in Lahore, UTC+5." },
  { q: "Would you relocate?", a: "Only if the role requires it, with visa sponsorship." },
  { q: "When can you start?", a: "My notice period for a full-time role is 15 days." },
  { q: "What roles are you looking for?", a: "Senior or lead roles in back end, full-stack and AI engineering." },
  { q: "How does a piece of work start?", a: "With a call. After that you get a written plan with scope, architecture, risks and milestones." },
  { q: "Do you build mobile apps?", a: "Yes, with React Native, so the app, the web and the API share one language." },
  { q: "Can you lead a team?", a: "Yes. I have led cross-functional teams since 2022 and I mentor engineers on design, testing and review." },
  { q: "What happens after release?", a: "Monitoring, alerts and notes the next engineer can use. Ongoing support can be arranged." },
  { q: "Which languages do you speak?", a: "English at a professional level, and Urdu and Punjabi natively." },
];
