import { portfolioAPI } from "@/lib/api";
import { skillCache } from "@/lib/cache/cache";
import { SkillCategory } from "@/lib/types";

class CachedSkillAPI {
  async getSkills(): Promise<{
    data: { skillcategorys: SkillCategory[] };
  }> {
    // Try to get from cache first
    const cachedData = skillCache.getSkills();

    if (cachedData) {
      console.log("Returning skills from cache");
      return { data: { skillcategorys: cachedData } };
    }

    // If not in cache, fetch from API
    console.log("Fetching skills from API");
    const response = await portfolioAPI.getSkills();

    // Cache the response
    skillCache.setSkills(response.data.skillcategorys || []);

    return response;
  }

  async createSkill(data: any): Promise<any> {
    const response = await portfolioAPI.createSkill(data);
    // Clear cache to ensure fresh data on next fetch
    skillCache.clear();
    return response;
  }

  async updateSkill(id: string, data: any): Promise<any> {
    const response = await portfolioAPI.updateSkill(id, data);
    // Clear cache to ensure fresh data on next fetch
    skillCache.clear();
    return response;
  }

  async deleteSkill(id: string): Promise<any> {
    const response = await portfolioAPI.deleteSkill(id);
    // Clear cache to ensure fresh data on next fetch
    skillCache.clear();
    return response;
  }

  // Manual refresh method
  async refreshSkills(): Promise<{
    data: { skillcategorys: SkillCategory[] };
  }> {
    skillCache.clear();
    return this.getSkills();
  }

  // Check if cache is expired
  isCacheExpired(): boolean {
    return skillCache.isExpired();
  }
}

export const cachedSkillAPI = new CachedSkillAPI();
