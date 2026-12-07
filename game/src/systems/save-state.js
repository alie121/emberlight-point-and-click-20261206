// Save state: the finished flag in localStorage, so a returning player sees
// that the lamp was lit. Nothing else is saved; the island is short enough
// to replay in one sitting.

import { SAVE_KEY } from '../config.js';

/** Read the saved finish state, or null when there is none. */
export function loadSave() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.finished === true) return parsed;
    return null;
  } catch {
    return null;
  }
}

/** Remember that this browser finished the game. */
export function saveFinished() {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify({ finished: true, at: Date.now() }));
  } catch {
    // Storage may be unavailable; the game plays on regardless.
  }
}
