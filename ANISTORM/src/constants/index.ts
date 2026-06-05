export const SITE_CONFIG = {
  name: "AniStorm",
  description: "Premium Anime Streaming Platform — Watch your favorite anime in HD with Sub and Dub",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  keywords: ["anime", "streaming", "watch anime", "anime online", "sub", "dub", "anistorm"],
} as const;

export const API_URLS = {
  internal: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
} as const;

export const CACHE_TTL = {
  short: 5 * 60,
  medium: 30 * 60,
  long: 60 * 60,
  day: 24 * 60 * 60,
  week: 7 * 24 * 60 * 60,
} as const;

export const GENRES = [
  "Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror",
  "Mystery", "Romance", "Sci-Fi", "Slice of Life", "Sports",
  "Supernatural", "Thriller", "Ecchi", "Mecha", "Music",
  "Psychological", "School", "Seinen", "Shoujo", "Shounen",
  "Space", "Vampire", "Military", "Historical", "Demons",
  "Magic", "Game", "Harem", "Martial Arts", "Parody",
] as const;

export const SEASONS = ["winter", "spring", "summer", "fall"] as const;

export const ANIME_STATUS = [
  { value: "airing", label: "Currently Airing" },
  { value: "complete", label: "Finished Airing" },
  { value: "upcoming", label: "Not Yet Aired" },
] as const;

export const ANIME_TYPES = [
  { value: "tv", label: "TV" },
  { value: "movie", label: "Movie" },
  { value: "ova", label: "OVA" },
  { value: "ona", label: "ONA" },
  { value: "special", label: "Special" },
  { value: "music", label: "Music" },
] as const;

export const SORT_OPTIONS = [
  { value: "score", label: "Score" },
  { value: "popularity", label: "Popularity" },
  { value: "rank", label: "Rank" },
  { value: "title", label: "Title" },
  { value: "start_date", label: "Start Date" },
  { value: "episodes", label: "Episodes" },
  { value: "favorites", label: "Favorites" },
] as const;

export const RATING_OPTIONS = [
  { value: "g", label: "G - All Ages" },
  { value: "pg", label: "PG - Children" },
  { value: "pg13", label: "PG-13 - Teens 13+" },
  { value: "r17", label: "R - 17+" },
  { value: "r", label: "R+" },
] as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Trending", href: "/trending" },
  { label: "Popular", href: "/popular" },
  { label: "Latest", href: "/latest" },
  { label: "Schedule", href: "/schedule" },
  { label: "Genres", href: "/genres" },
  { label: "Search", href: "/search" },
] as const;

export const MOBILE_NAV_ITEMS = [
  { label: "Home", href: "/", icon: "Home" },
  { label: "Search", href: "/search", icon: "Search" },
  { label: "Trending", href: "/trending", icon: "TrendingUp" },
  { label: "History", href: "/history", icon: "Clock" },
  { label: "More", href: "/settings", icon: "Menu" },
] as const;

export const DAYS_OF_WEEK = [
  "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
] as const;

export const KEYBOARD_SHORTCUTS = {
  toggleTheater: "t",
  toggleFullscreen: "f",
  nextEpisode: "n",
  prevEpisode: "p",
  togglePlay: " ",
  seekForward: "ArrowRight",
  seekBackward: "ArrowLeft",
  volumeUp: "ArrowUp",
  volumeDown: "ArrowDown",
  toggleMute: "m",
  escape: "Escape",
} as const;

export const DEFAULT_PREFERENCES = {
  autoNext: true,
  autoSkipIntro: false,
  defaultLanguage: "sub" as const,
  defaultServer: "s-2",
  volume: 80,
  theaterMode: false,
  compactSidebar: false,
  theme: "dark" as const,
  autoplayTrailer: true,
} as const;
