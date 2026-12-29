// colours.js
// Colour sets for the furniture. a = main, b = darker, c = lighter, m = wood or metal.

const set = (a, b, c, m = "#b9783f") => ({ a, b, c, m });

export const COLOURS = {
  honey: set("#f4b63f", "#cf8a1d", "#ffdc8c"),
  sky: set("#5fb0dc", "#3580ae", "#a9dcf4", "#d9a35f"),
  rose: set("#ee8098", "#c4516e", "#ffc1cc", "#a9683c"),
  mint: set("#63c2a0", "#36906f", "#b1ead4", "#c98d52"),
  lilac: set("#a98be0", "#7758b3", "#d9c9fa", "#d9a35f"),
  coral: set("#f7815c", "#cc5533", "#ffbfa6", "#9c5f38"),
  cream: set("#f8e6c8", "#d8bb8d", "#fff8ea", "#c08a52"),
  navy: set("#456a9e", "#2b4670", "#86a9d6", "#e0b45c"),
  leaf: set("#7dbb4e", "#4f8a2b", "#bfe494", "#b9783f"),
  oak: set("#d69a5b", "#a96d35", "#efc08a", "#8f5a2b"),
  walnut: set("#a5673f", "#74421f", "#cc9064", "#5f3517"),
  white: set("#ffffff", "#d7dbe2", "#ffffff", "#c9a15c"),
  stone: set("#b9bfc9", "#8b93a1", "#dde1e8", "#8b93a1"),
  brick: set("#d2694c", "#a24530", "#eb977d", "#8f5a2b"),
  old: set("#b3a795", "#8b7f6d", "#c9bfae", "#93816a"),
};
