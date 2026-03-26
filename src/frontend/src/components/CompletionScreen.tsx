import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Category } from "../App";
import { BADGES } from "../utils/badges";

interface Props {
  category: Category;
  starsEarned: number;
  newBadge?: { emoji: string; name: string } | null;
  onHome: () => void;
  onReplay: () => void;
}

const CONFETTI_COLORS = [
  "#1E9DF2",
  "#F39A1F",
  "#7CD35A",
  "#F25A4F",
  "#F7C52C",
  "#b47ef5",
  "#ff8ad8",
];

const CATEGORY_LABELS: Record<Category, string> = {
  abc: "ABC Letters",
  words: "Words & Pictures",
  reading: "Reading",
  numbers: "Numbers",
};

interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  duration: number;
  delay: number;
  size: number;
  shape: "square" | "circle";
}

const STAR_SLOTS = ["star-1", "star-2", "star-3"];

export default function CompletionScreen({
  category,
  starsEarned,
  newBadge,
  onHome,
  onReplay,
}: Props) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const pieces: ConfettiPiece[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color:
        CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      duration: 2 + Math.random() * 3,
      delay: Math.random() * 2,
      size: 8 + Math.random() * 12,
      shape: Math.random() > 0.5 ? "square" : "circle",
    }));
    setConfetti(pieces);
    const t = setTimeout(() => setConfetti([]), 6000);
    return () => clearTimeout(t);
  }, []);

  const messages = [
    "",
    "Good try! Keep going! 💪",
    "Awesome! You're learning! 🌟",
    "PERFECT! You're a star! 🌈",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-purple-200 to-pink-200 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {confetti.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            top: "-20px",
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            borderRadius: p.shape === "circle" ? "50%" : "2px",
            animationDuration: `${p.duration}s, ${p.duration * 0.6}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="bg-white rounded-3xl shadow-kid p-8 max-w-sm w-full flex flex-col items-center gap-5 z-10 text-center"
        data-ocid="completion.panel"
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ repeat: 2, duration: 0.5 }}
          className="text-7xl"
        >
          {starsEarned === 3 ? "🏆" : starsEarned >= 2 ? "🎉" : "💪"}
        </motion.div>
        <div>
          <h2 className="text-3xl font-black text-foreground">Lesson Done!</h2>
          <p className="text-muted-foreground font-bold mt-1">
            {CATEGORY_LABELS[category]}
          </p>
        </div>
        <div className="flex gap-2">
          {STAR_SLOTS.map((slot, i) => (
            <motion.span
              key={slot}
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.2 + i * 0.15,
                type: "spring",
                stiffness: 300,
              }}
              className={`text-5xl ${i < starsEarned ? "opacity-100" : "opacity-20"}`}
            >
              ⭐
            </motion.span>
          ))}
        </div>
        <p className="text-lg font-black text-foreground">
          {messages[starsEarned]}
        </p>
        {newBadge && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 14,
              delay: 0.7,
            }}
            className="flex flex-col items-center gap-2"
            data-ocid="completion.badge_unlock"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 flex items-center justify-center text-5xl shadow-xl border-4 border-yellow-400">
              {newBadge.emoji}
            </div>
            <div className="bg-gradient-to-r from-yellow-100 to-amber-100 rounded-2xl px-4 py-2 border-2 border-yellow-300">
              <p className="text-amber-700 font-black text-sm">
                New Badge Unlocked! 🎉
              </p>
              <p className="text-amber-900 font-black text-base">
                {newBadge.name}
              </p>
            </div>
          </motion.div>
        )}
        <div className="flex flex-col gap-3 w-full">
          <button
            type="button"
            onClick={onReplay}
            data-ocid="completion.replay_button"
            className="w-full rounded-full bg-gradient-to-r from-kid-blue to-blue-400 text-white font-black text-xl py-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Play Again 🔄
          </button>
          <button
            type="button"
            onClick={onHome}
            data-ocid="completion.home_button"
            className="w-full rounded-full bg-gradient-to-r from-kid-orange to-orange-400 text-white font-black text-xl py-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Back to Home 🏠
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// Unused export to satisfy imports from old code
export type { Category };
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _badges = BADGES;
