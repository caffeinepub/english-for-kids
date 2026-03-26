import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { BUDDY_EMOJIS, useProfile } from "../App";
import { useActor } from "../hooks/useActor";

interface LeaderEntry {
  rank: number;
  username: string;
  name: string;
  level: number;
  stars: number;
  buddy: string;
  isMe?: boolean;
}

const MOCK_LEADERS: Omit<LeaderEntry, "rank">[] = [
  {
    username: "superstar_kid",
    name: "Emma",
    level: 42,
    stars: 8500,
    buddy: "🐉",
  },
  {
    username: "dragonmaster_99",
    name: "Noah",
    level: 38,
    stars: 7200,
    buddy: "🦁",
  },
  {
    username: "brainy_bunny",
    name: "Olivia",
    level: 35,
    stars: 6800,
    buddy: "🐰",
  },
  { username: "owl_wizard", name: "Liam", level: 30, stars: 5900, buddy: "🦉" },
  {
    username: "starlight_42",
    name: "Ava",
    level: 28,
    stars: 5100,
    buddy: "🐉",
  },
  {
    username: "learnking_88",
    name: "William",
    level: 25,
    stars: 4400,
    buddy: "🦁",
  },
  {
    username: "quiz_champion",
    name: "Isabella",
    level: 22,
    stars: 3700,
    buddy: "🐰",
  },
  {
    username: "wordwizard_7",
    name: "James",
    level: 20,
    stars: 3200,
    buddy: "🦉",
  },
  {
    username: "numbermaster",
    name: "Sofia",
    level: 18,
    stars: 2900,
    buddy: "🐉",
  },
  {
    username: "abcchampion",
    name: "Benjamin",
    level: 15,
    stars: 2400,
    buddy: "🦁",
  },
];

export default function LeaderboardTab() {
  const { profile } = useProfile();
  const { actor, isFetching } = useActor();
  const [leaders, setLeaders] = useState<LeaderEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const buildLeaders = async () => {
      let entries: LeaderEntry[] = [];
      try {
        if (actor && !isFetching) {
          const data = await actor.getLeaderboard();
          entries = data.map((p, i) => ({
            rank: i + 1,
            username: p.username,
            name: p.username,
            level: Number(p.level),
            stars: Number(p.currencies.stars),
            buddy:
              BUDDY_EMOJIS[
                (["owl", "lion", "dragon", "bunny"] as const)[
                  Number(p.avatarId) % 4
                ]
              ],
            isMe: p.username === profile.username,
          }));
        }
      } catch {
        /* ignore */
      }

      if (entries.length === 0) {
        const myEntry = {
          username: profile.username,
          name: profile.name,
          level: profile.level,
          stars: profile.currencies.stars,
          buddy: BUDDY_EMOJIS[profile.avatarBuddy],
          isMe: true,
        };
        const mock = MOCK_LEADERS.map((m) => ({ ...m, isMe: false }));
        const combined = [...mock, myEntry]
          .sort((a, b) => b.stars - a.stars)
          .slice(0, 20)
          .map((e, i) => ({ ...e, rank: i + 1 }));
        entries = combined;
      }

      setLeaders(entries);
      setLoading(false);
    };
    buildLeaders();
  }, [actor, isFetching, profile]);

  const MEDALS = ["🥇", "🥈", "🥉"];

  return (
    <div className="flex flex-col gap-4 px-4 py-4 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[oklch(0.83_0.16_85)] to-[oklch(0.73_0.18_55)] rounded-2xl p-4 text-white text-center shadow-kid"
      >
        <div className="text-4xl mb-1">🏆</div>
        <h2 className="font-black text-2xl">Leaderboard</h2>
        <p className="text-white/80 font-bold text-sm">
          Top learners in the world!
        </p>
      </motion.div>

      <div
        className="bg-white rounded-2xl shadow-xs border border-border overflow-hidden"
        data-ocid="leaderboard.table"
      >
        {loading ? (
          <div
            className="flex flex-col gap-2 p-4"
            data-ocid="leaderboard.loading_state"
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-12 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col">
            {leaders.map((entry, i) => (
              <motion.div
                key={entry.username}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                data-ocid={`leaderboard.item.${i + 1}`}
                className={`flex items-center gap-3 px-4 py-3 border-b border-border last:border-b-0 ${
                  entry.isMe
                    ? "bg-[oklch(0.95_0.08_85)] border-2 border-[oklch(0.83_0.16_85)]"
                    : i % 2 === 0
                      ? "bg-white"
                      : "bg-muted/20"
                }`}
              >
                <span className="font-black text-lg w-8 text-center">
                  {entry.rank <= 3 ? MEDALS[entry.rank - 1] : entry.rank}
                </span>
                <span className="text-2xl">{entry.buddy}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-black text-foreground text-sm truncate">
                    {entry.name}
                    {entry.isMe && (
                      <span className="ml-1 text-[oklch(0.73_0.18_55)] text-xs">
                        (You)
                      </span>
                    )}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Level {entry.level}
                  </p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="text-base">⭐</span>
                  <span className="font-black text-sm text-foreground">
                    {entry.stars.toLocaleString()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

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
