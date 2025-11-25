import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/styles/grid-overrides.css";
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
  metadataBase: new URL("https://abilshr.com"),
  title: "Projects | Abil Shrestha",
  description:
    "Project section of Abil Shrestha, design engineer based in New York.",
  openGraph: {
    type: "website",
    url: "https://abilshr.com",
    title: "Abil Shrestha | Portfolio Website",
    description:
      "Personal website of Abil Shrestha, design engineer based in New York.",
    siteName: "Abil Shrestha",
    images: {
      url: "https://ogabilshr.s3.us-east-2.amazonaws.com/og_dark.png",
      width: 1200,
      height: 628,
      alt: "Abil Shrestha OG Image",
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Abil Shrestha | Portfolio Website",
    description:
      "Personal website of Abil Shrestha, design engineer based in New York.",
    images: {
      url: "https://ogabilshr.s3.us-east-2.amazonaws.com/og_dark.png",
      width: 1200,
      height: 628,
      alt: "Abil Shrestha OG Image",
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
  verification: {},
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
