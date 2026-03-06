import { useEffect, useState } from "react";

interface Cat {
  id: number;
  bottom: number;
  delay: number;
  duration: number;
  emoji: string;
}

const catEmojis = ["🐱", "🐈", "😺", "🐈‍⬛"];

const WalkingCats = () => {
  const [cats, setCats] = useState<Cat[]>([]);

  useEffect(() => {
    const initial: Cat[] = Array.from({ length: 4 }, (_, i) => ({
      id: i,
      bottom: 8 + Math.random() * 40,
      delay: i * 5 + Math.random() * 3,
      duration: 18 + Math.random() * 12,
      emoji: catEmojis[i % catEmojis.length],
    }));
    setCats(initial);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {cats.map((cat) => (
        <span
          key={cat.id}
          className="absolute text-2xl"
          style={{
            bottom: `${cat.bottom}px`,
            left: "-60px",
            animation: `walk-cat ${cat.duration}s linear ${cat.delay}s infinite`,
          }}
        >
          {cat.emoji}
        </span>
      ))}
    </div>
  );
};

export default WalkingCats;
