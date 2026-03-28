import type { Strings } from "./i18n";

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
  { name: "Pink", emoji: "🩷" },
  { name: "White", emoji: "⚪" },
  { name: "Black", emoji: "⚫" },
  { name: "Brown", emoji: "🟤" },
  { name: "Gold", emoji: "🥇" },
  { name: "Silver", emoji: "🥈" },
  { name: "Teal", emoji: "🫐" },
  { name: "Cyan", emoji: "🩵" },
  { name: "Crimson", emoji: "♥️" },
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
  { name: "Owl", emoji: "🦉" },
  { name: "Whale", emoji: "🐋" },
  { name: "Zebra", emoji: "🦓" },
  { name: "Giraffe", emoji: "🦒" },
  { name: "Dragon", emoji: "🐉" },
  { name: "Panda", emoji: "🐼" },
  { name: "Koala", emoji: "🐨" },
  { name: "Crocodile", emoji: "🐊" },
  { name: "Parrot", emoji: "🦜" },
  { name: "Flamingo", emoji: "🦩" },
  { name: "Turtle", emoji: "🐢" },
  { name: "Shark", emoji: "🦈" },
  { name: "Horse", emoji: "🐴" },
  { name: "Cow", emoji: "🐄" },
  { name: "Pig", emoji: "🐷" },
  { name: "Sheep", emoji: "🐑" },
  { name: "Duck", emoji: "🦆" },
  { name: "Frog", emoji: "🐸" },
  { name: "Snake", emoji: "🐍" },
  { name: "Deer", emoji: "🦌" },
  { name: "Gorilla", emoji: "🦍" },
  { name: "Unicorn", emoji: "🦄" },
  { name: "Butterfly", emoji: "🦋" },
  { name: "Bee", emoji: "🐝" },
  { name: "Crab", emoji: "🦀" },
  { name: "Octopus", emoji: "🐙" },
  { name: "Camel", emoji: "🐫" },
  { name: "Wolf", emoji: "🐺" },
  { name: "Hedgehog", emoji: "🦔" },
  { name: "Hamster", emoji: "🐹" },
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
  "Boat",
  "Train",
  "House",
  "School",
  "Market",
  "Book",
  "Ball",
  "Cup",
  "Hat",
  "Lamp",
  "Pen",
  "Door",
  "Luggage",
  "Road",
  "Bird",
  "Fish",
  "Egg",
  "Milk",
  "Cake",
  "Bread",
  "Soup",
  "Rice",
  "Apple",
  "Mango",
  "Banana",
  "Truck",
  "Plane",
  "Bike",
  "Ship",
  "Bus",
  "Car",
  "Toy",
  "Drum",
  "Flag",
  "Map",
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
  Desert: "🏜️",
  Island: "🏝️",
  Valley: "🏔️",
  Lake: "🚣",
  Storm: "⛈️",
  Sky: "🔵",
  Rock: "🪨",
  Cave: "🕳️",
  Field: "🏕️",
  Beach: "🏖️",
  Cliff: "⛰️",
  Boat: "⛵",
  Train: "🚂",
  House: "🏠",
  School: "🏫",
  Market: "🛒",
  Book: "📚",
  Ball: "⚽",
  Cup: "☕",
  Hat: "🎩",
  Lamp: "💡",
  Pen: "🖊️",
  Door: "🚪",
  Luggage: "🧳",
  Road: "🛣️",
  Bird: "🐦",
  Fish: "🐟",
  Egg: "🥚",
  Milk: "🥛",
  Cake: "🎂",
  Bread: "🍞",
  Soup: "🍲",
  Rice: "🍚",
  Apple: "🍎",
  Mango: "🥭",
  Banana: "🍌",
  Truck: "🚚",
  Plane: "✈️",
  Bike: "🚲",
  Ship: "🚢",
  Bus: "🚌",
  Car: "🚗",
  Toy: "🧸",
  Drum: "🥁",
  Flag: "🏳️",
  Map: "🗺️",
};

