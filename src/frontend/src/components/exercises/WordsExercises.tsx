import type { Exercise } from "../LessonScreen";

const WORDS = [
  { word: "Dog", emoji: "🐕" },
  { word: "Cat", emoji: "🐈" },
  { word: "Sun", emoji: "☀️" },
  { word: "Moon", emoji: "🌙" },
  { word: "Tree", emoji: "🌳" },
  { word: "Flower", emoji: "🌸" },
  { word: "Bird", emoji: "🐦" },
  { word: "Fish", emoji: "🐟" },
  { word: "Cake", emoji: "🎂" },
  { word: "Ball", emoji: "⚽" },
  { word: "Rain", emoji: "🌧️" },
  { word: "Star", emoji: "⭐" },
  { word: "Car", emoji: "🚗" },
  { word: "Book", emoji: "📚" },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function WordsExercises(): Exercise[] {
  return WORDS.map((item) => {
    const wrong = shuffle(WORDS.filter((w) => w.word !== item.word))
      .slice(0, 2)
      .map((w) => w.word);
    const options = shuffle([item.word, ...wrong]);

    return {
      id: `words-${item.word}`,
      question: "What is this?",
      correctAnswer: item.word,
      options,
      display: (
        <div className="flex flex-col items-center gap-2">
          <span className="text-8xl">{item.emoji}</span>
        </div>
      ),
    };
  });
}
