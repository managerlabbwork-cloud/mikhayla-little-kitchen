// ============================================================
// Chef Mikhayla's Kitchen — Main App Controller
// ============================================================

import {
  ANIMAL_CHEFS,
  COOKING_WORDS,
  CAFE_ORDERS,
  CHEF_BADGES,
  CHILD_NAME
} from "./data.js";
import { sound } from "./audio.js";
import { loadProgress, saveProgress } from "./storage.js";

// ---- Global App State ----
const state = loadProgress();
sound.setMuted(state.muted);

let currentView = "home";
let spellQueue = [];
let spellIndex = 0;
let currentWordObj = null;
let currentLetterIdx = 0;
let mistakesInRound = 0;
let tileItems = [];

let cafeOrderIdx = 0;
let currentCafeOrder = null;
let cafeLocked = false;

let deferredInstallPrompt = null;

// ---- DOM References ----
const $ = (id) => document.getElementById(id);

const views = {
  home: $("view-home"),
  spell: $("view-spell"),
  read: $("view-read"),
  cookbook: $("view-cookbook")
};

// ---- Helper: Active Chef ----
function getChef(id = state.selectedChef) {
  return ANIMAL_CHEFS.find((c) => c.id === id) || ANIMAL_CHEFS[0];
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ---- Navigation ----
function showView(name) {
  currentView = name;
  Object.entries(views).forEach(([key, el]) => {
    el.classList.toggle("active", key === name);
  });
  $("btn-home").classList.toggle("hidden", name === "home");

  if (name === "home") renderHome();
  if (name === "spell") startSpellMode(state.currentLevel);
  if (name === "read") startReadMode();
  if (name === "cookbook") renderCookbook();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---- Top Bar & Stars ----
function updateTopBar(popStar = false) {
  $("total-stars").textContent = state.totalStars;
  $("sound-icon").textContent = state.muted ? "🔇" : "🔊";

  if (popStar) {
    const pill = $("star-pill");
    pill.classList.remove("pop");
    void pill.offsetWidth;
    pill.classList.add("pop");
  }
}

// ---- Home Screen ----
function renderHome() {
  const chef = getChef();
  $("home-chef-img").src = chef.image;
  $("home-chef-img").alt = chef.name;
  $("home-chef-quote").textContent = `"${chef.greeting}"`;

  $("home-sticker-count").textContent = Object.keys(state.cookedWords).length;
  $("home-badge-count").textContent = state.unlockedBadges.length;

  // Render 4 animal chef buttons
  const picker = $("chef-picker");
  picker.innerHTML = "";
  ANIMAL_CHEFS.forEach((c) => {
    const btn = document.createElement("button");
    btn.className = `chef-option ${c.id === state.selectedChef ? "selected" : ""}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", c.id === state.selectedChef ? "true" : "false");
    btn.innerHTML = `
      <img src="${c.image}" alt="${c.name}" />
      <span>${c.shortName}</span>
    `;
    btn.addEventListener("click", () => {
      state.selectedChef = c.id;
      saveProgress(state);
      sound.playTap();
      renderHome();
      sound.speak(`Hi ${CHILD_NAME}! I am ${c.name}! ${c.greeting}`);
    });
    picker.appendChild(btn);
  });

  // Hide install card if already running as installed standalone PWA
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  $("install-card").classList.toggle("hidden", isStandalone);
}

// ============================================================
// MODE 1: SPELL & COOK
// ============================================================
function startSpellMode(level) {
  state.currentLevel = level;
  saveProgress(state);

  document.querySelectorAll(".level-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.level === level);
  });

  // Put unmastered words first so Mikhayla sees fresh dishes, then mastered ones
  const levelWords = COOKING_WORDS.filter((w) => w.level === level);
  const unmastered = shuffle(levelWords.filter((w) => !state.cookedWords[w.id]));
  const mastered = shuffle(levelWords.filter((w) => state.cookedWords[w.id]));
  spellQueue = [...unmastered, ...mastered];
  spellIndex = 0;

  loadSpellWord();
}

function loadSpellWord() {
  if (!spellQueue.length) return;
  if (spellIndex >= spellQueue.length) spellIndex = 0;

  currentWordObj = spellQueue[spellIndex];
  currentLetterIdx = 0;
  mistakesInRound = 0;

  const chef = getChef();
  $("spell-chef-img").src = chef.image;
  $("spell-chef-msg").textContent = `Let's cook ${currentWordObj.word}!`;
  $("spell-progress-pill").textContent = `${spellIndex + 1} / ${spellQueue.length}`;
  $("spell-dish-emoji").textContent = currentWordObj.emoji;
  $("spell-dish-hint").textContent = currentWordObj.clue;
  $("spell-phonics-hint").textContent = `Tap letters to spell ${currentWordObj.word}`;

  // Prepare letter tiles (word letters + decoys, shuffled)
  const rawLetters = [
    ...currentWordObj.word.split(""),
    ...currentWordObj.decoys
  ];
  tileItems = shuffle(
    rawLetters.map((char, i) => ({
      id: `${currentWordObj.id}_${i}_${char}`,
      char,
      used: false,
      colorIdx: i % 5
    }))
  );

  renderSpellSlots();
  renderSpellTiles();

  // Gently speak prompt
  setTimeout(() => {
    if (currentView === "spell") {
      sound.speak(`Let's cook ${currentWordObj.word}! ${currentWordObj.clue}`);
    }
  }, 220);
}

function renderSpellSlots(showGhostHint = false) {
  const slotsEl = $("letter-slots");
  slotsEl.innerHTML = "";

  const letters = currentWordObj.word.split("");
  letters.forEach((char, idx) => {
    const slot = document.createElement("div");
    slot.className = "letter-slot";

    if (idx < currentLetterIdx) {
      slot.classList.add("filled");
      slot.textContent = char;
    } else if (idx === currentLetterIdx) {
      slot.classList.add("active-slot");
      if (showGhostHint) {
        slot.classList.add("hint-ghost");
        slot.textContent = char;
      } else {
        slot.textContent = "?";
      }
    } else {
      slot.textContent = "";
    }
    slotsEl.appendChild(slot);
  });
}

function renderSpellTiles(highlightChar = null) {
  const tilesEl = $("letter-tiles");
  tilesEl.innerHTML = "";

  let highlightedOnce = false;
  tileItems.forEach((tile) => {
    const btn = document.createElement("button");
    btn.className = `letter-tile tile-c${tile.colorIdx} ${tile.used ? "used" : ""}`;
    btn.textContent = tile.char;
    btn.setAttribute("aria-label", `Letter ${tile.char}`);

    if (highlightChar && !tile.used && !highlightedOnce && tile.char === highlightChar) {
      btn.classList.add("hint-glow");
      highlightedOnce = true;
    }

    btn.addEventListener("click", () => handleTileTap(tile, btn));
    tilesEl.appendChild(btn);
  });
}

function handleTileTap(tile, btnEl) {
  if (tile.used || !currentWordObj) return;

  const expected = currentWordObj.word[currentLetterIdx];
  if (tile.char === expected) {
    tile.used = true;
    sound.playPop(currentLetterIdx);
    sound.speakLetter(tile.char);

    currentLetterIdx += 1;
    $("spell-phonics-hint").textContent = `Yay! "${tile.char}" is right!`;

    // Bounce dish
    const circle = $("btn-speak-word");
    circle.classList.remove("bounce");
    void circle.offsetWidth;
    circle.classList.add("bounce");

    renderSpellSlots(false);
    renderSpellTiles(null);

    if (currentLetterIdx >= currentWordObj.word.length) {
      finishSpellWord();
    }
  } else {
    mistakesInRound += 1;
    sound.playOops();
    btnEl.classList.remove("shake");
    void btnEl.offsetWidth;
    btnEl.classList.add("shake");

    $("spell-chef-msg").textContent = `Nice try, ${CHILD_NAME}! Find "${expected}"`;
    $("spell-phonics-hint").textContent = `Hint: look for letter ${expected}!`;

    // After 2 gentle tries, show helpful ghost hint automatically for a 4-year-old
    if (mistakesInRound >= 2) {
      renderSpellSlots(true);
      renderSpellTiles(expected);
      sound.speak(`Try the glowing letter ${expected}!`, { rate: 0.9 });
    } else {
      sound.speak(`Oops, try again ${CHILD_NAME}!`, { rate: 0.92 });
    }
  }
}

function finishSpellWord() {
  const earnedStars = mistakesInRound <= 1 ? 3 : mistakesInRound <= 3 ? 2 : 1;
  const existing = state.cookedWords[currentWordObj.id];
  const isNewSticker = !existing;

  state.totalStars += earnedStars;
  state.cookedWords[currentWordObj.id] = {
    stars: Math.max(earnedStars, existing ? existing.stars : 0),
    count: (existing ? existing.count : 0) + 1
  };

  const newlyUnlockedBadge = checkBadges();
  saveProgress(state);
  updateTopBar(true);

  sound.playFanfare();
  launchConfetti();

  const chef = getChef();
  const cheer = randomFrom(chef.cheers);

  // Populate Celebration Modal
  $("celebrate-stars").textContent = "⭐".repeat(earnedStars);
  $("celebrate-emoji").textContent = currentWordObj.emoji;
  $("celebrate-title").textContent = `Yummy ${currentWordObj.word}!`;

  const lettersWrap = $("celebrate-word-letters");
  lettersWrap.innerHTML = "";
  currentWordObj.word.split("").forEach((ch) => {
    const span = document.createElement("span");
    span.className = "celebrate-letter";
    span.textContent = ch;
    lettersWrap.appendChild(span);
  });

  $("celebrate-sentence").textContent = `"${currentWordObj.sentence}"`;
  $("celebrate-new-sticker").classList.toggle("hidden", !isNewSticker);

  if (newlyUnlockedBadge) {
    $("unlock-badge-icon").textContent = newlyUnlockedBadge.icon;
    $("unlock-badge-name").textContent = newlyUnlockedBadge.name;
    $("celebrate-badge-unlock").classList.remove("hidden");
  } else {
    $("celebrate-badge-unlock").classList.add("hidden");
  }

  $("modal-celebrate").classList.remove("hidden");

  setTimeout(() => {
    sound.speak(`${cheer} You spelled ${currentWordObj.word}! ${currentWordObj.sentence}`, {
      rate: 0.88,
      pitch: 1.18
    });
  }, 350);
}

// ============================================================
// MODE 2: READ & SERVE CAFE
// ============================================================
function startReadMode() {
  cafeOrderIdx = Math.floor(Math.random() * CAFE_ORDERS.length);
  loadCafeOrder();
}

function loadCafeOrder() {
  cafeLocked = false;
  currentCafeOrder = CAFE_ORDERS[cafeOrderIdx % CAFE_ORDERS.length];

  // Pick a random animal friend as the hungry customer
  const customer = randomFrom(ANIMAL_CHEFS);
  $("read-customer-img").src = customer.image;
  $("read-customer-img").alt = customer.name;
  $("read-score-pill").textContent = `Served: ${state.cafeServed}`;

  // Build tappable word chips
  const sentenceWrap = $("read-sentence-words");
  sentenceWrap.innerHTML = "";
  currentCafeOrder.sentence.forEach((word) => {
    const btn = document.createElement("button");
    btn.className = "word-chip";
    btn.textContent = word;
    btn.addEventListener("click", () => {
      sound.playTap();
      btn.classList.add("speaking");
      sound.speak(word, { rate: 0.82, pitch: 1.15 });
      setTimeout(() => btn.classList.remove("speaking"), 450);
    });
    sentenceWrap.appendChild(btn);
  });

  // Build 3 serving plates
  const ids = shuffle([currentCafeOrder.targetId, ...currentCafeOrder.distractors]);
  const choicesEl = $("read-choices");
  choicesEl.innerHTML = "";

  ids.forEach((id) => {
    const wordObj = COOKING_WORDS.find((w) => w.id === id);
    if (!wordObj) return;
    const plate = document.createElement("button");
    plate.className = "plate-btn";
    plate.innerHTML = `
      <span class="plate-emoji">${wordObj.emoji}</span>
      <span class="plate-word">${wordObj.word}</span>
    `;
    plate.addEventListener("click", () => handleServeChoice(wordObj, plate));
    choicesEl.appendChild(plate);
  });

  // Speak order gently
  setTimeout(() => {
    if (currentView === "read") {
      readCurrentOrderAloud();
    }
  }, 260);
}

function readCurrentOrderAloud() {
  if (!currentCafeOrder) return;
  const fullText = currentCafeOrder.sentence.join(" ");
  sound.speak(fullText, { rate: 0.82, pitch: 1.15 });

  // Highlight chips sequentially as a reading guide
  const chips = Array.from(document.querySelectorAll("#read-sentence-words .word-chip"));
  chips.forEach((chip, i) => {
    setTimeout(() => {
      chip.classList.add("speaking");
      setTimeout(() => chip.classList.remove("speaking"), 380);
    }, i * 380);
  });
}

function handleServeChoice(wordObj, plateEl) {
  if (cafeLocked) return;

  if (wordObj.id === currentCafeOrder.targetId) {
    cafeLocked = true;
    plateEl.classList.add("correct");
    sound.playFanfare();
    launchConfetti();

    state.cafeServed += 1;
    state.totalStars += 2;
    checkBadges();
    saveProgress(state);
    updateTopBar(true);

    $("read-score-pill").textContent = `Served: ${state.cafeServed}`;
    sound.speak(`Yummy ${wordObj.word}! Thank you, Chef ${CHILD_NAME}!`, {
      rate: 0.9,
      pitch: 1.2
    });

    setTimeout(() => {
      cafeOrderIdx += 1;
      loadCafeOrder();
    }, 1850);
  } else {
    sound.playOops();
    plateEl.classList.remove("wrong");
    void plateEl.offsetWidth;
    plateEl.classList.add("wrong");
    sound.speak(`That is ${wordObj.word}. Let's read the order again!`, {
      rate: 0.88
    });
  }
}

// ============================================================
// MODE 3: STICKER COOKBOOK & CHEF BADGES
// ============================================================
function renderCookbook() {
  const unlockedCount = Object.keys(state.cookedWords).length;
  const totalCount = COOKING_WORDS.length;
  const pct = Math.round((unlockedCount / totalCount) * 100);

  $("cookbook-stars").textContent = state.totalStars;
  $("cookbook-summary").textContent = `${unlockedCount} of ${totalCount} yummy dishes cooked!`;
  $("cookbook-progress-bar").style.width = `${pct}%`;

  // Stickers Grid
  const stickersEl = $("cookbook-stickers-grid");
  stickersEl.innerHTML = "";
  COOKING_WORDS.forEach((w) => {
    const record = state.cookedWords[w.id];
    const card = document.createElement("button");
    card.className = `sticker-card ${record ? "" : "locked"}`;
    card.innerHTML = `
      <span class="sticker-emoji">${w.emoji}</span>
      <span class="sticker-word">${record ? w.word : "???"}</span>
      <span class="sticker-stars">${record ? "⭐".repeat(record.stars) : "🔒"}</span>
    `;
    if (record) {
      card.addEventListener("click", () => {
        sound.playPop(2);
        sound.speak(`${w.word}! ${w.sentence}`, { rate: 0.88 });
      });
    }
    stickersEl.appendChild(card);
  });

  // Badges Grid
  const badgesEl = $("cookbook-badges-grid");
  badgesEl.innerHTML = "";
  CHEF_BADGES.forEach((badge) => {
    const unlocked = state.unlockedBadges.includes(badge.id);
    const card = document.createElement("div");
    card.className = `badge-card ${unlocked ? "" : "locked"}`;
    card.innerHTML = `
      <div class="badge-icon">${badge.icon}</div>
      <strong>${badge.name}</strong>
      <span>${unlocked ? "✨ Unlocked!" : badge.desc}</span>
    `;
    badgesEl.appendChild(card);
  });
}

function checkBadges() {
  let newlyUnlocked = null;
  CHEF_BADGES.forEach((badge) => {
    if (!state.unlockedBadges.includes(badge.id) && badge.check(state)) {
      state.unlockedBadges.push(badge.id);
      if (!newlyUnlocked) newlyUnlocked = badge;
    }
  });
  return newlyUnlocked;
}

// ============================================================
// CONFETTI CELEBRATION ENGINE
// ============================================================
function launchConfetti() {
  const canvas = $("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#FF5C93", "#FFB830", "#2EC492", "#4AA8FF", "#9B72FF", "#FF785A"];
  const pieces = Array.from({ length: 75 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 140,
    w: 8 + Math.random() * 8,
    h: 6 + Math.random() * 6,
    color: randomFrom(colors),
    vx: (Math.random() - 0.5) * 5,
    vy: 3 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.2
  }));

  let frames = 0;
  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frames += 1;
    if (frames < 110) {
      requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(step);
}

// ============================================================
// EVENT WIRING & PWA INSTALL SUPPORT
// ============================================================
function initEvents() {
  $("btn-home").addEventListener("click", () => {
    sound.playTap();
    showView("home");
  });

  $("btn-sound").addEventListener("click", () => {
    state.muted = !state.muted;
    sound.setMuted(state.muted);
    saveProgress(state);
    updateTopBar();
    if (!state.muted) sound.playTap();
  });

  $("btn-play-spell").addEventListener("click", () => {
    sound.playTap();
    showView("spell");
  });

  $("btn-play-read").addEventListener("click", () => {
    sound.playTap();
    showView("read");
  });

  $("btn-open-cookbook").addEventListener("click", () => {
    sound.playTap();
    showView("cookbook");
  });

  // Level tabs
  document.querySelectorAll(".level-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      sound.playTap();
      startSpellMode(tab.dataset.level);
    });
  });

  // Spell helpers
  $("btn-speak-word").addEventListener("click", () => {
    if (!currentWordObj) return;
    sound.playTap();
    sound.speak(`${currentWordObj.word}! ${currentWordObj.clue}`);
  });

  $("btn-hint").addEventListener("click", () => {
    if (!currentWordObj) return;
    const expected = currentWordObj.word[currentLetterIdx];
    if (!expected) return;
    sound.playTap();
    renderSpellSlots(true);
    renderSpellTiles(expected);
    $("spell-phonics-hint").textContent = `Tap the glowing "${expected}"!`;
    sound.speak(`Look for letter ${expected}!`);
  });

  $("btn-say-slow").addEventListener("click", () => {
    if (!currentWordObj) return;
    sound.playTap();
    sound.speakWordSlowly(currentWordObj.word);
  });

  $("btn-skip-word").addEventListener("click", () => {
    sound.playTap();
    spellIndex += 1;
    loadSpellWord();
  });

  // Celebration modal
  $("btn-hear-celebrate").addEventListener("click", () => {
    if (!currentWordObj) return;
    sound.speak(`${currentWordObj.word}! ${currentWordObj.sentence}`, { rate: 0.85 });
  });

  $("btn-next-dish").addEventListener("click", () => {
    sound.playTap();
    $("modal-celebrate").classList.add("hidden");
    spellIndex += 1;
    loadSpellWord();
  });

  // Read & Serve controls
  $("btn-read-aloud").addEventListener("click", () => {
    readCurrentOrderAloud();
  });

  // Cookbook tabs
  $("tab-stickers").addEventListener("click", () => {
    sound.playTap();
    $("tab-stickers").classList.add("active");
    $("tab-badges").classList.remove("active");
    $("cookbook-stickers-grid").classList.remove("hidden");
    $("cookbook-badges-grid").classList.add("hidden");
  });

  $("tab-badges").addEventListener("click", () => {
    sound.playTap();
    $("tab-badges").classList.add("active");
    $("tab-stickers").classList.remove("active");
    $("cookbook-badges-grid").classList.remove("hidden");
    $("cookbook-stickers-grid").classList.add("hidden");
  });

  // Install / QR modal
  const openInstallModal = () => {
    sound.playTap();
    $("install-android-box").classList.toggle("hidden", !deferredInstallPrompt);
    $("modal-install").classList.remove("hidden");
  };

  $("btn-install-app").addEventListener("click", openInstallModal);
  $("btn-top-qr").addEventListener("click", openInstallModal);

  $("btn-close-install").addEventListener("click", () => {
    $("modal-install").classList.add("hidden");
  });
  $("btn-done-install").addEventListener("click", () => {
    $("modal-install").classList.add("hidden");
  });

  $("btn-trigger-native-install").addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $("modal-install").classList.add("hidden");
    if (outcome === "accepted") {
      $("install-card").classList.add("hidden");
    }
  });
}

// Capture Android / Chrome PWA install prompt
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  $("install-card").classList.add("hidden");
});

// Register Service Worker for 100% offline PWA support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// Boot App
updateTopBar();
initEvents();
renderHome();
