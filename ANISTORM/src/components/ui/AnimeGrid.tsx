"use client";

import React, { memo } from "react";
import { AnimeCard } from "./AnimeCard";
import type { AnimeCard as AnimeCardType } from "@/types";
import { cn } from "@/lib/utils";

interface AnimeGridProps {
  items: AnimeCardType[];
  size?: "sm" | "md" | "lg";
  showRank?: boolean;
  className?: string;
}

export const AnimeGrid = memo(function AnimeGrid({ items, size = "md", showRank = false, className }: AnimeGridProps) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:gap-5",
        size === "sm"
          ? "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-8"
          : size === "md"
          ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
        className
      )}
    >
      {items.map((anime, index) => (
        <AnimeCard
          key={anime.id}
          anime={anime}
          index={index}
          size={size}
          showRank={showRank}
          rank={showRank ? index + 1 : undefined}
        />
      ))}
    </div>
  );
});
