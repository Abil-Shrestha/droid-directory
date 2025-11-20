export interface Droid {
  name: string
  description: string
  category: string
  live?: string
  github?: string
}

export const droids: Droid[] = [
  {
    name: "Component Builder",
    description: "Automatically generate React components with proper TypeScript types and accessibility features",
    category: "Development",
    live: "#"
  },
  {
    name: "Design Token Manager",
    description: "Sync design tokens between Figma and your codebase with automatic variable generation",
    category: "Design",
    live: "#"
  },
  {
    name: "Color Palette Generator",
    description: "Create accessible color systems with contrast checking and semantic naming conventions",
    category: "Design",
    live: "#"
  },
  {
    name: "Typography Scaler",
    description: "Generate responsive type scales with fluid sizing and optimal line heights for readability",
    category: "Design",
    live: "#"
  },
  {
    name: "Icon System Optimizer",
    description: "Convert and optimize SVG icons into React components with consistent sizing and styling",
    category: "Assets",
    live: "#"
  },
  {
    name: "Spacing Calculator",
    description: "Generate harmonious spacing scales based on your base unit and golden ratio principles",
    category: "Layout",
    live: "#"
  },
  {
    name: "Theme Switcher",
    description: "Implement dark mode and theme variants with smooth transitions and preference persistence",
    category: "Features",
    live: "#"
  },
  {
    name: "A11y Auditor",
    description: "Scan components for accessibility issues and suggest WCAG-compliant improvements",
    category: "Quality",
    live: "#"
  },
  {
    name: "Animation Choreographer",
    description: "Create consistent motion design with predefined easing curves and duration scales",
    category: "Motion",
    live: "#"
  },
  {
    name: "Documentation Generator",
    description: "Auto-generate component docs with live examples and interactive prop tables",
    category: "Documentation",
    live: "#"
  },
  {
    name: "Grid System Builder",
    description: "Build flexible grid layouts with breakpoint management and responsive behavior",
    category: "Layout",
    live: "#"
  },
  {
    name: "Style Linter",
    description: "Enforce design system consistency across your codebase with custom ESLint rules",
    category: "Quality",
    live: "#"
  }
]
