// ============================================================
// Chef Mikhayla's Kitchen — Learning Buddies Adventure Controller
// ============================================================

import {
  STAGES,
  ACCESSORIES,
  ANIMAL_CHEFS,
  COOKING_WORDS,
  CAFE_ORDERS,
  CHEF_BADGES,
  CHILD_NAME
} from "./data.js";
import { sound } from "./audio.js";
import { loadProgress, saveProgress, resetProgressStorage } from "./storage.js";

// ---- Global App State ----
let state = loadProgress();
sound.setMuted(state.muted);

let currentView = "home";
let activeStage = STAGES.medium;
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

const $ = (id) => document.getElementById(id);

const views = {
  home: $("view-home"),
  spell: $("view-spell"),
  read: $("view-read"),
  cookbook: $("view-cookbook")
};

function getChef(id) {
  return ANIMAL_CHEFS.find((c) => c.id === id) || ANIMAL_CHEFS[0];
}

function getAccessory(id) {
  return ACCESSORIES.find((a) => a.id === id) || null;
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
  if (name === "read") startReadMode();
  if (name === "cookbook") renderRewards();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---- Header & Accessories ----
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

function syncEquippedAccessoriesUI() {
  const acc = getAccessory(state.equippedAccessory);
  document.querySelectorAll(".buddy-acc-badge").forEach((el) => {
    if (acc) {
      el.textContent = acc.icon;
      el.classList.remove("hidden");
    } else {
      el.classList.add("hidden");
    }
  });
  const miniAcc = $("spell-chef-acc");
  if (miniAcc) {
    if (acc) {
      miniAcc.textContent = acc.icon;
      miniAcc.classList.remove("hidden");
    } else {
      miniAcc.classList.add("hidden");
    }
  }
}

// ---- Home Screen ----
function renderHome() {
  $("done-easy").classList.toggle("hidden", !state.completedStages.easy);
  $("done-medium").classList.toggle("hidden", !state.completedStages.medium);
  $("done-challenge").classList.toggle("hidden", !state.completedStages.challenge);

  syncEquippedAccessoriesUI();

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  $("install-card").classList.toggle("hidden", isStandalone);
}

// ============================================================
// STAGE QUEST: SPELL & COOK (5-Dish Adventure per Stage)
// ============================================================
function startStage(levelId) {
  activeStage = STAGES[levelId] || STAGES.medium;
  const levelWords = COOKING_WORDS.filter((w) => w.level === activeStage.id);
  const unmastered = shuffle(levelWords.filter((w) => !state.cookedWords[w.id]));
  const mastered = shuffle(levelWords.filter((w) => state.cookedWords[w.id]));
  spellQueue = [...unmastered, ...mastered].slice(0, activeStage.questLength);
  spellIndex = 0;

  showView("spell");
  loadSpellWord();
}

function loadSpellWord() {
  if (!spellQueue.length || spellIndex >= spellQueue.length) {
    completeStageQuest();
    return;
  }

  currentWordObj = spellQueue[spellIndex];
  currentLetterIdx = 0;
  mistakesInRound = 0;

  const chef = getChef(activeStage.chefId);
  $("spell-stage-label").textContent = `${activeStage.label} • ${activeStage.title}`;
  $("spell-progress-pill").textContent = `Dish ${spellIndex + 1} of ${spellQueue.length}`;
  $("spell-quest-fill").style.width = `${Math.round(((spellIndex + 1) / spellQueue.length) * 100)}%`;

  $("spell-chef-img").src = chef.image;
  $("spell-chef-img").alt = chef.name;
  syncEquippedAccessoriesUI();

  $("spell-chef-msg").textContent = `Let's cook ${currentWordObj.word}, ${CHILD_NAME}!`;
  $("spell-dish-emoji").textContent = currentWordObj.emoji;
  $("spell-dish-hint").textContent = currentWordObj.clue;
  $("spell-phonics-hint").textContent = `Tap letters to spell ${currentWordObj.word}`;

  const rawLetters = [...currentWordObj.word.split(""), ...currentWordObj.decoys];
  tileItems = shuffle(
    rawLetters.map((char, i) => ({
      id: `${currentWordObj.id}_${i}_${char}`,
      char,
      used: false,
      colorIdx: i % 5
    }))
  );

  renderSpellSlots(false);
  renderSpellTiles(null);

  setTimeout(() => {
    if (currentView === "spell") {
      sound.speak(`Let's cook ${currentWordObj.word}, ${CHILD_NAME}! ${currentWordObj.clue}`);
    }
  }, 220);
}

function renderSpellSlots(showGhostHint = false) {
  const slotsEl = $("letter-slots");
  slotsEl.innerHTML = "";
  currentWordObj.word.split("").forEach((char, idx) => {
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
  const earnedStars = activeStage.starsPerWord;
  const existing = state.cookedWords[currentWordObj.id];
  const isNewSticker = !existing;

  state.totalStars += earnedStars;
  state.cookedWords[currentWordObj.id] = {
    stars: Math.max(mistakesInRound <= 1 ? 3 : 2, existing ? existing.stars : 0),
    count: (existing ? existing.count : 0) + 1
  };

  const newlyUnlockedBadge = checkBadges();
  saveProgress(state);
  updateTopBar(true);

  sound.playFanfare();
  launchConfetti();

  const chef = getChef(activeStage.chefId);
  const cheer = randomFrom(chef.cheers);

  $("celebrate-stars").textContent = `+${earnedStars} ⭐`;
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

  const isLastDish = spellIndex >= spellQueue.length - 1;
  $("btn-next-dish").textContent = isLastDish ? "Finish Stage! 🏆" : "Next Dish! ▶";
  $("modal-celebrate").classList.remove("hidden");

  setTimeout(() => {
    sound.speak(`${cheer} You spelled ${currentWordObj.word}! ${currentWordObj.sentence}`, {
      rate: 0.88,
      pitch: 1.18
    });
  }, 320);
}

function completeStageQuest() {
  state.completedStages[activeStage.id] = true;
  if (!state.unlockedAccessories.includes(activeStage.accessoryId)) {
    state.unlockedAccessories.push(activeStage.accessoryId);
    state.equippedAccessory = activeStage.accessoryId;
  }
  checkBadges();
  saveProgress(state);
  updateTopBar(true);
  syncEquippedAccessoriesUI();

  sound.playFanfare();
  launchConfetti(110);

  $("stage-win-icon").textContent = activeStage.badgeIcon;
  $("stage-win-title").textContent = `Yay ${CHILD_NAME}! ${activeStage.title} Done!`;
  $("stage-win-desc").textContent = `You won the ${activeStage.badgeName} ${activeStage.badgeIcon} — your buddies can wear it in My Rewards!`;
  $("modal-stage-complete").classList.remove("hidden");

  sound.speak(`Hooray ${CHILD_NAME}! You finished ${activeStage.title} and won the ${activeStage.badgeName}!`, {
    rate: 0.9,
    pitch: 1.2
  });
}

// ============================================================
// READ & SERVE CAFE (with Pipo Panda & Friends)
// ============================================================
function startReadMode() {
  cafeOrderIdx = Math.floor(Math.random() * CAFE_ORDERS.length);
  loadCafeOrder();
}

function loadCafeOrder() {
  cafeLocked = false;
  currentCafeOrder = CAFE_ORDERS[cafeOrderIdx % CAFE_ORDERS.length];
  const customer = randomFrom(ANIMAL_CHEFS);
  $("read-customer-img").src = customer.image;
  $("read-customer-img").alt = customer.name;
  $("read-score-pill").textContent = `Served: ${state.cafeServed}`;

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

  const ids = shuffle([currentCafeOrder.targetId, ...currentCafeOrder.distractors]);
  const choicesEl = $("read-choices");
  choicesEl.innerHTML = "";
  ids.forEach((id) => {
    const wordObj = COOKING_WORDS.find((w) => w.id === id);
    if (!wordObj) return;
    const plate = document.createElement("button");
    plate.className = "plate-btn";
    plate.innerHTML = `<span class="plate-emoji">${wordObj.emoji}</span><span class="plate-word">${wordObj.word}</span>`;
    plate.addEventListener("click", () => handleServeChoice(wordObj, plate));
    choicesEl.appendChild(plate);
  });

  setTimeout(() => {
    if (currentView === "read") readCurrentOrderAloud();
  }, 260);
}

function readCurrentOrderAloud() {
  if (!currentCafeOrder) return;
  sound.speak(currentCafeOrder.sentence.join(" "), { rate: 0.82, pitch: 1.15 });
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
    if (state.cafeServed >= 3 && !state.unlockedAccessories.includes("reader")) {
      state.unlockedAccessories.push("reader");
    }
    checkBadges();
    saveProgress(state);
    updateTopBar(true);

    $("read-score-pill").textContent = `Served: ${state.cafeServed}`;
    sound.speak(`Yummy ${wordObj.word}! Thank you, Chef ${CHILD_NAME}!`, { rate: 0.9, pitch: 1.2 });

    setTimeout(() => {
      cafeOrderIdx += 1;
      loadCafeOrder();
    }, 1850);
  } else {
    sound.playOops();
    plateEl.classList.remove("wrong");
    void plateEl.offsetWidth;
    plateEl.classList.add("wrong");
    sound.speak(`That is ${wordObj.word}. Let's read the order again!`, { rate: 0.88 });
  }
}

// ============================================================
// MY REWARDS (Interactive Buddies, Dress-Up, Stickers & Badges)
// ============================================================
function renderRewards() {
  const unlockedCount = Object.keys(state.cookedWords).length;
  const totalCount = COOKING_WORDS.length;
  const pct = Math.round((unlockedCount / totalCount) * 100);

  $("cookbook-stars").textContent = state.totalStars;
  $("cookbook-summary").textContent = `${unlockedCount} of ${totalCount} dishes cooked • Tap buddies to giggle!`;
  $("cookbook-progress-bar").style.width = `${pct}%`;

  // 1. Dress-Up Accessory Picker
  const accPicker = $("accessory-picker");
  accPicker.innerHTML = "";
  ACCESSORIES.forEach((acc) => {
    const unlocked = state.unlockedAccessories.includes(acc.id);
    const equipped = state.equippedAccessory === acc.id;
    const btn = document.createElement("button");
    btn.className = `acc-btn ${unlocked ? "" : "locked"} ${equipped ? "equipped" : ""}`;
    btn.innerHTML = `
      <span class="acc-emoji">${unlocked ? acc.icon : "🔒"}</span>
      <span>${unlocked ? (equipped ? "Wearing!" : acc.name) : acc.unlockHint}</span>
    `;
    if (unlocked) {
      btn.addEventListener("click", () => {
        sound.playPop(3);
        state.equippedAccessory = equipped ? null : acc.id;
        saveProgress(state);
        renderRewards();
        syncEquippedAccessoriesUI();
        if (state.equippedAccessory) {
          sound.speak(`So cute! Wearing the ${acc.name}!`, { rate: 0.92, pitch: 1.2 });
        }
      });
    }
    accPicker.appendChild(btn);
  });

  // 2. Interactive Giggling Buddies
  const buddiesEl = $("interactive-buddies-grid");
  buddiesEl.innerHTML = "";
  const eqAcc = getAccessory(state.equippedAccessory);
  ANIMAL_CHEFS.forEach((chef) => {
    const card = document.createElement("button");
    card.className = "buddy-reward-card";
    card.innerHTML = `
      <div class="stage-buddy-wrap">
        <img src="${chef.image}" alt="${chef.name}" class="stage-buddy-img" />
        <span class="buddy-acc-badge ${eqAcc ? "" : "hidden"}">${eqAcc ? eqAcc.icon : ""}</span>
      </div>
      <strong>${chef.name}</strong>
      <span class="tap-tip">Tap to giggle! 🎵</span>
    `;
    card.addEventListener("click", () => {
      sound.playPop(Math.floor(Math.random() * 5));
      card.classList.remove("giggle");
      void card.offsetWidth;
      card.classList.add("giggle");
      sound.speak(chef.giggle, { rate: 0.92, pitch: 1.22 });
    });
    buddiesEl.appendChild(card);
  });

  // 3. Stickers Grid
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

  // 4. Badges Grid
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
// CONFETTI CELEBRATION
// ============================================================
function launchConfetti(count = 75) {
  const canvas = $("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#FF4D8D", "#FFB830", "#2EC492", "#4AA8FF", "#9B72FF", "#FF785A"];
  const pieces = Array.from({ length: count }, () => ({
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
    if (frames < 110) requestAnimationFrame(step);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(step);
}

// ============================================================
// EVENT WIRING & PWA INSTALL
// ============================================================
function switchRewardTab(tab) {
  $("tab-buddies").classList.toggle("active", tab === "buddies");
  $("tab-stickers").classList.toggle("active", tab === "stickers");
  $("tab-badges").classList.toggle("active", tab === "badges");
  $("rewards-buddies-panel").classList.toggle("hidden", tab !== "buddies");
  $("cookbook-stickers-grid").classList.toggle("hidden", tab !== "stickers");
  $("cookbook-badges-grid").classList.toggle("hidden", tab !== "badges");
}

function initEvents() {
  $("btn-home").addEventListener("click", () => {
    sound.playTap();
    showView("home");
  });

  $("btn-top-rewards").addEventListener("click", () => {
    sound.playTap();
    switchRewardTab("buddies");
    showView("cookbook");
  });

  $("btn-sound").addEventListener("click", () => {
    state.muted = !state.muted;
    sound.setMuted(state.muted);
    saveProgress(state);
    updateTopBar();
    if (!state.muted) sound.playTap();
  });

  // 3 Stage Adventure Buttons
  document.querySelectorAll(".btn-start-stage").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.playTap();
      startStage(btn.dataset.level);
    });
  });

  $("btn-play-read").addEventListener("click", () => {
    sound.playTap();
    showView("read");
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

  // Dish Celebration modal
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

  // Stage Complete modal
  $("btn-stage-rewards").addEventListener("click", () => {
    sound.playTap();
    $("modal-stage-complete").classList.add("hidden");
    switchRewardTab("buddies");
    showView("cookbook");
  });

  $("btn-stage-home").addEventListener("click", () => {
    sound.playTap();
    $("modal-stage-complete").classList.add("hidden");
    showView("home");
  });

  // Read & Serve
  $("btn-read-aloud").addEventListener("click", readCurrentOrderAloud);

  // Rewards tabs
  $("tab-buddies").addEventListener("click", () => { sound.playTap(); switchRewardTab("buddies"); });
  $("tab-stickers").addEventListener("click", () => { sound.playTap(); switchRewardTab("stickers"); });
  $("tab-badges").addEventListener("click", () => { sound.playTap(); switchRewardTab("badges"); });

  // Reset Progress modal
  $("btn-open-reset").addEventListener("click", () => {
    sound.playTap();
    $("modal-reset").classList.remove("hidden");
  });
  $("btn-cancel-reset").addEventListener("click", () => {
    $("modal-reset").classList.add("hidden");
  });
  $("btn-confirm-reset").addEventListener("click", () => {
    state = resetProgressStorage();
    sound.setMuted(false);
    $("modal-reset").classList.add("hidden");
    updateTopBar();
    renderRewards();
    renderHome();
  });

  // Install & QR modal
  const openInstallModal = () => {
    sound.playTap();
    $("install-android-box").classList.toggle("hidden", !deferredInstallPrompt);
    $("modal-install").classList.remove("hidden");
  };
  $("btn-install-app").addEventListener("click", openInstallModal);
  $("btn-top-qr").addEventListener("click", openInstallModal);
  $("btn-close-install").addEventListener("click", () => $("modal-install").classList.add("hidden"));
  $("btn-done-install").addEventListener("click", () => $("modal-install").classList.add("hidden"));

  $("btn-trigger-native-install").addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $("modal-install").classList.add("hidden");
    if (outcome === "accepted") $("install-card").classList.add("hidden");
  });
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  $("install-card").classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

updateTopBar();
initEvents();
renderHome();
