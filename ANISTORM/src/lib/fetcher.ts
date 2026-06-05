import { wait } from "@/lib/utils";

interface FetchOptions extends RequestInit {
  retries?: number;
  retryDelay?: number;
  timeout?: number;
}

class ApiError extends Error {
  status: number;
  statusText: string;
  constructor(message: string, status: number, statusText: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.statusText = statusText;
  }
}

const rateLimiter = {
  jikan: { lastCall: 0, minInterval: 350 },
  anikoto: { lastCall: 0, minInterval: 100 },
  default: { lastCall: 0, minInterval: 50 },
};

function getRateLimiter(url: string) {
  if (url.includes("jikan")) return rateLimiter.jikan;
  if (url.includes("anikoto")) return rateLimiter.anikoto;
  return rateLimiter.default;
}

async function throttle(url: string): Promise<void> {
  const limiter = getRateLimiter(url);
  const now = Date.now();
  const elapsed = now - limiter.lastCall;
  if (elapsed < limiter.minInterval) {
    await wait(limiter.minInterval - elapsed);
  }
  limiter.lastCall = Date.now();
}

export async function fetchWithRetry<T>(
  url: string,
  options: FetchOptions = {}
): Promise<T> {
  const { retries = 3, retryDelay = 1000, timeout = 15000, ...fetchOptions } = options;

  await throttle(url);

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const response = await fetch(url, {
        ...fetchOptions,
        signal: controller.signal,
        headers: {
          Accept: "application/json",
          ...fetchOptions.headers,
        },
      });

      clearTimeout(timeoutId);

      if (response.status === 429) {
        const retryAfter = parseInt(response.headers.get("Retry-After") || "2", 10);
        console.warn(`[API] Rate limited on ${url}, retrying in ${retryAfter}s`);
        await wait(retryAfter * 1000);
        continue;
      }

      if (!response.ok) {
        throw new ApiError(
          `API request failed: ${url}`,
          response.status,
          response.statusText
        );
      }

      const data = await response.json();
      return data as T;
    } catch (error) {
      if (error instanceof ApiError && error.status >= 400 && error.status < 500 && error.status !== 429) {
        throw error;
      }

      if (attempt === retries) {
        console.error(`[API] All ${retries + 1} attempts failed for ${url}`);
        throw error;
      }

      const delay = retryDelay * Math.pow(2, attempt);
      console.warn(`[API] Attempt ${attempt + 1} failed for ${url}, retrying in ${delay}ms`);
      await wait(delay);
    }
  }

  throw new Error(`[API] Unexpected: all retries exhausted for ${url}`);
}

export async function fetchParallel<T extends unknown[]>(
  ...fetchers: { [K in keyof T]: () => Promise<T[K]> }
): Promise<T> {
  const results = await Promise.allSettled(fetchers.map((fn) => fn()));
  return results.map((result) => {
    if (result.status === "fulfilled") return result.value;
    console.error("[API] Parallel fetch error:", result.reason);
    return null;
  }) as T;
}

export { ApiError };
