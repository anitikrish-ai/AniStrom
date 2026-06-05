import { API_URLS } from "@/constants";
import { fetchWithRetry } from "@/lib/fetcher";
import type {
  JikanAnime,
  JikanResponse,
  JikanAnimeCharacter,
  JikanRecommendation,
  JikanScheduleDay,
} from "@/types";

export class JikanService {
  private static getBaseUrl() {
    return typeof window === 'undefined' ? API_URLS.internal : "";
  }

  private static async _fetch<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    const urlParams = new URLSearchParams(params);
    urlParams.set("endpoint", endpoint);
    return fetchWithRetry<T>(`${this.getBaseUrl()}/api/search?${urlParams.toString()}`);
  }

  static async searchAnime(query: string, page: number = 1, limit: number = 25, filters: Record<string, string> = {}): Promise<JikanResponse<JikanAnime[]>> {
    return this._fetch('/anime', { q: query, page: page.toString(), limit: limit.toString(), sfw: "true", ...filters });
  }

  static async getAnime(malId: number): Promise<JikanAnime> {
    const res = await this._fetch<JikanResponse<JikanAnime>>(`/anime/${malId}/full`);
    return res.data;
  }

  static async getTrending(page: number = 1, limit: number = 25): Promise<JikanResponse<JikanAnime[]>> {
    return this._fetch('/top/anime', { filter: 'airing', page: page.toString(), limit: limit.toString(), sfw: "true" });
  }

  static async getPopular(page: number = 1, limit: number = 25): Promise<JikanResponse<JikanAnime[]>> {
    return this._fetch('/top/anime', { filter: 'bypopularity', page: page.toString(), limit: limit.toString(), sfw: "true" });
  }

  static async getTopRated(page: number = 1, limit: number = 25): Promise<JikanResponse<JikanAnime[]>> {
    return this._fetch('/top/anime', { page: page.toString(), limit: limit.toString(), sfw: "true" });
  }

  static async getSeasonal(year: number, season: string, page: number = 1, limit: number = 25): Promise<JikanResponse<JikanAnime[]>> {
    return this._fetch(`/seasons/${year}/${season}`, { page: page.toString(), limit: limit.toString(), sfw: "true" });
  }

  static async getCurrentSeason(page: number = 1, limit: number = 25): Promise<JikanResponse<JikanAnime[]>> {
    return this._fetch('/seasons/now', { page: page.toString(), limit: limit.toString(), sfw: "true" });
  }

  static async getUpcoming(page: number = 1, limit: number = 25): Promise<JikanResponse<JikanAnime[]>> {
    return this._fetch('/top/anime', { filter: 'upcoming', page: page.toString(), limit: limit.toString(), sfw: "true" });
  }

  static async getByGenre(genreId: number, page: number = 1, limit: number = 25): Promise<JikanResponse<JikanAnime[]>> {
    return this._fetch('/anime', { genres: genreId.toString(), page: page.toString(), limit: limit.toString(), sfw: "true", order_by: "score", sort: "desc" });
  }

  static async getCharacters(malId: number): Promise<JikanAnimeCharacter[]> {
    const res = await this._fetch<JikanResponse<JikanAnimeCharacter[]>>(`/anime/${malId}/characters`);
    return res.data;
  }

  static async getRecommendations(malId: number): Promise<JikanRecommendation[]> {
    const res = await this._fetch<JikanResponse<JikanRecommendation[]>>(`/anime/${malId}/recommendations`);
    return res.data;
  }

  static async getSchedule(day: string): Promise<JikanResponse<JikanScheduleDay[]>> {
    return this._fetch('/schedules', { filter: day, sfw: "true" });
  }

  static async getGenresList(): Promise<{ mal_id: number; name: string; count: number }[]> {
    const res = await this._fetch<JikanResponse<{ mal_id: number; name: string; count: number }[]>>('/genres/anime');
    return res.data;
  }

  static async getRandom(): Promise<JikanAnime> {
    const res = await this._fetch<JikanResponse<JikanAnime>>('/random/anime');
    return res.data;
  }
}

export default JikanService;
