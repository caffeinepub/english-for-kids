import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Category } from "../App";
import { ABCExercises } from "./exercises/ABCExercises";
import { NumbersExercises } from "./exercises/NumbersExercises";
import { ReadingExercises } from "./exercises/ReadingExercises";
import { WordsExercises } from "./exercises/WordsExercises";

export interface Exercise {
  id: string;
  question: string;
  correctAnswer: string;
  options: string[];
  display: React.ReactNode;
}

interface Props {
  category: Category;
  onComplete: (stars: number) => void;
  onBack: () => void;
}

const CATEGORY_CONFIG: Record<
  Category,
  { label: string; color: string; bgGradient: string; emoji: string }
> = {
  abc: {
    label: "ABC Letters",
    color: "text-kid-blue",
    bgGradient: "from-blue-400 to-kid-blue",
    emoji: "🔤",
  },
  words: {
    label: "Words & Pictures",
    color: "text-kid-green",
    bgGradient: "from-green-400 to-kid-green",
    emoji: "🖼️",
  },
  reading: {
    label: "Reading",
    color: "text-kid-purple",
    bgGradient: "from-purple-400 to-kid-purple",
    emoji: "📖",
  },
  numbers: {
    label: "Numbers",
    color: "text-kid-orange",
    bgGradient: "from-orange-400 to-kid-orange",
    emoji: "🔢",
  },
};

function getExercises(category: Category): Exercise[] {
  switch (category) {
    case "abc":
      return ABCExercises();
    case "words":
      return WordsExercises();
    case "reading":
      return ReadingExercises();
    case "numbers":
      return NumbersExercises();
  }
}

function calcStars(correct: number, total: number): number {
  const ratio = correct / total;
  if (ratio >= 0.85) return 3;
  if (ratio >= 0.6) return 2;
  if (ratio > 0) return 1;
  return 0;
}

interface ExerciseState {
  idx: number;
  feedback: "idle" | "correct" | "wrong";
  answered: boolean;
  selectedOption: string | null;
  correctCount: number;
}

export default function LessonScreen({ category, onComplete, onBack }: Props) {
  const config = CATEGORY_CONFIG[category];
  // Generate exercises once per lesson session
  const exercises = useMemo(() => getExercises(category), [category]);

  const [state, setState] = useState<ExerciseState>({
    idx: 0,
    feedback: "idle",
    answered: false,
    selectedOption: null,
    correctCount: 0,
  });

  const exercise = exercises[state.idx];
  const progressPct = (state.idx / exercises.length) * 100;

  const handleAnswer = (option: string) => {
    if (state.answered) return;
    const isCorrect = option === exercise.correctAnswer;
    setState((prev) => ({
      ...prev,
      selectedOption: option,
      answered: true,
      feedback: isCorrect ? "correct" : "wrong",
      correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
    }));
  };

  const handleNext = () => {
    if (state.idx + 1 >= exercises.length) {
      onComplete(calcStars(state.correctCount, exercises.length));
    } else {
      setState((prev) => ({
        idx: prev.idx + 1,
        feedback: "idle",
        answered: false,
        selectedOption: null,
        correctCount: prev.correctCount,
      }));
    }
  };

  const handleTryAgain = () => {
    setState((prev) => ({
      ...prev,
      feedback: "idle",
      answered: false,
      selectedOption: null,
    }));
  };

  const getOptionStyle = (option: string) => {
    if (!state.answered)
      return "bg-white hover:bg-blue-50 border-2 border-gray-200 hover:border-kid-blue text-slate-700";
    if (option === exercise.correctAnswer)
      return "bg-kid-green-light border-2 border-kid-green text-slate-800 animate-correct-glow";
    if (option === state.selectedOption)
      return "bg-red-100 border-2 border-kid-red text-slate-800 animate-shake";
    return "bg-white border-2 border-gray-200 text-slate-400 opacity-60";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 flex flex-col">
      <header
        className={`bg-gradient-to-r ${config.bgGradient} px-4 py-3 shadow-lg`}
      >
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          <button
            type="button"
            onClick={onBack}
            data-ocid="lesson.back_button"
            className="bg-white/20 hover:bg-white/30 text-white rounded-full w-10 h-10 flex items-center justify-center font-black text-lg transition-colors"
          >
            ←
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{config.emoji}</span>
              <span className="text-white font-black text-base">
                {config.label}
              </span>
              <span className="text-white/75 text-sm font-bold ml-auto">
                {state.idx + 1} / {exercises.length}
              </span>
            </div>
            <div className="w-full bg-white/30 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 py-6 max-w-lg mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.idx}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -60, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full flex flex-col items-center gap-5"
          >
            <div className="bg-white rounded-3xl shadow-kid p-6 w-full flex flex-col items-center gap-3">
              <p className="text-slate-500 font-bold text-base text-center">
                {exercise.question}
              </p>
              <div className="flex items-center justify-center">
                {exercise.display}
              </div>
            </div>

            <div
              className={`grid gap-3 w-full ${
                exercise.options.length === 4
                  ? "grid-cols-2"
                  : "grid-cols-1 sm:grid-cols-3"
              }`}
              data-ocid="lesson.options_list"
            >
              {exercise.options.map((option, i) => (
                <motion.button
                  key={option}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  whileTap={!state.answered ? { scale: 0.95 } : {}}
                  onClick={() => handleAnswer(option)}
                  disabled={state.answered}
                  data-ocid={`lesson.option.${i + 1}`}
                  className={`rounded-2xl px-4 py-5 font-black text-2xl text-center transition-all duration-200 shadow-md min-h-[80px] flex items-center justify-center ${getOptionStyle(option)}`}
                >
                  {option}
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {state.feedback !== "idle" && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className={`rounded-2xl px-6 py-3 font-black text-xl text-center ${
                    state.feedback === "correct"
                      ? "bg-kid-green-light text-emerald-700"
                      : "bg-red-100 text-red-600"
                  }`}
                  data-ocid={
                    state.feedback === "correct"
                      ? "lesson.success_state"
                      : "lesson.error_state"
                  }
                >
                  {state.feedback === "correct"
                    ? "⭐ Great job!"
                    : "🔁 Try again!"}
                </motion.div>
              )}
            </AnimatePresence>

            {state.answered && state.feedback === "correct" && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleNext}
                data-ocid="lesson.next_button"
                className={`w-full rounded-full bg-gradient-to-r ${config.bgGradient} text-white font-black text-2xl py-5 shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 mt-2`}
              >
                {state.idx + 1 >= exercises.length ? "Finish! 🎉" : "Next →"}
              </motion.button>
            )}

            {state.answered && state.feedback === "wrong" && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleTryAgain}
                data-ocid="lesson.try_again_button"
                className="w-full rounded-full bg-gradient-to-r from-red-400 to-red-500 text-white font-black text-2xl py-5 shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 mt-2"
              >
                🔁 Try Again
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
