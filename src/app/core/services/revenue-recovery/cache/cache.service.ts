import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CacheService {
  private cache = new Map<string, { data: unknown; expiry: number }>();

  // Get cached data
  get<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (!cached) return null;

    const now = Date.now();
    if (now > cached.expiry) {
      this.cache.delete(key);
      return null;
    }

    return cached.data as T;
  }

  // Set data with optional expiry
  set(key: string, data: unknown, ttl: number = 300000): void {
    // Default TTL = 5 minutes
    const expiry = Date.now() + ttl;
    this.cache.set(key, { data, expiry });
  }

  // Clear specific cached entry
  clear(key: string): void {
    this.cache.delete(key);
  }

  // Clear all cached data
  clearAll(): void {
    this.cache.clear();
  }
}
