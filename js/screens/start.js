// start.js
// What happens between the house and the board: the goals of the level and
// one mini-lesson.

import { tileArt } from "../art/tiles.js";
import { getLevel } from "../data/levels.js";
import { nextLesson, noteId, teacherLanguage } from "../learning.js";
import { openPanel } from "../parts/panel.js";
import { cardHTML } from "../parts/question.js";
import { teacherSays } from "../parts/teacher.js";
import { sounds } from "../sound.js";
import { state } from "../state.js";

export const goalArt = (key) => tileArt({ box: "box1", dust: "dust1" }[key] ?? key);

const TIPS = {
  1: "Swap two tiles to make a line of 3.",
  2: "Match 4 in a line to make a rocket. Tap it to launch.",
  3: "Match next to a box to break it.",
  4: "Match 4 in a square to make a paper plane.",
  5: "Match on top of the dust to clean it.",
  6: "Match 5 in an L or T shape to make a bomb.",
  7: "Match 5 in a line to make a rainbow ball.",
  10: "Match a tied tile to cut its rope.",
  12: "Metal boxes need two hits.",
};
const MORE_TIPS = ["Swap two power-ups together for a huge blast.", "Matches near the bottom move the most tiles.", "Use a paper plane when one last tile is hard to reach.", "Swap a rainbow ball with any tile to clear that colour."];

export const tipFor = (number) => TIPS[number] ?? MORE_TIPS[number % MORE_TIPS.length];

export function openLevel(show) {
  const level = getLevel(state.level);
  const lesson = nextLesson();
  const cards = lesson?.cards ?? [];
  let index = 0;

  const panel = openPanel({
    title: `Level ${level.number}`,
    className: "start-panel",
    html: '<div class="start"></div>',
    onClose: (answer) => answer === "play" && show("play"),
  });
  const place = panel.querySelector(".start");

  function draw() {
    if (index < cards.length) {
      const name = `<span class="lesson-name"><b>${lesson.subject}</b> ${lesson.topic}</span>`;
      place.innerHTML = `
        ${teacherLanguage() ? teacherSays("talk", name) : `<p>${name}</p>`}
        <div class="lesson">${cardHTML(cards[index])}</div>
        <p><a class="notes-link" href="notes/#topic/${noteId(state.course, lesson.subject, lesson.topic)}" target="_blank">Notes for this topic</a></p>
        <div class="foot"><button class="big-button is-huge">Got it</button></div>`;
      place.querySelector(".big-button").addEventListener("click", () => {
        sounds.tap();
        index += 1;
        draw();
      });
    } else {
      place.innerHTML = `
        <h3>Your goal</h3>
        <ul class="goals">${Object.entries(level.goals).map(([key, count]) => `<li>${goalArt(key)}<b>${count}</b></li>`).join("")}</ul>
        <p class="tip">${tipFor(level.number)}</p>
        <div class="foot"><button class="big-button is-huge" data-close="play">Play</button></div>`;
    }
    place.querySelector(".big-button").focus({ preventScroll: true });
    panel.querySelector(".panel-body").scrollTop = 0;
  }
  draw();
}
