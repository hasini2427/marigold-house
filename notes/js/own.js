// own.js
// The notes you write yourself: { chapter id: text }. They stay in this browser.

const KEY = "marigold-notes";

export const own = {};

try {
  Object.assign(own, JSON.parse(localStorage.getItem(KEY)));
} catch {
  // Saving is blocked or the save is broken: start empty.
}

// Returns false when the browser could not save.
export function write(id, text) {
  if (text.trim()) own[id] = text;
  else delete own[id];
  try {
    localStorage.setItem(KEY, JSON.stringify(own));
    return true;
  } catch {
    return false;
  }
}
