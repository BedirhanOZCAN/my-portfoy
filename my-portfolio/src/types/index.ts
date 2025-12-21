// src/types/index.ts
export interface Project {
  id: number;
  title: string;
  description: string;
  tech_stack: string[];
  github_url: string;
  // İleride eklenebilecekler:
  // live_url?: string
  // image_url?: string
}
