// src/store/userStore.ts
import { create } from "zustand";

interface UserState {
  name: string;
  avatar: string;         // chosen emoji
  preferredVoiceURI?: string;
  setName: (name: string) => void;
  setAvatar: (avatar: string) => void;
  setPreferredVoice: (uri?: string) => void;
}

export const useUserStore = create<UserState>((set) => ({
  name: "",
  avatar: "",
  preferredVoiceURI: undefined,
  setName: (name) => set({ name }),
  setAvatar: (avatar) => set({ avatar }),
  setPreferredVoice: (preferredVoiceURI) => set({ preferredVoiceURI }),
}));