const NUMBERS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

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
  ["Rich", "Poor"],
  ["Strong", "Weak"],
  ["Right", "Left"],
  ["Near", "Far"],
  ["Start", "Stop"],
  ["Love", "Hate"],
  ["Win", "Lose"],
  ["Push", "Pull"],
  ["Give", "Take"],
  ["Buy", "Sell"],
  ["Wake", "Sleep"],
  ["Smile", "Frown"],
  ["Young", "Old"],
  ["Safe", "Dangerous"],
  ["True", "False"],
  ["Wide", "Narrow"],
  ["Early", "Late"],
  ["Before", "After"],
  ["More", "Less"],
  ["Good", "Bad"],
];

const CATEGORIES: Record<string, string[]> = {
  fruit: [
    "Apple",
    "Mango",
    "Banana",
    "Orange",
    "Grapes",
    "Lemon",
    "Peach",
    "Strawberry",
  ],
  animal: ["Cat", "Dog", "Lion", "Tiger", "Elephant", "Rabbit", "Fox", "Panda"],
  color: [
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Orange",
    "Purple",
    "Pink",
    "Black",
  ],
  vehicle: ["Car", "Bus", "Train", "Boat", "Plane", "Bike", "Truck", "Ship"],
  food: ["Rice", "Bread", "Milk", "Egg", "Apple", "Banana", "Soup", "Cake"],
  flower: ["Rose", "Lily", "Tulip", "Daisy", "Lotus", "Sunflower"],
  body: ["Hand", "Foot", "Eye", "Ear", "Nose", "Mouth", "Head"],
  shape: ["Circle", "Square", "Triangle", "Star", "Heart", "Diamond"],
};

const NON_CATEGORY: Record<string, string[]> = {
  fruit: ["Car", "Hat", "Dog", "Book", "Pen", "Cup", "Brick", "Chair"],
  animal: ["Apple", "Car", "Hat", "Book", "Lamp", "Pen", "Brick", "Flower"],
  color: ["Apple", "Dog", "Car", "Book", "Pen", "Hat", "River", "House"],
  vehicle: ["Apple", "Dog", "Hat", "Flower", "Pen", "Cup", "Cloud", "Star"],
  food: ["Car", "Hat", "Dog", "Book", "Pen", "Ball", "Cloud", "Rock"],
  flower: ["Car", "Dog", "Hat", "Book", "Pen", "Cup", "Stone", "Ball"],
  body: ["Car", "Apple", "Hat", "Book", "Pen", "Cup", "Cloud", "River"],
  shape: ["Car", "Apple", "Dog", "Book", "Rain", "Cup", "Hat", "Sun"],
};

interface SpellWord {
  word: string;
  display: string;
  answer: string;
  options: string[];
}

