import { create } from "zustand";

export interface StoryMeta {
  content?: string;
  tags?: string[];
  date?: string;
  [key: string]: any;
}

interface StoryState {
  current: string;
  history: StoryMeta[];
  setCurrent: (story: string, meta?: StoryMeta) => void;
  pushHistory: (meta: StoryMeta) => void;
  clearCurrent: () => void;
  addStory: (story: string) => void;
}

export const useStoryStore = create<StoryState>((set, get) => ({
  current: "",
  history: [],
  setCurrent: (story, meta) => {
    set({ current: story });
    if (meta) get().pushHistory(meta);
  },
  pushHistory: (meta) => set({ history: [...get().history, meta] }),
  clearCurrent: () => set({ current: "" }),
  addStory: (story) =>
    set({ history: [...get().history, { content: story, date: new Date().toISOString() }] }),
}));

