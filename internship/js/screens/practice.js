// practice.js
// The ten steps of the coding path.

import { PROBLEMS, STEPS } from "../data/steps.js";
import { kaiSays, niceDate } from "../parts/ui.js";
import { store } from "../store.js";

export function practiceScreen(page, wanted) {
  const next = PROBLEMS.find(({ id }) => !store.solved[id]);
  const open = wanted ?? next?.step.id ?? STEPS[0].id;
  const again = PROBLEMS.filter(({ id }) => store.peeked[id] && store.solved[id]);

  page.innerHTML = `
    <h1>Practice</h1>
    ${kaiSays("Read the idea, then try the problem for 20 minutes before you open a hint. Being stuck is the part where you learn.")}
    <p><a class="notes-link" href="../notes/#subject/problems">Notes for all ten steps</a></p>
    <a class="test-link" href="#test"><strong>Timed test</strong><span>Two problems in 70 minutes, like the first round at Amazon${store.lastTest ? `. Last time you solved ${store.lastTest.solved} of 2, on ${niceDate(store.lastTest.day)}` : ""}</span></a>
    <div class="steps">${STEPS.map((step, i) => {
      const count = step.problems.filter(({ id }) => store.solved[id]).length;
      return `<details id="step-${step.id}" ${step.id === open ? "open" : ""}><summary><span>${i + 1}</span> <b>${step.name}</b> <i>${count} of ${step.problems.length}</i></summary>
        <p class="idea">${step.idea}</p>
        <div class="lesson">${step.lesson}</div>
        <ul class="problems">${step.problems.map((problem) => `<li><a href="#problem/${problem.id}" class="${store.solved[problem.id] ? "is-solved" : ""}"><b>${problem.name}</b><span>${problem.level}</span><i>${store.solved[problem.id] ? "Solved" : store.code[problem.id] ? "Started" : ""}</i></a></li>`).join("")}</ul></details>`;
    }).join("")}</div>
    ${again.length ? `<h2>Solve these again</h2><p>You looked at the answer for these. Try them once more without help.</p><ul class="problems">${again.map((problem) => `<li><a href="#problem/${problem.id}"><b>${problem.name}</b><span>${problem.step.name}</span><i></i></a></li>`).join("")}</ul>` : ""}
    <p class="small">The problems are written for this page. Each one prepares you for a famous one, which is named when you have solved it, so you can also try that on LeetCode.</p>`;

  if (wanted) page.querySelector(`#step-${CSS.escape(wanted)}`)?.scrollIntoView();
  if (wanted) requestAnimationFrame(() => page.querySelector(`#step-${CSS.escape(wanted)}`)?.scrollIntoView());
}
