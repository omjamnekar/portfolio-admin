import { portfolioAPI } from "@/lib/api";
import { projectCache } from "@/lib/cache/cache";
import { Project } from "@/lib/types";

class CachedProjectAPI {
  async getProjects(): Promise<{
    data: { projects: Project[]; pagination: { total: number } };
  }> {
    // Try to get from cache first
    const cachedData = projectCache.getProjects();

    if (cachedData) {
      console.log("Returning projects from cache");
      return {
        data: {
          projects: cachedData,
          pagination: { total: cachedData.length },
        },
      };
    }

    // If not in cache, fetch from API
    console.log("Fetching projects from API");
    const response = await portfolioAPI.getProjects();

    // Cache the response
    if (response.data?.projects) {
      projectCache.setProjects(response.data.projects);
    }

    return response;
  }

  async createProject(data: any): Promise<any> {
    const response = await portfolioAPI.createProject(data);
    // Clear cache to ensure fresh data on next fetch
    projectCache.clear();
    return response;
  }

  async updateProject(id: string, data: any): Promise<any> {
    const response = await portfolioAPI.updateProject(id, data);
    // Clear cache to ensure fresh data on next fetch
    projectCache.clear();
    return response;
  }

  async deleteProject(id: string): Promise<any> {
    const response = await portfolioAPI.deleteProject(id);
    // Clear cache to ensure fresh data on next fetch
    projectCache.clear();
    return response;
  }

  async toggleProjectFeatured(id: string): Promise<any> {
    const response = await portfolioAPI.toggleProjectFeatured(id);
    // Clear cache to ensure fresh data on next fetch
    projectCache.clear();
    return response;
  }

  // Manual refresh method
  async refreshProjects(): Promise<{
    data: { projects: Project[]; pagination: { total: number } };
  }> {
    projectCache.clear();
    return this.getProjects();
  }

  // Check if cache is expired
  isCacheExpired(): boolean {
    return projectCache.isExpired();
  }
}

export const cachedProjectAPI = new CachedProjectAPI();
