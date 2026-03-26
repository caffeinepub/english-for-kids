import { Progress } from "@/components/ui/progress";
import { motion } from "motion/react";
import { BUDDY_EMOJIS, useProfile } from "../App";
import type { GameProfile } from "../App";
import { SHOP_ITEMS } from "../utils/shopData";

export default function AvatarTab() {
  const { profile, updateProfile } = useProfile();
  const xpPct = Math.min(
    100,
    Math.round((profile.xp / profile.xpToNextLevel) * 100),
  );

  const getEquippedItem = (slot: keyof GameProfile["equipped"]) => {
    const id = profile.equipped[slot];
    if (!id) return null;
    return SHOP_ITEMS.find((item) => item.id === id) ?? null;
  };

  const bgItem = getEquippedItem("background");
  const outfitItem = getEquippedItem("outfit");
  const hatItem = getEquippedItem("hat");
  const petItem = getEquippedItem("pet");
  const accItem = getEquippedItem("accessory");

  const switchBuddy = (buddy: GameProfile["avatarBuddy"]) => {
    updateProfile({ avatarBuddy: buddy });
  };

  const BUDDIES: { id: GameProfile["avatarBuddy"]; name: string }[] = [
    { id: "owl", name: "Ollie" },
    { id: "lion", name: "Leo" },
    { id: "dragon", name: "Draco" },
    { id: "bunny", name: "Benny" },
  ];

  return (
    <div className="flex flex-col gap-4 px-4 py-4 max-w-lg mx-auto">
      {/* Avatar display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-kid p-5 flex flex-col items-center gap-3"
        data-ocid="avatar.display_panel"
      >
        <div
          className="w-40 h-40 rounded-3xl flex items-center justify-center relative text-8xl"
          style={{ background: bgItem ? undefined : "oklch(0.90 0.06 230)" }}
        >
          {bgItem && (
            <span className="absolute inset-0 flex items-center justify-center text-7xl opacity-30">
              {bgItem.emoji}
            </span>
          )}
          <div className="relative z-10 flex flex-col items-center">
            {hatItem && <span className="text-4xl -mb-2">{hatItem.emoji}</span>}
            <span className="text-7xl">
              {BUDDY_EMOJIS[profile.avatarBuddy]}
            </span>
            {accItem && (
              <span className="absolute -right-4 top-2 text-3xl">
                {accItem.emoji}
              </span>
            )}
            {petItem && (
              <span className="absolute -bottom-2 -left-4 text-3xl">
                {petItem.emoji}
              </span>
            )}
            {outfitItem && (
              <span className="text-3xl -mt-1">{outfitItem.emoji}</span>
            )}
          </div>
        </div>
        <div className="text-center">
          <h2 className="font-black text-foreground text-xl">{profile.name}</h2>
          <p className="text-muted-foreground font-bold text-sm">
            @
            {profile.username.split("_").slice(0, -1).join("_") ||
              profile.username}
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <div
        className="bg-white rounded-2xl shadow-xs p-4 border border-border"
        data-ocid="avatar.stats_panel"
      >
        <h3 className="font-black text-foreground mb-3">📊 Stats</h3>
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon="⚡" label="Level" value={profile.level} />
          <StatCard icon="🔥" label="Streak" value={profile.streak} />
          <StatCard
            icon="⭐"
            label="Total Stars"
            value={profile.currencies.stars}
          />
          <StatCard
            icon="💎"
            label="Diamonds"
            value={profile.currencies.diamonds}
          />
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-sm font-bold text-muted-foreground mb-1">
            <span>XP</span>
            <span>
              {profile.xp} / {profile.xpToNextLevel}
            </span>
          </div>
          <Progress value={xpPct} className="h-3" />
        </div>
      </div>

      {/* Buddy switcher */}
      <div
        className="bg-white rounded-2xl shadow-xs p-4 border border-border"
        data-ocid="avatar.buddy_panel"
      >
        <h3 className="font-black text-foreground mb-3">👥 Choose Buddy</h3>
        <div className="grid grid-cols-4 gap-2">
          {BUDDIES.map((b, i) => (
            <motion.button
              key={b.id}
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => switchBuddy(b.id)}
              data-ocid={`avatar.buddy.${i + 1}`}
              className={`flex flex-col items-center gap-1 rounded-2xl p-3 border-2 transition-all ${
                profile.avatarBuddy === b.id
                  ? "border-[oklch(0.72_0.12_198)] bg-[oklch(0.95_0.05_200)]"
                  : "border-border bg-muted/30 hover:border-muted-foreground"
              }`}
            >
              <span className="text-3xl">{BUDDY_EMOJIS[b.id]}</span>
              <span className="font-bold text-xs text-foreground">
                {b.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Equipped items */}
      <div
        className="bg-white rounded-2xl shadow-xs p-4 border border-border"
        data-ocid="avatar.equipped_panel"
      >
        <h3 className="font-black text-foreground mb-3">💼 Equipped Items</h3>
        <div className="grid grid-cols-1 gap-2">
          {[
            { slot: "outfit" as const, label: "Outfit", icon: "👗" },
            { slot: "hat" as const, label: "Hat", icon: "🎩" },
            { slot: "pet" as const, label: "Pet", icon: "🐾" },
            { slot: "background" as const, label: "Background", icon: "🌄" },
            { slot: "accessory" as const, label: "Accessory", icon: "🪄" },
          ].map(({ slot, label, icon }) => {
            const item = getEquippedItem(slot);
            return (
              <div
                key={slot}
                className="flex items-center gap-3 rounded-xl bg-muted/30 px-3 py-2"
              >
                <span className="text-xl">{icon}</span>
                <span className="font-bold text-sm text-muted-foreground w-20">
                  {label}
                </span>
                {item ? (
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="font-black text-sm text-foreground">
                      {item.name}
                    </span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">
                    Empty — visit shop!
                  </span>
                )}
                {item && (
                  <button
                    type="button"
                    onClick={() =>
                      updateProfile((prev) => ({
                        ...prev,
                        equipped: { ...prev.equipped, [slot]: undefined },
                      }))
                    }
                    className="ml-auto text-xs text-muted-foreground hover:text-destructive"
                  >
                    Remove
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: { icon: string; label: string; value: number }) {
  return (
    <div className="flex items-center gap-2 bg-muted/30 rounded-xl px-3 py-2">
      <span className="text-xl">{icon}</span>
      <div>
        <div className="font-black text-foreground">{value}</div>
        <div className="text-muted-foreground text-xs font-bold">{label}</div>
      </div>
    </div>
  );
}
