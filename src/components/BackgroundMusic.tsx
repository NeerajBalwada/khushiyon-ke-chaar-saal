import { useState } from "react";

export default function BackgroundMusic() {
  const [playing, setPlaying] = useState(false);

  const videoId = "Rk2vuYGkBT8";

  return (
    <>
      {playing && (
        <iframe
          width="0"
          height="0"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&start=20&loop=1&playlist=${videoId}`}
          allow="autoplay; encrypted-media"
          title="Background Music"
        />
      )}

      <button
        className="music-button"
        onClick={() => setPlaying(!playing)}
      >
        {playing ? "⏸️ Pause Music" : "🎵 Play Music ❤️"}
      </button>
    </>
  );
}