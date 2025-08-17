// Auth Types
export interface User {
  id: string;
  email: string;
  username: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// Portfolio Types
export interface Certification {
  _id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expired?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
  skills: string[];
}

export interface SkillCategory {
  _id: string;
  category: string;
  skills: string[];
  description?: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  _id: string;
  name: string;
  description: string;
  technologies: string[];
  type: "web" | "mobile" | "desktop" | "api" | "other";
  status: "planning" | "in-progress" | "completed" | "on-hold";
  github?: string;
  liveUrl?: string;
  imageUrl?: string;
  isFeatured: boolean;
  isActive: boolean;
  displayOrder: number;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
}
export interface WorkExperience {
  _id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  achievements: string[];
  technologies: string[];
  isCurrentRole: boolean;
  isActive: boolean;
  displayOrder: number;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MyWork {
  _id: string;
  title: string;
  type: "app" | "website" | "tool" | "system" | "other";
  description: string;
  role?: string;
  company?: string;
  startDate?: string;
  endDate?: string;
  technologies: string[];
  responsibilities: string[];
  features: string[];
  challenges: string[];
  solutions: string[];
  image?: string; // Optional, for UI compatibility
  impact: {
    metrics?: string;
    businessValue?: string;
  };
  links: {
    liveDemo?: string;
    githubRepo?: string;
    appStore?: string;
    playStore?: string;
    caseStudy?: string;
  };
  screenshots: Array<{
    url: string;
    caption?: string;
  }>;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdditionalSection {
  _id: string;
  type: "interest" | "language" | "achievement" | "volunteer" | "other";
  title: string;
  content: any;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

// GitHub Types
export interface GitHubRepo {
  _id: string;
  githubId: number;
  name: string;
  fullName: string;
  description?: string;
  htmlUrl: string;
  cloneUrl: string;
  language?: string;
  topics: string[];
  stargazersCount: number;
  forksCount: number;
  size: number;
  isPrivate: boolean;
  isFork: boolean;
  isArchived: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
}

// Blog Types
export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  tags: string[];
  status: "draft" | "published" | "archived";
  publishedAt?: string;
  readTime?: number;
  views: number;
  likes: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  message?: string;
}

// Form Types
export interface FormField {
  name: string;
  label: string;
  type:
    | "text"
    | "email"
    | "password"
    | "textarea"
    | "select"
    | "checkbox"
    | "date"
    | "url"
    | "number";
  placeholder?: string;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  validation?: any;
}

// Table Types
export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
}

export interface TableAction<T> {
  label: string;
  icon?: React.ComponentType;
  onClick: (item: T) => void;
  variant?: "primary" | "secondary" | "danger";
  show?: (item: T) => boolean;
}
