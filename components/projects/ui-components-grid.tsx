"use client";
import Link from "next/link";
import { UiComponent } from "@/components/ui/ui-components-data";
import { cn } from "@/lib/utils";

interface UiComponentsGridProps {
  items: UiComponent[];
}

export default function UiComponentsGrid({ items }: UiComponentsGridProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map((item) => {
          const cardClasses = cn(
                "group relative overflow-hidden rounded-2xl border border-neutral-200/60 bg-gradient-to-br",
                "from-neutral-50 via-white to-neutral-100/60 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900",
                "shadow-[0_20px_60px_-40px_rgba(0,0,0,0.5)] transition-transform duration-200",
                item.link ? "hover:-translate-y-1 focus-visible:-translate-y-1" : ""
              );

          const content = (
            <>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.15),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(236,72,153,0.12),transparent_30%)]" />
              </div>

              <div className="relative flex flex-col h-full p-5 gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/70 dark:border-neutral-800/70 px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-200 bg-white/50 dark:bg-neutral-900/70 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    UI Component
                  </div>
                  {item.status && (
                    <span className="text-[11px] uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400">
                      {item.status}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] uppercase tracking-[0.08em] px-3 py-1 rounded-full border border-neutral-200/70 dark:border-neutral-800/70 text-neutral-700 dark:text-neutral-300 bg-white/50 dark:bg-neutral-900/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.link && (
                  <span className="text-sm font-medium text-neutral-800 dark:text-neutral-100 inline-flex items-center gap-2">
                    View
                    <span aria-hidden className="transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1">→</span>
                  </span>
                )}
              </div>
            </>
          );

          if (item.link) {
            return (
              <Link key={item.name} href={item.link} className={cardClasses}>
                {content}
              </Link>
            );
          }

          return (
            <div key={item.name} className={cardClasses}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
