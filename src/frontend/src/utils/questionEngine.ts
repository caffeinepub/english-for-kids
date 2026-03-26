export interface Question {
  type: string;
  prompt: string;
  display: string;
  displayType: "emoji" | "letter" | "number" | "text";
  options: string[];
  answer: string;
  hint: string;
}

const LETTERS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const LETTER_EMOJIS: Record<string, string> = {
  A: "🍎",
  B: "🦋",
  C: "🐱",
  D: "🐶",
  E: "🐘",
  F: "🐸",
  G: "🍇",
  H: "🏠",
  I: "🍦",
  J: "🃏",
  K: "🪁",
  L: "🦁",
  M: "🐒",
  N: "🌙",
  O: "🐙",
  P: "🐧",
  Q: "👑",
  R: "🌈",
  S: "⭐",
  T: "🐯",
  U: "☂️",
  V: "🎻",
  W: "🐋",
  X: "🎵",
  Y: "🧶",
  Z: "🦓",
};

const LETTER_WORDS: Record<string, string> = {
  A: "Apple",
  B: "Butterfly",
  C: "Cat",
  D: "Dog",
  E: "Elephant",
  F: "Frog",
  G: "Grapes",
  H: "House",
  I: "Ice Cream",
  J: "Joker",
  K: "Kite",
  L: "Lion",
  M: "Monkey",
  N: "Night",
  O: "Octopus",
  P: "Penguin",
  Q: "Queen",
  R: "Rainbow",
  S: "Star",
  T: "Tiger",
  U: "Umbrella",
  V: "Violin",
  W: "Whale",
  X: "Xylophone",
  Y: "Yarn",
  Z: "Zebra",
};

const COLORS = [
  { name: "Red", emoji: "🔴" },
  { name: "Blue", emoji: "🔵" },
  { name: "Green", emoji: "🟢" },
  { name: "Yellow", emoji: "🟡" },
  { name: "Orange", emoji: "🟠" },
  { name: "Purple", emoji: "🟣" },
  { name: "Pink", emoji: "🪧" },
  { name: "White", emoji: "⚪" },
  { name: "Black", emoji: "⚫" },
  { name: "Brown", emoji: "🟤" },
];

const ANIMALS = [
  { name: "Cat", emoji: "🐱" },
  { name: "Dog", emoji: "🐶" },
  { name: "Lion", emoji: "🦁" },
  { name: "Tiger", emoji: "🐯" },
  { name: "Elephant", emoji: "🐘" },
  { name: "Monkey", emoji: "🐒" },
  { name: "Penguin", emoji: "🐧" },
  { name: "Rabbit", emoji: "🐰" },
  { name: "Fox", emoji: "🦊" },
  { name: "Bear", emoji: "🐻" },
  { name: "Owl", emoji: "🦦" },
  { name: "Whale", emoji: "🐋" },
  { name: "Zebra", emoji: "🦓" },
  { name: "Giraffe", emoji: "🦒" },
  { name: "Dragon", emoji: "🐉" },
  { name: "Panda", emoji: "🐼" },
  { name: "Koala", emoji: "🐨" },
  { name: "Crocodile", emoji: "🐊" },
];

const WORDS = [
  "Sun",
  "Moon",
  "Star",
  "Rain",
  "Snow",
  "Wind",
  "Fire",
  "Tree",
  "Flower",
  "River",
  "Mountain",
  "Ocean",
  "Cloud",
  "Rainbow",
  "Thunder",
  "Castle",
  "Bridge",
  "Garden",
  "Forest",
  "Desert",
  "Island",
  "Valley",
  "Lake",
  "Storm",
  "Sky",
  "Rock",
  "Cave",
  "Field",
  "Beach",
  "Cliff",
];

