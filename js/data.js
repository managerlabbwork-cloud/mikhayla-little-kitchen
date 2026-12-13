// ============================================================
// Chef Mikhayla's Kitchen — Curriculum, Animal Chefs & Rewards
// Tailored for Mikhayla (Age 4, Medium Growth Development Level)
// ============================================================

export const CHILD_NAME = "Mikhayla";

export const ANIMAL_CHEFS = [
  {
    id: "bunny",
    name: "Bella Bunny",
    shortName: "Bella",
    image: "./assets/images/chef-bunny.png",
    greeting: "Let's whisk and spell yummy words, Mikhayla!",
    cheers: [
      "Hop-tastic spelling, Mikhayla!",
      "Yay Mikhayla! You cooked it!",
      "Super duper job, Chef Mikhayla!"
    ]
  },
  {
    id: "bear",
    name: "Barnaby Bear",
    shortName: "Barnaby",
    image: "./assets/images/chef-bear.png",
    greeting: "Bear-y yummy recipes are waiting for you, Mikhayla!",
    cheers: [
      "Bear-y awesome work, Mikhayla!",
      "Yum yum! You are a star chef, Mikhayla!",
      "Big bear hug for that spelling, Mikhayla!"
    ]
  },
  {
    id: "cat",
    name: "Cleo Cat",
    shortName: "Cleo",
    image: "./assets/images/chef-cat.png",
    greeting: "Meow! Ready to bake and read, Chef Mikhayla?",
    cheers: [
      "Purr-fect spelling, Mikhayla!",
      "Meow-velous cooking, Mikhayla!",
      "You are so smart, Mikhayla!"
    ]
  },
  {
    id: "panda",
    name: "Pipo Panda",
    shortName: "Pipo",
    image: "./assets/images/chef-panda.png",
    greeting: "Let's mix, spell, and giggle together, Mikhayla!",
    cheers: [
      "Bamboo-tiful reading, Mikhayla!",
      "Yay! Best chef in town, Mikhayla!",
      "High five, Chef Mikhayla!"
    ]
  }
];

// Phonics sounds for individual letters (spoken softly when tapped)
export const LETTER_PHONICS = {
  A: "ah", B: "buh", C: "kuh", D: "duh", E: "eh",
  F: "fff", G: "guh", H: "huh", I: "ih", J: "juh",
  K: "kuh", L: "lll", M: "mmm", N: "nnn", O: "oh",
  P: "puh", Q: "kwuh", R: "rrr", S: "sss", T: "tuh",
  U: "uh", V: "vvv", W: "wuh", X: "ks", Y: "yuh", Z: "zzz"
};

