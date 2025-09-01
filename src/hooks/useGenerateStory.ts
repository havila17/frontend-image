import { useState } from "react";
import { generateStory, fetchHistory } from "../api/storyApi";
import { useStoryStore } from "../stores/storyStore";
import { StoryMeta } from "../types";

export type AgeGroup = "kids" | "seniors" | "default";

export function useGenerateStory() {
  const [loading, setLoading] = useState(false);
  const { current, setCurrent, addStory } = useStoryStore();

  const createStory = async (prompt: string, age: AgeGroup, avatar: string) => {
    setLoading(true);
    try {
      const data = await generateStory({ prompt, age, avatar });
      setCurrent(data, { content: data, tags: [age] });
      addStory(data);
    } catch (err) {
      console.error("Error generating story:", err);
    } finally {
      setLoading(false);
    }
  };

  const getHistory = async () => {
    try {
      const history: StoryMeta[] = await fetchHistory();
      return history;
    } catch (err) {
      console.error("Error fetching history:", err);
      return [];
    }
  };

  return { current, loading, createStory, getHistory };
}


