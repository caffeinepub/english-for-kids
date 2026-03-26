import type { Exercise } from "../LessonScreen";

const NUMBER_DATA = [
  { count: 1, emoji: "🍎" },
  { count: 2, emoji: "🌟" },
  { count: 3, emoji: "🐣" },
  { count: 4, emoji: "🌸" },
  { count: 5, emoji: "⭐" },
  { count: 6, emoji: "🍭" },
  { count: 7, emoji: "🦋" },
  { count: 8, emoji: "🎈" },
  { count: 9, emoji: "🐠" },
  { count: 10, emoji: "🌈" },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function makeNumberOptions(correct: number): string[] {
  const all = NUMBER_DATA.map((n) => String(n.count));
  const wrong = shuffle(all.filter((n) => n !== String(correct))).slice(0, 2);
  return shuffle([String(correct), ...wrong]);
}

export function NumbersExercises(): Exercise[] {
  return NUMBER_DATA.map((item) => ({
    id: `numbers-${item.count}`,
    question: "How many?",
    correctAnswer: String(item.count),
    options: makeNumberOptions(item.count),
    display: (
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-wrap gap-2 justify-center max-w-[200px]">
          {Array.from({ length: item.count }, (_, i) => (
            <span key={`emoji-${item.count}-${i}`} className="text-5xl">
              {item.emoji}
            </span>
          ))}
        </div>
      </div>
    ),
  }));
}
