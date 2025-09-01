import { useState } from "react";
import StoryGeneratorPanel from "../components/StoryGeneratorPanel";
import StoryView from "../components/StoryView";
import TTSControls from "../components/TTSControls";
import ThemeSelector, { ThemeKey } from "../components/ThemeSelector";
import RecommendationBar from "../components/RecommendationBar";
import useGenerateStory from "../hooks/useGenerateStory";
import { useTTS } from "../hooks/useTTS";
import { useSfx } from "../hooks/useSfx";
import { useStoryStore } from "../store/storyStore";
import type { AgeGroup } from "../types";

export default function Home() {
  const { generate, loading } = useGenerateStory();
  const { current } = useStoryStore();
  const [theme, setTheme] = useState<ThemeKey>("default");
  const { voices, speaking, speak, stop, setOptions, applyPreset } = useTTS();
  const { play } = useSfx();

  const handleGenerate = async (prompt: string, age: AgeGroup, avatar: string) => {
    play("click");
    await generate(prompt, age, avatar);
    play("chime");
  };

  const handleSpeak = () => speak(current);
  const handleStop = () => stop();

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">AI Story Generator</h1>

      <div
        className={`p-6 max-w-md mx-auto bg-gradient-to-br rounded-3xl shadow-lg ${
          theme === "default" ? "from-yellow-100 via-pink-50 to-purple-50" : ""
        }`}
      >
        <ThemeSelector value={theme} onChange={setTheme} />

        <div className="mt-4">
          <StoryGeneratorPanel onGenerate={handleGenerate} />
        </div>

        <TTSControls
          speaking={speaking}
          voices={voices}
          onSpeak={handleSpeak}
          onStop={handleStop}
          onVoiceChange={(uri: string) => setOptions({ voiceURI: uri })}
          onPreset={(p: "default" | "kids" | "seniors") => applyPreset(p)}
        />
      </div>

      {loading ? <p>Generating...</p> : <StoryView story={current} />}

      <RecommendationBar />
    </div>
  );
}
