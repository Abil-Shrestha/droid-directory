"use client";
import { TextEffect } from "@/components/ui/text-effect";
import { cn } from "@/lib/utils";
import React, { useRef } from "react";

interface GridHeaderDroidsProps {
  title: string;
  className?: string;
}

export default function GridHeaderDroids({
  title,
  className,
}: GridHeaderDroidsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Number of columns and rows for the grid - increased for bigger header
  const columns = 12;
  const rows = 6;

  // Define the clear area in the middle (as percentages)
  const clearArea = {
    left: 8.4, // 25% from left
    right: 91.66, // 75% from left (so 25% from right)
    top: 16.9, // 25% from top
    bottom: 83.3, // 75% from top (so 25% from bottom)
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-96 overflow-hidden", className)}
    >
      {/* Grid container */}
      <div className="absolute inset-0 bg-white dark:bg-black">
        {/* Vertical lines */}
        {Array.from({ length: columns - 1 }).map((_, index) => {
          const position = ((index + 1) * 100) / columns;

          // Skip lines that would cross through the clear area
          if (position > clearArea.left && position < clearArea.right) {
            return (
              <React.Fragment key={`v-line-${index}`}>
                {/* Top segment */}
                <div
                  className="absolute w-px bg-neutral-400 dark:bg-neutral-500"
                  style={{
                    left: `${position}%`,
                    top: 0,
                    height: `${clearArea.top}%`,
                    opacity: 0.5,
                  }}
                />
                {/* Bottom segment */}
                <div
                  className="absolute w-px bg-neutral-400 dark:bg-neutral-500"
                  style={{
                    left: `${position}%`,
                    top: `${clearArea.bottom}%`,
                    bottom: 0,
                    opacity: 0.5,
                  }}
                />
              </React.Fragment>
            );
          }

          // Full-height lines outside the clear area
          return (
            <div
              key={`v-line-${index}`}
              className="absolute h-full w-px bg-neutral-400 dark:bg-neutral-500"
              style={{
                left: `${position}%`,
                opacity: 0.5,
              }}
            />
          );
        })}

        {/* Horizontal lines */}
        {Array.from({ length: rows - 1 }).map((_, index) => {
          const position = ((index + 1) * 100) / rows;

          // Skip lines that would cross through the clear area
          if (position > clearArea.top && position < clearArea.bottom) {
            return (
              <React.Fragment key={`h-line-${index}`}>
                {/* Left segment */}
                <div
                  className="absolute h-px bg-neutral-400 dark:bg-neutral-500"
                  style={{
                    top: `${position}%`,
                    left: 0,
                    width: `${clearArea.left}%`,
                    opacity: 0.5,
                  }}
                />
                {/* Right segment */}
                <div
                  className="absolute h-px bg-neutral-400 dark:bg-neutral-500"
                  style={{
                    top: `${position}%`,
                    left: `${clearArea.right}%`,
                    right: 0,
                    opacity: 0.5,
                  }}
                />
              </React.Fragment>
            );
          }

          // Full-width lines outside the clear area
          return (
            <div
              key={`h-line-${index}`}
              className="absolute w-full h-px bg-neutral-400 dark:bg-neutral-500"
              style={{
                top: `${position}%`,
                opacity: 0.5,
              }}
            />
          );
        })}
      </div>

      {/* Title centered in the grid */}
      <div className="absolute inset-0 flex items-center justify-center z-10 px-8">
        <h1 className="text-7xl md:text-9xl lg:text-9xl font-medium text-neutral-900 dark:text-white max-w-5xl text-center tracking-[-0.022em]">
          <TextEffect per="word" preset="blur" speedReveal={0.35} delay={0.3}>
            {title.replace(/ry$/, "r\u200Ay")}
          </TextEffect>
        </h1>
      </div>
    </div>
  );
}
