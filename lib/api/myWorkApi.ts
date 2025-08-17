import { portfolioAPI } from "@/lib/api";
import { myWorkCache } from "@/lib/cache/myWorkCache";
import { MyWork } from "@/lib/types";

class CachedMyWorkAPI {
  async getMyWork(): Promise<{
    data: { myworks: MyWork[] };
  }> {
    // Try to get from cache first
    const cachedData = myWorkCache.getMyWork();

    if (cachedData) {
      console.log("Returning my work from cache");
      return { data: { myworks: cachedData } };
    }

    // If not in cache, fetch from API
    console.log("Fetching my work from API");
    const response = await portfolioAPI.getMyWork();

    // Cache the response
    myWorkCache.setMyWork(response.data.myworks || []);

    return response;
  }

  async getMyWorkById(id: string): Promise<{
    data: { mywork: MyWork };
  }> {
    // For individual items, always fetch fresh
    const response = await portfolioAPI.getMyWorkById(id);
    return response;
  }

  async createMyWork(data: any): Promise<any> {
    const response = await portfolioAPI.createMyWork(data);
    // Clear cache to ensure fresh data on next fetch
    myWorkCache.clear();
    return response;
  }

  async updateMyWork(id: string, data: any): Promise<any> {
    const response = await portfolioAPI.updateMyWork(id, data);
    // Clear cache to ensure fresh data on next fetch
    myWorkCache.clear();
    return response;
  }

  async deleteMyWork(id: string): Promise<any> {
    const response = await portfolioAPI.deleteMyWork(id);
    // Clear cache to ensure fresh data on next fetch
    myWorkCache.clear();
    return response;
  }

  // Manual refresh method
  async refreshMyWork(): Promise<{
    data: { myworks: MyWork[] };
  }> {
    myWorkCache.clear();
    return this.getMyWork();
  }

  // Check if cache is expired
  isCacheExpired(): boolean {
    return myWorkCache.isExpired();
  }
}

export const cachedMyWorkAPI = new CachedMyWorkAPI();
