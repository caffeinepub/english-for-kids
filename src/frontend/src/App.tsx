import { useEffect, useState } from "react";
import CompletionScreen from "./components/CompletionScreen";
import HomeScreen from "./components/HomeScreen";
import LessonScreen from "./components/LessonScreen";

export type Category = "abc" | "words" | "reading" | "numbers";

export interface Progress {
  abc: { starsEarned: number; completed: boolean };
  words: { starsEarned: number; completed: boolean };
  reading: { starsEarned: number; completed: boolean };
  numbers: { starsEarned: number; completed: boolean };
}

const DEFAULT_PROGRESS: Progress = {
  abc: { starsEarned: 0, completed: false },
  words: { starsEarned: 0, completed: false },
  reading: { starsEarned: 0, completed: false },
  numbers: { starsEarned: 0, completed: false },
};

type Screen = "home" | "lesson" | "completion";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [activeCategory, setActiveCategory] = useState<Category>("abc");
  const [lastStars, setLastStars] = useState(0);
  const [progress, setProgress] = useState<Progress>(() => {
    try {
      const saved = localStorage.getItem("english-kids-progress");
      return saved ? JSON.parse(saved) : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    localStorage.setItem("english-kids-progress", JSON.stringify(progress));
  }, [progress]);

  const totalStars = Object.values(progress).reduce(
    (sum, p) => sum + p.starsEarned,
    0,
  );

  const startLesson = (category: Category) => {
    setActiveCategory(category);
    setScreen("lesson");
  };

  const completeLesson = (starsEarned: number) => {
    setLastStars(starsEarned);
    setProgress((prev) => ({
      ...prev,
      [activeCategory]: {
        starsEarned: Math.max(prev[activeCategory].starsEarned, starsEarned),
        completed: true,
      },
    }));
    setScreen("completion");
  };

  const goHome = () => setScreen("home");

  return (
    <div className="min-h-screen font-nunito">
      {screen === "home" && (
        <HomeScreen
          progress={progress}
          totalStars={totalStars}
          onStart={startLesson}
        />
      )}
      {screen === "lesson" && (
        <LessonScreen
          category={activeCategory}
          onComplete={completeLesson}
          onBack={goHome}
        />
      )}
      {screen === "completion" && (
        <CompletionScreen
          category={activeCategory}
          starsEarned={lastStars}
          onHome={goHome}
          onReplay={() => startLesson(activeCategory)}
        />
      )}
    </div>
  );
}
