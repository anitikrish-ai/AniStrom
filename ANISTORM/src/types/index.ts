// ============================================================
// AniStorm Type Definitions
// ============================================================

// ---- Anikoto API Types ----
export interface AnikotoRecentAnime {
  id: string;
  title: string;
  image: string;
  episode: string;
  duration: string;
  type: string;
  url: string;
}

export interface AnikotoRecentResponse {
  data: AnikotoRecentAnime[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface AnikotoEpisode {
  id: string;
  episode_num: number;
  title: string;
  embed_id: string;
  duration: string;
  filler: boolean;
  recap: boolean;
}

export interface AnikotoSeries {
  id: string;
  title: string;
  title_japanese: string;
  title_english: string;
  image: string;
  banner: string;
  synopsis: string;
  status: string;
  type: string;
  episodes: AnikotoEpisode[];
  total_episodes: number;
  mal_id: number | null;
  anilist_id: number | null;
  genres: string[];
  studios: string[];
  season: string;
  year: number;
  rating: number;
  duration: string;
  source: string;
  aired: string;
}

// ---- Jikan API Types ----
export interface JikanAnime {
  mal_id: number;
  url: string;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
    webp: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  trailer: {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
  };
  approved: boolean;
  titles: { type: string; title: string }[];
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  type: string;
  source: string;
  episodes: number | null;
  status: string;
  airing: boolean;
  aired: {
    from: string | null;
    to: string | null;
    string: string;
  };
  duration: string;
  rating: string;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  members: number;
  favorites: number;
  synopsis: string | null;
  season: string | null;
  year: number | null;
  studios: { mal_id: number; name: string }[];
  genres: { mal_id: number; name: string }[];
  demographics: { mal_id: number; name: string }[];
  themes: { mal_id: number; name: string }[];
  relations: {
    relation: string;
    entry: { mal_id: number; type: string; name: string; url: string }[];
  }[];
}

export interface JikanResponse<T> {
  data: T;
  pagination?: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: {
      count: number;
      total: number;
      per_page: number;
    };
  };
}

export interface JikanCharacter {
  mal_id: number;
  url: string;
  images: {
    jpg: { image_url: string };
    webp: { image_url: string };
  };
  name: string;
  name_kanji: string;
  nicknames: string[];
  favorites: number;
  about: string;
}

export interface JikanAnimeCharacter {
  character: {
    mal_id: number;
    url: string;
    images: {
      jpg: { image_url: string };
      webp: { image_url: string };
    };
    name: string;
  };
  role: string;
  voice_actors: {
    person: {
      mal_id: number;
      url: string;
      images: { jpg: { image_url: string } };
      name: string;
    };
    language: string;
  }[];
}

export interface JikanRecommendation {
  entry: {
    mal_id: number;
    url: string;
    images: {
      jpg: { image_url: string; large_image_url: string };
      webp: { image_url: string; large_image_url: string };
    };
    title: string;
  };
  votes: number;
}

export interface JikanScheduleDay {
  mal_id: number;
  title: string;
  images: {
    jpg: { image_url: string; large_image_url: string };
    webp: { image_url: string; large_image_url: string };
  };
  score: number | null;
  episodes: number | null;
  status: string;
  genres: { mal_id: number; name: string }[];
  synopsis: string;
  broadcast: { day: string; time: string; timezone: string; string: string };
}

// ---- MegaPlay Types ----
export type StreamLanguage = "sub" | "dub";

export interface StreamSource {
  url: string;
  type: "s-2" | "mal" | "ani";
  label: string;
}

// ---- Internal App Types ----
export interface AnimeCard {
  id: string;
  anikotoId: string;
  malId: number | null;
  anilistId: number | null;
  title: string;
  titleEnglish: string | null;
  titleJapanese: string | null;
  image: string;
  bannerImage: string | null;
  type: string;
  status: string;
  rating: number | null;
  episodes: number | null;
  genres: string[];
  year: number | null;
  synopsis: string | null;
}

export interface EpisodeCard {
  id: string;
  episodeNum: number;
  title: string | null;
  embedId: string;
  thumbnail: string | null;
  duration: string | null;
  filler: boolean;
  recap: boolean;
}

export interface WatchHistoryEntry {
  animeId: string;
  anikotoId: string;
  episodeId: string;
  episodeNum: number;
  title: string;
  image: string;
  progress: number;
  duration: number;
  completed: boolean;
  watchedAt: string;
}

export interface BookmarkEntry {
  animeId: string;
  anikotoId: string;
  title: string;
  image: string;
  type: string;
  rating: number | null;
  createdAt: string;
}

export interface SearchFilters {
  query: string;
  genres: string[];
  year: number | null;
  season: string | null;
  status: string | null;
  type: string | null;
  rating: string | null;
  orderBy: string;
  sort: "asc" | "desc";
  language: StreamLanguage | null;
  page: number;
}

export interface UserPreferences {
  autoNext: boolean;
  autoSkipIntro: boolean;
  defaultLanguage: StreamLanguage;
  defaultServer: string;
  volume: number;
  theaterMode: boolean;
  compactSidebar: boolean;
  theme: "dark" | "light";
  autoplayTrailer: boolean;
}

// ---- Component Prop Types ----
export interface CarouselItem {
  id: string;
  anikotoId: string;
  title: string;
  titleEnglish: string | null;
  image: string;
  bannerImage: string | null;
  synopsis: string | null;
  rating: number | null;
  type: string;
  genres: string[];
  episodes: number | null;
  year: number | null;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

// ---- API Response Wrappers ----
export interface ApiResponse<T> {
  data: T;
  error: string | null;
  cached: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  total: number;
  hasMore: boolean;
}
