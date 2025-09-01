interface Props {
  speaking: boolean;
  voices: SpeechSynthesisVoice[];
  onSpeak: () => void;
  onStop: () => void;
  onVoiceChange: (voiceURI: string) => void;
  onPreset: (p: "default" | "kids" | "seniors") => void;
}

export default function TTSControls({ speaking, voices, onSpeak, onStop, onVoiceChange, onPreset }: Props) {
  return (
    <div className="mt-4 p-3 rounded-xl bg-white/70 shadow flex items-center gap-3 flex-wrap">
      <select className="border rounded-lg p-2" onChange={(e) => onVoiceChange(e.target.value)}>
        <option value="">System voice</option>
        {voices.map(v => (
          <option key={v.voiceURI} value={v.voiceURI}>
            {v.name} ({v.lang})
          </option>
        ))}
      </select>

      <div className="flex gap-2">
        <button className="px-3 py-2 rounded-lg bg-pink-500 text-white" onClick={() => onPreset("kids")}>Kids</button>
        <button className="px-3 py-2 rounded-lg bg-indigo-500 text-white" onClick={() => onPreset("seniors")}>Seniors</button>
        <button className="px-3 py-2 rounded-lg bg-gray-300 text-gray-800" onClick={() => onPreset("default")}>Default</button>
      </div>

      {speaking ? (
        <button className="px-3 py-2 rounded-lg bg-red-500 text-white" onClick={onStop}>Stop</button>
      ) : (
        <button className="px-3 py-2 rounded-lg bg-green-600 text-white" onClick={onSpeak}>Play</button>
      )}
    </div>
  );
}

