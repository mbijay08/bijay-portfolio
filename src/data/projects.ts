export type Project = {
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  tech: string[];
  highlights: string[];
  image: string;
  codeUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "playwright-framework",
    title: "Automation Framework (Playwright)",
    shortDesc:
      "Scalable UI test framework with retries, reporting, parallel runs, and CI integration.",
    longDesc:
      "A production-style UI automation framework designed for stability and scale. Includes structured fixtures, test organization, reliable selectors, environment configs, and pipeline-ready reporting.",
    tech: ["Playwright", "TypeScript", "CI/CD"],
    highlights: [
      "Parallel execution and retry strategy to reduce flaky failures",
      "HTML reporting + artifacts (screenshots/videos) for debugging",
      "Environment-based configuration (dev/stage/prod) and secrets handling",
      "CI integration to gate merges and prevent regressions",
    ],
    image: "/projects/playwright-framework.png",
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    slug: "api-regression-suite",
    title: "API Regression Suite",
    shortDesc:
      "API test suite with validation, negative tests, and pipeline gating to prevent regressions.",
    longDesc:
      "An API regression suite focused on correctness, contract validation, and fast feedback. Covers happy path + negative testing, uses clean test data setup, and runs automatically in CI.",
    tech: ["Java", "Rest Assured", "Jenkins"],
    highlights: [
      "Contract + schema validation to catch breaking changes early",
      "Clear test naming + grouping for fast triage",
      "CI pipeline gating with test reports published per run",
      "Extensible utilities for auth, common assertions, and data setup",
    ],
    image: "/projects/api-regression-suite.png",
    codeUrl: "#",
  },
  {
    slug: "fullstack-mini-app",
    title: "Full-Stack Mini App",
    shortDesc: "CRUD app with auth to showcase full-stack fundamentals.",
    longDesc:
      "A small full-stack application to demonstrate fundamentals: routing, validation, database CRUD, and authentication. Built to be readable and deployable.",
    tech: ["Next.js", "React", "Postgres"],
    highlights: [
      "CRUD operations with validation and clean UI states",
      "Authentication flow and protected routes",
      "Database persistence with clear schema and migrations",
      "Deployed with a simple CI workflow",
    ],
    image: "/projects/fullstack-mini-app.png",
    codeUrl: "#",
  },
];