const SPELL_WORDS: SpellWord[] = [
  { word: "CAT", display: "C_T", answer: "A", options: ["A", "B", "O", "U"] },
  { word: "DOG", display: "D_G", answer: "O", options: ["O", "A", "E", "I"] },
  { word: "SUN", display: "SU_", answer: "N", options: ["N", "M", "D", "T"] },
  { word: "BUS", display: "_US", answer: "B", options: ["B", "P", "D", "G"] },
  { word: "HEN", display: "HE_", answer: "N", options: ["N", "T", "S", "D"] },
  { word: "PIG", display: "P_G", answer: "I", options: ["I", "A", "E", "O"] },
  { word: "BAT", display: "_AT", answer: "B", options: ["B", "C", "D", "F"] },
  { word: "MAP", display: "MA_", answer: "P", options: ["P", "N", "T", "K"] },
  { word: "FOX", display: "F_X", answer: "O", options: ["O", "A", "E", "U"] },
  { word: "JAM", display: "J_M", answer: "A", options: ["A", "O", "E", "I"] },
  { word: "CUP", display: "C_P", answer: "U", options: ["U", "A", "O", "I"] },
  { word: "BED", display: "B_D", answer: "E", options: ["E", "A", "O", "U"] },
  { word: "TOP", display: "T_P", answer: "O", options: ["O", "A", "E", "I"] },
  { word: "RUN", display: "R_N", answer: "U", options: ["U", "A", "O", "I"] },
  { word: "FAN", display: "F_N", answer: "A", options: ["A", "E", "I", "O"] },
  { word: "NET", display: "N_T", answer: "E", options: ["E", "A", "O", "U"] },
  { word: "POT", display: "P_T", answer: "O", options: ["O", "A", "E", "I"] },
  { word: "MUD", display: "M_D", answer: "U", options: ["U", "A", "O", "I"] },
  { word: "GUN", display: "G_N", answer: "U", options: ["U", "A", "O", "I"] },
  { word: "HIT", display: "H_T", answer: "I", options: ["I", "A", "O", "U"] },
  { word: "WAX", display: "W_X", answer: "A", options: ["A", "O", "E", "I"] },
  { word: "BOX", display: "B_X", answer: "O", options: ["O", "A", "E", "U"] },
  { word: "FLY", display: "FL_", answer: "Y", options: ["Y", "I", "E", "A"] },
  { word: "OWL", display: "OW_", answer: "L", options: ["L", "N", "T", "R"] },
  { word: "AXE", display: "_XE", answer: "A", options: ["A", "O", "I", "E"] },
  { word: "SKY", display: "SK_", answer: "Y", options: ["Y", "I", "A", "E"] },
  { word: "DRY", display: "DR_", answer: "Y", options: ["Y", "I", "E", "A"] },
  { word: "TIN", display: "T_N", answer: "I", options: ["I", "A", "O", "U"] },
  { word: "ZAP", display: "Z_P", answer: "A", options: ["A", "O", "E", "I"] },
  { word: "VAN", display: "V_N", answer: "A", options: ["A", "O", "E", "I"] },
  { word: "YAK", display: "Y_K", answer: "A", options: ["A", "O", "E", "I"] },
  { word: "BIG", display: "B_G", answer: "I", options: ["I", "A", "O", "E"] },
  { word: "WIG", display: "W_G", answer: "I", options: ["I", "A", "O", "U"] },
  { word: "LOG", display: "L_G", answer: "O", options: ["O", "A", "E", "I"] },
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
    display: "The ___ is big and grey",
    answer: "Elephant",
    options: ["Elephant", "Rabbit", "Cat", "Fox"],
  },
  {
    display: "We eat with a ___",
    answer: "Spoon",
    options: ["Spoon", "Pen", "Ball", "Hat"],
  },
  {
    display: "The ___ is our closest star",
    answer: "Sun",
    options: ["Sun", "Moon", "Cloud", "Rain"],
  },
  {
    display: "A ___ has a long neck",
    answer: "Giraffe",
    options: ["Giraffe", "Dog", "Cat", "Fish"],
  },
  {
    display: "We wear shoes on our ___",
    answer: "Feet",
    options: ["Feet", "Head", "Hand", "Eye"],
  },
  {
    display: "A ___ gives us milk",
    answer: "Cow",
    options: ["Cow", "Dog", "Cat", "Bird"],
  },
  {
    display: "Ice cream is ___",
    answer: "Cold",
    options: ["Cold", "Hot", "Big", "Heavy"],
  },
  {
    display: "The sky is ___",
    answer: "Blue",
    options: ["Blue", "Green", "Red", "Yellow"],
  },
  {
    display: "A ___ can hop",
    answer: "Rabbit",
    options: ["Rabbit", "Fish", "Whale", "Lion"],
  },
  {
    display: "We use eyes to ___",
    answer: "See",
    options: ["See", "Hear", "Smell", "Taste"],
  },
  {
    display: "Apples grow on a ___",
    answer: "Tree",
    options: ["Tree", "Rock", "River", "Cloud"],
  },
  {
    display: "A baby dog is a ___",
    answer: "Puppy",
    options: ["Puppy", "Kitten", "Cub", "Chick"],
  },
  {
    display: "We use ears to ___",
    answer: "Hear",
    options: ["Hear", "See", "Taste", "Smell"],
  },
  {
    display: "Grass is ___",
    answer: "Green",
    options: ["Green", "Blue", "Red", "Yellow"],
  },
  {
    display: "A ___ swims in the sea",
    answer: "Whale",
    options: ["Whale", "Tiger", "Bear", "Eagle"],
  },
  {
    display: "The ___ shines at night",
    answer: "Moon",
    options: ["Moon", "Sun", "Cloud", "Star"],
  },
  {
    display: "A baby cat is a ___",
    answer: "Kitten",
    options: ["Kitten", "Puppy", "Cub", "Lamb"],
  },
  {
    display: "A ___ has a trunk",
    answer: "Elephant",
    options: ["Elephant", "Giraffe", "Tiger", "Whale"],
  },
  {
    display: "Honey is made by a ___",
    answer: "Bee",
    options: ["Bee", "Ant", "Bird", "Fish"],
  },
  {
    display: "We write with a ___",
    answer: "Pen",
    options: ["Pen", "Hat", "Cup", "Ball"],
  },
  {
    display: "A ___ can fly very high",
    answer: "Eagle",
    options: ["Eagle", "Fish", "Frog", "Cow"],
  },
  {
    display: "The rainbow has ___ colors",
    answer: "Seven",
    options: ["Seven", "Five", "Three", "Ten"],
  },
  {
    display: "We plant seeds in the ___",
    answer: "Garden",
    options: ["Garden", "Kitchen", "Bed", "Sky"],
  },
  {
    display: "A ___ lives in the ocean",
    answer: "Shark",
    options: ["Shark", "Tiger", "Fox", "Bear"],
  },
  {
    display: "Bread is baked in an ___",
    answer: "Oven",
    options: ["Oven", "Fridge", "Cup", "Bag"],
  },
  {
    display: "A ___ has a black and white body",
    answer: "Zebra",
    options: ["Zebra", "Tiger", "Lion", "Frog"],
  },
  {
    display: "Birds have ___ to fly",
    answer: "Wings",
    options: ["Wings", "Fins", "Legs", "Tails"],
  },
  {
    display: "We look at stars in the ___",
    answer: "Sky",
    options: ["Sky", "River", "Garden", "Forest"],
  },
  {
    display: "A ___ hops and eats carrots",
    answer: "Rabbit",
    options: ["Rabbit", "Cat", "Dog", "Fish"],
  },
  {
    display: "We count with ___",
    answer: "Numbers",
    options: ["Numbers", "Colors", "Names", "Songs"],
  },
  {
    display: "A ___ roars loudly",
    answer: "Lion",
    options: ["Lion", "Rabbit", "Duck", "Bee"],
  },
  {
    display: "The opposite of night is ___",
    answer: "Day",
    options: ["Day", "Moon", "Star", "Dark"],
  },
  {
    display: "A ___ has spots",
    answer: "Leopard",
    options: ["Leopard", "Bear", "Wolf", "Whale"],
  },
  {
    display: "We use a ___ to cut paper",
    answer: "Scissors",
    options: ["Scissors", "Pen", "Ball", "Cup"],
  },
];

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
    prompt: "How many vowels are in APPLE?",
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
  {
    prompt: "Which word is a color?",
    answer: "Blue",
    options: ["Blue", "Cat", "Run", "Happy"],
    display: "🎨",
    type: "emoji",
  },
  {
    prompt: "Which word is an animal?",
    answer: "Rabbit",
    options: ["Rabbit", "Book", "Run", "Blue"],
    display: "🐾",
    type: "emoji",
  },
  {
    prompt: "What comes after 9?",
    answer: "10",
    options: ["10", "8", "11", "7"],
    display: "8 9 _",
    type: "text",
  },
  {
    prompt: "How many letters are in DOG?",
    answer: "3",
    options: ["3", "2", "4", "5"],
    display: "D-O-G 🐶",
    type: "text",
  },
  {
    prompt: "Which word is the biggest?",
    answer: "Mountain",
    options: ["Mountain", "Cup", "Ant", "Leaf"],
    display: "⛰️",
    type: "emoji",
  },
  {
    prompt: "Which word rhymes with DOG?",
    answer: "Frog",
    options: ["Frog", "Cat", "Fish", "Bird"],
    display: "DOG 🐶",
    type: "text",
  },
  {
    prompt: "Which letter is at the start of the alphabet?",
    answer: "A",
    options: ["A", "B", "Z", "M"],
    display: "A B C D ...",
    type: "text",
  },
  {
    prompt: "How many letters are in ELEPHANT?",
    answer: "8",
    options: ["8", "6", "7", "9"],
    display: "ELEPHANT 🐘",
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

function getPoolIndex(
  level: number,
  questionIndex: number,
  poolSize: number,
): number {
  const shuffleSeed = level * 9999 + poolSize * 17;
  const indices = Array.from({ length: poolSize }, (_, i) => i);
  const shuffled = seededShuffle(indices, shuffleSeed);
  return shuffled[questionIndex % poolSize];
}

// ---- Question generators (accept optional translated strings) ----

function genLetter(
  level: number,
  questionIndex: number,
  t?: Strings,
): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, LETTERS.length);
  const letter = LETTERS[idx];
  const emoji = LETTER_EMOJIS[letter];
  const word = LETTER_WORDS[letter];
  const wrongs = pickWrong(letter, LETTERS, 3, seed);
  const options = seededShuffle([letter, ...wrongs], seed + 1);
  const prompt = t
    ? t.promptWhatLetter.replace("{word}", word)
    : `What letter does ${word} start with?`;
  return {
    type: "letter",
    prompt,
    display: emoji,
    displayType: "emoji",
    options,
    answer: letter,
    hint: `It starts with "${letter}"`,
  };
}

