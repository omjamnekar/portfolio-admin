// Cache utility for portfolio APIs
import { Certification, SkillCategory, Project } from "@/lib/types";

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class CertificationCache {
  private readonly CACHE_KEY = "certifications_cache";
  private readonly TTL = 5 * 60 * 1000; // 5 minutes

  getCertifications(): Certification[] | null {
    try {
      const item = localStorage.getItem(this.CACHE_KEY);
      if (!item) return null;

      const entry: CacheEntry<Certification[]> = JSON.parse(item);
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

  setCertifications(data: Certification[]): void {
    try {
      const entry: CacheEntry<Certification[]> = {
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

      const entry: CacheEntry<Certification[]> = JSON.parse(item);
      return Date.now() - entry.timestamp > this.TTL;
    } catch (error) {
      return true;
    }
  }
}

class SkillCache {
  private readonly CACHE_KEY = "skills_cache";
  private readonly TTL = 5 * 60 * 1000; // 5 minutes

  getSkills(): SkillCategory[] | null {
    try {
      const item = localStorage.getItem(this.CACHE_KEY);
      if (!item) return null;

      const entry: CacheEntry<SkillCategory[]> = JSON.parse(item);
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

  setSkills(data: SkillCategory[]): void {
    try {
      const entry: CacheEntry<SkillCategory[]> = {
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

      const entry: CacheEntry<SkillCategory[]> = JSON.parse(item);
      return Date.now() - entry.timestamp > this.TTL;
    } catch (error) {
      return true;
    }
  }
}

class ProjectCache {
  private readonly CACHE_KEY = "projects_cache";
  private readonly TTL = 5 * 60 * 1000; // 5 minutes

  getProjects(): Project[] | null {
    try {
      const item = localStorage.getItem(this.CACHE_KEY);
      if (!item) return null;

      const entry: CacheEntry<Project[]> = JSON.parse(item);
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

  setProjects(data: Project[]): void {
    try {
      const entry: CacheEntry<Project[]> = {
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

      const entry: CacheEntry<Project[]> = JSON.parse(item);
      return Date.now() - entry.timestamp > this.TTL;
    } catch (error) {
      return true;
    }
  }
}

export const certificationCache = new CertificationCache();
export const skillCache = new SkillCache();
export const projectCache = new ProjectCache();
