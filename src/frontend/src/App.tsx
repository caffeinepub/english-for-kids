import { Toaster } from "@/components/ui/sonner";
import { createContext, useContext, useEffect, useState } from "react";
import AvatarTab from "./components/AvatarTab";
import FriendsTab from "./components/FriendsTab";
import HomeScreen from "./components/HomeScreen";
import LeaderboardTab from "./components/LeaderboardTab";
import LessonScreen from "./components/LessonScreen";
import OnboardingScreen from "./components/OnboardingScreen";
import ShopTab from "./components/ShopTab";
import { LanguageProvider, useLang } from "./contexts/LanguageContext";
import type { Lang } from "./utils/i18n";
import { ALL_LANGS, LANG_FLAGS, LANG_NAMES, TRANSLATIONS } from "./utils/i18n";
import { unlockAudio } from "./utils/sounds";

export type Category = "abc" | "words" | "reading" | "numbers";

export type AvatarBuddy =
  | "owl"
  | "lion"
  | "dragon"
  | "bunny"
  | "fox"
  | "panda"
  | "cat"
  | "penguin"
  | "tiger";

export interface GameProfile {
  name: string;
  username: string;
  avatarBuddy: AvatarBuddy;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  lastPlayedDate: string;
  language: Lang;
  currencies: {
    stars: number;
    diamonds: number;
    rubies: number;
    gold: number;
    silver: number;
  };
  inventory: number[];
  equipped: {
    outfit?: number;
    hat?: number;
    background?: number;
    pet?: number;
    accessory?: number;
  };
  friends: string[];
  dailyLevelsCompleted: number;
  levelHistory: Record<string, { stars: number }>;
  unlockedAvatars: string[];
}

export function makeDefaultProfile(
  name: string,
  username: string,
  avatarBuddy: AvatarBuddy,
  language: Lang = "en",
): GameProfile {
  return {
    name,
    username,
    avatarBuddy,
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
    streak: 0,
    lastPlayedDate: "",
    language,
    currencies: { stars: 150, diamonds: 10, rubies: 2, gold: 0, silver: 5 },
    inventory: [],
    equipped: {},
    friends: [],
    dailyLevelsCompleted: 0,
    levelHistory: {},
    unlockedAvatars: ["owl", "lion", "dragon", "bunny"],
  };
}

export type Tab = "learn" | "shop" | "avatar" | "friends" | "leaderboard";

interface ProfileContextValue {
  profile: GameProfile;
  updateProfile: (
    updater: Partial<GameProfile> | ((prev: GameProfile) => GameProfile),
  ) => void;
}

export const ProfileContext = createContext<ProfileContextValue | null>(null);

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileContext");
  return ctx;
}

const STORAGE_KEY = "ekids-profile";

const TAB_IDS: Tab[] = ["learn", "shop", "avatar", "friends", "leaderboard"];
const TAB_EMOJIS: Record<Tab, string> = {
  learn: "\u{1F4DA}",
  shop: "\u{1F6CD}\uFE0F",
  avatar: "\u{1F9D1}",
  friends: "\u{1F465}",
  leaderboard: "\u{1F3C6}",
};
const TAB_BG: Record<Tab, string> = {
  learn: "bg-[oklch(0.72_0.12_198)]",
  shop: "bg-[oklch(0.83_0.16_85)]",
  avatar: "bg-[oklch(0.58_0.22_290)]",
  friends: "bg-[oklch(0.65_0.18_135)]",
  leaderboard: "bg-[oklch(0.73_0.18_55)]",
};

// Avatar unlock milestones
const AVATAR_MILESTONES: { level: number; buddy: string }[] = [
  { level: 5, buddy: "fox" },
  { level: 10, buddy: "panda" },
  { level: 15, buddy: "cat" },
  { level: 20, buddy: "penguin" },
  { level: 30, buddy: "tiger" },
];

