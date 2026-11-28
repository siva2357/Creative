// Shared TypeScript types for Creative Hub
export interface User {
  id: string;
  name: string;
  email: string;
  credits: number;
}

export interface GenerationJob {
  id: string;
  type: "image" | "video" | "story" | "content" | "animation";
  prompt: string;
  status: "queued" | "processing" | "completed" | "failed";
  outputUrl?: string;
  createdAt: string;
}
