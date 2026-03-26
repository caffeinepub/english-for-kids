import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "motion/react";
import { useState } from "react";
import type { GameProfile } from "../App";
import { makeDefaultProfile } from "../App";
import { useLang } from "../contexts/LanguageContext";
import type { Lang } from "../utils/i18n";
import { LANG_NAMES } from "../utils/i18n";

interface Props {
  onComplete: (profile: GameProfile) => void;
  onLangChange?: (l: Lang) => void;
}

const BUDDIES: {
  id: GameProfile["avatarBuddy"];
  emoji: string;
  name: string;
  color: string;
}[] = [
  {
    id: "owl",
    emoji: "🦦",
    name: "Ollie",
    color: "from-blue-400 to-indigo-400",
  },
  {
    id: "lion",
    emoji: "🦁",
    name: "Leo",
    color: "from-yellow-400 to-orange-400",
  },
  {
    id: "dragon",
    emoji: "🐉",
    name: "Draco",
    color: "from-emerald-400 to-teal-500",
  },
  {
    id: "bunny",
    emoji: "🐰",
    name: "Benny",
    color: "from-pink-400 to-rose-400",
  },
];

const LANG_OPTIONS: { id: Lang; native: string; emoji: string }[] = [
  { id: "en", native: "English", emoji: "🇬🇧" },
  { id: "hi", native: "हिंदी", emoji: "🇮🇳" },
  { id: "kn", native: "ಕನ್ನಡ", emoji: "🇮🇳" },
  { id: "mr", native: "मराठी", emoji: "🇮🇳" },
];

export default function OnboardingScreen({ onComplete, onLangChange }: Props) {
  const { t, lang, setLang } = useLang();
  const [step, setStep] = useState<"language" | "name" | "buddy">("language");
  const [name, setName] = useState("");
  const [selectedBuddy, setSelectedBuddy] = useState<
    GameProfile["avatarBuddy"] | null
  >(null);

  const handleLangSelect = (l: Lang) => {
    setLang(l);
    onLangChange?.(l);
    setTimeout(() => setStep("name"), 200);
  };

  const handleNameSubmit = () => {
    if (name.trim().length < 2) return;
    setStep("buddy");
  };

  const handleStart = () => {
    if (!selectedBuddy) return;
    const username = `${name.trim().toLowerCase().replace(/\s+/g, "_")}_${Math.floor(Math.random() * 9999)}`;
    const profile = makeDefaultProfile(
      name.trim(),
      username,
      selectedBuddy,
      lang,
    );
    onComplete(profile);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[oklch(0.85_0.12_230)] via-[oklch(0.92_0.08_280)] to-[oklch(0.90_0.10_310)] flex flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-6">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
            className="text-7xl mb-3"
          >
            🌟
          </motion.div>
          <h1 className="text-4xl font-black text-white drop-shadow-md">
            English for Kids!
          </h1>
          <p className="text-white/80 font-bold mt-1">{t.appTagline}</p>
        </div>

        <div className="bg-white rounded-3xl shadow-kid p-6">
          {step === "language" && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-4"
            >
              <div className="text-center">
                <div className="text-4xl mb-2">🌍</div>
                <h2 className="text-2xl font-black text-foreground">
                  {t.chooseLanguage}
                </h2>
                <p className="text-muted-foreground font-semibold text-sm mt-1">
                  {t.languageSubtitle}
                </p>
              </div>
              <div
                className="grid grid-cols-2 gap-3"
                data-ocid="onboarding.language_list"
              >
                {LANG_OPTIONS.map((lo, i) => (
                  <motion.button
                    key={lo.id}
                    type="button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleLangSelect(lo.id)}
                    data-ocid={`onboarding.lang.${lo.id}`}
                    className={`flex flex-col items-center gap-2 rounded-2xl p-4 border-4 transition-all ${
                      lang === lo.id
                        ? "border-[oklch(0.72_0.12_198)] bg-[oklch(0.95_0.05_200)]"
                        : "border-border bg-muted/50 hover:border-muted-foreground"
                    }`}
                  >
                    <span className="text-3xl">{lo.emoji}</span>
                    <span className="font-black text-base text-foreground">
                      {lo.native}
                    </span>
                    <span className="font-semibold text-xs text-muted-foreground">
                      {LANG_NAMES[lo.id]}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === "name" && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-4"
            >
              <div className="text-center">
                <div className="text-4xl mb-2">👶</div>
                <h2 className="text-2xl font-black text-foreground">
                  {t.whatIsYourName}
                </h2>
                <p className="text-muted-foreground font-semibold text-sm mt-1">
                  {t.tellUsWhoYouAre}
                </p>
              </div>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleNameSubmit()}
                placeholder={t.namePlaceholder}
                className="text-center text-xl font-black h-14 rounded-2xl border-2"
                data-ocid="onboarding.name_input"
                maxLength={20}
                autoFocus
              />
              <Button
                onClick={handleNameSubmit}
                disabled={name.trim().length < 2}
                data-ocid="onboarding.name_submit_button"
                className="h-14 rounded-2xl text-xl font-black bg-[oklch(0.72_0.12_198)] hover:bg-[oklch(0.65_0.12_198)] text-white"
              >
                {t.next}
              </Button>
            </motion.div>
          )}

          {step === "buddy" && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-4"
            >
              <div className="text-center">
                <div className="text-4xl mb-2">🤝</div>
                <h2 className="text-2xl font-black text-foreground">
                  {t.pickYourBuddy}
                </h2>
                <p className="text-muted-foreground font-semibold text-sm mt-1">
                  {t.buddyWillCheer}
                </p>
              </div>
              <div
                className="grid grid-cols-2 gap-3"
                data-ocid="onboarding.buddy_list"
              >
                {BUDDIES.map((buddy, i) => (
                  <motion.button
                    key={buddy.id}
                    type="button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setSelectedBuddy(buddy.id)}
                    data-ocid={`onboarding.buddy.${i + 1}`}
                    className={`flex flex-col items-center gap-1 rounded-2xl p-4 border-4 transition-all ${
                      selectedBuddy === buddy.id
                        ? "border-[oklch(0.72_0.12_198)] bg-[oklch(0.95_0.05_200)]"
                        : "border-border bg-muted/50 hover:border-muted-foreground"
                    }`}
                  >
                    <span className="text-5xl">{buddy.emoji}</span>
                    <span className="font-black text-sm text-foreground">
                      {buddy.name}
                    </span>
                  </motion.button>
                ))}
              </div>
              <Button
                onClick={handleStart}
                disabled={!selectedBuddy}
                data-ocid="onboarding.start_button"
                className="h-14 rounded-2xl text-xl font-black bg-[oklch(0.72_0.12_198)] hover:bg-[oklch(0.65_0.12_198)] text-white"
              >
                {t.startLearning}
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
