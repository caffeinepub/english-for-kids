import { motion } from "motion/react";
import type { Category, Progress } from "../App";

interface Props {
  progress: Progress;
  totalStars: number;
  onStart: (category: Category) => void;
}

const CATEGORIES: {
  id: Category;
  label: string;
  emoji: string;
  subtitle: string;
  gradient: string;
  shadow: string;
}[] = [
  {
    id: "abc",
    label: "ABC Letters",
    emoji: "🔤",
    subtitle: "Learn A, B, C!",
    gradient: "from-kid-blue to-blue-400",
    shadow: "shadow-blue-300/60",
  },
  {
    id: "words",
    label: "Words & Pictures",
    emoji: "🖼️",
    subtitle: "Match words!",
    gradient: "from-kid-green to-green-400",
    shadow: "shadow-green-300/60",
  },
  {
    id: "reading",
    label: "Reading",
    emoji: "📖",
    subtitle: "Read words!",
    gradient: "from-kid-purple to-purple-400",
    shadow: "shadow-purple-300/60",
  },
  {
    id: "numbers",
    label: "Numbers",
    emoji: "🔢",
    subtitle: "Count & learn!",
    gradient: "from-kid-orange to-orange-400",
    shadow: "shadow-orange-300/60",
  },
];

const STAR_SLOTS = ["star-a", "star-b", "star-c"];

function StarDisplay({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 justify-center mt-2">
      {STAR_SLOTS.map((slot, i) => (
        <span
          key={slot}
          className={`text-xl ${i < count ? "opacity-100" : "opacity-25"}`}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}

export default function HomeScreen({ progress, totalStars, onStart }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-200 to-green-200 flex flex-col">
      <header className="sticky top-0 z-10 bg-gradient-to-r from-kid-blue to-blue-400 shadow-lg px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="/assets/generated/owl-mascot-transparent.dim_400x400.png"
            alt="Owl mascot"
            className="w-10 h-10 object-contain"
          />
          <span className="text-white font-black text-lg tracking-tight">
            KidEnglish
          </span>
        </div>
        <div
          className="flex items-center gap-1.5 bg-white/20 rounded-full px-4 py-1.5 backdrop-blur-sm"
          data-ocid="header.stars_count"
        >
          <span className="text-xl">⭐</span>
          <span className="text-white font-black text-lg">{totalStars}</span>
          <span className="text-white/80 text-sm font-bold">stars</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 pt-8 pb-6">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex flex-col items-center mb-6"
        >
          <div className="relative">
            <div className="w-36 h-36 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center shadow-xl border-4 border-white/60">
              <img
                src="/assets/generated/owl-mascot-transparent.dim_400x400.png"
                alt="Ollie the owl"
                className="w-28 h-28 object-contain"
              />
            </div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                duration: 2,
                ease: "easeInOut",
              }}
              className="absolute -top-2 -right-2 text-3xl"
            >
              🎓
            </motion.div>
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black text-white drop-shadow-md text-center">
            English for Kids!
          </h1>
          <p className="text-white/90 font-bold text-lg mt-1 text-center">
            Learn with Ollie the Owl! 🦉
          </p>
        </motion.div>

        <div
          className="grid grid-cols-2 gap-4 w-full max-w-md"
          data-ocid="home.list"
        >
          {CATEGORIES.map((cat, idx) => {
            const prog = progress[cat.id];
            return (
              <motion.button
                key={cat.id}
                type="button"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 180,
                }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onStart(cat.id)}
                data-ocid={`home.item.${idx + 1}`}
                className={`relative flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${cat.gradient} p-5 shadow-xl ${cat.shadow} min-h-[140px] text-white font-black border-2 border-white/30 overflow-hidden`}
              >
                {prog.completed && (
                  <div className="absolute top-2 right-2 bg-white/30 rounded-full px-2 py-0.5 text-xs font-bold">
                    ✓
                  </div>
                )}
                <span className="text-5xl mb-2">{cat.emoji}</span>
                <span className="text-base leading-tight text-center">
                  {cat.label}
                </span>
                <span className="text-white/75 font-semibold text-xs mt-0.5">
                  {cat.subtitle}
                </span>
                <StarDisplay count={prog.starsEarned} />
              </motion.button>
            );
          })}
        </div>

        {totalStars > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 bg-white/50 backdrop-blur-sm rounded-2xl px-6 py-3 flex items-center gap-3 shadow-md"
          >
            <span className="text-3xl">🏆</span>
            <div>
              <p className="font-black text-kid-blue text-base">
                You have {totalStars} star{totalStars !== 1 ? "s" : ""}!
              </p>
              <p className="text-slate-600 font-semibold text-sm">
                Keep going, superstar!
              </p>
            </div>
          </motion.div>
        )}
      </main>

      <footer className="text-center py-4 text-white/70 text-xs font-semibold">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-white/90"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