function genNumber(
  level: number,
  questionIndex: number,
  t?: Strings,
): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, NUMBERS.length);
  const num = NUMBERS[idx];
  const dots = "⚫".repeat(num);
  const wrongNums = pickWrong(num, NUMBERS, 3, seed).map(String);
  const options = seededShuffle([String(num), ...wrongNums], seed + 2);
  const prompt = t ? t.promptHowManyDots : "How many dots do you see?";
  return {
    type: "number",
    prompt,
    display: dots.slice(0, Math.min(num, 10)),
    displayType: "number",
    options,
    answer: String(num),
    hint: `Count carefully! The answer is ${num}`,
  };
}

function genWord(level: number, questionIndex: number, t?: Strings): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, WORDS.length);
  const word = WORDS[idx];
  const emoji = WORD_EMOJIS[word] ?? "❓";
  const wrongs = pickWrong(word, WORDS, 3, seed);
  const options = seededShuffle([word, ...wrongs], seed + 3);
  const prompt = t ? t.promptWhatIsThis : "What is this?";
  return {
    type: "word",
    prompt,
    display: emoji,
    displayType: "emoji",
    options,
    answer: word,
    hint: `It starts with "${word[0]}"`,
  };
}

function genColor(level: number, questionIndex: number, t?: Strings): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, COLORS.length);
  const color = COLORS[idx];
  const wrongColors = pickWrong(color, COLORS, 3, seed).map((c) => c.name);
  const options = seededShuffle([color.name, ...wrongColors], seed + 4);
  const prompt = t ? t.promptWhatColor : "What color is this?";
  return {
    type: "color",
    prompt,
    display: color.emoji,
    displayType: "emoji",
    options,
    answer: color.name,
    hint: `The color is ${color.name}`,
  };
}

