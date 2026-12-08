import { useMemo } from "react";

interface Heart {
  id: number;
  left: string;
  duration: string;
  delay: string;
  size: string;
  emoji: string;
}

export default function FallingHearts() {
  const hearts = useMemo<Heart[]>(() => {
    const emojis = ["❤️", "💕", "💗", "💖", "💘"]; 

    return Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: (5 + Math.random() * 5) +"s",
      delay: (Math.random() * 8) +"s",
      size: (14 + Math.random() * 18) +"px",
      emoji: emojis[i % emojis.length],
    }));
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart"
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
            fontSize: heart.size,
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  );
}