// ============================================================
// Local Offline Storage for Mikhayla's Adventure Progress
// ============================================================

const STORAGE_KEY = "mikhayla_kitchen_v2";

export function createDefaultState() {
  return {
    totalStars: 0,
    cookedWords: {}, // { [wordId]: { stars: 2, count: 1 } }
    completedStages: { easy: false, medium: false, challenge: false },
    unlockedAccessories: [], // ['berry', 'cupcake', 'crown', 'reader']
    equippedAccessory: null, // accessory id or null
    unlockedBadges: [],
    cafeServed: 0,
    muted: false
  };
}

export function loadProgress() {
  const def = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("mikhayla_kitchen_v1");
    if (!raw) return def;
    const parsed = JSON.parse(raw);
    return {
      ...def,
      ...parsed,
      cookedWords: parsed.cookedWords || {},
      completedStages: { ...def.completedStages, ...(parsed.completedStages || {}) },
      unlockedAccessories: Array.isArray(parsed.unlockedAccessories) ? parsed.unlockedAccessories : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : []
    };
  } catch {
    return def;
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProgressStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("mikhayla_kitchen_v1");
  } catch {}
  return createDefaultState();
}