function genAnimal(
  level: number,
  questionIndex: number,
  t?: Strings,
): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, ANIMALS.length);
  const animal = ANIMALS[idx];
  const wrongs = pickWrong(animal, ANIMALS, 3, seed).map((a) => a.name);
  const options = seededShuffle([animal.name, ...wrongs], seed + 5);
  const prompt = t ? t.promptWhatAnimal : "What animal is this?";
  return {
    type: "animal",
    prompt,
    display: animal.emoji,
    displayType: "emoji",
    options,
    answer: animal.name,
    hint: `It's a ${animal.name}`,
  };
}

function genOpposite(
  level: number,
  questionIndex: number,
  t?: Strings,
): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, OPPOSITES.length);
  const [word, opposite] = OPPOSITES[idx];
  const otherAnswers = OPPOSITES.filter((_, i) => i !== idx).map((p) => p[1]);
  const wrongs = seededShuffle(otherAnswers, seed + 555).slice(0, 3);
  const options = seededShuffle([opposite, ...wrongs], seed + 6);
  const prompt = t
    ? t.promptOpposite.replace("{word}", word)
    : `What is the opposite of ${word}?`;
  return {
    type: "opposite",
    prompt,
    display: word,
    displayType: "text",
    options,
    answer: opposite,
    hint: `The opposite of ${word} is ${opposite}`,
  };
}

