import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BUDDY_EMOJIS } from "../App";
import type { GameProfile } from "../App";
import { useLang } from "../contexts/LanguageContext";

interface Props {
  buddy: GameProfile["avatarBuddy"];
  feedback: "idle" | "correct" | "wrong";
  questionIndex: number;
}

export default function BuddyCharacter({
  buddy,
  feedback,
  questionIndex,
}: Props) {
  const { t } = useLang();
  const [msgIdx, setMsgIdx] = useState(0);

  const correctMessages = t.buddyCorrect.split(",");
  const wrongMessages = t.buddyWrong.split(",");

  useEffect(() => {
    setMsgIdx(questionIndex % correctMessages.length);
  }, [questionIndex, correctMessages.length]);

  const emoji = BUDDY_EMOJIS[buddy];
  const message =
    feedback === "wrong"
      ? wrongMessages[questionIndex % wrongMessages.length]
      : correctMessages[msgIdx];

  return (
    <div
      className="fixed bottom-24 left-3 z-30 flex flex-col items-start gap-1"
      data-ocid="lesson.buddy_character"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={message}
          initial={{ opacity: 0, x: -10, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -10 }}
          className="bg-white rounded-2xl rounded-bl-none px-3 py-1.5 shadow-kid border border-border text-sm font-black text-foreground max-w-[160px] leading-tight"
        >
          {message}
        </motion.div>
      </AnimatePresence>
      <motion.div
        animate={
          feedback === "correct"
            ? { y: [0, -12, 0, -8, 0], scale: [1, 1.2, 1] }
            : feedback === "wrong"
              ? { rotate: [-5, 5, -5, 5, 0] }
              : { y: [0, -3, 0] }
        }
        transition={{
          duration: feedback === "idle" ? 2 : 0.5,
          repeat: feedback === "idle" ? Number.POSITIVE_INFINITY : 0,
          ease: "easeInOut",
        }}
        className="text-4xl"
      >
        {feedback === "wrong" ? "😢" : emoji}
      </motion.div>
    </div>
  );
}
