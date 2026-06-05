import { NextResponse } from "next/server";
import { CacheService } from "@/lib/cache";
import { fetchWithRetry } from "@/lib/fetcher";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const endpoint = searchParams.get("endpoint");
  
  if (!endpoint) {
    return NextResponse.json({ error: "Missing endpoint parameter" }, { status: 400 });
  }

  // Remove the proxy routing parameters
  const params = new URLSearchParams(searchParams.toString());
  params.delete("endpoint");
  
  const queryString = params.toString();
  const JIKAN_API = process.env.JIKAN_API || "https://api.jikan.moe/v4";
  const url = queryString ? `${JIKAN_API}${endpoint}?${queryString}` : `${JIKAN_API}${endpoint}`;

  const cacheKey = `api:search:${endpoint}:${queryString}`;

  try {
    const data = await CacheService.getOrSet(
      cacheKey,
      async () => {
        const res = await fetchWithRetry<any>(url);
        // Minimal required fields optimization can be handled per-request in the future
        return res;
      },
      "medium"
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("[API/Search] Error fetching from Jikan:", error);
    return NextResponse.json({ error: "Failed to fetch from Jikan" }, { status: 500 });
  }
}
