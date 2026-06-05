import redis from "@/lib/redis";
import { CACHE_TTL } from "@/constants";

type CacheTier = "short" | "medium" | "long" | "day" | "week";

const pendingRequests = new Map<string, Promise<unknown>>();

export class CacheService {
  private static prefix = "anistorm:";

  private static getKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  static async get<T>(key: string): Promise<T | null> {
    try {
      const cached = await redis.get(this.getKey(key));
      if (!cached) return null;
      return JSON.parse(cached) as T;
    } catch (error) {
      console.error(`[Cache] Get error for key ${key}:`, error);
      return null;
    }
  }

  static async set<T>(key: string, value: T, tier: CacheTier = "medium"): Promise<void> {
    try {
      const ttl = CACHE_TTL[tier];
      await redis.setex(this.getKey(key), ttl, JSON.stringify(value));
    } catch (error) {
      console.error(`[Cache] Set error for key ${key}:`, error);
    }
  }

  static async delete(key: string): Promise<void> {
    try {
      await redis.del(this.getKey(key));
    } catch (error) {
      console.error(`[Cache] Delete error for key ${key}:`, error);
    }
  }

  static async deletePattern(pattern: string): Promise<void> {
    try {
      const keys = await redis.keys(this.getKey(pattern));
      if (keys.length > 0) {
        await redis.del(...keys);
      }
    } catch (error) {
      console.error(`[Cache] Delete pattern error for ${pattern}:`, error);
    }
  }

  static async getOrSet<T>(
    key: string,
    fetcher: () => Promise<T>,
    tier: CacheTier = "medium"
  ): Promise<T> {
    const cached = await this.get<T>(key);
    if (cached !== null) return cached;

    const fullKey = this.getKey(key);
    if (pendingRequests.has(fullKey)) {
      return pendingRequests.get(fullKey) as Promise<T>;
    }

    const promise = fetcher().then(async (data) => {
      await this.set(key, data, tier);
      pendingRequests.delete(fullKey);
      return data;
    }).catch((error) => {
      pendingRequests.delete(fullKey);
      throw error;
    });

    pendingRequests.set(fullKey, promise);
    return promise;
  }

  static async exists(key: string): Promise<boolean> {
    try {
      return (await redis.exists(this.getKey(key))) === 1;
    } catch {
      return false;
    }
  }

  static async getTTL(key: string): Promise<number> {
    try {
      return await redis.ttl(this.getKey(key));
    } catch {
      return -1;
    }
  }
}

export class LocalCache {
  private static prefix = "anistorm_";

  static get<T>(key: string): T | null {
    if (typeof window === "undefined") return null;
    try {
      const item = localStorage.getItem(`${this.prefix}${key}`);
      if (!item) return null;
      const parsed = JSON.parse(item);
      if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
        localStorage.removeItem(`${this.prefix}${key}`);
        return null;
      }
      return parsed.data as T;
    } catch {
      return null;
    }
  }

  static set<T>(key: string, data: T, ttlSeconds: number = 300): void {
    if (typeof window === "undefined") return;
    try {
      const item = {
        data,
        expiresAt: Date.now() + ttlSeconds * 1000,
        createdAt: Date.now(),
      };
      localStorage.setItem(`${this.prefix}${key}`, JSON.stringify(item));
    } catch (error) {
      console.warn("[LocalCache] Storage full, clearing old entries");
      this.clearExpired();
    }
  }

  static delete(key: string): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(`${this.prefix}${key}`);
  }

  static clearExpired(): void {
    if (typeof window === "undefined") return;
    const now = Date.now();
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.prefix)) {
        try {
          const item = JSON.parse(localStorage.getItem(key) || "");
          if (item.expiresAt && now > item.expiresAt) {
            localStorage.removeItem(key);
          }
        } catch {
          localStorage.removeItem(key!);
        }
      }
    }
  }

  static clearAll(): void {
    if (typeof window === "undefined") return;
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.prefix)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  }
}

export default CacheService;