const WORD_EMOJIS: Record<string, string> = {
  Sun: "☀️",
  Moon: "🌙",
  Star: "⭐",
  Rain: "🌧️",
  Snow: "❄️",
  Wind: "🌬️",
  Fire: "🔥",
  Tree: "🌳",
  Flower: "🌸",
  River: "🏕️",
  Mountain: "⛰️",
  Ocean: "🌊",
  Cloud: "☁️",
  Rainbow: "🌈",
  Thunder: "⚡",
  Castle: "🏰",
  Bridge: "🌉",
  Garden: "🌺",
  Forest: "🌲",
  Desert: "🏙️",
  Island: "🏝️",
  Valley: "🏔️",
  Lake: "🚣",
  Storm: "⛈️",
  Sky: "🔵",
  Rock: "🪨",
  Cave: "🧳",
  Field: "🏕️",
  Beach: "🏖️",
  Cliff: "⛰️",
};

const NUMBERS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

// --- New question data ---

const OPPOSITES = [
  ["Big", "Small"],
  ["Hot", "Cold"],
  ["Fast", "Slow"],
  ["Happy", "Sad"],
  ["Day", "Night"],
  ["Up", "Down"],
  ["In", "Out"],
  ["New", "Old"],
  ["Tall", "Short"],
  ["Light", "Dark"],
  ["Loud", "Quiet"],
  ["Hard", "Easy"],
  ["Clean", "Dirty"],
  ["Full", "Empty"],
  ["Open", "Closed"],
  ["Wet", "Dry"],
];

const CATEGORIES: Record<string, string[]> = {
  fruit: ["Apple", "Mango", "Banana", "Orange", "Grapes", "Lemon", "Peach"],
  animal: ["Cat", "Dog", "Lion", "Tiger", "Elephant", "Rabbit", "Fox"],
  color: ["Red", "Blue", "Green", "Yellow", "Orange", "Purple"],
  vehicle: ["Car", "Bus", "Train", "Boat", "Plane", "Bike", "Truck"],
  food: ["Rice", "Bread", "Milk", "Egg", "Apple", "Banana", "Soup"],
  flower: ["Rose", "Lily", "Tulip", "Daisy", "Lotus"],
};

// Non-category words as distractors for category questions
const NON_CATEGORY: Record<string, string[]> = {
  fruit: ["Car", "Hat", "Dog", "Book", "Pen", "Cup"],
  animal: ["Apple", "Car", "Hat", "Book", "Lamp", "Pen"],
  color: ["Apple", "Dog", "Car", "Book", "Pen", "Hat"],
  vehicle: ["Apple", "Dog", "Hat", "Flower", "Pen", "Cup"],
  food: ["Car", "Hat", "Dog", "Book", "Pen", "Ball"],
  flower: ["Car", "Dog", "Hat", "Book", "Pen", "Cup"],
};

interface SpellWord {
  word: string;
  display: string; // word with blank e.g. "C_T"
  missingIdx: number;
  answer: string;
  options: string[];
}

