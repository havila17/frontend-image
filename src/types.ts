// src/types.ts
export type AgeGroup = "kids" | "teens" | "adults";

export interface GeneratePayload {
  prompt: string;
  age: AgeGroup;
  avatar: string;
  image?: File | null;
}

export interface StoryMeta {
  id: string;
  title: string;
  age: AgeGroup;
  avatar: string;
  theme?: string;
  createdAt: string;
  tags?: string[];
}

export interface StoryResponse {
  story: string;
  meta: StoryMeta;
}
