import { useEffect, useRef, useState } from 'react';

interface AudioPlayerProps {
  audioUrl: string;
}

export const AudioPlayer = ({ audioUrl }: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [audioUrl]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={audioUrl} loop preload="auto" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Jeda musik' : 'Putar musik'}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[var(--theme-primary)] text-white shadow-xl flex items-center justify-center text-lg"
      >
        {playing ? '⏸' : '▶'}
      </button>
    </>
  );
};
