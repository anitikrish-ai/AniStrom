import { generateStreamUrl } from "@/lib/utils";
import type { StreamLanguage, StreamSource } from "@/types";

export class MegaplayService {
  static getStreamUrl(
    embedId: string,
    language: StreamLanguage = "sub"
  ): string {
    return generateStreamUrl("s-2", embedId, null, language);
  }

  static getStreamUrlByMal(
    malId: number,
    episodeNum: number,
    language: StreamLanguage = "sub"
  ): string {
    return generateStreamUrl("mal", malId.toString(), episodeNum, language);
  }

  static getStreamUrlByAnilist(
    anilistId: number,
    episodeNum: number,
    language: StreamLanguage = "sub"
  ): string {
    return generateStreamUrl("ani", anilistId.toString(), episodeNum, language);
  }

  static getAvailableSources(
    embedId: string | null,
    malId: number | null,
    anilistId: number | null,
    episodeNum: number,
    language: StreamLanguage
  ): StreamSource[] {
    const sources: StreamSource[] = [];

    if (embedId) {
      sources.push({
        url: this.getStreamUrl(embedId, language),
        type: "s-2",
        label: "Server 1 (Default)",
      });
    }

    if (malId) {
      sources.push({
        url: this.getStreamUrlByMal(malId, episodeNum, language),
        type: "mal",
        label: "Server 2 (MAL)",
      });
    }

    if (anilistId) {
      sources.push({
        url: this.getStreamUrlByAnilist(anilistId, episodeNum, language),
        type: "ani",
        label: "Server 3 (AniList)",
      });
    }

    return sources;
  }
}

export default MegaplayService;