// 30 Curated Cooking Words across 3 Levels (Default: Medium 4-letter)
export const COOKING_WORDS = [
  // ---- LEVEL 1: EASY (3-Letter CVC Warm-Up) ----
  {
    id: "egg",
    word: "EGG",
    level: "easy",
    emoji: "🥚",
    clue: "Crack it for breakfast!",
    sentence: "I can cook an egg!",
    decoys: ["A", "T"]
  },
  {
    id: "jam",
    word: "JAM",
    level: "easy",
    emoji: "🍓",
    clue: "Sweet red berry spread!",
    sentence: "Put sweet jam on bread.",
    decoys: ["P", "O"]
  },
  {
    id: "pie",
    word: "PIE",
    level: "easy",
    emoji: "🥧",
    clue: "A warm, yummy baked treat!",
    sentence: "Bake a warm apple pie!",
    decoys: ["M", "S"]
  },
  {
    id: "cup",
    word: "CUP",
    level: "easy",
    emoji: "🥤",
    clue: "Hold your yummy drink!",
    sentence: "Sip milk from a cup.",
    decoys: ["B", "A"]
  },
  {
    id: "bun",
    word: "BUN",
    level: "easy",
    emoji: "🍔",
    clue: "Soft round bread roll!",
    sentence: "Eat a soft warm bun.",
    decoys: ["T", "I"]
  },
  {
    id: "pan",
    word: "PAN",
    level: "easy",
    emoji: "🍳",
    clue: "Sizzle food right inside!",
    sentence: "Mix the egg in a pan.",
    decoys: ["O", "R"]
  },
  {
    id: "pot",
    word: "POT",
    level: "easy",
    emoji: "🍲",
    clue: "Bubbles with hot soup!",
    sentence: "Stir the hot soup pot.",
    decoys: ["M", "E"]
  },
  {
    id: "nut",
    word: "NUT",
    level: "easy",
    emoji: "🥜",
    clue: "A tiny crunchy snack!",
    sentence: "I like a crunchy nut.",
    decoys: ["S", "A"]
  },
  {
    id: "oat",
    word: "OAT",
    level: "easy",
    emoji: "🥣",
    clue: "Warm morning porridge!",
    sentence: "Stir the warm oat bowl.",
    decoys: ["P", "E"]
  },
  {
    id: "tea",
    word: "TEA",
    level: "easy",
    emoji: "🍵",
    clue: "A cozy warm cup to sip!",
    sentence: "Pour a cup of tea.",
    decoys: ["R", "O"]
  },

  // ---- LEVEL 2: MEDIUM (4-Letter Words & Blends — Ideal for Age 4 Medium) ----
  {
    id: "cake",
    word: "CAKE",
    level: "medium",
    emoji: "🎂",
    clue: "A sweet birthday treat!",
    sentence: "Bake a pink birthday cake!",
    decoys: ["M", "O"]
  },
  {
    id: "milk",
    word: "MILK",
    level: "medium",
    emoji: "🥛",
    clue: "Cool white yummy drink!",
    sentence: "Pour cold milk in a cup.",
    decoys: ["S", "A"]
  },
  {
    id: "soup",
    word: "SOUP",
    level: "medium",
    emoji: "🍜",
    clue: "Warm and cozy in a bowl!",
    sentence: "I want warm yummy soup!",
    decoys: ["T", "E"]
  },
  {
    id: "rice",
    word: "RICE",
    level: "medium",
    emoji: "🍚",
    clue: "Fluffy little white grains!",
    sentence: "Scoop soft rice in a bowl.",
    decoys: ["P", "A"]
  },
  {
    id: "corn",
    word: "CORN",
    level: "medium",
    emoji: "🌽",
    clue: "Bright yellow crunchy cob!",
    sentence: "Eat sweet yellow corn!",
    decoys: ["M", "E"]
  },
  {
    id: "pear",
    word: "PEAR",
    level: "medium",
    emoji: "🍐",
    clue: "Sweet juicy green fruit!",
    sentence: "Wash a sweet green pear.",
    decoys: ["S", "O"]
  },
  {
    id: "taco",
    word: "TACO",
    level: "medium",
    emoji: "🌮",
    clue: "Crunchy shell with cheese!",
    sentence: "Make a fun cheese taco!",
    decoys: ["N", "I"]
  },
  {
    id: "fish",
    word: "FISH",
    level: "medium",
    emoji: "🐟",
    clue: "Swims in the sea, yummy to eat!",
    sentence: "Cook a yummy little fish.",
    decoys: ["A", "R"]
  },
  {
    id: "plum",
    word: "PLUM",
    level: "medium",
    emoji: "🫐",
    clue: "Round juicy purple fruit!",
    sentence: "Pick a sweet purple plum.",
    decoys: ["T", "E"]
  },
  {
    id: "roll",
    word: "ROLL",
    level: "medium",
    emoji: "🥐",
    clue: "Fluffy golden bakery bread!",
    sentence: "Bake a soft butter roll.",
    decoys: ["P", "A"]
  },
  {
    id: "chip",
    word: "CHIP",
    level: "medium",
    emoji: "🍪",
    clue: "Sweet cookie chocolate bit!",
    sentence: "Add a sweet choco chip!",
    decoys: ["E", "N"]
  },
  {
    id: "chef",
    word: "CHEF",
    level: "medium",
    emoji: "👩‍🍳",
    clue: "That is YOU, Mikhayla!",
    sentence: "Mikhayla is a super chef!",
    decoys: ["A", "T"]
  },

  // ---- LEVEL 3: CHALLENGE (5-Letter Words) ----
  {
    id: "pizza",
    word: "PIZZA",
    level: "challenge",
    emoji: "🍕",
    clue: "Cheesy slice with tomato!",
    sentence: "Share a hot cheese pizza!",
    decoys: ["M", "O"]
  },
  {
    id: "apple",
    word: "APPLE",
    level: "challenge",
    emoji: "🍎",
    clue: "Crisp sweet red fruit!",
    sentence: "Slice a crisp red apple.",
    decoys: ["S", "T"]
  },
  {
    id: "bread",
    word: "BREAD",
    level: "challenge",
    emoji: "🍞",
    clue: "Warm loaf from the oven!",
    sentence: "Smell the warm soft bread.",
    decoys: ["P", "O"]
  },
  {
    id: "donut",
    word: "DONUT",
    level: "challenge",
    emoji: "🍩",
    clue: "Sweet ring with sprinkles!",
    sentence: "I love a pink donut!",
    decoys: ["A", "S"]
  },
  {
    id: "pasta",
    word: "PASTA",
    level: "challenge",
    emoji: "🍝",
    clue: "Twirly noodles with sauce!",
    sentence: "Twirl the yummy red pasta!",
    decoys: ["E", "N"]
  },
  {
    id: "salad",
    word: "SALAD",
    level: "challenge",
    emoji: "🥗",
    clue: "Fresh crunchy green bowl!",
    sentence: "Toss a fresh green salad.",
    decoys: ["R", "O"]
  },
  {
    id: "mango",
    word: "MANGO",
    level: "challenge",
    emoji: "🥭",
    clue: "Sweet sunny orange fruit!",
    sentence: "Cut a sweet yellow mango!",
    decoys: ["P", "E"]
  },
  {
    id: "toast",
    word: "TOAST",
    level: "challenge",
    emoji: "🥪",
    clue: "Warm crunchy buttered slice!",
    sentence: "Put red jam on toast.",
    decoys: ["M", "I"]
  }
];

