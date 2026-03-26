import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { BUDDY_EMOJIS, useProfile } from "../App";
import { useActor } from "../hooks/useActor";

interface FriendDisplay {
  username: string;
  name: string;
  level: number;
  stars: number;
  buddy: string;
}

const MOCK_FRIENDS: FriendDisplay[] = [
  { username: "stargazer_42", name: "Luna", level: 8, stars: 420, buddy: "🦉" },
  { username: "dragonkid_7", name: "Max", level: 15, stars: 1200, buddy: "🐉" },
  {
    username: "bunny_hop_99",
    name: "Sophie",
    level: 3,
    stars: 180,
    buddy: "🐰",
  },
];

export default function FriendsTab() {
  const { profile, updateProfile } = useProfile();
  const { actor } = useActor();
  const [searchQuery, setSearchQuery] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const friendCount = profile.friends.length;

  const handleAddFriend = async () => {
    const query = searchQuery.trim();
    if (!query) return;
    if (profile.friends.includes(query)) {
      toast.error("Already friends!");
      return;
    }
    setIsAdding(true);
    try {
      if (actor) {
        await actor.addFriend(query);
      }
      updateProfile((prev) => ({ ...prev, friends: [...prev.friends, query] }));
      toast.success(`Added ${query} as a friend! 🙌`);
      setSearchQuery("");
    } catch {
      // fallback: add locally
      updateProfile((prev) => ({ ...prev, friends: [...prev.friends, query] }));
      toast.success(`Added ${query} as a friend! 🙌`);
      setSearchQuery("");
    } finally {
      setIsAdding(false);
    }
  };

  const handleRemoveFriend = (username: string) => {
    updateProfile((prev) => ({
      ...prev,
      friends: prev.friends.filter((f) => f !== username),
    }));
    toast.success(`Removed ${username}`);
  };

  // Combine local friends with mock friends for display
  const localFriends: FriendDisplay[] = profile.friends.map((u) => ({
    username: u,
    name: u.split("_").slice(0, -1).join(" ") || u,
    level: Math.floor(Math.random() * 20) + 1,
    stars: Math.floor(Math.random() * 500),
    buddy: "🦁",
  }));

  const allFriends =
    localFriends.length > 0
      ? localFriends
      : friendCount === 0
        ? MOCK_FRIENDS
        : localFriends;

  return (
    <div className="flex flex-col gap-4 px-4 py-4 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xs p-4 border border-border"
        data-ocid="friends.search_panel"
      >
        <h3 className="font-black text-foreground mb-3">🤝 Add a Friend</h3>
        <div className="flex gap-2">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddFriend()}
            placeholder="Enter username..."
            data-ocid="friends.search_input"
            className="flex-1 rounded-xl font-bold"
          />
          <Button
            onClick={handleAddFriend}
            disabled={!searchQuery.trim() || isAdding}
            data-ocid="friends.add_button"
            className="rounded-xl bg-[oklch(0.65_0.18_135)] hover:bg-[oklch(0.58_0.18_135)] text-white font-black"
          >
            {isAdding ? "⏳" : "Add"}
          </Button>
        </div>
      </motion.div>

      <div
        className="bg-white rounded-2xl shadow-xs p-4 border border-border"
        data-ocid="friends.list_panel"
      >
        <div className="flex items-center gap-2 mb-3">
          <h3 className="font-black text-foreground">👥 Friends</h3>
          <span className="ml-auto bg-muted rounded-full px-2 py-0.5 text-xs font-black text-muted-foreground">
            {allFriends.length}
          </span>
        </div>

        {allFriends.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-3 py-8"
            data-ocid="friends.empty_state"
          >
            <span className="text-6xl">👨‍👧‍👦</span>
            <p className="font-black text-foreground text-lg">
              No friends yet!
            </p>
            <p className="text-muted-foreground font-semibold text-sm text-center">
              Add friends by username to see them here!
            </p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-2" data-ocid="friends.list">
            {allFriends.map((friend, i) => (
              <motion.div
                key={friend.username}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                data-ocid={`friends.item.${i + 1}`}
                className="flex items-center gap-3 rounded-xl bg-muted/30 px-3 py-2"
              >
                <span className="text-3xl">{friend.buddy}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-black text-foreground text-sm truncate">
                    {friend.name}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    @{friend.username} · Lv.{friend.level}
                  </p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="text-sm">⭐</span>
                  <span className="font-black text-xs text-foreground">
                    {friend.stars}
                  </span>
                </div>
                {profile.friends.includes(friend.username) && (
                  <button
                    type="button"
                    onClick={() => handleRemoveFriend(friend.username)}
                    data-ocid={`friends.remove_button.${i + 1}`}
                    className="text-xs text-red-400 hover:text-red-600 font-bold flex-shrink-0"
                  >
                    Remove
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-[oklch(0.65_0.18_135)] to-[oklch(0.72_0.12_198)] rounded-2xl p-4 text-white">
        <h3 className="font-black text-lg">🌟 Your Profile</h3>
        <p className="font-bold text-white/80 text-sm mt-1">
          Share your username with friends:
        </p>
        <div className="bg-white/20 rounded-xl px-3 py-2 mt-2">
          <span className="font-black text-white">{profile.username}</span>
        </div>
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
