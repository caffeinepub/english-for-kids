export type BadgeKey = "abc" | "words" | "reading" | "numbers";

export const BADGES: Record<BadgeKey, { emoji: string; name: string }> = {
  abc: { emoji: "🦁", name: "Lion Badge" },
  words: { emoji: "🦋", name: "Butterfly Badge" },
  reading: { emoji: "🦉", name: "Owl Badge" },
  numbers: { emoji: "🐘", name: "Elephant Badge" },
};

export type BadgesState = Record<BadgeKey, boolean>;

export const DEFAULT_BADGES: BadgesState = {
  abc: false,
  words: false,
  reading: false,
  numbers: false,
};
