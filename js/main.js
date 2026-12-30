// main.js
// Starts the game and switches between the screens.

import { addTileShapes } from "./art/tiles.js";
import { listenForWords } from "./parts/speak.js";
import { houseScreen } from "./screens/house.js";
import { interviewScreen } from "./screens/interview.js";
import { playScreen } from "./screens/play.js";
import { titleScreen } from "./screens/title.js";

const app = document.querySelector("#app");
const screens = { title: titleScreen, house: houseScreen, interview: interviewScreen, play: playScreen };
let leave;

// Each screen may return a function that tidies up when it is left.
function show(name, details = {}) {
  leave?.();
  app.className = `screen-${name}`;
  leave = screens[name](app, show, details);
}

addTileShapes();
listenForWords();
show("title");