export default function App() {
  const [profile, setProfile] = useState<GameProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [appLang, setAppLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const p = JSON.parse(stored) as GameProfile;
        // Migrate old profiles without unlockedAvatars
        if (!p.unlockedAvatars) {
          p.unlockedAvatars = ["owl", "lion", "dragon", "bunny"];
        }
        setProfile(p);
        if (p.language) setAppLang(p.language);
      }
    } catch {
      /* ignore */
    }
    setLoading(false);

    const unlock = () => unlockAudio();
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  const updateProfile = (
    updater: Partial<GameProfile> | ((prev: GameProfile) => GameProfile),
  ) => {
    setProfile((prev) => {
      if (!prev) return prev;
      const next =
        typeof updater === "function" ? updater(prev) : { ...prev, ...updater };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const handleOnboardingComplete = (p: GameProfile) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } catch {
      /* ignore */
    }
    setAppLang(p.language);
    setProfile(p);
  };

  const handleSaveAndSignOut = () => {
    // Keep localStorage, just clear profile from state (data persists)
    setProfile(null);
  };

  const handleLoseProgress = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setProfile(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-6xl animate-bounce">🌟</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <LanguageProvider initialLang={appLang}>
        <OnboardingScreen
          onComplete={handleOnboardingComplete}
          onLangChange={setAppLang}
        />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider initialLang={appLang}>
      <ProfileContext.Provider value={{ profile, updateProfile }}>
        <AppInner
          profile={profile}
          updateProfile={updateProfile}
          handleOnboardingComplete={handleOnboardingComplete}
          onSaveSignOut={handleSaveAndSignOut}
          onLoseProgress={handleLoseProgress}
        />
        <Toaster />
      </ProfileContext.Provider>
    </LanguageProvider>
  );
}

