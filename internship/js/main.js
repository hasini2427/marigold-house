// main.js
// Shows the page that the address asks for: #today, #practice, #problem/pair ...

import { applyScreen } from "./screens/apply.js";
import { practiceScreen } from "./screens/practice.js";
import { problemScreen } from "./screens/problem.js";
import { resumeScreen } from "./screens/resume.js";
import { testScreen } from "./screens/test.js";
import { todayScreen } from "./screens/today.js";

const SCREENS = { today: todayScreen, practice: practiceScreen, problem: problemScreen, test: testScreen, apply: applyScreen, resume: resumeScreen };
// These two belong to the Practice tab.
const TAB = { problem: "practice", test: "practice" };

const page = document.querySelector("#page");
let leave;      // what the last screen wants to do before it goes

function show() {
  const [name, detail] = location.hash.slice(1).split("/");
  const screen = SCREENS[name] ? name : "today";
  leave?.();
  page.className = `is-${screen}`;
  leave = SCREENS[screen](page, detail);
  document.querySelectorAll(".top nav a").forEach((link) => {
    if (link.hash === `#${TAB[screen] ?? screen}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  scrollTo(0, 0);
}

addEventListener("hashchange", () => {
  show();
  page.focus({ preventScroll: true });
});
show();