function genCategory(
  level: number,
  questionIndex: number,
  t?: Strings,
): Question {
  const seed = level * 1000 + questionIndex;
  const catNames = Object.keys(CATEGORIES);
  const catIdx = getPoolIndex(level, questionIndex, catNames.length);
  const catName = catNames[catIdx];
  const items = CATEGORIES[catName];
  const nonItems = NON_CATEGORY[catName] ?? ["Car", "Hat", "Pen", "Ball"];
  const itemIdx = getPoolIndex(level + 1000, questionIndex, items.length);
  const correct = items[itemIdx];
  const wrongs = seededShuffle(nonItems, seed + 444).slice(0, 3);
  const options = seededShuffle([correct, ...wrongs], seed + 7);
  const prompt = t
    ? t.promptCategory.replace("{category}", catName)
    : `Which one is a ${catName}?`;
  return {
    type: "category",
    prompt,
    display: correct,
    displayType: "text",
    options,
    answer: correct,
    hint: `A ${catName} is something like ${items[0]} or ${items[1]}`,
  };
}

function genSpelling(
  level: number,
  questionIndex: number,
  t?: Strings,
): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, SPELL_WORDS.length);
  const sw = SPELL_WORDS[idx];
  const options = seededShuffle(sw.options, seed + 8);
  const prompt = t ? t.promptMissingLetter : "Which letter is missing?";
  return {
    type: "spelling",
    prompt: `${prompt} ${sw.display}`,
    display: sw.display,
    displayType: "text",
    options,
    answer: sw.answer,
    hint: `The word is ${sw.word}, fill in the missing letter`,
  };
}

function genFillBlank(
  level: number,
  questionIndex: number,
  t?: Strings,
): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, FILL_BLANKS.length);
  const fb = FILL_BLANKS[idx];
  const options = seededShuffle(fb.options, seed + 9);
  const prompt = t ? t.promptFillBlank : "Fill in the blank:";
  return {
    type: "fillblank",
    prompt,
    display: fb.display,
    displayType: "text",
    options,
    answer: fb.answer,
    hint: "Think about what makes sense!",
  };
}

function genSentence(level: number, questionIndex: number): Question {
  const seed = level * 1000 + questionIndex;
  const idx = getPoolIndex(level, questionIndex, SENTENCES.length);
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
  t?: Strings,
  quizMode?: string,
): Question {
  const seed = level * 1000 + questionIndex;
  const rand = seededRand(seed);

  if (quizMode === "animal") return genAnimal(level, questionIndex, t);
  if (quizMode === "numbers") return genNumber(level, questionIndex, t);
  if (quizMode === "alphabet") return genLetter(level, questionIndex, t);

  if (level <= 5) return genLetter(level, questionIndex, t);

  if (level <= 10) {
    const r = rand();
    if (r < 0.7) return genLetter(level, questionIndex, t);
    return genNumber(level, questionIndex, t);
  }

  if (level <= 20) {
    const r = rand();
    if (r < 0.35) return genWord(level, questionIndex, t);
    if (r < 0.65) return genColor(level, questionIndex, t);
    return genAnimal(level, questionIndex, t);
  }

  if (level <= 35) {
    const r = rand();
    if (r < 0.25) return genWord(level, questionIndex, t);
    if (r < 0.45) return genColor(level, questionIndex, t);
    if (r < 0.65) return genAnimal(level, questionIndex, t);
    return genOpposite(level, questionIndex, t);
  }

  if (level <= 60) {
    const r = rand();
    if (r < 0.2) return genWord(level, questionIndex, t);
    if (r < 0.35) return genAnimal(level, questionIndex, t);
    if (r < 0.5) return genOpposite(level, questionIndex, t);
    if (r < 0.7) return genSpelling(level, questionIndex, t);
    return genFillBlank(level, questionIndex, t);
  }

  const r = rand();
  if (r < 0.15) return genOpposite(level, questionIndex, t);
  if (r < 0.3) return genSpelling(level, questionIndex, t);
  if (r < 0.45) return genFillBlank(level, questionIndex, t);
  if (r < 0.65) return genCategory(level, questionIndex, t);
  return genSentence(level, questionIndex);
}
