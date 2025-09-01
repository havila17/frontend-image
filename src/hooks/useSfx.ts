// src/hooks/useSfx.ts
import { useRef } from "react";

export function useSfx() {
  const sounds = useRef({
    click: typeof Audio !== "undefined" ? new Audio("/sfx/click.mp3") : undefined,
    chime: typeof Audio !== "undefined" ? new Audio("/sfx/chime.mp3") : undefined,
  });

  const play = (name: keyof typeof sounds.current) => {
    const audio = sounds.current[name];
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  return { play };
}
