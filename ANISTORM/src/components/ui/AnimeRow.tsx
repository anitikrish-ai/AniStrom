"use client";

import React, { useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimeRowProps {
  title: string;
  subtitle?: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function AnimeRow({ title, subtitle, href, children, className }: AnimeRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.75;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  }, []);

  return (
    <section className={cn("relative group/row", className)}>
      {/* Header */}
      <div className="section-container flex items-center justify-between mb-4">
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && (
            <p className="text-sm text-storm-text-secondary mt-0.5">{subtitle}</p>
          )}
        </div>
        {href && (
          <a
            href={href}
            className="text-sm font-medium text-storm-accent hover:text-storm-accent-light transition-colors"
          >
            View All →
          </a>
        )}
      </div>

      {/* Scroll Container */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-1 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-white/10"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-1 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-white/10"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Items */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto hide-scrollbar px-4 sm:px-6 lg:px-8"
        >
          {children}
        </div>
      </div>
    </section>
  );
}
