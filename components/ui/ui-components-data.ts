export interface UiComponent {
  name: string;
  summary: string;
  tags: string[];
  status?: "Beta" | "Draft" | "Release";
  link?: string;
}

export const uiComponents: UiComponent[] = [
  {
    name: "Signal Card",
    summary: "Data-forward card layout with stacked metrics, pill badge, and subtle chrome for dashboards.",
    tags: ["card", "metrics", "dashboard"],
    status: "Beta",
  },
  {
    name: "Ribbon Section",
    summary: "Wide hero ribbon with offset headline, muted grid backing, and CTA rail for landing slices.",
    tags: ["hero", "layout", "cta"],
    status: "Draft",
  },
  {
    name: "Palette Panel",
    summary: "Stacked swatch panel for theming previews with contrast-safe chips and quick metadata.",
    tags: ["palette", "preview", "theme"],
    status: "Release",
    link: "https://ui.shadcn.com",
  },
];