// Read & Serve Cafe Orders (Short sight-word sentences for reading practice)
export const CAFE_ORDERS = [
  { sentence: ["I", "want", "a", "CAKE"], targetId: "cake", distractors: ["soup", "corn"] },
  { sentence: ["Give", "me", "warm", "SOUP"], targetId: "soup", distractors: ["milk", "pear"] },
  { sentence: ["I", "like", "cold", "MILK"], targetId: "milk", distractors: ["cake", "taco"] },
  { sentence: ["Cook", "an", "EGG", "please"], targetId: "egg", distractors: ["pie", "cup"] },
  { sentence: ["I", "love", "sweet", "PIE"], targetId: "pie", distractors: ["pan", "egg"] },
  { sentence: ["Make", "a", "hot", "PIZZA"], targetId: "pizza", distractors: ["salad", "apple"] },
  { sentence: ["I", "want", "red", "JAM"], targetId: "jam", distractors: ["bun", "pot"] },
  { sentence: ["Eat", "a", "red", "APPLE"], targetId: "apple", distractors: ["donut", "pasta"] },
  { sentence: ["I", "love", "pink", "DONUT"], targetId: "donut", distractors: ["bread", "mango"] },
  { sentence: ["Scoop", "the", "soft", "RICE"], targetId: "rice", distractors: ["fish", "corn"] },
  { sentence: ["Make", "a", "fun", "TACO"], targetId: "taco", distractors: ["roll", "pear"] },
  { sentence: ["Toss", "a", "green", "SALAD"], targetId: "salad", distractors: ["pizza", "toast"] },
  { sentence: ["Pour", "a", "warm", "TEA"], targetId: "tea", distractors: ["nut", "bun"] },
  { sentence: ["Twirl", "the", "red", "PASTA"], targetId: "pasta", distractors: ["mango", "bread"] }
];

// Unlockable Chef Badges
export const CHEF_BADGES = [
  {
    id: "first_bite",
    icon: "🌟",
    name: "First Bite",
    desc: "Cook your very first word!",
    check: (state) => Object.keys(state.cookedWords).length >= 1
  },
  {
    id: "sweet_speller",
    icon: "🧁",
    name: "Sweet Speller",
    desc: "Collect 5 yummy stickers",
    check: (state) => Object.keys(state.cookedWords).length >= 5
  },
  {
    id: "breakfast_star",
    icon: "🍳",
    name: "Breakfast Star",
    desc: "Spell 5 easy 3-letter words",
    check: (state) => countByLevel(state, "easy") >= 5
  },
  {
    id: "bakery_hero",
    icon: "🎂",
    name: "Bakery Hero",
    desc: "Spell 6 medium 4-letter words",
    check: (state) => countByLevel(state, "medium") >= 6
  },
  {
    id: "pizza_pro",
    icon: "🍕",
    name: "Pizza Pro",
    desc: "Spell 4 challenge 5-letter words",
    check: (state) => countByLevel(state, "challenge") >= 4
  },
  {
    id: "little_reader",
    icon: "📖",
    name: "Little Reader",
    desc: "Serve 3 orders in Read & Serve",
    check: (state) => state.cafeServed >= 3
  },
  {
    id: "super_chef",
    icon: "🏆",
    name: "Super Chef Mikhayla",
    desc: "Collect 15 kitchen stickers",
    check: (state) => Object.keys(state.cookedWords).length >= 15
  },
  {
    id: "kitchen_queen",
    icon: "👑",
    name: "Kitchen Queen",
    desc: "Earn 40 sparkling stars!",
    check: (state) => state.totalStars >= 40
  }
];

function countByLevel(state, level) {
  return COOKING_WORDS.filter(
    (w) => w.level === level && state.cookedWords[w.id]
  ).length;
}
