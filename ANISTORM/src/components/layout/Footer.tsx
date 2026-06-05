"use client";

import Link from "next/link";
import { Zap, Heart } from "lucide-react";
import { GENRES } from "@/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hidden md:block border-t border-storm-border bg-storm-bg/50 mt-20">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Zap className="w-7 h-7 text-storm-accent" />
              <span className="text-xl font-bold text-gradient">AniStorm</span>
            </Link>
            <p className="text-sm text-storm-text-secondary leading-relaxed">
              Your premium destination for anime streaming. Watch thousands of anime series and movies in HD quality with Sub and Dub options.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-storm-text uppercase tracking-wider mb-4">
              Browse
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Trending", href: "/trending" },
                { label: "Popular", href: "/popular" },
                { label: "Latest", href: "/latest" },
                { label: "Top Rated", href: "/top-rated" },
                { label: "Seasonal", href: "/seasonal" },
                { label: "Schedule", href: "/schedule" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-storm-text-secondary hover:text-storm-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Genres */}
          <div>
            <h3 className="text-sm font-semibold text-storm-text uppercase tracking-wider mb-4">
              Genres
            </h3>
            <ul className="space-y-2.5">
              {GENRES.slice(0, 6).map((genre) => (
                <li key={genre}>
                  <Link
                    href={`/genres/${genre.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-storm-text-secondary hover:text-storm-accent transition-colors"
                  >
                    {genre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More */}
          <div>
            <h3 className="text-sm font-semibold text-storm-text uppercase tracking-wider mb-4">
              More
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Sub Anime", href: "/sub" },
                { label: "Dub Anime", href: "/dub" },
                { label: "Bookmarks", href: "/bookmarks" },
                { label: "Watch History", href: "/history" },
                { label: "Settings", href: "/settings" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-storm-text-secondary hover:text-storm-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-storm-border mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-storm-text-muted">
            &copy; {currentYear} AniStorm. All rights reserved. AniStorm does not store any files on its server.
          </p>
          <p className="text-xs text-storm-text-muted flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-storm-red fill-storm-red" /> for anime fans
          </p>
        </div>
      </div>
    </footer>
  );
}
