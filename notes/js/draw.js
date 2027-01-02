// draw.js
// Draws one chapter of notes.

import { store } from "../../internship/js/store.js";
import { escapeHTML } from "../../js/parts/panel.js";
import { cardHTML, questionHTML } from "../../js/parts/question.js";

function answerHTML(step) {
  if (step.lines) {
    return step.sentence ? `<p class="line" lang="de">${escapeHTML(step.lines.join(" "))}</p>` : `<pre class="code">${escapeHTML(step.lines.join("\n"))}</pre>`;
  }
  const answer = escapeHTML(step.options?.[0] ?? step.answer);
  return `<p>${step.code || answer.includes("&lt;") ? `<code>${answer}</code>` : `<b>${answer}</b>`}</p>`;
}

// The questions of the game. Say the answer first, then tap to check it.
const quizHTML = (questions, open) => `
  <div class="quiz"><h3>Test yourself</h3>${questions.map((step) => `
    <div class="ask">${questionHTML(step)}
      <details ${open ? "open" : ""}><summary>Answer</summary>${answerHTML(step)}<p>${escapeHTML(step.why)}</p></details></div>`).join("")}</div>`;

const openHTML = ({ ask, points, example }) => `
  <section class="lesson"><h3>${escapeHTML(ask)}</h3>
    <p>A good answer has:</p><ul class="dots">${points.map((point) => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
    <p><b>One way to say it:</b> ${escapeHTML(example)}</p></section>`;

// The answer of a problem is only shown when you have solved it.
const problemHTML = (problem) => `
  <section class="lesson"><h3>${escapeHTML(problem.name)}</h3><p>${escapeHTML(problem.text)}</p>
    ${store.solved[problem.id]
      ? `<pre class="code">${escapeHTML(problem.solution)}</pre><p>${escapeHTML(problem.why)} Speed: <b>${escapeHTML(problem.speed)}</b></p>`
      : `<p><a class="notes-link" href="../internship/#problem/${problem.id}">Solve it, and the answer appears here</a></p>`}</section>`;

// "open" shows the answers of the questions straight away.
export function chapterHTML({ minis, open: questions, step }, open = false) {
  if (questions) return questions.map(openHTML).join("");
  if (step) return `<p>${step.idea}</p><section class="lesson">${step.lesson}</section>${step.problems.map(problemHTML).join("")}`;
  return minis.map(({ cards, questions }) => `
    <section class="part"><div class="lesson">${cards.map(cardHTML).join("")}</div>${quizHTML(questions, open)}</section>`).join("");
}
