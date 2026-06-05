"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Menu,
  X,
  Clock,
  Bookmark,
  Settings,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrollDirection, useDebounce, useClickOutside } from "@/hooks";
import { NAV_ITEMS } from "@/constants";
import { navbarSlide } from "@/lib/animations";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { scrollDirection, scrollY } = useScrollDirection();

  useClickOutside(searchRef, () => setSearchOpen(false));

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const isHidden = scrollDirection === "down" && scrollY > 200 && !searchOpen && !mobileMenuOpen;
  const isScrolled = scrollY > 20;
  const isWatchPage = pathname.startsWith("/watch");

  return (
    <>
      <motion.header
        initial="visible"
        animate={isHidden ? "hidden" : "visible"}
        variants={navbarSlide}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled || isWatchPage
            ? "glass-dark shadow-lg"
            : "bg-gradient-to-b from-storm-bg/80 to-transparent"
        )}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Zap className="w-8 h-8 text-storm-accent transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 blur-lg bg-storm-accent/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="text-xl font-bold text-gradient hidden sm:block">
                AniStorm
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300",
                    pathname === item.href
                      ? "bg-storm-accent/15 text-storm-accent"
                      : "text-storm-text-secondary hover:text-storm-text hover:bg-white/5"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search Button */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 rounded-xl hover:bg-white/5 transition-colors text-storm-text-secondary hover:text-storm-text"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Bookmarks */}
              <Link
                href="/bookmarks"
                className="hidden md:flex p-2.5 rounded-xl hover:bg-white/5 transition-colors text-storm-text-secondary hover:text-storm-text"
                aria-label="Bookmarks"
              >
                <Bookmark className="w-5 h-5" />
              </Link>

              {/* History */}
              <Link
                href="/history"
                className="hidden md:flex p-2.5 rounded-xl hover:bg-white/5 transition-colors text-storm-text-secondary hover:text-storm-text"
                aria-label="Watch History"
              >
                <Clock className="w-5 h-5" />
              </Link>

              {/* Settings */}
              <Link
                href="/settings"
                className="hidden md:flex p-2.5 rounded-xl hover:bg-white/5 transition-colors text-storm-text-secondary hover:text-storm-text"
                aria-label="Settings"
              >
                <Settings className="w-5 h-5" />
              </Link>

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl hover:bg-white/5 transition-colors"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              ref={searchRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 glass-dark border-t border-storm-border"
            >
              <div className="section-container py-4">
                <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-storm-text-muted" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search anime, characters, genres..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/5 border border-storm-border text-storm-text placeholder:text-storm-text-muted focus:outline-none focus:border-storm-accent/50 focus:bg-white/8 transition-all"
                    autoComplete="off"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/10"
                    >
                      <X className="w-4 h-4 text-storm-text-muted" />
                    </button>
                  )}
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-72 z-50 glass-dark lg:hidden"
            >
              <div className="p-6 pt-20 space-y-2">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all",
                      pathname === item.href
                        ? "bg-storm-accent/15 text-storm-accent"
                        : "text-storm-text-secondary hover:text-storm-text hover:bg-white/5"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="border-t border-storm-border my-4" />
                <Link
                  href="/bookmarks"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-storm-text-secondary hover:text-storm-text hover:bg-white/5"
                >
                  <Bookmark className="w-4 h-4" />
                  Bookmarks
                </Link>
                <Link
                  href="/history"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-storm-text-secondary hover:text-storm-text hover:bg-white/5"
                >
                  <Clock className="w-4 h-4" />
                  Watch History
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-storm-text-secondary hover:text-storm-text hover:bg-white/5"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
