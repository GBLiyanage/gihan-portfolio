export type ProjectCategory =
  | "All"
  | "QA & Automation"
  | "Full-Stack"
  | "AI & Research";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  year: string;
  image: string;
  accent: "emerald" | "cyan" | "amber" | "indigo";
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: "emerald" | "cyan" | "indigo" | "amber";
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface PublicationItem {
  title: string;
  role: string;
  venue: string;
  organizer: string;
  date: string;
  status: string;
  summary: string;
  tags: string[];
}

export interface PipelineSuite {
  id: string;
  label: string;
  command: string;
  summary: string;
  duration: string;
  checks: {
    name: string;
    detail: string;
    time: string;
  }[];
}

/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION — GIHAN LIYANAGE
 * Update any text, links, or project URLs right here.
 * ============================================================================
 */
export const portfolioData = {
  personal: {
    brandMonogram: "GB",
    name: "Gihan Banuka",
    shortName: "Gihan",
    roleBadge: "QA Automation Engineer · SDET · Full-Stack Developer",
    headline: "Engineering software that ships fast—and never breaks.",
    subheadline:
      "QA Automation Engineer, SDET, and Full-Stack Developer building resilient web platforms and scalable test automation frameworks. Combining Selenium, Appium, Java, TypeScript, and modern full-stack engineering to ship zero-rollback releases.",
    location: "Colombo, Sri Lanka · Remote",
    timezone: "IST (UTC+5:30)",
    availability: "Open to QA Automation, SDET & Software Engineering roles",
    email: "gihanbanuka2002@gmail.com",
    phone: "+94 75 277 7753",
    profileImage: "/images/profile.png",
    resumeUrl: "/resume.pdf",
    socials: {
      github: "https://github.com/GBLiyanage",
      linkedin: "https://www.linkedin.com/in/gihan-banuka-2a777a303/",
    },
  },

  heroMetrics: [
    { value: "90%", label: "Mobile Stability Gain" },
    { value: "40+", label: "Selenium POM Suites" },
    { value: "IEEE", label: "ICHORA 2026 Co-Author" },
  ],

  /**
   * Interactive Hero Runner Suites tailored to Gihan's real QA & Full-Stack workflow
   */
  heroPipelines: [
    {
      id: "selenium",
      label: "Selenium POM",
      command: "mvn test -DsuiteXmlFile=testng-agritech.xml",
      summary: "40+ POM suites passed · Jenkins gate green",
      duration: "1.48s",
      checks: [
        {
          name: "agritech/RegressionPOMSuite.java",
          detail: "40+ optimized Selenium + TestNG scripts",
          time: "410ms",
        },
        {
          name: "agritech/PeakLoadStressTest",
          detail: "Critical AgriTech modules verified under load",
          time: "380ms",
        },
        {
          name: "jenkins/PreDeployQualityGate",
          detail: "CI/CD pipeline checks passed with 0 blockers",
          time: "340ms",
        },
        {
          name: "jira/DefectTraceabilityHook",
          detail: "Test artifacts synced via Git & Bitbucket",
          time: "210ms",
        },
      ],
    },
    {
      id: "appium-api",
      label: "Appium & API",
      command: "mvn test -Pandroid-appium && newman run rasata-api.json",
      summary: "+90% mobile stability · API contracts clean",
      duration: "1.12s",
      checks: [
        {
          name: "appium/MultiDeviceAndroidTest.java",
          detail: "Cross-device UI & compatibility verified",
          time: "350ms",
        },
        {
          name: "postman/RasataPOSBillingSuite",
          detail: "Real-time reservation & shift APIs green",
          time: "290ms",
        },
        {
          name: "swagger/ContractValidation",
          detail: "All REST schemas & status codes matched",
          time: "240ms",
        },
        {
          name: "uat/FunctionalRegressionGate",
          detail: "End-to-end client release criteria met",
          time: "195ms",
        },
      ],
    },
    {
      id: "fullstack",
      label: "Full-Stack",
      command: "npm run build && npx prisma migrate status",
      summary: "RASATA SaaS · Zero critical rollbacks",
      duration: "1.24s",
      checks: [
        {
          name: "rasata/MultiTenantPOS.tsx",
          detail: "React + TypeScript + Tailwind responsive UI",
          time: "310ms",
        },
        {
          name: "api/NodePrismaRedisLayer",
          detail: "PostgreSQL + Redis caching verified",
          time: "340ms",
        },
        {
          name: "storage/CloudflareR2Bucket",
          detail: "Object storage uploads & signed URLs OK",
          time: "260ms",
        },
        {
          name: "deploy/RailwayProduction",
          detail: "GitHub workflow deployed cleanly",
          time: "220ms",
        },
      ],
    },
  ] as PipelineSuite[],

  projects: [
    {
      id: "rasata-pos",
      title: "RASATA — SaaS Restaurant & POS Platform",
      tagline: "Multi-Tenant Restaurant Reservation & Point-of-Sale System",
      category: "Full-Stack",
      featured: true,
      year: "2026",
      image: "/images/project-devflow.jpg",
      accent: "amber",
      summary:
        "Built and quality-assured an enterprise multi-tenant SaaS restaurant reservation and POS management platform from the ground up with real-time billing and shift workflows.",
      problem:
        "Restaurants needed a unified, fault-tolerant SaaS platform handling table reservations, live POS billing, and staff shift reconciliation without downtime during peak service hours.",
      solution:
        "Architected scalable Node.js & TypeScript backend APIs with Prisma ORM, PostgreSQL, Redis caching, and Cloudflare R2 object storage paired with a responsive React frontend—embedded with full API, functional, and regression QA before Railway deployment.",
      impact: [
        "Delivered end-to-end full-stack architecture, QA strategy, and production release as lead engineer.",
        "Achieved zero critical production rollbacks across client deployments via GitHub & Railway release workflows.",
        "Verified real-time billing, shift-management, and multi-tenant isolation through structured API & regression testing.",
      ],
      metrics: [
        { label: "Rollbacks", value: "0" },
        { label: "Architecture", value: "SaaS" },
        { label: "QA Scope", value: "Full SDLC" },
      ],
      tech: [
        "Node.js",
        "TypeScript",
        "React",
        "Prisma ORM",
        "PostgreSQL",
        "Redis",
        "Cloudflare R2",
        "Railway",
      ],
    },
    {
      id: "agritech-automation",
      title: "AgriTech Web Automation Framework",
      tagline: "Selenium WebDriver, Java & TestNG Regression Suite",
      category: "QA & Automation",
      featured: true,
      year: "2025",
      image: "/images/project-aegisqa.jpg",
      accent: "emerald",
      summary:
        "Modular Page Object Model (POM) test automation framework engineered for AgriTech web applications, integrated with Jenkins CI/CD, Postman API checks, and Jira.",
      problem:
        "Manual regression testing across complex AgriTech modules slowed down release cycles and left recurring UI and integration defects hard to catch before production.",
      solution:
        "Designed and optimized 40+ maintainable Selenium WebDriver + Java + TestNG test scripts using Page Object Model, wired into Jenkins CI/CD pipelines alongside Postman API validation and performance testing.",
      impact: [
        "Improved and optimized 40+ Selenium/Java/TestNG automated regression scripts on a clean POM architecture.",
        "Cut repetitive manual testing effort while validating module responsiveness under peak load conditions.",
        "Safeguarded production release reliability through continuous Jenkins CI/CD verification and Jira tracking.",
      ],
      metrics: [
        { label: "POM Scripts", value: "40+" },
        { label: "CI Gate", value: "Jenkins" },
        { label: "Coverage", value: "E2E + API" },
      ],
      tech: [
        "Selenium WebDriver",
        "Java",
        "TestNG",
        "Page Object Model",
        "Jenkins",
        "Postman",
        "Jira",
      ],
    },
    {
      id: "mobile-appium-automation",
      title: "Cross-Device Mobile Automation Suite",
      tagline: "Appium & Java Automated UI and API Validation for Android",
      category: "QA & Automation",
      featured: true,
      year: "2025",
      image: "/images/project-pulsegate.jpg",
      accent: "cyan",
      summary:
        "Automated Android mobile test framework built with Appium and Java to verify UI interactions and backend API integrations across diverse physical and virtual devices.",
      problem:
        "Fragmented Android screen sizes and OS behaviors caused hard-to-reproduce UI crashes and API integration failures that degraded mobile user stability.",
      solution:
        "Programmed reusable Appium and Java automation scripts covering critical touch workflows and API responses across multiple Android devices to isolate defects early.",
      impact: [
        "Increased overall mobile application stability by 90% through systematic automated regression runs.",
        "Identified and resolved critical cross-device compatibility bugs across multiple Android device profiles.",
        "Validated both frontend UI journeys and underlying API integrations within one cohesive test workflow.",
      ],
      metrics: [
        { label: "Stability Gain", value: "+90%" },
        { label: "Platform", value: "Android" },
        { label: "Engine", value: "Appium" },
      ],
      tech: ["Appium", "Java", "TestNG", "Android", "REST APIs", "Postman"],
    },
    {
      id: "adhd-handwriting-ai",
      title: "AI Handwriting ADHD Detection Platform",
      tagline: "Peer-Reviewed IEEE ICHORA 2026 Oral Presentation Research",
      category: "AI & Research",
      featured: true,
      year: "2026",
      image: "/images/project-adhd-ai.jpg",
      accent: "indigo",
      summary:
        "Co-authored an AI/Machine Learning diagnostic platform analyzing children's handwriting patterns to support early, non-invasive ADHD screening.",
      problem:
        "Early ADHD screening in children often relies on subjective questionnaires and delayed clinical assessments, creating barriers to timely intervention.",
      solution:
        "Designed and implemented an AI/ML model that extracts and evaluates spatial and kinematic features from children's handwriting samples to assist early screening.",
      impact: [
        "Accepted for oral presentation at the 8th International Congress on Human-Computer Interaction, Optimization and Robotic Applications (ICHORA 2026).",
        "Peer-reviewed research supported by the IEEE Turkey Section and Tokat Gaziosmanpaşa University (April 2026).",
        "Contributed a novel, data-driven screening approach bridging machine learning and human-computer interaction.",
      ],
      metrics: [
        { label: "Venue", value: "ICHORA '26" },
        { label: "Affiliation", value: "IEEE" },
        { label: "Format", value: "Oral Paper" },
      ],
      tech: ["Python", "Machine Learning", "AI Research", "Data Analysis", "HCI"],
    },
    {
      id: "garment-mern-store",
      title: "Garment Management & Online Store",
      tagline: "Scalable MERN-Stack Inventory & E-Commerce Platform",
      category: "Full-Stack",
      featured: false,
      year: "2024",
      image: "/images/project-garment.jpg",
      accent: "emerald",
      summary:
        "Full-stack garment inventory management system and customer-facing online storefront engineered with React, Node.js, MongoDB, and Tailwind CSS.",
      problem:
        "Manual stock sheets and disconnected storefronts led to overselling, slow order lookups, and inconsistent customer shopping experiences.",
      solution:
        "Constructed a unified MERN-stack web application synchronizing real-time inventory records with an optimized, responsive Tailwind CSS storefront.",
      impact: [
        "Streamlined end-to-end garment stock tracking and online order processing in one centralized system.",
        "Improved UI responsiveness and design consistency across desktop and mobile viewports with Tailwind CSS.",
        "Built modular REST endpoints and structured MongoDB schemas for reliable inventory updates.",
      ],
      metrics: [
        { label: "Stack", value: "MERN" },
        { label: "Database", value: "MongoDB" },
        { label: "Styling", value: "Tailwind" },
      ],
      tech: ["React.js", "Node.js", "MongoDB", "JavaScript", "Tailwind CSS", "REST API"],
    },
    {
      id: "online-travel-system",
      title: "Online Travel Management System",
      tagline: "Concurrent Vehicle & Hotel Booking Full-Stack Web App",
      category: "Full-Stack",
      featured: false,
      year: "2024",
      image: "/images/project-travel.jpg",
      accent: "cyan",
      summary:
        "Full-stack travel reservation platform enabling customers to search, coordinate, and book vehicles and hotels concurrently with relational data integrity.",
      problem:
        "Travelers often had to coordinate hotel stays and vehicle rentals separately, creating scheduling conflicts and double-booking risks.",
      solution:
        "Built and deployed a structured PHP & MySQL web application handling concurrent hotel and vehicle reservations with normalized relational booking workflows.",
      impact: [
        "Enabled unified concurrent vehicle and hotel bookings inside a single customer-facing web platform.",
        "Designed relational MySQL schemas ensuring clean booking state tracking and availability validation.",
        "Verified core reservation workflows across functional and edge-case booking scenarios.",
      ],
      metrics: [
        { label: "Bookings", value: "Concurrent" },
        { label: "Backend", value: "PHP" },
        { label: "Database", value: "MySQL" },
      ],
      tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Relational SQL"],
    },
  ] as ProjectItem[],

  about: {
    eyebrow: "About & Philosophy",
    title: "Built like a developer. Verified like an SDET.",
    paragraphs: [
      "I'm Gihan Banuka (Gihan Liyanage)—a QA Automation Engineer, SDET, and Full-Stack Software Engineer based in Colombo, Sri Lanka, holding a BSc (Hons) in Information Technology from SLIIT. Across roles at Ownit (Pvt) Ltd and SenzMate IoT Intelligence, I've architected production SaaS platforms while building Selenium, Appium, and CI/CD quality frameworks from the ground up.",
      "Beyond industry engineering, I co-authored an AI/ML research paper on handwriting-based ADHD detection accepted for oral presentation at IEEE-affiliated ICHORA 2026. Whether writing full-stack TypeScript or optimizing 40+ Page Object Model suites, I focus on one outcome: software that ships confidently and holds up in production.",
    ],
    principles: [
      {
        number: "01",
        title: "Quality Embedded Across the SDLC",
        description:
          "From API schema validation in Postman & Swagger to Jenkins release gates, I embed verification early so defects are resolved before they ever reach production.",
      },
      {
        number: "02",
        title: "Maintainable Automation Architecture",
        description:
          "Clean Page Object Model design, version-controlled test artifacts in Git/Bitbucket, and cross-device Appium suites keep regression pipelines fast and dependable.",
      },
      {
        number: "03",
        title: "Full-Stack Ownership to Production",
        description:
          "Understanding both application architecture (Node.js, React, Prisma, Redis) and failure modes lets me diagnose root causes faster and ship zero-rollback releases.",
      },
    ],
  },

  skillGroups: [
    {
      id: "qa",
      title: "Testing & Automation",
      subtitle: "Web, mobile, performance & structured QA frameworks",
      accent: "emerald",
      skills: [
        "Selenium WebDriver",
        "TestNG",
        "Appium (Mobile)",
        "Page Object Model (POM)",
        "Performance & Load Testing",
        "Regression & E2E",
        "Manual Testing",
        "UAT",
      ],
    },
    {
      id: "fullstack",
      title: "Full-Stack Web Engineering",
      subtitle: "Modern SaaS frontends, scalable APIs & data layers",
      accent: "cyan",
      skills: [
        "React.js",
        "Node.js",
        "TypeScript",
        "JavaScript",
        "Prisma ORM",
        "PostgreSQL",
        "Redis",
        "MongoDB",
        "MySQL",
        "Tailwind CSS",
        "HTML & CSS",
        "PHP",
      ],
    },
    {
      id: "languages",
      title: "Languages & AI / Research",
      subtitle: "Core programming languages & applied machine learning",
      accent: "indigo",
      skills: [
        "Java",
        "Python",
        "TypeScript",
        "Kotlin",
        "R",
        "Machine Learning",
        "Handwriting Pattern Analysis",
        "IEEE Research Writing",
      ],
    },
    {
      id: "devops",
      title: "API, CI/CD & Delivery Tools",
      subtitle: "Pipeline automation, cloud deployments & agile workflows",
      accent: "amber",
      skills: [
        "Postman",
        "Swagger",
        "Jenkins",
        "Git & GitHub",
        "Bitbucket",
        "Cloudflare R2",
        "Railway",
        "Agile / Scrum",
        "Jira",
      ],
    },
  ] as SkillGroup[],

  experience: [
    {
      role: "Software Engineer & QA Engineer (Full-Stack & QA)",
      company: "Ownit (Pvt) Ltd",
      location: "Sri Lanka",
      period: "Feb 2026 — Nov 2026",
      type: "Full-Time",
      summary:
        "Led end-to-end full-stack architecture, development, deployment, and continuous quality assurance for 2 complete production software platforms, including RASATA.",
      highlights: [
        "Architected and delivered 2 production platforms including RASATA (an enterprise SaaS restaurant reservation & POS management system).",
        "Engineered scalable backend APIs and responsive frontend interfaces using Node.js, TypeScript, React, Prisma ORM, Redis caching, and Cloudflare R2 object storage.",
        "Embedded continuous QA across the SDLC—designing test plans, executing API validation, running E2E functional/regression tests, and resolving defects prior to client delivery.",
        "Managed GitHub branching workflows and Railway release deployments with high system reliability and zero critical production rollbacks.",
      ],
      tech: [
        "Node.js",
        "TypeScript",
        "React",
        "Prisma ORM",
        "Redis",
        "Cloudflare R2",
        "Railway",
      ],
    },
    {
      role: "Quality Assurance Trainee",
      company: "SenzMate IoT Intelligence",
      location: "Colombo, Sri Lanka",
      period: "Jul 2025 — Jan 2026",
      type: "Full-Time",
      summary:
        "Scaled automated regression suites, executed peak-load performance testing across AgriTech modules, and safeguarded production Jenkins CI/CD releases.",
      highlights: [
        "Increased automated regression coverage and cut manual testing effort by improving and optimizing 40+ Selenium / Java / TestNG scripts built on the Page Object Model (POM).",
        "Validated application scalability and responsiveness under peak load by planning and executing performance and load testing across critical AgriTech modules.",
        "Safeguarded production release reliability by validating and monitoring Jenkins CI/CD pipelines prior to deployment.",
      ],
      tech: [
        "Selenium WebDriver",
        "Java",
        "TestNG",
        "POM",
        "Performance Testing",
        "Jenkins",
      ],
    },
    {
      role: "Intern Quality Assurance Automation Engineer",
      company: "SenzMate IoT Intelligence",
      location: "Colombo, Sri Lanka",
      period: "Jan 2025 — Jun 2025",
      type: "Internship",
      summary:
        "Strengthened functional, regression, integration, and API quality across Agile sprints while establishing version-controlled test traceability.",
      highlights: [
        "Designed, documented, and executed structured test cases across functional, regression, integration, and system testing for earlier defect detection.",
        "Accelerated defect resolution in an Agile/Scrum team by managing end-to-end API testing in Postman and tracking issues via Jira.",
        "Maintained test artifact integrity and cross-team traceability by version-controlling automation scripts and docs across Git, GitHub, and Bitbucket.",
      ],
      tech: ["Postman", "Jira", "Agile/Scrum", "Git", "GitHub", "Bitbucket"],
    },
  ] as ExperienceItem[],

  publication: {
    title: "AI-Driven Platform for Handwriting-Based ADHD Detection in Children",
    role: "Co-Author / Researcher",
    venue:
      "8th International Congress on Human-Computer Interaction, Optimization and Robotic Applications (ICHORA 2026)",
    organizer: "Supported by IEEE Turkey Section & Tokat Gaziosmanpaşa University",
    date: "April 2026",
    status: "Accepted for Oral Presentation",
    summary:
      "Designed and implemented an AI/Machine Learning model analyzing children's handwriting patterns to contribute a novel, non-invasive approach to early ADHD screening.",
    tags: ["IEEE Affiliated", "Oral Presentation", "AI / Machine Learning", "HCI"],
  } as PublicationItem,

  education: [
    {
      degree: "BSc (Hons) in Information Technology",
      institution: "Sri Lanka Institute of Information Technology (SLIIT)",
      period: "Sep 2022 — 2026",
      details: "Completed · GPA: 2.94 / 4.0 · Medium of Instruction: English",
    },
    {
      degree: "GCE Advanced Level (Physical Science)",
      institution: "Galahitiyawa Central College",
      period: "Jan 2019 — Mar 2022",
      details: "Combined Mathematics, Physics, Chemistry",
    },
    {
      degree: "GCE Ordinary Level",
      institution: "St. Sebastian's College, Kandana",
      period: "Jan 2013 — Dec 2018",
      details: "English: Credit 'C' Pass",
    },
  ] as EducationItem[],

  certifications: [
    {
      title: "Transitioning from Manual to Automation Testing",
      category: "QA Automation",
    },
    {
      title: "Learning Selenium & Test Automation Foundations",
      category: "Selenium",
    },
    {
      title: "Selenium Essential Training",
      category: "Selenium",
    },
    {
      title: "API Testing Foundation",
      category: "API QA",
    },
    {
      title: "Planning and Releasing Software with Jira",
      category: "Agile Testing",
    },
    {
      title: "Git Essential Training",
      category: "Version Control",
    },
    {
      title: "Java Programming",
      category: "Engineering",
    },
  ],
};
