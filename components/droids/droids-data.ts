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
      "A cursor skill for building beautiful, consistent UIs with shadcn/ui conventions and monotone aesthetics",
    category: "Skill",
    skillFolder: "design-engineer",
  },
  {
    name: "Design Token Manager",
    description:
      "Sync design tokens between Figma and your codebase with automatic variable generation",
    category: "Design",
  },
  {
    name: "Color Palette Generator",
    description:
      "Create accessible color systems with contrast checking and semantic naming conventions",
    category: "Design",
  },
  {
    name: "Typography Scaler",
    description:
      "Generate responsive type scales with fluid sizing and optimal line heights for readability",
    category: "Design",
  },
  {
    name: "Icon System Optimizer",
    description:
      "Convert and optimize SVG icons into React components with consistent sizing and styling",
    category: "Assets",
  },
  {
    name: "Spacing Calculator",
    description:
      "Generate harmonious spacing scales based on your base unit and golden ratio principles",
    category: "Layout",
  },
  {
    name: "Theme Switcher",
    description:
      "Implement dark mode and theme variants with smooth transitions and preference persistence",
    category: "Features",
  },
  {
    name: "A11y Auditor",
    description:
      "Scan components for accessibility issues and suggest WCAG-compliant improvements",
    category: "Quality",
  },
];
