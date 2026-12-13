// ============================================================
// Local Offline Storage for Mikhayla's Progress & Rewards
// ============================================================

const STORAGE_KEY = "mikhayla_kitchen_v1";

const DEFAULT_STATE = {
  selectedChef: "bunny",
  currentLevel: "medium",
  totalStars: 0,
  cookedWords: {}, // { [wordId]: { stars: 3, count: 1 } }
  unlockedBadges: [], // array of badge ids
  cafeServed: 0,
  muted: false
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      cookedWords: parsed.cookedWords || {},
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : []
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
