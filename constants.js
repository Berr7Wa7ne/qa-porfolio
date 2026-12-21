export const METADATA = {
  author: "Uke Cosmas",
  title: "Uke Cosmas | Senior QA Automation Engineer",
  description:
    "Uke Cosmas is a Senior QA Automation Engineer with a strong software engineering background, specialising in web and mobile test automation, API testing, exploratory testing, CI/CD quality gates, and reliable software delivery.",

  siteUrl: "#",
  twitterHandle: "#",

  keywords: [
    "Uke Cosmas",
    "Senior QA Automation Engineer",
    "QA Engineer",
    "Software Quality Assurance",
    "Software Development Engineer in Test",
    "SDET",
    "Test Automation Engineer",
    "Software Testing",
    "Manual Testing",
    "Exploratory Testing",
    "API Testing",
    "Mobile Testing",
    "Regression Testing",
    "End-to-End Testing",
    "Playwright",
    "Selenium",
    "Appium",
    "Postman",
    "TypeScript",
    "GitHub Actions",
    "CircleCI",
    "CI/CD",
    "Software Engineering",
    "Full Stack Developer",
    "Portfolio",
  ].join(", "),

  image:
    "https://res.cloudinary.com/dywdhyojt/image/upload/v1721378510/social-preview.png",

  language: "English",
  themeColor: "#000000",
};

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Projects",
    ref: "projects",
  },
  {
    name: "Work",
    ref: "work",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const TYPED_STRINGS = [
  "A Senior QA Automation Engineer",
  "I break things so users don't have to",
  "Building trust through automation",
  "A quality-driven Software Engineer",
  "Making complex software reliable",
];

export const SOCIAL_LINKS = [
  {
    name: "mail",
    url: "mailto:#", // TODO: add your real email, e.g. mailto:you@example.com
  },
  {
    name: "linkedin",
    url: "#", // TODO: add your LinkedIn URL
  },
  {
    name: "github",
    url: "#", // TODO: add your GitHub URL
  },
  {
    name: "instagram",
    url: "#",
  },
  {
    name: "twitter",
    url: "#",
  },
];

export const SKILLS = {
  languagesAndTools: [
    "typescript",
    "javascript",
    "postman",
    "swagger",
    "jira",
    "github-actions",
    "circleci",
    "allure",
    "nodejs",
    "vscode",
    "figma",
  ],

  librariesAndFrameworks: [
    "playwright",
    "selenium",
    "appium",
    "jest",
    "testing-library",
    "react",
    "nextjs",
    "express",
    "tailwindcss",
    "tanstack",
  ],

  databases: [
    "postgresql",
    "mysql",
    "supabase",
    "mongodb",
    "sqlite",
  ],

  other: [
    "git",
    "github",
    "docker",
    "linux",
    "prisma",
    "cursor",
    "claude-code",
    "github-copilot",
  ],
};

export const PROJECTS = [
  {
    name: "Chess n Mates",
    logoKey: "chessnmates",
    techStack: [
      "typescript",
      "nextjs",
      "supabase",
      "postgresql",
      "sqlite",
      "git",
    ],
    description:
      "Led quality assurance for a chess tournament management platform serving a WhatsApp community of over 150 members. Conducted manual, exploratory, functional, API, and integration testing across player registration, automated fixtures, player pairings, standings, score submission, and rating calculations. Validated Chess.com and Lichess integrations, tested WhatsApp bot functionality, and documented defects and quality improvement opportunities. Currently defining automated regression coverage and CI/CD quality gates to support product reliability and future scalability.",
    link: "https://www.chessnmates.com.ng",
  },

  {
    name: "QampusPlus",
    logoKey: "qampusplus",
    techStack: [
      "playwright",
      "jest",
      "testing-library",
      "jira",
      "github-actions",
      "typescript",
      "nextjs",
    ],
    description:
      "Designed and maintained automated end-to-end, unit, and integration tests for a multi-module school management platform. Validated critical workflows across Parent, Teacher, and Student roles using Playwright, including role-based permissions, academic results, student records, and financial operations. Verified API integrations between academic, finance, and administrative modules, conducted manual testing of live dashboards, and integrated automated quality checks into GitHub Actions CI pipelines to identify regressions before deployment.",
    link: "https://www.qampusplus.com/",
  },

  {
    name: "QampusPay",
    logoKey: "qampuspay",
    techStack: [
      "playwright",
      "jest",
      "testing-library",
      "postman",
      "jira",
      "typescript",
      "github-actions",
    ],
    description:
      "Conducted manual, functional, and integration testing for a school fee collection platform, validating payment tracking, invoicing, tuition, hostel fees, and financial calculations. Developed unit and integration tests using Jest and React Testing Library, supported regression testing, and documented defects in Jira with clear reproduction steps and supporting evidence. Verified fixes and financial workflows to ensure reliable payment processing before deployment.",
    link: "https://qampuspay.com/",
  },

  {
    name: "Occupy",
    logoKey: "occupy",
    techStack: [
      "appium",
      "selenium",
      "playwright",
      "postman",
      "jira",
      "typescript",
      "nextjs",
      "postgresql",
    ],
    description:
      "Performed mobile and web quality assurance for an estate-based e-commerce platform serving over 2,000 active residents. Maintained and extended Appium mobile automation and Selenium web regression suites, alongside Playwright end-to-end tests covering order placement, payment processing, and delivery workflows. Conducted manual, exploratory, and API testing using Postman, documented defects in Jira and GitHub Issues, and leveraged firsthand knowledge of the administrative dashboard codebase to investigate integration risks and application failures.",
    link: "https://occupyestate.com",
  },

  {
    name: "TRX",
    logoKey: "trx",
    techStack: [
      "postman",
      "typescript",
      "nextjs",
      "tailwindcss",
    ],
    description:
      "Contributed to quality assurance for a multi-role fintech platform spanning buyer, seller, financier, and administrative workflows. Conducted user acceptance testing, functional testing, defect investigation, and fix verification while leveraging frontend development experience to investigate application behaviour and identify integration risks.",
    link: "https://trx-platform-two.vercel.app/login",
  },

  {
    name: "Moverse Agent",
    logoKey: "moverse-agent",
    techStack: [
      "nextjs",
      "supabase",
      "typescript",
      "nodejs",
    ],
    description:
      "Designed and developed a shared WhatsApp customer support inbox using the WhatsApp Business API and Supabase. The platform enables multiple support agents to manage customer conversations from a shared business number, with real-time message synchronisation across the application. Demonstrates practical experience with webhook integrations, API-driven architecture, real-time data management, and multi-user application workflows.",
    link: "https://moverse-agent.vercel.app/",
  },

  {
    name: "Moverse Portfolio",
    logoKey: "moverse-portfolio",
    techStack: [
      "nextjs",
      "sanity",
      "tailwindcss",
      "git",
    ],
    description:
      "Independently designed, developed, and deployed a corporate portfolio platform for Moverse Technologies using Next.js and Sanity CMS. Implemented a CI/CD deployment workflow, responsive interfaces, content management capabilities, and customer engagement features. The project demonstrates end-to-end software development, deployment, and product delivery capabilities.",
    link: "https://moversehaste.com/",
  },
];

export const WORK_CONTENTS = {
  CHESSNMATES: [
    {
      title: "Chess n Mates",
      description:
        "Chess n Mates is an independently developed chess tournament management platform serving a WhatsApp community of over 150 members. The platform supports tournament administration, automated fixtures, player pairings, standings, score submission, and player rating management.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          QA Engineer & Product Developer
        </div>
      ),
    },
    {
      title: "Manual & Exploratory Testing",
      description:
        "Conducted comprehensive manual, exploratory, and functional testing across critical tournament workflows, including player registration, automated fixtures, player pairings, score submission, standings, and rating calculations. Validated competition formats and scoring rules to identify edge cases and inconsistencies affecting tournament integrity.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Ensuring Tournament Integrity
        </div>
      ),
    },
    {
      title: "API & Integration Testing",
      description:
        "Performed API and integration testing across Chess.com and Lichess integrations, verifying player information, ratings, game formats, and time-control data. Tested WhatsApp bot functionality and its integration with the tournament management platform to ensure accurate information retrieval and reliable user interactions.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Reliable Third-Party Integrations
        </div>
      ),
    },
    {
      title: "Quality Engineering & Product Ownership",
      description:
        "Documented exploratory testing findings, defects, reproduction steps, and quality improvement opportunities. Defined a test automation roadmap prioritising critical regression scenarios, API validation, and planned CI/CD quality gates. Independently developed the platform, leveraging code-level expertise to investigate defects, anticipate integration risks, and improve product reliability.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Building Quality into the Product
        </div>
      ),
    },
  ],

  TECHVIBES: [
    {
      title: "Techvibes International Limited",
      description:
        "Techvibes International Limited is a technology solutions and transaction services company building digital platforms for identity management, revenue systems, enterprise management, and process automation.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Senior QA Automation Engineer
        </div>
      ),
    },
    {
      title: "Test Automation Architecture",
      description:
        "Designed and implemented comprehensive end-to-end and regression automation frameworks using Playwright, TypeScript, and Jest across a multi-module enterprise ecosystem. Developed reusable testing infrastructure to validate critical user journeys, role-based permissions, and cross-module integrations, identifying silent failures before production releases.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Scalable Test Automation
        </div>
      ),
    },
    {
      title: "Manual, API & Database Testing",
      description:
        "Conducted manual, exploratory, functional, and integration testing across enterprise applications. Verified API integrations between academic, financial, and administrative modules, performed PostgreSQL database validation, investigated complex application defects, and verified fixes across critical business workflows.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Quality Beyond the User Interface
        </div>
      ),
    },
    {
      title: "CI/CD & Release Quality",
      description:
        "Integrated automated regression tests, quality gates, and pre-deployment validation into GitHub Actions CI pipelines. Investigated test failures, communicated release risks, and collaborated with developers and product stakeholders to improve software reliability and prevent regressions.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Continuous Testing & Reliable Releases
        </div>
      ),
    },
    {
      title: "AI-Assisted Quality Engineering",
      description:
        "Leveraged AI-assisted engineering tools to accelerate automated test development, framework maintenance, debugging, and code reviews. Applied rigorous human verification to AI-generated outputs, ensuring correctness, maintainability, and reliable test coverage.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          AI-Assisted Engineering, Human-Verified Quality
        </div>
      ),
    },
  ],

  OCCUPY: [
    {
      title: "Occupy Technologies",
      description:
        "Occupy is an estate-based e-commerce and operational management platform enabling residents to order groceries and household items for doorstep delivery, serving over 2,000 active residents.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          QA Automation Engineer
        </div>
      ),
    },
    {
      title: "Mobile Test Automation",
      description:
        "Maintained and extended automated mobile regression test suites using Appium, validating critical application functionality and end-to-end user journeys across order placement, payment processing, and delivery management.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Mobile Quality Assurance with Appium
        </div>
      ),
    },
    {
      title: "Web Test Automation",
      description:
        "Maintained Selenium web regression suites and developed automated end-to-end tests using Playwright and TypeScript. Validated multi-step resident workflows, identified regression risks, and conducted manual, exploratory, and functional testing across web applications.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Reliable Web Experiences
        </div>
      ),
    },
    {
      title: "API Testing & Defect Management",
      description:
        "Tested RESTful API endpoints using Postman, validating payload structures, authentication, authorisation, and third-party checkout integrations. Documented, tracked, and triaged defects using Jira and GitHub Issues, providing clear reproduction steps and supporting evidence.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          API Reliability & Defect Investigation
        </div>
      ),
    },
    {
      title: "Software Engineering Background",
      description:
        "Originally contributed to the development of the platform's administrative dashboard using React, Next.js, Node.js, Prisma, and PostgreSQL. Leveraged firsthand knowledge of the application architecture and codebase to strengthen automated testing infrastructure, investigate complex defects, and anticipate integration risks.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Code-Level Understanding of Software Quality
        </div>
      ),
    },
  ],
};

export const GTAG = "#"; // TODO: add your own Google Analytics tag if you use one