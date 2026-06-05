import { API_URLS } from "@/constants";
import { fetchWithRetry } from "@/lib/fetcher";
import type {
  AnikotoRecentResponse,
  AnikotoSeries,
} from "@/types";

export class AnikotoService {
  private static getBaseUrl() {
    return typeof window === 'undefined' ? API_URLS.internal : "";
  }

  static async getRecentAnime(
    page: number = 1,
    perPage: number = 20
  ): Promise<AnikotoRecentResponse> {
    return fetchWithRetry<AnikotoRecentResponse>(
      `${this.getBaseUrl()}/api/anime?page=${page}&per_page=${perPage}`
    );
  }

  static async getSeries(id: string): Promise<AnikotoSeries> {
    return fetchWithRetry<AnikotoSeries>(`${this.getBaseUrl()}/api/series/${id}`);
  }

  static async getEpisodeEmbedId(
    seriesId: string,
    episodeNum: number
  ): Promise<string | null> {
    try {
      const series = await this.getSeries(seriesId);
      const episode = series.episodes?.find(
        (ep) => ep.episode_num === episodeNum
      );
      return episode?.embed_id || null;
    } catch (error) {
      console.error(`[Anikoto] Failed to get embed ID:`, error);
      return null;
    }
  }
}

export default AnikotoService;
