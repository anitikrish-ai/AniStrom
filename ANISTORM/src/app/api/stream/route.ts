import { NextResponse } from "next/server";
import { CacheService } from "@/lib/cache";
import { fetchWithRetry } from "@/lib/fetcher";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");
  const episodeNum = searchParams.get("episodeNum");
  const language = searchParams.get("language") || "sub";

  if (!type || !id) {
    return NextResponse.json({ error: "Missing required parameters" }, { status: 400 });
  }

  const MEGAPLAY_API = process.env.MEGAPLAY_API || "https://megaplay.buzz";
  
  let apiUrl = "";
  if (type === "s-2") apiUrl = `${MEGAPLAY_API}/stream/s-2/${id}/${language}`;
  else if (type === "mal") apiUrl = `${MEGAPLAY_API}/stream/mal/${id}/${episodeNum}/${language}`;
  else apiUrl = `${MEGAPLAY_API}/stream/ani/${id}/${episodeNum}/${language}`;

  const cacheKey = `api:stream:${type}:${id}:${episodeNum}:${language}`;

  try {
    const data = await CacheService.getOrSet(
      cacheKey,
      async () => {
        const res = await fetchWithRetry<any>(apiUrl);
        // Optimize API response shape to minimal required fields if needed
        return res;
      },
      "short"
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("[API/Stream] Error fetching stream:", error);
    return NextResponse.json({ error: "Failed to fetch stream" }, { status: 500 });
  }
}
