"use client";

import React from "react";

import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn("skeleton", className)} />;
}

export function AnimeCardSkeleton({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-[140px]",
    md: "w-[180px]",
    lg: "w-[220px]",
  };
  const heightClasses = {
    sm: "h-[200px]",
    md: "h-[260px]",
    lg: "h-[320px]",
  };

  return (
    <div className={cn("flex-shrink-0", sizeClasses[size])}>
      <Skeleton className={cn("w-full rounded-2xl", heightClasses[size])} />
      <Skeleton className="h-4 w-3/4 mt-2 rounded-lg" />
      <Skeleton className="h-3 w-1/2 mt-1.5 rounded-lg" />
    </div>
  );
}

export function AnimeCardGridSkeleton({ count = 12, size = "md" }: { count?: number; size?: "sm" | "md" | "lg" }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <AnimeCardSkeleton key={i} size={size} />
      ))}
    </div>
  );
}

export function AnimeRowSkeleton({ count = 7 }: { count?: number }) {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <AnimeCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px]">
      <Skeleton className="w-full h-full rounded-none" />
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 space-y-4">
        <Skeleton className="h-6 w-20 rounded-lg" />
        <Skeleton className="h-10 w-80 rounded-lg" />
        <Skeleton className="h-4 w-96 max-w-full rounded-lg" />
        <Skeleton className="h-4 w-72 rounded-lg" />
        <div className="flex gap-3 pt-2">
          <Skeleton className="h-12 w-36 rounded-2xl" />
          <Skeleton className="h-12 w-36 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function EpisodeListSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="h-16 w-full rounded-xl" />
      ))}
    </div>
  );
}

export function PlayerSkeleton() {
  return (
    <div className="w-full aspect-video rounded-2xl skeleton" />
  );
}

export function DetailsSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="w-full h-[400px] rounded-none" />
      <div className="section-container space-y-6">
        <div className="flex gap-6">
          <Skeleton className="w-[200px] h-[300px] rounded-2xl flex-shrink-0" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-8 w-3/4 rounded-lg" />
            <Skeleton className="h-4 w-1/2 rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-2/3 rounded-lg" />
            <div className="flex gap-2 pt-4">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-20 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
