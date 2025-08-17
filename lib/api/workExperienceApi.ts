import { portfolioAPI } from "@/lib/api";
import { workExperienceCache } from "@/lib/cache/workExperienceCache"; // Updated import
import { WorkExperience } from "@/lib/types"; // Assuming a type definition exists

class CachedWorkExperienceAPI {
  async getWorkExperiences(): Promise<{
    data: { workexperiences: WorkExperience[] };
  }> {
    // Try to get from cache first
    const cachedData = workExperienceCache.getWorkExperiences();

    if (cachedData) {
      console.log("Returning work experiences from cache");
      return { data: { workexperiences: cachedData } };
    }

    // If not in cache, fetch from API
    console.log("Fetching work experiences from API");
    const response = await portfolioAPI.getWorkExperience();

    console.log(response.data.workexperiences);
    // Cache the response
    workExperienceCache.setWorkExperiences(response.data.workexperiences || []);

    return response;
  }

  async createWorkExperience(data: any): Promise<any> {
    const response = await portfolioAPI.createWorkExperience(data);
    // Clear cache to ensure fresh data on next fetch
    workExperienceCache.clear();
    return response;
  }

  async updateWorkExperience(id: string, data: any): Promise<any> {
    const response = await portfolioAPI.updateWorkExperience(id, data);
    // Clear cache to ensure fresh data on next fetch
    workExperienceCache.clear();
    return response;
  }

  async deleteWorkExperience(id: string): Promise<any> {
    const response = await portfolioAPI.deleteWorkExperience(id);
    // Clear cache to ensure fresh data on next fetch
    workExperienceCache.clear();
    return response;
  }

  // Manual refresh method
  async refreshWorkExperiences(): Promise<{
    data: { workexperiences: WorkExperience[] };
  }> {
    workExperienceCache.clear();
    return this.getWorkExperiences();
  }

  // Check if cache is expired
  isCacheExpired(): boolean {
    return workExperienceCache.isExpired();
  }
}

export const cachedWorkExperienceAPI = new CachedWorkExperienceAPI();
