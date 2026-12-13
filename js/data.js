// ============================================================
// Chef Mikhayla's Kitchen — Learning Buddies Adventure Data
// Tailored for Mikhayla (Age 4, Medium Growth Development Level)
// ============================================================

export const CHILD_NAME = "Mikhayla";

export const STAGES = {
  easy: {
    id: "easy",
    label: "Stage 1 • Easy",
    title: "Little Whisk",
    chefId: "bunny",
    starsPerWord: 1,
    questLength: 5,
    accessoryId: "berry",
    badgeName: "Berry Badge",
    badgeIcon: "🍓"
  },
  medium: {
    id: "medium",
    label: "Stage 2 • Medium",
    title: "Clever Baker",
    chefId: "bear",
    starsPerWord: 2,
    questLength: 5,
    accessoryId: "cupcake",
    badgeName: "Cupcake Badge",
    badgeIcon: "🧁"
  },
  challenge: {
    id: "challenge",
    label: "Stage 3 • Super",
    title: "Super Chef",
    chefId: "cat",
    starsPerWord: 3,
    questLength: 5,
    accessoryId: "crown",
    badgeName: "Rainbow Crown",
    badgeIcon: "👑"
  }
};

export const ACCESSORIES = [
  { id: "berry", icon: "🍓", name: "Berry Pin", unlockHint: "Finish Stage 1" },
  { id: "cupcake", icon: "🧁", name: "Cupcake", unlockHint: "Finish Stage 2" },
  { id: "crown", icon: "👑", name: "Crown", unlockHint: "Finish Stage 3" },
  { id: "reader", icon: "🌟", name: "Reader Star", unlockHint: "Serve 3 Cafe Orders" }
];

export const ANIMAL_CHEFS = [
  {
    id: "bunny",
    name: "Bella Bunny",
    shortName: "Bella",
    image: "./assets/images/chef-bunny.png",
    giggle: "Hehe! Hop hop! You are my favorite chef, Mikhayla!",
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
    giggle: "Giggle! Big warm bear hug for you, Mikhayla!",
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
    giggle: "Meow hehe! Purr-fect kitchen fun, Mikhayla!",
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
    giggle: "Teehee! Bamboo-tiful high five, Chef Mikhayla!",
    cheers: [
      "Bamboo-tiful reading, Mikhayla!",
      "Yay! Best chef in town, Mikhayla!",
      "High five, Chef Mikhayla!"
    ]
  }
];

export const LETTER_PHONICS = {
  A: "ah", B: "buh", C: "kuh", D: "duh", E: "eh",
  F: "fff", G: "guh", H: "huh", I: "ih", J: "juh",
  K: "kuh", L: "lll", M: "mmm", N: "nnn", O: "oh",
  P: "puh", Q: "kwuh", R: "rrr", S: "sss", T: "tuh",
  U: "uh", V: "vvv", W: "wuh", X: "ks", Y: "yuh", Z: "zzz"
};

