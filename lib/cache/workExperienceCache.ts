import { WorkExperience } from "@/lib/types"; // Assuming a type definition exists

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class WorkExperienceCache {
  private readonly CACHE_KEY = "work_experience_cache";
  private readonly TTL = 5 * 60 * 1000; // 5 minutes

  getWorkExperiences(): WorkExperience[] | null {
    try {
      const item = localStorage.getItem(this.CACHE_KEY);
      if (!item) return null;

      const entry: CacheEntry<WorkExperience[]> = JSON.parse(item);
      if (Date.now() - entry.timestamp > entry.ttl) {
        this.clear();
        return null;
      }

      return entry.data;
    } catch (error) {
      console.error("Cache get error:", error);
      return null;
    }
  }

  setWorkExperiences(data: WorkExperience[]): void {
    try {
      const entry: CacheEntry<WorkExperience[]> = {
        data,
        timestamp: Date.now(),
        ttl: this.TTL,
      };
      localStorage.setItem(this.CACHE_KEY, JSON.stringify(entry));
    } catch (error) {
      console.error("Cache set error:", error);
    }
  }

  clear(): void {
    try {
      localStorage.removeItem(this.CACHE_KEY);
    } catch (error) {
      console.error("Cache clear error:", error);
    }
  }

  isExpired(): boolean {
    try {
      const item = localStorage.getItem(this.CACHE_KEY);
      if (!item) return true;

      const entry: CacheEntry<WorkExperience[]> = JSON.parse(item);
      return Date.now() - entry.timestamp > this.TTL;
    } catch (error) {
      return true;
    }
  }
}

export const workExperienceCache = new WorkExperienceCache();