const SPELL_WORDS: SpellWord[] = [
  {
    word: "CAT",
    display: "C_T",
    missingIdx: 1,
    answer: "A",
    options: ["A", "B", "O", "U"],
  },
  {
    word: "DOG",
    display: "D_G",
    missingIdx: 1,
    answer: "O",
    options: ["O", "A", "E", "I"],
  },
  {
    word: "SUN",
    display: "SU_",
    missingIdx: 2,
    answer: "N",
    options: ["N", "M", "D", "T"],
  },
  {
    word: "BUS",
    display: "_US",
    missingIdx: 0,
    answer: "B",
    options: ["B", "P", "D", "G"],
  },
  {
    word: "HEN",
    display: "HE_",
    missingIdx: 2,
    answer: "N",
    options: ["N", "T", "S", "D"],
  },
  {
    word: "PIG",
    display: "P_G",
    missingIdx: 1,
    answer: "I",
    options: ["I", "A", "E", "O"],
  },
  {
    word: "BAT",
    display: "_AT",
    missingIdx: 0,
    answer: "B",
    options: ["B", "C", "D", "F"],
  },
  {
    word: "MAP",
    display: "MA_",
    missingIdx: 2,
    answer: "P",
    options: ["P", "N", "T", "K"],
  },
  {
    word: "FOX",
    display: "F_X",
    missingIdx: 1,
    answer: "O",
    options: ["O", "A", "E", "U"],
  },
  {
    word: "JAM",
    display: "J_M",
    missingIdx: 1,
    answer: "A",
    options: ["A", "O", "E", "I"],
  },
  {
    word: "CUP",
    display: "C_P",
    missingIdx: 1,
    answer: "U",
    options: ["U", "A", "O", "I"],
  },
  {
    word: "BED",
    display: "B_D",
    missingIdx: 1,
    answer: "E",
    options: ["E", "A", "O", "U"],
  },
  {
    word: "TOP",
    display: "T_P",
    missingIdx: 1,
    answer: "O",
    options: ["O", "A", "E", "I"],
  },
  {
    word: "RUN",
    display: "R_N",
    missingIdx: 1,
    answer: "U",
    options: ["U", "A", "O", "I"],
  },
  {
    word: "FAN",
    display: "F_N",
    missingIdx: 1,
    answer: "A",
    options: ["A", "E", "I", "O"],
  },
];

const FILL_BLANKS = [
  {
    display: "The ___ shines in the sky",
    answer: "Sun",
    options: ["Sun", "Rain", "Dog", "Book"],
  },
  {
    display: "A ___ says meow",
    answer: "Cat",
    options: ["Cat", "Dog", "Fish", "Bird"],
  },
  {
    display: "The ___ is cold and white",
    answer: "Snow",
    options: ["Snow", "Rain", "Fire", "Wind"],
  },
  {
    display: "We sleep at ___",
    answer: "Night",
    options: ["Night", "Day", "Morning", "Play"],
  },
  {
    display: "Birds can ___",
    answer: "Fly",
    options: ["Fly", "Swim", "Run", "Sleep"],
  },
  {
    display: "A ___ has stripes",
    answer: "Tiger",
    options: ["Tiger", "Lion", "Bear", "Whale"],
  },
  {
    display: "We read a ___",
    answer: "Book",
    options: ["Book", "Ball", "Cup", "Hat"],
  },
  {
    display: "Fish live in ___",
    answer: "Water",
    options: ["Water", "Trees", "Sand", "Sky"],
  },
  {
    display: "The ___ is very big and grey",
    answer: "Elephant",
    options: ["Elephant", "Rabbit", "Cat", "Fox"],
  },
  {
    display: "We eat with a ___",
    answer: "Spoon",
    options: ["Spoon", "Pen", "Ball", "Hat"],
  },
];

// Sentences for higher levels
const SENTENCES = [
  {
    prompt: "What comes after B in ABC?",
    answer: "C",
    options: ["C", "D", "A", "E"],
    display: "A B _",
    type: "text",
  },
  {
    prompt: "How many letters are in CAT?",
    answer: "3",
    options: ["3", "2", "4", "5"],
    display: "C-A-T",
    type: "text",
  },
  {
    prompt: "Which word means the opposite of HOT?",
    answer: "Cold",
    options: ["Cold", "Warm", "Big", "Fast"],
    display: "🔥",
    type: "emoji",
  },
  {
    prompt: "Which word rhymes with CAT?",
    answer: "Bat",
    options: ["Bat", "Dog", "Sun", "Fish"],
    display: "CAT 🐱",
    type: "text",
  },
  {
    prompt: "Which word rhymes with SUN?",
    answer: "Run",
    options: ["Run", "Dog", "Cat", "Hat"],
    display: "SUN ☀️",
    type: "text",
  },
  {
    prompt: "How many vowels in APPLE?",
    answer: "2",
    options: ["2", "1", "3", "4"],
    display: "APPLE 🍎",
    type: "text",
  },
  {
    prompt: "Which is a vowel?",
    answer: "A",
    options: ["A", "B", "C", "D"],
    display: "A E I O U",
    type: "text",
  },
  {
    prompt: "What letter comes before Z?",
    answer: "Y",
    options: ["Y", "X", "W", "V"],
    display: "_ Z",
    type: "text",
  },
];

