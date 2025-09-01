import { useState } from "react";
import type { AgeGroup } from "../types";

interface Props {
  onGenerate: (prompt: string, age: AgeGroup, avatar: string) => void;
}

export default function StoryGeneratorPanel({ onGenerate }: Props) {
  const [prompt, setPrompt] = useState("");
  const [age, setAge] = useState<AgeGroup>("kids");
  const [avatar, setAvatar] = useState("🧙‍♂️");

  const handleClick = () => {
    if (!prompt.trim()) return;
    onGenerate(prompt, age, avatar);
  };

  return (
    <div className="space-y-3">
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter story prompt"
        className="w-full p-2 border rounded-lg"
      />

      <div className="flex gap-2">
        <select
          value={age}
          onChange={(e) => setAge(e.target.value as AgeGroup)}
          className="p-2 border rounded-lg"
        >
          <option value="kids">Kids</option>
          <option value="teens">Teens</option>
          <option value="adults">Adults</option>
        </select>

        <select
          value={avatar}
          onChange={(e) => setAvatar(e.target.value)}
          className="p-2 border rounded-lg"
        >
          <option value="🧙‍♂️">🧙‍♂️ Wizard</option>
          <option value="🦸‍♀️">🦸‍♀️ Hero</option>
          <option value="🐉">🐉 Dragon</option>
        </select>
      </div>

      <button
        type="button"
        onClick={handleClick}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        Generate Story
      </button>
    </div>
  );
}

