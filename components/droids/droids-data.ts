export interface Droid {
  name: string;
  description: string;
  category: string;
  live?: string;
  github?: string;
  skillFolder?: string;
}

export const droids: Droid[] = [
  {
    name: "Design Engineer",
    description:
      "A Factory AI Droid skill for building beautiful, consistent product UIs (not landing pages) with shadcn/ui conventions and monotone aesthetics",
    category: "Skill",
    skillFolder: "design-engineer",
  },
  {
    name: "Code Architect",
    description:
      "Scaffold entire projects with best practices, folder structures, and boilerplate that actually makes sense",
    category: "Skill",
  },
  {
    name: "Debug Detective",
    description:
      "Hunt down bugs with systematic analysis, stack trace parsing, and root cause identification",
    category: "Skill",
  },
  {
    name: "API Whisperer",
    description:
      "Design and integrate RESTful and GraphQL APIs with proper error handling and type safety",
    category: "Skill",
  },
  {
    name: "Test Pilot",
    description:
      "Write comprehensive test suites with edge cases, mocks, and coverage that actually catches bugs",
    category: "Skill",
  },
  {
    name: "Perf Optimizer",
    description:
      "Profile, analyze, and optimize code for speed, memory, and bundle size improvements",
    category: "Skill",
  },
  {
    name: "Doc Writer",
    description:
      "Generate clear documentation, READMEs, and inline comments that future you will thank you for",
    category: "Skill",
  },
  {
    name: "Refactor Pro",
    description:
      "Transform legacy code into clean, maintainable architecture without breaking anything",
    category: "Skill",
  },
];