export const COOKING_WORDS = [
  // ---- STAGE 1: EASY (3-Letter CVC Words) ----
  { id: "egg", word: "EGG", level: "easy", emoji: "🥚", clue: "Crack it for breakfast!", sentence: "I can cook an egg!", decoys: ["A", "T"] },
  { id: "jam", word: "JAM", level: "easy", emoji: "🍓", clue: "Sweet red berry spread!", sentence: "Put sweet jam on bread.", decoys: ["P", "O"] },
  { id: "pie", word: "PIE", level: "easy", emoji: "🥧", clue: "A warm, yummy baked treat!", sentence: "Bake a warm apple pie!", decoys: ["M", "S"] },
  { id: "cup", word: "CUP", level: "easy", emoji: "🥤", clue: "Hold your yummy drink!", sentence: "Sip milk from a cup.", decoys: ["B", "A"] },
  { id: "bun", word: "BUN", level: "easy", emoji: "🍔", clue: "Soft round bread roll!", sentence: "Eat a soft warm bun.", decoys: ["T", "I"] },
  { id: "pan", word: "PAN", level: "easy", emoji: "🍳", clue: "Sizzle food right inside!", sentence: "Mix the egg in a pan.", decoys: ["O", "R"] },
  { id: "pot", word: "POT", level: "easy", emoji: "🍲", clue: "Bubbles with hot soup!", sentence: "Stir the hot soup pot.", decoys: ["M", "E"] },
  { id: "nut", word: "NUT", level: "easy", emoji: "🥜", clue: "A tiny crunchy snack!", sentence: "I like a crunchy nut.", decoys: ["S", "A"] },
  { id: "oat", word: "OAT", level: "easy", emoji: "🥣", clue: "Warm morning porridge!", sentence: "Stir the warm oat bowl.", decoys: ["P", "E"] },
  { id: "tea", word: "TEA", level: "easy", emoji: "🍵", clue: "A cozy warm cup to sip!", sentence: "Pour a cup of tea.", decoys: ["R", "O"] },

  // ---- STAGE 2: MEDIUM (4-Letter Words & Blends — Ideal for Age 4 Medium) ----
  { id: "cake", word: "CAKE", level: "medium", emoji: "🎂", clue: "A sweet birthday treat!", sentence: "Bake a pink birthday cake!", decoys: ["M", "O"] },
  { id: "milk", word: "MILK", level: "medium", emoji: "🥛", clue: "Cool white yummy drink!", sentence: "Pour cold milk in a cup.", decoys: ["S", "A"] },
  { id: "soup", word: "SOUP", level: "medium", emoji: "🍜", clue: "Warm and cozy in a bowl!", sentence: "I want warm yummy soup!", decoys: ["T", "E"] },
  { id: "rice", word: "RICE", level: "medium", emoji: "🍚", clue: "Fluffy little white grains!", sentence: "Scoop soft rice in a bowl.", decoys: ["P", "A"] },
  { id: "corn", word: "CORN", level: "medium", emoji: "🌽", clue: "Bright yellow crunchy cob!", sentence: "Eat sweet yellow corn!", decoys: ["M", "E"] },
  { id: "pear", word: "PEAR", level: "medium", emoji: "🍐", clue: "Sweet juicy green fruit!", sentence: "Wash a sweet green pear.", decoys: ["S", "O"] },
  { id: "taco", word: "TACO", level: "medium", emoji: "🌮", clue: "Crunchy shell with cheese!", sentence: "Make a fun cheese taco!", decoys: ["N", "I"] },
  { id: "fish", word: "FISH", level: "medium", emoji: "🐟", clue: "Swims in the sea, yummy to eat!", sentence: "Cook a yummy little fish.", decoys: ["A", "R"] },
  { id: "plum", word: "PLUM", level: "medium", emoji: "🫐", clue: "Round juicy purple fruit!", sentence: "Pick a sweet purple plum.", decoys: ["T", "E"] },
  { id: "roll", word: "ROLL", level: "medium", emoji: "🥐", clue: "Fluffy golden bakery bread!", sentence: "Bake a soft butter roll.", decoys: ["P", "A"] },
  { id: "chip", word: "CHIP", level: "medium", emoji: "🍪", clue: "Sweet cookie chocolate bit!", sentence: "Add a sweet choco chip!", decoys: ["E", "N"] },
  { id: "chef", word: "CHEF", level: "medium", emoji: "👩‍🍳", clue: "That is YOU, Mikhayla!", sentence: "Mikhayla is a super chef!", decoys: ["A", "T"] },

  // ---- STAGE 3: SUPER (5-Letter Words) ----
  { id: "pizza", word: "PIZZA", level: "challenge", emoji: "🍕", clue: "Cheesy slice with tomato!", sentence: "Share a hot cheese pizza!", decoys: ["M", "O"] },
  { id: "apple", word: "APPLE", level: "challenge", emoji: "🍎", clue: "Crisp sweet red fruit!", sentence: "Slice a crisp red apple.", decoys: ["S", "T"] },
  { id: "bread", word: "BREAD", level: "challenge", emoji: "🍞", clue: "Warm loaf from the oven!", sentence: "Smell the warm soft bread.", decoys: ["P", "O"] },
  { id: "donut", word: "DONUT", level: "challenge", emoji: "🍩", clue: "Sweet ring with sprinkles!", sentence: "I love a pink donut!", decoys: ["A", "S"] },
  { id: "pasta", word: "PASTA", level: "challenge", emoji: "🍝", clue: "Twirly noodles with sauce!", sentence: "Twirl the yummy red pasta!", decoys: ["E", "N"] },
  { id: "salad", word: "SALAD", level: "challenge", emoji: "🥗", clue: "Fresh crunchy green bowl!", sentence: "Toss a fresh green salad.", decoys: ["R", "O"] },
  { id: "mango", word: "MANGO", level: "challenge", emoji: "🥭", clue: "Sweet sunny orange fruit!", sentence: "Cut a sweet yellow mango!", decoys: ["P", "E"] },
  { id: "toast", word: "TOAST", level: "challenge", emoji: "🥪", clue: "Warm crunchy buttered slice!", sentence: "Put red jam on toast.", decoys: ["M", "I"] }
];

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

export const CHEF_BADGES = [
  { id: "first_bite", icon: "🌟", name: "First Bite", desc: "Cook your very first word!", check: (s) => Object.keys(s.cookedWords).length >= 1 },
  { id: "stage_easy", icon: "🍓", name: "Berry Badge", desc: "Finish Stage 1 (Little Whisk)", check: (s) => !!s.completedStages.easy },
  { id: "stage_medium", icon: "🧁", name: "Cupcake Badge", desc: "Finish Stage 2 (Clever Baker)", check: (s) => !!s.completedStages.medium },
  { id: "stage_challenge", icon: "👑", name: "Rainbow Crown", desc: "Finish Stage 3 (Super Chef)", check: (s) => !!s.completedStages.challenge },
  { id: "little_reader", icon: "📖", name: "Little Reader", desc: "Serve 3 orders in Read & Serve", check: (s) => s.cafeServed >= 3 },
  { id: "sweet_speller", icon: "🍪", name: "Sweet Speller", desc: "Collect 8 yummy stickers", check: (s) => Object.keys(s.cookedWords).length >= 8 },
  { id: "super_chef", icon: "🏆", name: "Super Chef Mikhayla", desc: "Collect 15 kitchen stickers", check: (s) => Object.keys(s.cookedWords).length >= 15 },
  { id: "kitchen_queen", icon: "🌈", name: "Kitchen Star", desc: "Earn 40 sparkling stars!", check: (s) => s.totalStars >= 40 }
];
