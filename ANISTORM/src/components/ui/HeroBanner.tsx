"use client";

import React, { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Info, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { cn, getImageUrl, getRatingColor } from "@/lib/utils";
import type { CarouselItem } from "@/types";

interface HeroBannerProps {
  items: CarouselItem[];
  autoPlayInterval?: number;
}

export function HeroBanner({ items, autoPlayInterval = 7000 }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToSlide = useCallback(
    (index: number) => {
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
    },
    [currentIndex]
  );

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(timer);
  }, [nextSlide, autoPlayInterval]);

  if (items.length === 0) return null;

  const current = items[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "30%" : "-30%",
      opacity: 0,
      scale: 1.05,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? "30%" : "-30%",
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.6 },
    }),
  };

  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      {/* Background Image */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <Image
            src={getImageUrl(current.bannerImage || current.image)}
            alt={current.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Overlays */}
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 hero-gradient-bottom" />
          <div className="absolute inset-0 bg-gradient-to-t from-storm-bg via-transparent to-storm-bg/30" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="section-container pb-16 md:pb-24 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-2xl"
            >
              {/* Badges */}
              <div className="flex items-center gap-3 mb-3">
                {current.rating && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-sm">
                    <Star className={cn("w-3.5 h-3.5 fill-current", getRatingColor(current.rating))} />
                    <span className={cn("text-sm font-semibold", getRatingColor(current.rating))}>
                      {current.rating.toFixed(1)}
                    </span>
                  </div>
                )}
                {current.type && (
                  <span className="px-2.5 py-1 rounded-lg bg-storm-accent/20 text-storm-accent text-xs font-semibold uppercase backdrop-blur-sm">
                    {current.type}
                  </span>
                )}
                {current.year && (
                  <span className="text-sm text-storm-text-secondary">{current.year}</span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-storm-text leading-tight mb-3">
                {current.title}
              </h1>

              {/* Genres */}
              {current.genres && current.genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {current.genres.slice(0, 4).map((genre) => (
                    <span key={genre} className="px-3 py-1 rounded-full text-xs font-medium glass">
                      {genre}
                    </span>
                  ))}
                </div>
              )}

              {/* Synopsis */}
              {current.synopsis && (
                <p className="text-sm md:text-base text-storm-text-secondary leading-relaxed mb-6 line-clamp-3">
                  {current.synopsis}
                </p>
              )}

              {/* Actions */}
              <div className="flex items-center gap-3">
                <Link
                  href={`/watch/${current.anikotoId}/1`}
                  className="btn-primary flex items-center gap-2 text-sm"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Watch Now
                </Link>
                <Link
                  href={`/anime/${current.anikotoId}`}
                  className="btn-ghost flex items-center gap-2 text-sm"
                >
                  <Info className="w-4 h-4" />
                  More Info
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "transition-all duration-300 rounded-full",
              index === currentIndex
                ? "w-8 h-2 bg-storm-accent"
                : "w-2 h-2 bg-white/30 hover:bg-white/50"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
