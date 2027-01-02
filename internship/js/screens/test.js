// test.js
// The timed test: two problems in 70 minutes, without hints.

import { PROBLEMS, STEPS } from "../data/steps.js";
import { kaiSays } from "../parts/ui.js";
import { save, store, today } from "../store.js";

const MINUTES = 70;

const left = () => Math.max(0, store.test.ends - Date.now());
export const testIsRunning = () => Boolean(store.test) && left() > 0;

// Shows the time that is left. Gives back a function that stops the clock.
export function showClock(place, onEnd = () => { location.hash = "#test"; }) {
  const tick = () => {
    if (!store.test) return;
    const seconds = Math.ceil(left() / 1000);
    place.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    if (!seconds) { clearInterval(timer); onEnd(); }
  };
  const timer = setInterval(tick, 500);
  tick();
  return () => clearInterval(timer);
}

const pick = (list) => list[Math.floor(Math.random() * list.length)];

function start() {
  // One from the steps you have begun, one that is harder.
  const known = STEPS.filter((step) => step.problems.some(({ id }) => store.solved[id]));
  const steps = (known.length > 1 ? known : STEPS.slice(0, 3)).map((step) => step.id);
  const choice = PROBLEMS.filter((problem) => steps.includes(problem.step.id));
  const easy = pick(choice.filter((problem) => problem.level === "Easy"));
  const hard = pick(choice.filter((problem) => problem.level === "Medium"));
  // Your old code would give the answer away, so both start empty.
  [easy, hard].forEach(({ id }) => delete store.code[id]);
  store.test = { ids: [easy.id, hard.id], ends: Date.now() + MINUTES * 60000, solved: [] };
  save();
}

function finish() {
  const minutes = Math.round(MINUTES - left() / 60000);
  store.lastTest = { day: today(), solved: store.test.solved.length, minutes };
  store.test = null;
  save();
}

export function testScreen(page) {
  // The time ran out while you were away.
  const ranOut = store.test && !testIsRunning();
  if (ranOut) finish();

  if (!store.test) {
    const last = store.lastTest;
    const words = last && ["Not yet. Go back to the step you know least, then try again next week.", "One solved. That is a real start. Practise the other kind and come back.", "Both solved. That is what the companies want to see."][last.solved];
    page.innerHTML = `
      <h1>Timed test</h1>
      ${kaiSays(ranOut ? `Time is up. You solved ${last.solved} of 2. ${words}` : last ? `Last time you solved ${last.solved} of 2 in ${last.minutes} minutes. ${words}` : "Two problems, 70 minutes, no hints. It is only practice, so breathe.", last?.solved === 2 ? "joy" : "talk")}
      <div class="lesson"><p><b>How to use the time</b></p>
        <p>1. Read both problems first and start with the easier one.<br>2. Work out the example by hand on paper.<br>3. Write a slow answer that works. Make it faster afterwards.<br>4. Test an empty list and a list with one item.</p>
        <p>Your saved code for the two problems is cleared, so that you start fresh. The clock goes on if you close the page.</p></div>
      <button class="big-button is-huge" id="start">Start the clock</button>`;
    page.querySelector("#start").addEventListener("click", () => { start(); testScreen(page); });
    return undefined;
  }

  const problems = store.test.ids.map((id) => PROBLEMS.find((problem) => problem.id === id));
  page.innerHTML = `
    <h1>Timed test</h1>
    <p class="crumb"><span>Time left</span><span class="clock" role="timer"></span></p>
    <ul class="problems">${problems.map((problem) => `<li><a href="#problem/${problem.id}" class="${store.test.solved.includes(problem.id) ? "is-solved" : ""}"><b>${problem.name}</b><span>${problem.level}</span><i>${store.test.solved.includes(problem.id) ? "Solved" : ""}</i></a></li>`).join("")}</ul>
    <button class="big-button is-blue" id="finish">Hand in</button>`;
  page.querySelector("#finish").addEventListener("click", () => { finish(); stop(); testScreen(page); });
  const stop = showClock(page.querySelector(".clock"), () => testScreen(page));
  return stop;
}
