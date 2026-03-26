import { useEffect, useState } from "react";
import type { Exercise } from "../LessonScreen";

const WORDS = [
  { word: "CAT", emoji: "🐱", wrong: ["🐶", "🐸"] },
  { word: "DOG", emoji: "🐶", wrong: ["🐱", "🦋"] },
  { word: "SUN", emoji: "☀️", wrong: ["🌙", "⭐"] },
  { word: "HEN", emoji: "🐔", wrong: ["🦆", "🐧"] },
  { word: "BUS", emoji: "🚌", wrong: ["🚂", "✈️"] },
  { word: "CUP", emoji: "☕", wrong: ["🍵", "🥤"] },
  { word: "PIG", emoji: "🐷", wrong: ["🐮", "🐑"] },
  { word: "BEE", emoji: "🐝", wrong: ["🦋", "🐛"] },
  { word: "ANT", emoji: "🐜", wrong: ["🐝", "🦗"] },
  { word: "OWL", emoji: "🦉", wrong: ["🐦", "🦆"] },
  { word: "FOX", emoji: "🦊", wrong: ["🐺", "🐻"] },
  { word: "EGG", emoji: "🥚", wrong: ["🍳", "🥛"] },
];

function letterKeys(word: string): { letter: string; key: string }[] {
  return word
    .split("")
    .map((letter, pos) => ({ letter, key: `${word}-pos${pos}` }));
}

function AnimatedWord({ word }: { word: string }) {
  const [lit, setLit] = useState(-1);
  const letters = letterKeys(word);

  useEffect(() => {
    setLit(-1);
    let i = 0;
    const interval = setInterval(() => {
      setLit(i);
      i++;
      if (i >= word.length) clearInterval(interval);
    }, 500);
    return () => clearInterval(interval);
  }, [word]);

  return (
    <div className="flex gap-2">
      {letters.map(({ letter, key }, idx) => (
        <span
          key={key}
          className="text-6xl font-black transition-all duration-300"
          style={{
            color: idx <= lit ? "oklch(0.58 0.2 240)" : "oklch(0.75 0.02 240)",
            textShadow: idx === lit ? "0 0 20px oklch(0.85 0.12 230)" : "none",
            transform: idx === lit ? "scale(1.3)" : "scale(1)",
            display: "inline-block",
          }}
        >
          {letter}
        </span>
      ))}
    </div>
  );
}

export function ReadingExercises(): Exercise[] {
  return WORDS.map((item) => {
    const options = [item.emoji, ...item.wrong];
    const shuffled = [...options].sort(() => Math.random() - 0.5);

    return {
      id: `reading-${item.word}`,
      question: "Which picture matches?",
      correctAnswer: item.emoji,
      options: shuffled,
      display: <AnimatedWord word={item.word} />,
    };
  });
}
