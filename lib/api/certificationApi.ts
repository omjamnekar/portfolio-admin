import { portfolioAPI } from "@/lib/api";
import { certificationCache } from "@/lib/cache/cache";
import { Certification } from "@/lib/types";

class CachedCertificationAPI {
  async getCertifications(): Promise<{
    data: { certifications: Certification[] };
  }> {
    // Try to get from cache first
    const cachedData = certificationCache.getCertifications();

    if (cachedData) {
      console.log("Returning certifications from cache");
      return { data: { certifications: cachedData } };
    }

    // If not in cache, fetch from API
    console.log("Fetching certifications from API");
    const response = await portfolioAPI.getCertifications();

    // Cache the response
    certificationCache.setCertifications(response.data.certifications || []);

    return response;
  }

  async createCertification(data: any): Promise<any> {
    const response = await portfolioAPI.createCertification(data);
    // Clear cache to ensure fresh data on next fetch
    certificationCache.clear();
    return response;
  }

  async updateCertification(id: string, data: any): Promise<any> {
    const response = await portfolioAPI.updateCertification(id, data);
    // Clear cache to ensure fresh data on next fetch
    certificationCache.clear();
    return response;
  }

  async deleteCertification(id: string): Promise<any> {
    const response = await portfolioAPI.deleteCertification(id);
    // Clear cache to ensure fresh data on next fetch
    certificationCache.clear();
    return response;
  }

  // Manual refresh method
  async refreshCertifications(): Promise<{
    data: { certifications: Certification[] };
  }> {
    certificationCache.clear();
    return this.getCertifications();
  }

  // Check if cache is expired
  isCacheExpired(): boolean {
    return certificationCache.isExpired();
  }
}

export const cachedCertificationAPI = new CachedCertificationAPI();
