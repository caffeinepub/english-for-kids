import { Progress } from "@/components/ui/progress";
import { motion } from "motion/react";
import { BUDDY_EMOJIS, useProfile } from "../App";

interface Props {
  onStartLevel: (level: number, quizMode?: string) => void;
}

const DAILY_GOAL = 3;

interface QuizCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  level: number;
}

const QUIZZES: QuizCard[] = [
  {
    id: "speed",
    title: "Speed Quiz ⚡",
    description: "10 quick questions!",
    icon: "⚡",
    color: "from-yellow-400 to-orange-400",
    level: 25,
  },
  {
    id: "animal",
    title: "Animal Expert 🦁",
    description: "15 animal questions!",
    icon: "🦁",
    color: "from-emerald-400 to-teal-500",
    level: 20,
  },
  {
    id: "alphabet",
    title: "Alphabet Master 🔤",
    description: "15 ABC questions!",
    icon: "🔤",
    color: "from-blue-400 to-indigo-500",
    level: 3,
  },
  {
    id: "numbers",
    title: "Number Ninja 🔢",
    description: "10 number questions!",
    icon: "🔢",
    color: "from-purple-400 to-violet-500",
    level: 8,
  },
];

export default function HomeScreen({ onStartLevel }: Props) {
  const { profile } = useProfile();
  const buddy = BUDDY_EMOJIS[profile.avatarBuddy];
  const xpPct = Math.min(
    100,
    Math.round((profile.xp / profile.xpToNextLevel) * 100),
  );
  const dailyPct = Math.min(
    100,
    Math.round((profile.dailyLevelsCompleted / DAILY_GOAL) * 100),
  );

  const recentLevels = Object.entries(profile.levelHistory)
    .map(([lvl, data]) => ({ level: Number.parseInt(lvl), stars: data.stars }))
    .sort((a, b) => b.level - a.level)
    .slice(0, 6);

  const nextLevel = profile.level;

  const handleQuizPlay = (quiz: QuizCard) => {
    onStartLevel(quiz.level, quiz.id);
  };

  return (
    <div className="flex flex-col px-4 py-4 gap-4 max-w-lg mx-auto">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-gradient-to-br from-[oklch(0.72_0.12_198)] to-[oklch(0.60_0.18_240)] p-5 text-white shadow-kid"
        data-ocid="home.welcome_panel"
      >
        <div className="flex items-center gap-3">
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
            className="text-5xl"
          >
            {buddy}
          </motion.span>
          <div className="flex-1 min-w-0">
            <p className="font-black text-white/80 text-sm">Welcome back,</p>
            <h2 className="font-black text-2xl truncate">{profile.name}! 🌟</h2>
            <p className="text-white/80 text-sm font-semibold mt-0.5">
              Level {profile.level} Explorer
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="font-black text-3xl">{profile.streak}</div>
            <div className="text-white/80 text-xs font-bold">🔥 streak</div>
          </div>
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-white/80 text-xs font-bold mb-1">
            <span>XP Progress</span>
            <span>
              {profile.xp} / {profile.xpToNextLevel}
            </span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-[oklch(0.65_0.22_340)]"
              animate={{ width: `${xpPct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      </motion.div>

      {/* Continue button */}
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.02 }}
        onClick={() => onStartLevel(nextLevel)}
        data-ocid="home.continue_button"
        className="w-full rounded-3xl bg-gradient-to-r from-[oklch(0.65_0.22_340)] to-[oklch(0.60_0.25_310)] text-white font-black text-2xl py-6 shadow-kid hover:shadow-kid-hover transition-all"
      >
        <div className="flex items-center justify-center gap-3">
          <span className="text-4xl">{buddy}</span>
          <div>
            <div>Continue Level {nextLevel}</div>
            <div className="text-white/80 text-sm font-semibold">
              {Math.min(35, 20 + Math.floor(nextLevel / 5))} questions await!
            </div>
          </div>
          <span className="text-2xl">▶️</span>
        </div>
      </motion.button>

      {/* Daily Goal */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-2xl shadow-xs p-4 border border-border"
        data-ocid="home.daily_goal_panel"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🎯</span>
          <span className="font-black text-foreground">Today&apos;s Goal</span>
          <span className="ml-auto font-bold text-sm text-muted-foreground">
            {Math.min(profile.dailyLevelsCompleted, DAILY_GOAL)} / {DAILY_GOAL}{" "}
            levels
          </span>
        </div>
        <Progress value={dailyPct} className="h-3" />
        {profile.dailyLevelsCompleted >= DAILY_GOAL && (
          <p className="text-emerald-600 font-black text-sm mt-1 text-center">
            🎉 Goal complete! Amazing!
          </p>
        )}
      </motion.div>

      {/* Quizzes section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="bg-white rounded-2xl shadow-xs p-4 border border-border"
        data-ocid="home.quizzes_panel"
      >
        <h3 className="font-black text-foreground mb-3 flex items-center gap-2">
          <span className="text-xl">🧠</span> Quizzes
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {QUIZZES.map((quiz, i) => (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.18 + i * 0.06 }}
              className={`rounded-2xl bg-gradient-to-br ${quiz.color} p-3 flex flex-col gap-1`}
              data-ocid={`home.quiz.item.${i + 1}`}
            >
              <span className="text-2xl">{quiz.icon}</span>
              <span className="font-black text-white text-sm leading-tight">
                {quiz.title}
              </span>
              <span className="text-white/80 text-xs font-semibold">
                {quiz.description}
              </span>
              <button
                type="button"
                onClick={() => handleQuizPlay(quiz)}
                data-ocid={`home.quiz.play_button.${i + 1}`}
                className="mt-1 bg-white/20 hover:bg-white/30 rounded-xl py-1.5 font-black text-white text-xs transition-colors"
              >
                Play ▶
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Level chooser */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-xs p-4 border border-border"
      >
        <h3 className="font-black text-foreground mb-3 flex items-center gap-2">
          <span className="text-xl">⚡</span> Quick Play
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[1, 5, 10, 20, 50, 100].map((lvl) => {
            const histEntry = profile.levelHistory[String(lvl)];
            const stars = histEntry?.stars ?? 0;
            return (
              <motion.button
                key={lvl}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => onStartLevel(lvl)}
                data-ocid="home.level_select.button"
                className="flex flex-col items-center rounded-2xl border-2 border-border bg-muted/40 hover:border-[oklch(0.72_0.12_198)] hover:bg-[oklch(0.95_0.05_200)] py-3 transition-all"
              >
                <span className="font-black text-foreground text-lg">
                  Lv.{lvl}
                </span>
                <div className="flex gap-0.5 mt-1">
                  {[1, 2, 3].map((s) => (
                    <span
                      key={s}
                      className={`text-xs ${
                        s <= stars ? "opacity-100" : "opacity-20"
                      }`}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Recent levels */}
      {recentLevels.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-2xl shadow-xs p-4 border border-border"
          data-ocid="home.recent_levels_panel"
        >
          <h3 className="font-black text-foreground mb-3 flex items-center gap-2">
            <span className="text-xl">📜</span> Recent Levels
          </h3>
          <div className="flex flex-col gap-2" data-ocid="home.levels_list">
            {recentLevels.map((item, i) => (
              <div
                key={item.level}
                data-ocid={`home.levels_list.item.${i + 1}`}
                className="flex items-center justify-between rounded-xl bg-muted/40 px-3 py-2"
              >
                <span className="font-bold text-foreground">
                  Level {item.level}
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((s) => (
                    <span
                      key={s}
                      className={`text-base ${
                        s <= item.stars ? "opacity-100" : "opacity-20"
                      }`}
                    >
                      ⭐
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => onStartLevel(item.level)}
                    className="ml-2 text-xs font-black bg-[oklch(0.72_0.12_198)] text-white rounded-full px-3 py-1"
                  >
                    Replay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Creators section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl shadow-xs p-4 border border-border text-center"
        data-ocid="home.creators_panel"
      >
        <p className="text-muted-foreground text-sm font-bold mb-1">
          Made with ❤️ by
        </p>
        <p className="text-foreground font-black text-sm">
          Anvi Manoj Chate · Riddhi Vikram Munishwar · Manya Mrinalika
        </p>
      </motion.div>

      {/* Footer */}
      <footer className="text-center py-2 text-muted-foreground text-xs font-semibold">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
