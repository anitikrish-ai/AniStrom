"use client";

import React, { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Play, Bookmark, BookmarkCheck } from "lucide-react";
import { cn, getImageUrl, getRatingColor } from "@/lib/utils";
import { cardHover, cardHoverOverlay } from "@/lib/animations";
import { useBookmarkStore } from "@/stores";
import type { AnimeCard as AnimeCardType } from "@/types";

interface AnimeCardProps {
  anime: AnimeCardType;
  index?: number;
  size?: "sm" | "md" | "lg";
  showRank?: boolean;
  rank?: number;
}

export const AnimeCard = memo(function AnimeCard({
  anime,
  index = 0,
  size = "md",
  showRank = false,
  rank,
}: AnimeCardProps) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore();
  const bookmarked = isBookmarked(anime.id);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (bookmarked) {
      removeBookmark(anime.id);
    } else {
      addBookmark({
        animeId: anime.id,
        anikotoId: anime.anikotoId,
        title: anime.title,
        image: anime.image,
        type: anime.type,
        rating: anime.rating,
        createdAt: new Date().toISOString(),
      });
    }
  };

  const sizeClasses = {
    sm: "w-[140px] h-[200px]",
    md: "w-[180px] h-[260px]",
    lg: "w-[220px] h-[320px]",
  };

  const titleSize = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      variants={cardHover}
      className={cn("flex-shrink-0 group relative", size === "sm" ? "w-[140px]" : size === "md" ? "w-[180px]" : "w-[220px]")}
    >
      <Link href={`/anime/${anime.anikotoId}`} className="block">
        <div className={cn("relative overflow-hidden rounded-2xl", sizeClasses[size])}>
          {/* Image */}
          <Image
            src={getImageUrl(anime.image)}
            alt={anime.title}
            fill
            sizes={size === "sm" ? "140px" : size === "md" ? "180px" : "220px"}
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            loading={index < 8 ? "eager" : "lazy"}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 anime-card-gradient" />

          {/* Hover Overlay */}
          <motion.div
            variants={cardHoverOverlay}
            className="absolute inset-0 bg-storm-accent/10 flex items-center justify-center"
          >
            <div className="w-12 h-12 rounded-full bg-storm-accent/90 flex items-center justify-center shadow-glow">
              <Play className="w-5 h-5 text-white fill-white ml-0.5" />
            </div>
          </motion.div>

          {/* Rank Badge */}
          {showRank && rank && (
            <div className="absolute top-2 left-2 w-8 h-8 rounded-xl bg-storm-accent/90 flex items-center justify-center">
              <span className="text-xs font-bold text-white">{rank}</span>
            </div>
          )}

          {/* Type Badge */}
          {anime.type && (
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-sm">
              <span className="text-[10px] font-semibold uppercase text-white/90">{anime.type}</span>
            </div>
          )}

          {/* Bookmark Button */}
          <button
            onClick={handleBookmark}
            className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity z-10"
            aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
          >
            {bookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-storm-accent" />
            ) : (
              <Bookmark className="w-4 h-4 text-white/80" />
            )}
          </button>

          {/* Bottom Info */}
          <div className="absolute bottom-0 left-0 right-0 p-3">
            {anime.rating && (
              <div className="flex items-center gap-1 mb-1">
                <Star className={cn("w-3 h-3 fill-current", getRatingColor(anime.rating))} />
                <span className={cn("text-xs font-semibold", getRatingColor(anime.rating))}>
                  {anime.rating.toFixed(1)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Title */}
        <div className="mt-2 px-1">
          <h3 className={cn("font-medium text-storm-text line-clamp-2 leading-tight", titleSize[size])}>
            {anime.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            {anime.year && (
              <span className="text-[11px] text-storm-text-muted">{anime.year}</span>
            )}
            {anime.episodes && (
              <span className="text-[11px] text-storm-text-muted">
                {anime.episodes} eps
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
});
