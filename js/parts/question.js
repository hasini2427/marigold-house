// question.js
// Draws one lesson card or one question inside a panel.

import { chartSVG } from "./chart.js";
import { shuffle, teacherLanguage } from "../learning.js";
import { sounds } from "../sound.js";
import { escapeHTML } from "./panel.js";
import { teacherSays } from "./teacher.js";

const codeBox = (code) => (code ? `<pre class="code">${escapeHTML(code).replace("___", '<span class="gap">?</span>')}</pre>` : "");
const chartBox = (step) => (step.chart ? `<div class="chart-box">${chartSVG(step.chart, step)}</div>` : "");

const lineBox = (line) => (line ? `<p class="line" lang="de">${escapeHTML(line).replace("___", '<span class="gap">?</span>')}</p>` : "");

const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const wordList = (words) => (words ? `<div class="words">${words.map(([german, english]) => `
  <button class="word" data-say="${escapeHTML(german)}">${SPEAKER}<b lang="de">${escapeHTML(german)}</b> <span>${escapeHTML(english)}</span></button>`).join("")}</div>` : "");

// Makes typed answers easier to compare: ue counts as ü, and capitals don't matter.
const plain = (text) => text.trim().replace(/[;.!?]$/, "").toLowerCase()
  .replace(/[äöüß]/g, (letter) => ({ ä: "ae", ö: "oe", ü: "ue", ß: "ss" })[letter]);

export const cardHTML = (step) => `
  ${step.teach.map((text) => `<p>${text}</p>`).join("")}
  ${codeBox(step.code)}${wordList(step.words)}${chartBox(step)}
  ${step.output ? `<p class="small">It prints:</p><pre class="printed">${escapeHTML(step.output)}</pre>` : ""}
  ${step.shows ? `<p class="small">It looks like this:</p><div class="printed">${step.shows}</div>` : ""}`;

// The question with its code, sentence or chart. Given an answer, the gap is filled in.
export const questionHTML = (step, answer = "?") => `<h3 class="question">${escapeHTML(step.ask ?? step.fill ?? step.order ?? step.type)}</h3>${codeBox(step.code)}${lineBox(step.line)}${chartBox(step)}`
  .replace('<span class="gap">?</span>', () => `<span class="gap">${escapeHTML(answer)}</span>`);

// Shows a question. Calls done(true or false) after the player has answered
// and read why. There is one try: a wrong answer shows the right one.
// The mock interview uses its own "button" text and "onAnswer" instead of the teacher.
export function showQuestion(place, step, done, { button, onAnswer } = {}) {
  const isCode = Boolean(step.code) || step.options?.some((option) => option.includes("<"));
  const glue = step.sentence ? " " : "\n";
  const looksLikeCode = step.lines?.some((line) => /[=<:;(]/.test(line));

  function finish(right, answer) {
    onAnswer?.(right);
    (right ? sounds.right : sounds.wrong)();
    place.querySelectorAll("button, input").forEach((control) => (control.disabled = true));
    const gap = place.querySelector(".gap");
    if (gap) gap.textContent = answer;
    place.insertAdjacentHTML("beforeend", `
      <div class="reply ${right ? "is-good" : "is-bad"}" role="status">
        ${teacherLanguage() && !onAnswer ? teacherSays(right ? "joy" : "kind") : `<strong>${right ? "That's right!" : "Not quite."}</strong>`}
        ${right ? "" : `<p>The answer is ${isCode ? `<code>${escapeHTML(answer)}</code>` : `<b>${escapeHTML(answer)}</b>`}</p>`}
        <p>${escapeHTML(step.why)}</p>
        <button class="big-button">${button ?? (right ? "Get my power-up" : "Keep playing")}</button>
      </div>`);
    const next = place.querySelector(".reply button");
    next.addEventListener("click", () => done(right));
    next.focus();
    next.scrollIntoView({ block: "nearest" });
  }

  const title = questionHTML(step);

  if (step.options) {
    place.innerHTML = `${title}<div class="options ${isCode ? "is-code" : ""}">
      ${shuffle(step.options).map((option) => `<button class="option">${escapeHTML(option)}</button>`).join("")}</div>`;
    place.querySelectorAll(".option").forEach((button) => button.addEventListener("click", () => {
      const right = button.textContent === step.options[0];
      button.classList.add(right ? "is-right" : "is-wrong");
      if (!right) [...place.querySelectorAll(".option")].find((other) => other.textContent === step.options[0]).classList.add("is-right");
      finish(right, step.options[0]);
    }));
    return;
  }

  if (step.type) {
    place.innerHTML = `${title}<form class="type-row">
      <input aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" required>
      <button class="big-button">Check</button></form>`;
    const input = place.querySelector("input");
    place.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      finish([step.answer, ...(step.accept ?? [])].some((answer) => plain(input.value) === plain(answer)), step.answer);
    });
    return;
  }

  // Tap the lines in the right order. Tapping a numbered line takes it out again.
  let chosen = [];
  const pieces = shuffle(step.lines);
  if (pieces.join() === step.lines.join()) pieces.reverse();
  place.innerHTML = `${title}<p class="small">Tap the ${step.sentence ? "words" : "lines"} in order: first, second, and so on.</p>
    <div class="options ${looksLikeCode ? "is-code" : ""} ${step.sentence ? "is-sentence" : ""}">${pieces.map((line, i) => `<button class="option" data-line="${i}"><span class="order-number"></span>${escapeHTML(line)}</button>`).join("")}</div>
    <button class="big-button" id="check" disabled>Check</button>`;
  place.querySelectorAll("[data-line]").forEach((button) => button.addEventListener("click", () => {
    const line = pieces[button.dataset.line];
    chosen = chosen.includes(line) ? chosen.filter((other) => other !== line) : [...chosen, line];
    place.querySelectorAll("[data-line]").forEach((other) => {
      const place = chosen.indexOf(pieces[other.dataset.line]);
      other.classList.toggle("is-picked", place >= 0);
      other.querySelector(".order-number").textContent = place >= 0 ? place + 1 : "";
    });
    place.querySelector("#check").disabled = chosen.length < pieces.length;
  }));
  place.querySelector("#check").addEventListener("click", () => finish(chosen.join() === step.lines.join(), step.lines.join(glue)));
}
