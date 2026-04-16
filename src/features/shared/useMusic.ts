import { useCallback, useEffect, useRef, useState } from 'react';

export function useMusic(src: string, volume = 0.5) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;
    audio.play().catch(() => {
      // autoplay blocked, user must interact first
    });
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [src, volume]);

  const toggle = useCallback(() => {
    if (!audioRef.current) return;
    if (muted) {
      audioRef.current.volume = volume;
    } else {
      audioRef.current.volume = 0;
    }
    setMuted((m) => !m);
  }, [muted, volume]);

  return { muted, toggle };
}