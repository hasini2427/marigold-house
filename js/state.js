// state.js
// Everything that is saved in the browser.

const KEY = "marigold-house";

const fresh = () => ({
  started: false,
  level: 1,                            // the next match-3 level
  stars: 0,                            // stars that are not spent yet
  course: "code",                      // what the player is learning now
  learned: { code: 0, interview: 0, trading: 0, german: 0 },    // how many mini-lessons are finished
  rooms: {},                           // { living: { sofa: 1 } }: the chosen styles
  interviews: {},                      // { hr: 80 }: the best score of each mock interview
  sound: true,
  music: true,
});

export const state = fresh();

try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  // An older save may not know every course, so those start at 0.
  Object.assign(state, saved, { learned: { ...state.learned, ...saved?.learned } });
} catch {
  // Saving is blocked or the save is broken: start fresh.
}

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // The game still works, it just can't remember.
  }
}

export function restart() {
  const { sound, music } = state;
  Object.assign(state, fresh(), { sound, music });
  save();
}
