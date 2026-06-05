import { NextResponse } from "next/server";
import { CacheService } from "@/lib/cache";
import { fetchWithRetry } from "@/lib/fetcher";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ANIKOTO_API = process.env.ANIKOTO_API || "https://anikotoapi.site";
  const cacheKey = `api:series:${id}`;

  try {
    const data = await CacheService.getOrSet(
      cacheKey,
      () => fetchWithRetry(`${ANIKOTO_API}/series/${id}`),
      "long"
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("[API/Series] Error fetching series:", error);
    return NextResponse.json({ error: "Failed to fetch series" }, { status: 500 });
  }
}
