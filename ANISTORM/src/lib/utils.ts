import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .trim();
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hours > 0) return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

export function formatProgress(progress: number, duration: number): number {
  if (duration === 0) return 0;
  return Math.min(Math.round((progress / duration) * 100), 100);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).replace(/\s+\S*$/, "") + "...";
}

export function getRelativeTime(date: string | Date): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffWeeks < 4) return `${diffWeeks}w ago`;
  return `${diffMonths}mo ago`;
}

export function getSeasonFromMonth(month: number): string {
  if (month >= 1 && month <= 3) return "winter";
  if (month >= 4 && month <= 6) return "spring";
  if (month >= 7 && month <= 9) return "summer";
  return "fall";
}

export function getCurrentSeason(): { season: string; year: number } {
  const now = new Date();
  return {
    season: getSeasonFromMonth(now.getMonth() + 1),
    year: now.getFullYear(),
  };
}

export function generateStreamUrl(
  type: "s-2" | "mal" | "ani",
  id: string | number,
  episodeNum: number | null,
  language: "sub" | "dub"
): string {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return `${base}/api/stream?type=${type}&id=${id}&episodeNum=${episodeNum || ""}&language=${language}`;
}

export function getImageUrl(url: string | null | undefined, fallback: string = "/placeholder.png"): string {
  if (!url) return fallback;
  if (url.startsWith("http")) return url;
  return fallback;
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  return function (this: unknown, ...args: Parameters<T>) {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), wait);
  };
}

export function generateSessionId(): string {
  const stored = typeof window !== "undefined" ? localStorage.getItem("anistorm_session") : null;
  if (stored) return stored;
  const id = `as_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  if (typeof window !== "undefined") localStorage.setItem("anistorm_session", id);
  return id;
}

export function getRatingColor(score: number | null): string {
  if (!score) return "text-storm-text-muted";
  if (score >= 8) return "text-storm-green";
  if (score >= 6) return "text-storm-accent";
  if (score >= 4) return "text-storm-orange";
  return "text-storm-red";
}

export function getStatusColor(status: string): string {
  switch (status?.toLowerCase()) {
    case "currently airing":
    case "airing":
      return "text-storm-green";
    case "finished airing":
    case "complete":
      return "text-storm-accent";
    case "not yet aired":
    case "upcoming":
      return "text-storm-orange";
    default:
      return "text-storm-text-secondary";
  }
}

export function getStatusBadgeColor(status: string): string {
  switch (status?.toLowerCase()) {
    case "currently airing":
    case "airing":
      return "bg-storm-green/20 text-storm-green border-storm-green/30";
    case "finished airing":
    case "complete":
      return "bg-storm-accent/20 text-storm-accent border-storm-accent/30";
    case "not yet aired":
    case "upcoming":
      return "bg-storm-orange/20 text-storm-orange border-storm-orange/30";
    default:
      return "bg-storm-card text-storm-text-secondary border-storm-border";
  }
}

export async function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function chunk<T>(arr: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
}