// ---- Helpers ----

function seededRand(seed: number): () => number {
  let s = ((seed % 2147483647) + 2147483647) % 2147483647;
  if (s === 0) s = 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const rand = seededRand(seed);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickWrong<T>(correct: T, pool: T[], count: number, seed: number): T[] {
  const others = pool.filter((x) => x !== correct);
  return seededShuffle(others, seed + 777).slice(0, count);
}

// ---- Question generators ----

function genLetter(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * LETTERS.length);
  const letter = LETTERS[idx];
  const emoji = LETTER_EMOJIS[letter];
  const word = LETTER_WORDS[letter];
  const wrongs = pickWrong(letter, LETTERS, 3, seed);
  const options = seededShuffle([letter, ...wrongs], seed + 1);
  return {
    type: "letter",
    prompt: `What letter does ${word} start with?`,
    display: emoji,
    displayType: "emoji",
    options,
    answer: letter,
    hint: `It starts with "${letter}"`,
  };
}

function genNumber(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * NUMBERS.length);
  const num = NUMBERS[idx];
  const dots = "⚫".repeat(num);
  const wrongNums = pickWrong(num, NUMBERS, 3, seed).map(String);
  const options = seededShuffle([String(num), ...wrongNums], seed + 2);
  return {
    type: "number",
    prompt: "How many dots do you see?",
    display: dots.slice(0, Math.min(num, 10)),
    displayType: "number",
    options,
    answer: String(num),
    hint: `Count carefully! The answer is ${num}`,
  };
}

function genWord(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * WORDS.length);
  const word = WORDS[idx];
  const emoji = WORD_EMOJIS[word] ?? "❓";
  const wrongs = pickWrong(word, WORDS, 3, seed);
  const options = seededShuffle([word, ...wrongs], seed + 3);
  return {
    type: "word",
    prompt: "What is this?",
    display: emoji,
    displayType: "emoji",
    options,
    answer: word,
    hint: `It starts with "${word[0]}"`,
  };
}

function genColor(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * COLORS.length);
  const color = COLORS[idx];
  const wrongColors = pickWrong(color, COLORS, 3, seed).map((c) => c.name);
  const options = seededShuffle([color.name, ...wrongColors], seed + 4);
  return {
    type: "color",
    prompt: "What color is this?",
    display: color.emoji,
    displayType: "emoji",
    options,
    answer: color.name,
    hint: `The color is ${color.name}`,
  };
}

function genAnimal(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * ANIMALS.length);
  const animal = ANIMALS[idx];
  const wrongs = pickWrong(animal, ANIMALS, 3, seed).map((a) => a.name);
  const options = seededShuffle([animal.name, ...wrongs], seed + 5);
  return {
    type: "animal",
    prompt: "What animal is this?",
    display: animal.emoji,
    displayType: "emoji",
    options,
    answer: animal.name,
    hint: `It's a ${animal.name}`,
  };
}

function genOpposite(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * OPPOSITES.length);
  const [word, opposite] = OPPOSITES[idx];
  // Pick 3 wrong answers from other opposites (the "answer" words)
  const otherAnswers = OPPOSITES.filter((_, i) => i !== idx).map((p) => p[1]);
  const wrongs = seededShuffle(otherAnswers, seed + 555).slice(0, 3);
  const options = seededShuffle([opposite, ...wrongs], seed + 6);
  return {
    type: "opposite",
    prompt: `What is the opposite of ${word}?`,
    display: word,
    displayType: "text",
    options,
    answer: opposite,
    hint: `The opposite of ${word} is ${opposite}`,
  };
}

