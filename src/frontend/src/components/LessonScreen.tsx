import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import type { AvatarBuddy } from "../App";
import { BUDDY_EMOJIS, useProfile } from "../App";
import { useLang } from "../contexts/LanguageContext";
import { generateQuestion } from "../utils/questionEngine";
import {
  playComplete,
  playCorrect,
  playWrong,
  speakWord,
} from "../utils/sounds";
import BuddyCharacter from "./BuddyCharacter";

// Keep export for backward compat with old exercise files
export interface Exercise {
  id: string;
  question: string;
  correctAnswer: string;
  options: string[];
  display: React.ReactNode;
}

function questionsPerLevel(level: number): number {
  return Math.min(35, 20 + Math.floor(level / 5));
}

// Predefined rotation of correct-answer positions
const CORRECT_POSITIONS = [
  0, 2, 0, 3, 1, 3, 0, 2, 1, 3, 0, 2, 3, 1, 2, 0, 3, 1, 3, 2, 1, 0, 2, 3, 0, 3,
  1, 2, 0, 2, 3, 0, 1, 3, 2, 1, 3, 0, 2, 1,
];

interface LevelResult {
  stars: number;
  earned: {
    stars: number;
    diamonds: number;
    rubies: number;
    gold: number;
    silver: number;
  };
}

interface Props {
  level: number;
  onBack: () => void;
  onComplete: (result: LevelResult) => void;
  quizMode?: string;
}

type Phase = "quiz" | "complete";

interface QuizState {
  questionIndex: number;
  correctCount: number;
  selectedOption: string | null;
  feedback: "idle" | "correct" | "wrong";
  answered: boolean;
  streak: number;
  hintActive: boolean;
  hintUsed: boolean;
}

function calcStars(correct: number, total: number): number {
  const pct = correct / total;
  if (pct >= 0.9) return 3;
  if (pct >= 0.6) return 2;
  if (pct >= 0.3) return 1;
  return 0;
}

function calcEarned(correct: number, level: number, streak: number) {
  const baseStars = 50 + correct * 2;
  const bonusDiamonds =
    correct >= 18 ? 10 : correct >= 12 ? 5 : correct >= 6 ? 2 : 0;
  const bonusStreakStars = Math.floor(streak / 5) * 10;
  return {
    stars: baseStars + bonusStreakStars + level,
    diamonds: bonusDiamonds,
    rubies: level >= 30 ? 1 : 0,
    gold: level >= 50 ? 1 : 0,
    silver: level >= 20 ? 1 : 0,
  };
}

