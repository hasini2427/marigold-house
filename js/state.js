// state.js
// Everything that is saved in the browser.

const KEY = "marigold-house";

const fresh = () => ({
  started: false,
  level: 1,                            // the next match-3 level
  stars: 0,                            // stars that are not spent yet
  course: "code",                      // what the player is learning now
  learned: { code: 0, trading: 0 },    // how many mini-lessons are finished
  rooms: {},                           // { living: { sofa: 1 } }: the chosen styles
  sound: true,
});

export const state = fresh();

try {
  Object.assign(state, JSON.parse(localStorage.getItem(KEY)));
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
  const { sound } = state;
  Object.assign(state, fresh(), { sound });
  save();
}
