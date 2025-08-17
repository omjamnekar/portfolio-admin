import axios from "axios";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
  timeout: 10000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      if (token) {
        // Axios v1: headers can be an AxiosHeaders instance or a plain object
        if (
          config.headers &&
          typeof (config.headers as any).set === "function"
        ) {
          (config.headers as any).set("Authorization", `Bearer ${token}`);
        } else {
          config.headers = {
            ...(config.headers as any),
            Authorization: `Bearer ${token}`,
          } as any;
        }
      }
    }
    return config;
  },
  (error) => {
    console.log(error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log(error);
    if (error.response?.status === 401) {
      // Handle unauthorized access
      if (typeof window !== "undefined") {
        localStorage.removeItem("authToken");
        localStorage.removeItem("authTokenExpiry");
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: { identifier: string; password: string }) =>
    api.post("/admin/login", credentials),

  getProfile: () => api.get("/admin/profile"),

  updateProfile: (data: any) => api.patch("/admin/profile", data),

  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.post("/admin/change-password", data),

  getToken: () => api.get("/token"),
};

// Portfolio API
export const portfolioAPI = {
  // Public endpoints
  getOverview: () => api.get("/api/portfolio/overview"),
  getStats: () => api.get("/api/portfolio/stats"),

  // Certifications
  getCertifications: () => api.get("/api/portfolio/certifications"),
  createCertification: (data: any) =>
    api.post("/api/portfolio/admin/certifications", data),
  updateCertification: (id: string, data: any) =>
    api.patch(`/api/portfolio/admin/certifications/${id}`, data),
  deleteCertification: (id: string) =>
    api.delete(`/api/portfolio/admin/certifications/${id}`),

  // Skills
  getSkills: () => api.get("/api/portfolio/admin/skills"),
  createSkill: (data: any) => api.post("/api/portfolio/admin/skills", data),
  updateSkill: (id: string, data: any) =>
    api.patch(`/api/portfolio/admin/skills/${id}`, data),
  deleteSkill: (id: string) => api.delete(`/api/portfolio/admin/skills/${id}`),

  // Projects
  getProjects: () => api.get("/api/portfolio/admin/projects"),
  // getFeaturedProjects: () => api.get("/api/portfolio/projects/"),

  createProject: (data: any) => api.post("/api/portfolio/admin/projects", data),
  updateProject: (id: string, data: any) =>
    api.patch(`/api/portfolio/admin/projects/${id}`, data),
  deleteProject: (id: string) =>
    api.delete(`/api/portfolio/admin/projects/${id}`),
  toggleProjectFeatured: (id: string) =>
    api.post(`/api/portfolio/admin/projects/${id}/toggle-featured`),

  // Work Experience
  getWorkExperience: () => api.get("/api/portfolio/admin/work-experience"),
  createWorkExperience: (data: any) =>
    api.post("/api/portfolio/admin/work-experience", data),
  updateWorkExperience: (id: string, data: any) =>
    api.patch(`/api/portfolio/admin/work-experience/${id}`, data),
  deleteWorkExperience: (id: string) =>
    api.delete(`/api/portfolio/admin/work-experience/${id}`),
  setCurrentRole: (id: string) =>
    api.post(`/api/portfolio/admin/work-experience/${id}/set-current`),

  // MyWork
  getMyWork: () => api.get("/api/portfolio/admin/mywork"),
  getMyWorkById: (id: string) => api.get(`/api/portfolio/admin/mywork/${id}`),
  createMyWork: (data: any) => api.post("/api/portfolio/admin/mywork", data),
  updateMyWork: (id: string, data: any) =>
    api.patch(`/api/portfolio/admin/mywork/${id}`, data),
  deleteMyWork: (id: string) => api.delete(`/api/portfolio/admin/mywork/${id}`),
  bulkUpdateMyWork: (data: any) =>
    api.patch("/api/portfolio/admin/mywork/bulk/update", data),
  bulkDeleteMyWork: (data: any) =>
    api.delete("/api/portfolio/admin/mywork/bulk/delete", { data }),

  // Additional Sections
  getAdditionalSections: () => api.get("/api/portfolio/admin/additional"),
  createAdditionalSection: (data: any) =>
    api.post("/api/portfolio/admin/additional", data),
  updateAdditionalSection: (id: string, data: any) =>
    api.patch(`/api/portfolio/admin/additional/${id}`, data),
  deleteAdditionalSection: (id: string) =>
    api.delete(`/api/portfolio/admin/additional/${id}`),
};

// GitHub API
export const githubAPI = {
  fetchRepos: () => api.post("/api/github/fetch"),
  syncSingleRepo: (repoName: string) =>
    api.post("/api/github/sync-single", { repoName }),
  getGithubInfo: () => api.get("/api/github/info"),
  getRepos: () => api.get("/api/github/admin/repos"),
  updateRepo: (id: string, data: any) =>
    api.patch(`/api/github/repos/${id}`, data),
  publishRepo: (id: string) => api.post(`/api/github/repos/${id}/publish`),
  deleteRepo: (id: string) => api.delete(`/api/github/repos/${id}`),
  getPublishedRepos: () => api.get("/api/github/portfolio/repos"),
  getFeaturedRepos: () => api.get("/api/github/portfolio/repos/featured"),
  getGithubStats: () => api.get("/api/github/portfolio/stats"),
};

// Blog API
export const blogAPI = {
  getPosts: () => api.get("/api/blog"),
  getPostById: (id: string) => api.get(`/api/blog/${id}`),
  createPost: (data: any) => api.post("/api/blog/admin", data),
  updatePost: (id: string, data: any) =>
    api.patch(`/api/blog/admin/${id}`, data),
  deletePost: (id: string) => api.delete(`/api/blog/admin/${id}`),
  bulkUpdatePosts: (data: any) =>
    api.patch("/api/blog/admin/bulk/update", data),
  bulkDeletePosts: (data: any) =>
    api.delete("/api/blog/admin/bulk/delete", { data }),
};

// Utility API
export const utilityAPI = {
  healthCheck: () => api.get("/"),
  errorTest: () => api.get("/api/error-test"),
};

export default api;
