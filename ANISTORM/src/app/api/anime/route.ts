import { NextResponse } from "next/server";
import { CacheService } from "@/lib/cache";
import { fetchWithRetry } from "@/lib/fetcher";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") || "1";
  const perPage = searchParams.get("per_page") || "20";

  const ANIKOTO_API = process.env.ANIKOTO_API || "https://anikotoapi.site";
  const cacheKey = `api:anime:recent:${page}:${perPage}`;

  try {
    const data = await CacheService.getOrSet(
      cacheKey,
      () => fetchWithRetry(`${ANIKOTO_API}/recent-anime?page=${page}&per_page=${perPage}`),
      "short"
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("[API/Anime] Error fetching recent anime:", error);
    return NextResponse.json({ error: "Failed to fetch anime" }, { status: 500 });
  }
}