function genCategory(seed: number, rand: () => number): Question {
  const catNames = Object.keys(CATEGORIES);
  const catIdx = Math.floor(rand() * catNames.length);
  const catName = catNames[catIdx];
  const items = CATEGORIES[catName];
  const nonItems = NON_CATEGORY[catName] ?? ["Car", "Hat", "Pen", "Ball"];
  const correctIdx = Math.floor(rand() * items.length);
  const correct = items[correctIdx];
  const wrongs = seededShuffle(nonItems, seed + 444).slice(0, 3);
  const options = seededShuffle([correct, ...wrongs], seed + 7);
  return {
    type: "category",
    prompt: `Which one is a ${catName}?`,
    display: correct,
    displayType: "text",
    options,
    answer: correct,
    hint: `A ${catName} is something like ${items[0]} or ${items[1]}`,
  };
}

function genSpelling(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * SPELL_WORDS.length);
  const sw = SPELL_WORDS[idx];
  const options = seededShuffle(sw.options, seed + 8);
  return {
    type: "spelling",
    prompt: `Which letter is missing? ${sw.display}`,
    display: sw.display,
    displayType: "text",
    options,
    answer: sw.answer,
    hint: `The word is ${sw.word}, fill in the missing letter`,
  };
}

function genFillBlank(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * FILL_BLANKS.length);
  const fb = FILL_BLANKS[idx];
  const options = seededShuffle(fb.options, seed + 9);
  return {
    type: "fillblank",
    prompt: "Fill in the blank:",
    display: fb.display,
    displayType: "text",
    options,
    answer: fb.answer,
    hint: "Think about what makes sense!",
  };
}

function genSentence(seed: number, rand: () => number): Question {
  const idx = Math.floor(rand() * SENTENCES.length);
  const s = SENTENCES[idx];
  const options = seededShuffle(s.options, seed + 10);
  return {
    type: "sentence",
    prompt: s.prompt,
    display: s.display,
    displayType: s.type === "emoji" ? "emoji" : "text",
    options,
    answer: s.answer,
    hint: "Think carefully about the question!",
  };
}

// ---- Main export ----

export function generateQuestion(
  level: number,
  questionIndex: number,
): Question {
  const seed = level * 1000 + questionIndex;
  const rand = seededRand(seed);

  // Level 1-5: only letters (simple)
  if (level <= 5) {
    return genLetter(seed, rand);
  }

  // Level 6-10: letters (70%) + numbers (30%)
  if (level <= 10) {
    const r = rand();
    if (r < 0.7) return genLetter(seed, rand);
    return genNumber(seed, rand);
  }

  // Level 11-20: words + colors + animals
  if (level <= 20) {
    const r = rand();
    if (r < 0.35) return genWord(seed, rand);
    if (r < 0.65) return genColor(seed, rand);
    return genAnimal(seed, rand);
  }

  // Level 21-35: above + opposites
  if (level <= 35) {
    const r = rand();
    if (r < 0.25) return genWord(seed, rand);
    if (r < 0.45) return genColor(seed, rand);
    if (r < 0.65) return genAnimal(seed, rand);
    return genOpposite(seed, rand);
  }

  // Level 36-60: above + spelling + fill-blank
  if (level <= 60) {
    const r = rand();
    if (r < 0.2) return genWord(seed, rand);
    if (r < 0.35) return genAnimal(seed, rand);
    if (r < 0.5) return genOpposite(seed, rand);
    if (r < 0.7) return genSpelling(seed, rand);
    return genFillBlank(seed, rand);
  }

  // Level 61+: all types including category + sentence (hardest)
  const r = rand();
  if (r < 0.15) return genOpposite(seed, rand);
  if (r < 0.3) return genSpelling(seed, rand);
  if (r < 0.45) return genFillBlank(seed, rand);
  if (r < 0.65) return genCategory(seed, rand);
  return genSentence(seed, rand);
}