function AppInner({
  profile,
  updateProfile,
  onSaveSignOut,
  onLoseProgress,
}: {
  profile: GameProfile;
  updateProfile: (
    u: Partial<GameProfile> | ((p: GameProfile) => GameProfile),
  ) => void;
  handleOnboardingComplete: (p: GameProfile) => void;
  onSaveSignOut: () => void;
  onLoseProgress: () => void;
}) {
  const [activeTab, setActiveTab] = useState<Tab>("learn");
  const [currentLevel, setCurrentLevel] = useState<number | null>(null);
  const [currentQuizMode, setCurrentQuizMode] = useState<string | null>(null);
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);
  const [showLoseConfirm, setShowLoseConfirm] = useState(false);
  const { t, lang, setLang } = useLang();

  const handleLangChange = (l: Lang) => {
    setLang(l);
    updateProfile({ language: l });
    setShowLangPicker(false);
  };

  const TAB_LABELS: Record<Tab, string> = {
    learn: t.tabLearn,
    shop: t.tabShop,
    avatar: t.tabAvatar,
    friends: t.tabFriends,
    leaderboard: t.tabTop,
  };

  const handleLevelComplete = (result: {
    stars: number;
    earned: GameProfile["currencies"];
  }) => {
    if (currentLevel === null) return;
    updateProfile((prev) => {
      const lvlKey = String(currentLevel);
      const prevStars = prev.levelHistory[lvlKey]?.stars ?? 0;
      const newCurrencies = {
        stars: prev.currencies.stars + result.earned.stars,
        diamonds: prev.currencies.diamonds + result.earned.diamonds,
        rubies: prev.currencies.rubies + result.earned.rubies,
        gold: prev.currencies.gold + result.earned.gold,
        silver: prev.currencies.silver + result.earned.silver,
      };
      const xpGain = currentLevel * 50 + result.stars * 25;
      let newXp = prev.xp + xpGain;
      let newLevel = prev.level;
      let newXpToNext = prev.xpToNextLevel;
      if (newXp >= newXpToNext) {
        newXp -= newXpToNext;
        newLevel += 1;
        newXpToNext = newLevel * 100;
      }

      // Check avatar unlock milestones
      const newUnlocked = [
        ...(prev.unlockedAvatars ?? ["owl", "lion", "dragon", "bunny"]),
      ];
      for (const milestone of AVATAR_MILESTONES) {
        if (prev.level < milestone.level && newLevel >= milestone.level) {
          if (!newUnlocked.includes(milestone.buddy)) {
            newUnlocked.push(milestone.buddy);
          }
        }
      }

      return {
        ...prev,
        level: newLevel,
        xp: newXp,
        xpToNextLevel: newXpToNext,
        currencies: newCurrencies,
        dailyLevelsCompleted: prev.dailyLevelsCompleted + 1,
        levelHistory: {
          ...prev.levelHistory,
          [lvlKey]: { stars: Math.max(prevStars, result.stars) },
        },
        unlockedAvatars: newUnlocked,
      };
    });
    setCurrentLevel(null);
    setCurrentQuizMode(null);
  };

  if (currentLevel !== null) {
    return (
      <LessonScreen
        level={currentLevel}
        quizMode={currentQuizMode ?? undefined}
        onBack={() => {
          setCurrentLevel(null);
          setCurrentQuizMode(null);
        }}
        onComplete={handleLevelComplete}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-border shadow-xs px-3 py-2 flex items-center gap-2">
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <span className="text-2xl">🦦</span>
          <span className="font-black text-base text-foreground truncate">
            KidEnglish
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <CurrencyCapsule icon="⭐" value={profile.currencies.stars} />
          <CurrencyCapsule icon="💎" value={profile.currencies.diamonds} />
          <CurrencyCapsule icon="🔴" value={profile.currencies.rubies} />
        </div>
        {/* Language picker */}
        <div className="relative flex-shrink-0">
          <button
            type="button"
            onClick={() => setShowLangPicker((v) => !v)}
            className="flex items-center gap-1 bg-muted rounded-full px-2 py-1 font-black text-xs text-foreground"
            data-ocid="header.language_toggle"
          >
            <span>{LANG_FLAGS[lang]}</span>
            <span>{lang.toUpperCase()}</span>
          </button>
          {showLangPicker && (
            <div className="absolute right-0 top-8 bg-white border border-border rounded-2xl shadow-lg z-50 min-w-[180px] max-h-72 overflow-y-auto">
              {ALL_LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => handleLangChange(l)}
                  data-ocid={`header.lang_option.${l}`}
                  className={`w-full text-left px-3 py-2 font-bold text-sm transition-colors hover:bg-muted flex items-center gap-2 ${
                    lang === l
                      ? "bg-muted text-[oklch(0.60_0.18_240)]"
                      : "text-foreground"
                  }`}
                >
                  <span>{LANG_FLAGS[l]}</span>
                  <span>{LANG_NAMES[l]}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-1.5 ml-1 bg-muted rounded-full px-2 py-1 flex-shrink-0">
          <span className="text-lg">{BUDDY_EMOJIS[profile.avatarBuddy]}</span>
          <span className="font-black text-xs text-foreground">
            Lv.{profile.level}
          </span>
        </div>
        {/* Sign Out button */}
        <button
          type="button"
          onClick={() => setShowSignOutConfirm(true)}
          className="flex-shrink-0 bg-red-100 hover:bg-red-200 text-red-600 font-black text-xs rounded-full px-2 py-1 transition-colors"
          title="Sign Out"
          data-ocid="header.signout_button"
        >
          🚪
        </button>
      </header>

      {/* Backdrop for lang picker */}
      {showLangPicker && (
        <button
          type="button"
          aria-label="Close language picker"
          className="fixed inset-0 z-40 bg-transparent border-0"
          onClick={() => setShowLangPicker(false)}
        />
      )}

      {/* Sign Out Modal */}
      {showSignOutConfirm && !showLoseConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          data-ocid="signout.modal"
        >
          <div className="bg-white rounded-3xl shadow-xl p-6 mx-6 max-w-xs w-full text-center">
            <div className="text-5xl mb-3">🚪</div>
            <h2 className="font-black text-xl text-foreground mb-1">
              Sign Out?
            </h2>
            <p className="text-muted-foreground text-sm font-semibold mb-5">
              Choose what to do with your progress:
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowSignOutConfirm(false);
                  onSaveSignOut();
                }}
                data-ocid="signout.save_button"
                className="w-full rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white py-3 font-black transition-colors flex items-center justify-center gap-2"
              >
                💾 Save Progress &amp; Come Back Later
              </button>
              <button
                type="button"
                onClick={() => setShowLoseConfirm(true)}
                data-ocid="signout.lose_progress_button"
                className="w-full rounded-2xl bg-red-500 hover:bg-red-600 text-white py-3 font-black transition-colors flex items-center justify-center gap-2"
              >
                ❌ Lose Progress
              </button>
              <button
                type="button"
                onClick={() => setShowSignOutConfirm(false)}
                data-ocid="signout.cancel_button"
                className="w-full rounded-2xl border-2 border-border py-3 font-black text-foreground hover:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lose Progress Confirmation */}
      {showLoseConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          data-ocid="lose_progress.dialog"
        >
          <div className="bg-white rounded-3xl shadow-xl p-6 mx-6 max-w-xs w-full text-center">
            <div className="text-5xl mb-3">⚠️</div>
            <h2 className="font-black text-xl text-red-600 mb-2">
              Are you sure?
            </h2>
            <p className="text-muted-foreground text-sm font-semibold mb-5">
              This cannot be undone! All your stars, levels, and items will be
              lost forever.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowLoseConfirm(false);
                  setShowSignOutConfirm(false);
                }}
                data-ocid="lose_progress.cancel_button"
                className="flex-1 rounded-2xl border-2 border-border py-3 font-black text-foreground hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLoseConfirm(false);
                  setShowSignOutConfirm(false);
                  onLoseProgress();
                }}
                data-ocid="lose_progress.confirm_button"
                className="flex-1 rounded-2xl bg-red-600 hover:bg-red-700 text-white py-3 font-black transition-colors"
              >
                Yes, delete everything
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <main className="flex-1 overflow-auto pb-20">
        {activeTab === "learn" && (
          <HomeScreen
            onStartLevel={(level, qm) => {
              setCurrentLevel(level);
              setCurrentQuizMode(qm ?? null);
            }}
          />
        )}
        {activeTab === "shop" && <ShopTab />}
        {activeTab === "avatar" && <AvatarTab />}
        {activeTab === "friends" && <FriendsTab />}
        {activeTab === "leaderboard" && <LeaderboardTab />}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-white border-t border-border flex">
        {TAB_IDS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            data-ocid={`nav.${tab}.link`}
            className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-all ${
              activeTab === tab
                ? `${TAB_BG[tab]} text-white`
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className="text-xl">{TAB_EMOJIS[tab]}</span>
            <span className="font-black text-[10px] uppercase tracking-wide">
              {TAB_LABELS[tab]}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export const BUDDY_EMOJIS: Record<AvatarBuddy, string> = {
  owl: "\u{1F989}",
  lion: "\u{1F981}",
  dragon: "\u{1F409}",
  bunny: "\u{1F430}",
  fox: "\u{1F98A}",
  panda: "\u{1F43C}",
  cat: "\u{1F431}",
  penguin: "\u{1F427}",
  tiger: "\u{1F42F}",
};

function CurrencyCapsule({ icon, value }: { icon: string; value: number }) {
  return (
    <div className="flex items-center gap-0.5 bg-muted rounded-full px-2 py-0.5">
      <span className="text-sm">{icon}</span>
      <span className="font-black text-xs text-foreground">
        {value >= 1000 ? `${Math.floor(value / 1000)}k` : value}
      </span>
    </div>
  );
}

// Re-export for TRANSLATIONS usage in other files
export { TRANSLATIONS };
