import { create } from "zustand";
import { persist, createJSONStorage, type StateStorage } from "zustand/middleware";
import type { StreamLanguage, UserPreferences, WatchHistoryEntry, BookmarkEntry } from "@/types";
import { DEFAULT_PREFERENCES } from "@/constants";

const dummyStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

// ---- Player Store ----
interface PlayerState {
  isPlaying: boolean;
  currentEpisode: number;
  currentServer: string;
  language: StreamLanguage;
  theaterMode: boolean;
  progress: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
  autoNext: boolean;
  streamUrl: string;
  setPlaying: (playing: boolean) => void;
  setEpisode: (episode: number) => void;
  setServer: (server: string) => void;
  setLanguage: (language: StreamLanguage) => void;
  setTheaterMode: (theater: boolean) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setFullscreen: (fullscreen: boolean) => void;
  setAutoNext: (autoNext: boolean) => void;
  setStreamUrl: (url: string) => void;
  reset: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  isPlaying: false,
  currentEpisode: 1,
  currentServer: "s-2",
  language: "sub",
  theaterMode: false,
  progress: 0,
  duration: 0,
  volume: 80,
  isMuted: false,
  isFullscreen: false,
  autoNext: true,
  streamUrl: "",
  setPlaying: (isPlaying) => set({ isPlaying }),
  setEpisode: (currentEpisode) => set({ currentEpisode }),
  setServer: (currentServer) => set({ currentServer }),
  setLanguage: (language) => set({ language }),
  setTheaterMode: (theaterMode) => set({ theaterMode }),
  setProgress: (progress) => set({ progress }),
  setDuration: (duration) => set({ duration }),
  setVolume: (volume) => set({ volume }),
  setMuted: (isMuted) => set({ isMuted }),
  setFullscreen: (isFullscreen) => set({ isFullscreen }),
  setAutoNext: (autoNext) => set({ autoNext }),
  setStreamUrl: (streamUrl) => set({ streamUrl }),
  reset: () =>
    set({
      isPlaying: false,
      currentEpisode: 1,
      currentServer: "s-2",
      language: "sub",
      theaterMode: false,
      progress: 0,
      duration: 0,
      streamUrl: "",
    }),
}));

// ---- Watch History Store ----
interface WatchHistoryState {
  history: WatchHistoryEntry[];
  addEntry: (entry: WatchHistoryEntry) => void;
  updateProgress: (animeId: string, episodeNum: number, progress: number, duration: number) => void;
  markCompleted: (animeId: string, episodeNum: number) => void;
  getEntry: (animeId: string, episodeNum: number) => WatchHistoryEntry | undefined;
  getLatestByAnime: (animeId: string) => WatchHistoryEntry | undefined;
  getContinueWatching: () => WatchHistoryEntry[];
  clearHistory: () => void;
  removeEntry: (animeId: string, episodeNum: number) => void;
}

export const useWatchHistoryStore = create<WatchHistoryState>()(
  persist(
    (set, get) => ({
      history: [],
      addEntry: (entry) =>
        set((state) => {
          const existing = state.history.findIndex(
            (h) => h.animeId === entry.animeId && h.episodeNum === entry.episodeNum
          );
          if (existing !== -1) {
            const updated = [...state.history];
            updated[existing] = { ...entry, watchedAt: new Date().toISOString() };
            return { history: updated };
          }
          return { history: [{ ...entry, watchedAt: new Date().toISOString() }, ...state.history].slice(0, 500) };
        }),
      updateProgress: (animeId, episodeNum, progress, duration) =>
        set((state) => {
          const updated = state.history.map((h) => {
            if (h.animeId === animeId && h.episodeNum === episodeNum) {
              return {
                ...h,
                progress,
                duration,
                completed: duration > 0 ? progress / duration > 0.9 : false,
                watchedAt: new Date().toISOString(),
              };
            }
            return h;
          });
          return { history: updated };
        }),
      markCompleted: (animeId, episodeNum) =>
        set((state) => ({
          history: state.history.map((h) =>
            h.animeId === animeId && h.episodeNum === episodeNum
              ? { ...h, completed: true }
              : h
          ),
        })),
      getEntry: (animeId, episodeNum) =>
        get().history.find((h) => h.animeId === animeId && h.episodeNum === episodeNum),
      getLatestByAnime: (animeId) =>
        get()
          .history.filter((h) => h.animeId === animeId)
          .sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime())[0],
      getContinueWatching: () => {
        const seen = new Map<string, WatchHistoryEntry>();
        get()
          .history.filter((h) => !h.completed)
          .sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime())
          .forEach((h) => {
            if (!seen.has(h.animeId)) seen.set(h.animeId, h);
          });
        return Array.from(seen.values()).slice(0, 20);
      },
      clearHistory: () => set({ history: [] }),
      removeEntry: (animeId, episodeNum) =>
        set((state) => ({
          history: state.history.filter(
            (h) => !(h.animeId === animeId && h.episodeNum === episodeNum)
          ),
        })),
    }),
    {
      name: "anistorm-watch-history",
      storage: createJSONStorage(() => typeof window === "undefined" ? dummyStorage : localStorage),
      version: 1,
    }
  )
);

// ---- Bookmark Store ----
interface BookmarkState {
  bookmarks: BookmarkEntry[];
  addBookmark: (entry: BookmarkEntry) => void;
  removeBookmark: (animeId: string) => void;
  isBookmarked: (animeId: string) => boolean;
  clearBookmarks: () => void;
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      addBookmark: (entry) =>
        set((state) => {
          if (state.bookmarks.some((b) => b.animeId === entry.animeId)) return state;
          return { bookmarks: [{ ...entry, createdAt: new Date().toISOString() }, ...state.bookmarks] };
        }),
      removeBookmark: (animeId) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => b.animeId !== animeId),
        })),
      isBookmarked: (animeId) => get().bookmarks.some((b) => b.animeId === animeId),
      clearBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: "anistorm-bookmarks",
      storage: createJSONStorage(() => typeof window === "undefined" ? dummyStorage : localStorage),
      version: 1,
    }
  )
);

// ---- Preferences Store ----
interface PreferencesState extends UserPreferences {
  updatePreference: <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => void;
  resetPreferences: () => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      ...DEFAULT_PREFERENCES,
      updatePreference: (key, value) => set({ [key]: value }),
      resetPreferences: () => set(DEFAULT_PREFERENCES),
    }),
    {
      name: "anistorm-preferences",
      storage: createJSONStorage(() => typeof window === "undefined" ? dummyStorage : localStorage),
      version: 1,
    }
  )
);

// ---- UI Store ----
interface UIState {
  sidebarOpen: boolean;
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  searchQuery: string;
  setSidebarOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  searchOpen: false,
  mobileMenuOpen: false,
  searchQuery: "",
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}));
