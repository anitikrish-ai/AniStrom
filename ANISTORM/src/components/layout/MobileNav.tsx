"use client";

import React from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Search, TrendingUp, Clock, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", href: "/", icon: Home },
  { label: "Search", href: "/search", icon: Search },
  { label: "Trending", href: "/trending", icon: TrendingUp },
  { label: "History", href: "/history", icon: Clock },
  { label: "More", href: "/settings", icon: Menu },
];

export function MobileNav() {
  const pathname = usePathname();

  if (pathname.startsWith("/watch")) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass-dark border-t border-storm-border safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {items.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all relative",
                isActive ? "text-storm-accent" : "text-storm-text-muted"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute -top-1 w-8 h-1 rounded-full bg-storm-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
