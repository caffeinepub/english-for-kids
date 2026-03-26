import type { Exercise } from "../LessonScreen";

const LETTERS = [
  { letter: "A", emoji: "🍎", word: "Apple" },
  { letter: "B", emoji: "🦋", word: "Butterfly" },
  { letter: "C", emoji: "🐱", word: "Cat" },
  { letter: "D", emoji: "🐶", word: "Dog" },
  { letter: "E", emoji: "🐘", word: "Elephant" },
  { letter: "F", emoji: "🐸", word: "Frog" },
  { letter: "G", emoji: "🍇", word: "Grapes" },
  { letter: "H", emoji: "🏠", word: "House" },
  { letter: "I", emoji: "🍦", word: "Ice Cream" },
  { letter: "J", emoji: "🐆", word: "Jaguar" },
  { letter: "K", emoji: "🪁", word: "Kite" },
  { letter: "L", emoji: "🦁", word: "Lion" },
  { letter: "M", emoji: "🐒", word: "Monkey" },
  { letter: "N", emoji: "🌙", word: "Night" },
  { letter: "O", emoji: "🐙", word: "Octopus" },
  { letter: "P", emoji: "🐧", word: "Penguin" },
  { letter: "Q", emoji: "👑", word: "Queen" },
  { letter: "R", emoji: "🌈", word: "Rainbow" },
  { letter: "S", emoji: "⭐", word: "Star" },
  { letter: "T", emoji: "🐯", word: "Tiger" },
  { letter: "U", emoji: "☂️", word: "Umbrella" },
  { letter: "V", emoji: "🎻", word: "Violin" },
  { letter: "W", emoji: "🐋", word: "Whale" },
  { letter: "X", emoji: "🎵", word: "Xylophone" },
  { letter: "Y", emoji: "🧶", word: "Yarn" },
  { letter: "Z", emoji: "🦓", word: "Zebra" },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function makeLetterOptions(correct: string): string[] {
  const allLetters = LETTERS.map((l) => l.letter);
  const wrong = shuffle(allLetters.filter((l) => l !== correct)).slice(0, 2);
  return shuffle([correct, ...wrong]);
}

export function ABCExercises(): Exercise[] {
  return LETTERS.map((item) => ({
    id: `abc-${item.letter}`,
    question: "Which letter is this?",
    correctAnswer: item.letter,
    options: makeLetterOptions(item.letter),
    display: (
      <div className="flex flex-col items-center gap-2">
        <span className="text-9xl font-black text-kid-blue leading-none">
          {item.letter}
        </span>
        <span className="text-5xl">{item.emoji}</span>
        <span className="text-2xl font-black text-slate-600">{item.word}</span>
      </div>
    ),
  }));
}
