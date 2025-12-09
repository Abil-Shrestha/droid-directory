import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/styles/grid-overrides.css";
import "@/components/liquid-glass/liquid.css";
import { ThemeProvider } from "@/components/fragments/theme-provider";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/react";
import { CommandMenu } from "@/components/fragments/command-menu";
import Grid from "@/components/sections/Grid";
import { TailwindIndicator } from "@/components/ui/tailwind-indicator";
import ProgressiveBlur from "@/components/fragments/progressiveBlur";
import { Toaster } from "sonner";
import GridHeaderDroids from "@/components/projects/grid-header-droids";
import PatternBorderDroids from "@/components/projects/pattern-border-droids";
import DroidsFooter from "@/components/projects/droids-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://droids.directory"),
  title: "Droid's Directory | AI Skills for Factory AI & Claude Code",
  description:
    "A curated collection of AI skills and droids for Factory AI, Claude Code, and other coding agents. Copy-paste ready skills to supercharge your AI-assisted development.",
  keywords: [
    "Factory AI",
    "Claude Code",
    "AI skills",
    "coding agents",
    "droids",
    "AI development",
    "design system",
    "shadcn",
  ],
  openGraph: {
    type: "website",
    url: "https://droids.directory",
    title: "Droid's Directory | AI Skills for Factory AI & Claude Code",
    description:
      "A curated collection of AI skills and droids for Factory AI, Claude Code, and other coding agents. Copy-paste ready skills to supercharge your AI-assisted development.",
    siteName: "Droid's Directory",
    images: {
      url: "/og-droids.png",
      width: 1200,
      height: 630,
      alt: "Droid's Directory - AI Skills for Coding Agents",
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Droid's Directory | AI Skills for Factory AI & Claude Code",
    description:
      "A curated collection of AI skills and droids for Factory AI, Claude Code, and other coding agents. Copy-paste ready skills to supercharge your AI-assisted development.",
    images: {
      url: "/og-droids.png",
      width: 1200,
      height: 630,
      alt: "Droid's Directory - AI Skills for Coding Agents",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={cn(
          "min-h-screen bg-white dark:bg-black antialiased",
          geistSans.variable,
          geistMono.variable
        )}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen [&:has(*:hover)]:scroll-smooth ">
            <ProgressiveBlur />
            <div className="flex-grow px-4 md:px-8 lg:px-12">
              <div className="my-4 md:my-8 flex h-full flex-col max-w-[1800px] mx-auto">
                <Grid.System guideWidth={1.5} maxWidth={1600}>
                  <Grid columns={1} rows={2} className="relative">
                    <div className="flex h-full w-[calc(100%-1.5px)] flex-col justify-between relative ">
                      <GridHeaderDroids title="Droid's Directory" />
                      <PatternBorderDroids />
                    </div>
                    <Grid.Cell
                      column="1"
                      row="2"
                      solid
                      className="no-padding !-mb-[0.3px] "
                    >
                      <div className="flex h-full w-full flex-col justify-between relative ">
                        <main className="flex h-fit w-full flex-col ">
                          {children}
                        </main>
                      </div>
                    </Grid.Cell>
                  </Grid>
                </Grid.System>
                <div className="h-[120px] md:h-[160px] lg:h-[200px] w-full mt-8">
                  <DroidsFooter />
                </div>
                <Toaster richColors />
                <CommandMenu />
              </div>
            </div>
            <Analytics />
            <TailwindIndicator />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