export default function LessonScreen({
  level,
  onBack,
  onComplete,
  quizMode,
}: Props) {
  const { profile } = useProfile();
  const { t } = useLang();
  const [phase, setPhase] = useState<Phase>("quiz");
  const [state, setState] = useState<QuizState>({
    questionIndex: 0,
    correctCount: 0,
    selectedOption: null,
    feedback: "idle",
    answered: false,
    streak: 0,
    hintActive: false,
    hintUsed: false,
  });
  const [finalResult, setFinalResult] = useState<LevelResult | null>(null);
  const [confetti, setConfetti] = useState(false);

  const totalQuestions = questionsPerLevel(level);

  // Pass `t` so question prompts are in the student's language
  const question = generateQuestion(level, state.questionIndex, t, quizMode);

  // Re-order options so the correct answer lands at a rotating position each question
  const displayOptions = useMemo(() => {
    const opts = [...question.options];
    const numOpts = opts.length;
    if (numOpts < 2) return opts;
    const targetPos =
      CORRECT_POSITIONS[state.questionIndex % CORRECT_POSITIONS.length] %
      numOpts;
    const currentCorrectIdx = opts.indexOf(question.answer);
    if (currentCorrectIdx === -1 || currentCorrectIdx === targetPos)
      return opts;
    [opts[targetPos], opts[currentCorrectIdx]] = [
      opts[currentCorrectIdx],
      opts[targetPos],
    ];
    return opts;
  }, [state.questionIndex, question.options, question.answer]);

  const handleAnswer = (option: string) => {
    if (state.answered) return;
    const isCorrect = option === question.answer;
    if (isCorrect) playCorrect();
    else playWrong();
    setState((prev) => ({
      ...prev,
      selectedOption: option,
      answered: true,
      feedback: isCorrect ? "correct" : "wrong",
      correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
      streak: isCorrect ? prev.streak + 1 : 0,
      hintActive: false,
    }));
  };

  const handleNext = useCallback(() => {
    setState((prev) => {
      const nextIdx = prev.questionIndex + 1;
      if (nextIdx >= totalQuestions) {
        const stars = calcStars(prev.correctCount, totalQuestions);
        const earned = calcEarned(prev.correctCount, level, prev.streak);
        const result = { stars, earned };
        setFinalResult(result);
        setPhase("complete");
        setConfetti(true);
        playComplete();
        setTimeout(() => setConfetti(false), 5000);
        return prev;
      }
      return {
        ...prev,
        questionIndex: nextIdx,
        selectedOption: null,
        feedback: "idle",
        answered: false,
        hintActive: false,
        hintUsed: false,
      };
    });
  }, [level, totalQuestions]);

  const handleTryAgain = () => {
    setState((prev) => ({
      ...prev,
      selectedOption: null,
      feedback: "idle",
      answered: false,
      hintActive: false,
    }));
  };

  const handleHint = () => {
    if (state.hintUsed || state.answered) return;
    setState((prev) => ({ ...prev, hintUsed: true, hintActive: true }));
    setTimeout(
      () => setState((prev) => ({ ...prev, hintActive: false })),
      2000,
    );
  };

  const handleSpeak = () => {
    speakWord(question.answer);
  };

  const getOptionStyle = (opt: string) => {
    if (state.hintActive && opt === question.answer) {
      return "bg-yellow-100 border-4 border-yellow-400 text-foreground animate-pulse shadow-lg";
    }
    if (!state.answered) {
      return "bg-white border-[3px] border-sky-200 hover:border-sky-400 hover:bg-sky-50 text-foreground shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-95 cursor-pointer";
    }
    if (opt === question.answer)
      return "bg-emerald-100 border-[3px] border-emerald-500 text-emerald-800 shadow-md";
    if (opt === state.selectedOption)
      return "bg-red-100 border-[3px] border-red-400 text-red-700 shadow-md";
    return "bg-white border-[3px] border-slate-200 text-muted-foreground opacity-50";
  };

  if (phase === "complete" && finalResult) {
    return (
      <LevelCompleteScreen
        level={level}
        result={finalResult}
        correctCount={state.correctCount}
        totalQuestions={totalQuestions}
        confetti={confetti}
        buddy={profile.avatarBuddy}
        onNextLevel={() => onComplete(finalResult)}
        onReplay={() => {
          setState({
            questionIndex: 0,
            correctCount: 0,
            selectedOption: null,
            feedback: "idle",
            answered: false,
            streak: 0,
            hintActive: false,
            hintUsed: false,
          });
          setPhase("quiz");
        }}
        onBack={onBack}
      />
    );
  }

  const progressPct = (state.questionIndex / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[oklch(0.97_0.01_230)] to-[oklch(0.94_0.03_240)] flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-[oklch(0.72_0.12_198)] to-[oklch(0.60_0.18_240)] px-4 py-3 shadow-lg">
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          <button
            type="button"
            onClick={onBack}
            data-ocid="lesson.back_button"
            className="bg-white/20 hover:bg-white/30 text-white rounded-full w-10 h-10 flex items-center justify-center font-black text-lg transition-colors flex-shrink-0"
          >
            ←
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white font-black text-sm">
                {t.levelLabel} {level}
              </span>
              <span className="text-white/80 text-sm font-bold">
                {state.questionIndex + 1} / {totalQuestions}
              </span>
            </div>
            <div className="w-full bg-white/30 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-[oklch(0.65_0.22_340)] rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        </div>
        <AnimatePresence>
          {state.streak >= 3 && (
            <motion.div
              key={state.streak}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center mt-1"
              data-ocid="lesson.streak_badge"
            >
              <div className="bg-white/25 rounded-full px-4 py-0.5 text-white font-black text-sm">
                {t.streakLabel.replace("{n}", String(state.streak))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center px-4 py-5 max-w-lg mx-auto w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.questionIndex}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -60, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full flex flex-col items-center gap-4"
          >
            {/* Question card with speaker button */}
            <div className="bg-white rounded-3xl shadow-kid p-6 w-full flex flex-col items-center gap-3 relative">
              {/* Speaker button */}
              <button
                type="button"
                onClick={handleSpeak}
                data-ocid="lesson.speak_button"
                className="absolute top-3 right-3 bg-sky-100 hover:bg-sky-200 text-sky-600 rounded-full w-9 h-9 flex items-center justify-center text-lg transition-colors active:scale-90"
                title="Hear the answer"
              >
                🔊
              </button>
              <p className="text-muted-foreground font-bold text-base text-center pr-8">
                {question.prompt}
              </p>
              <div className="text-7xl leading-none">{question.display}</div>
              {question.displayType === "number" && (
                <p className="text-xs text-muted-foreground font-bold">
                  (showing first 10)
                </p>
              )}
            </div>

            {/* Hint button */}
            {!state.answered && (
              <button
                type="button"
                onClick={handleHint}
                disabled={state.hintUsed}
                data-ocid="lesson.hint_button"
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 font-black text-sm transition-all ${
                  state.hintUsed
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "bg-yellow-100 border-2 border-yellow-300 text-yellow-700 hover:bg-yellow-200 active:scale-95"
                }`}
              >
                <span>💡</span>
                <span>{state.hintUsed ? t.hintUsed : t.hintFree}</span>
              </button>
            )}

            {/* Options */}
            <div
              className="grid grid-cols-2 gap-4 w-full"
              data-ocid="lesson.options_list"
            >
              {displayOptions.map((opt, i) => (
                <motion.button
                  key={opt}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.07,
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  }}
                  whileTap={!state.answered ? { scale: 0.95 } : {}}
                  onClick={() => handleAnswer(opt)}
                  disabled={state.answered}
                  data-ocid={`lesson.option.${i + 1}`}
                  className={`rounded-2xl px-4 py-6 font-black text-xl text-center transition-all min-h-[90px] flex items-center justify-center ${getOptionStyle(opt)}`}
                >
                  {opt}
                </motion.button>
              ))}
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {state.feedback !== "idle" && (
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  className={`rounded-2xl px-6 py-2 font-black text-lg text-center w-full ${
                    state.feedback === "correct"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-600"
                  }`}
                  data-ocid={
                    state.feedback === "correct"
                      ? "lesson.success_state"
                      : "lesson.error_state"
                  }
                >
                  {state.feedback === "correct"
                    ? t.correct
                    : `${t.theAnswerIs} ${question.answer}`}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action button */}
            {state.answered && state.feedback === "correct" && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleNext}
                data-ocid="lesson.next_button"
                className="w-full rounded-full bg-gradient-to-r from-[oklch(0.72_0.12_198)] to-[oklch(0.60_0.18_240)] text-white font-black text-2xl py-5 shadow-kid active:scale-95 transition-all"
              >
                {t.nextArrow}
              </motion.button>
            )}
            {state.answered && state.feedback === "wrong" && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleTryAgain}
                data-ocid="lesson.try_again_button"
                className="w-full rounded-full bg-gradient-to-r from-red-400 to-rose-500 text-white font-black text-2xl py-5 shadow-kid active:scale-95 transition-all"
              >
                {t.tryAgain}
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Buddy character */}
        <BuddyCharacter
          buddy={profile.avatarBuddy}
          feedback={state.feedback}
          questionIndex={state.questionIndex}
        />
      </main>
    </div>
  );
}

// Level Complete Screen
const CONFETTI_COLORS = [
  "#14B8C4",
  "#F6C43C",
  "#7C4DFF",
  "#7BC043",
  "#FF8A34",
  "#FF4FA3",
];

function LevelCompleteScreen({
  level,
  result,
  correctCount,
  totalQuestions,
  confetti,
  buddy,
  onNextLevel,
  onReplay,
  onBack,
}: {
  level: number;
  result: LevelResult;
  correctCount: number;
  totalQuestions: number;
  confetti: boolean;
  buddy: AvatarBuddy;
  onNextLevel: () => void;
  onReplay: () => void;
  onBack: () => void;
}) {
  const { t } = useLang();
  const confettiPieces = confetti
    ? Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        dur: 2 + Math.random() * 2,
        delay: Math.random() * 1.5,
        size: 8 + Math.random() * 10,
      }))
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-purple-200 to-pink-200 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {confettiPieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            top: "-20px",
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            animationDuration: `${p.dur}s, ${p.dur * 0.6}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
        className="bg-white rounded-3xl shadow-kid p-7 max-w-sm w-full flex flex-col items-center gap-4 z-10"
        data-ocid="lesson.complete.panel"
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.15, 1] }}
          transition={{ repeat: 2, duration: 0.5 }}
          className="text-6xl"
        >
          {BUDDY_EMOJIS[buddy]}
        </motion.div>
        <div className="text-center">
          <h2 className="text-3xl font-black text-foreground">
            {t.levelComplete.replace("{n}", String(level))}
          </h2>
          <p className="text-muted-foreground font-bold mt-1">
            {correctCount} / {totalQuestions} correct
          </p>
        </div>
        {/* Stars */}
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <motion.span
              key={s}
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.2 + s * 0.15,
                type: "spring",
                stiffness: 300,
              }}
              className={`text-5xl ${s <= result.stars ? "opacity-100" : "opacity-20"}`}
            >
              ⭐
            </motion.span>
          ))}
        </div>
        {/* Earned currencies */}
        <div className="w-full bg-muted rounded-2xl p-4 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <span className="font-black text-foreground">
              +{result.earned.stars}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">💎</span>
            <span className="font-black text-foreground">
              +{result.earned.diamonds}
            </span>
          </div>
          {result.earned.rubies > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔴</span>
              <span className="font-black text-foreground">
                +{result.earned.rubies}
              </span>
            </div>
          )}
          {result.earned.silver > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-2xl">🪙</span>
              <span className="font-black text-foreground">
                +{result.earned.silver}
              </span>
            </div>
          )}
        </div>
        {/* Buttons */}
        <button
          type="button"
          onClick={onNextLevel}
          data-ocid="lesson.complete.next_level_button"
          className="w-full rounded-full bg-gradient-to-r from-[oklch(0.72_0.12_198)] to-[oklch(0.60_0.18_240)] text-white font-black text-xl py-4 shadow-lg active:scale-95 transition-all"
        >
          {t.nextLevel.replace("{n}", String(level + 1))}
        </button>
        <button
          type="button"
          onClick={onReplay}
          data-ocid="lesson.complete.replay_button"
          className="w-full rounded-full border-2 border-border text-foreground font-black text-lg py-3 active:scale-95 transition-all"
        >
          {t.replayLevel.replace("{n}", String(level))}
        </button>
        <button
          type="button"
          onClick={onBack}
          data-ocid="lesson.complete.home_button"
          className="text-muted-foreground font-bold text-sm underline"
        >
          {t.backToHome}
        </button>
      </motion.div>
    </div>
  );
}
