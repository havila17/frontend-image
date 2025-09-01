// src/hooks/useTTS.ts
import { useEffect, useRef, useState } from "react";

export type TTSPreset = "default" | "kids" | "seniors";

interface TTSOptions {
  voiceURI?: string;
  rate?: number;  // 0.1–10
  pitch?: number; // 0–2
  volume?: number;// 0–1
}

export function useTTS(initial: TTSOptions = {}) {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const opts = useRef<TTSOptions>(initial);

  useEffect(() => {
    if (!synth) return;
    const loadVoices = () => setVoices(synth.getVoices());
    loadVoices();
    synth.addEventListener("voiceschanged", loadVoices);
    return () => synth.removeEventListener("voiceschanged", loadVoices);
  }, [synth]);

  const stop = () => {
    if (!synth) return;
    synth.cancel();
    setSpeaking(false);
  };

  const setOptions = (next: TTSOptions) => {
    opts.current = { ...opts.current, ...next };
  };

  const applyPreset = (p: TTSPreset) => {
    if (p === "kids") setOptions({ rate: 1.05, pitch: 1.15 });
    else if (p === "seniors") setOptions({ rate: 0.9, pitch: 0.95 });
    else setOptions({ rate: 1, pitch: 1 });
  };

  const speak = (text: string) => {
    if (!synth || !text?.trim()) return;
    stop();
    const { voiceURI, rate = 1, pitch = 1, volume = 1 } = opts.current;
    const selectedVoice = voiceURI ? voices.find(v => v.voiceURI === voiceURI) : undefined;
    const chunks = text.match(/[^.!?]+[.!?]*/g) ?? [text];

    setSpeaking(true);
    chunks.forEach((chunk, i) => {
      const utterance = new SpeechSynthesisUtterance(chunk.trim());
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = volume;
      if (selectedVoice) utterance.voice = selectedVoice;
      if (i === chunks.length - 1) {
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
      }
      synth.speak(utterance);
    });
  };

  return { voices, speaking, speak, stop, setOptions, applyPreset };
}
