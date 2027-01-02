// interview.js
// The mock interview. Kai asks six quick questions, then two that you answer
// in your own words. At the end he says what to practise.

import { kaiSVG } from "../art/kai.js";
import { tileArt } from "../art/tiles.js";
import { OPEN, ROUNDS } from "../data/interview-rounds.js";
import { LESSONS, noteId, shuffle } from "../learning.js";
import { askPanel, escapeHTML } from "../parts/panel.js";
import { showQuestion } from "../parts/question.js";
import { speakEnglish } from "../parts/speak.js";
import { teacherLine } from "../parts/teacher.js";
import { sounds } from "../sound.js";
import { save, state } from "../state.js";

const QUICK = 6;
const OWN_WORDS = 2;
const OWN_WORDS_NOTE = noteId("interview", "", "In your own words");
const PASS = 70;      // per cent

// A list of questions, each with the topic to practise if it goes wrong.
function pickQuestions({ subjects, open }) {
  const quick = LESSONS.interview.filter((lesson) => subjects.includes(lesson.subject))
    .flatMap((lesson) => lesson.questions.map((step) => ({ step, topic: `${lesson.subject}: ${lesson.topic}`, note: noteId("interview", lesson.subject, lesson.topic) })));
  // Coding examples need their own card, so they are left for the lessons.
  const alone = quick.filter(({ step }) => !/\b(example|that query|fact\(|next\(\)|kwargs|this answer)/.test(step.ask ?? step.type ?? ""));
  return [...shuffle(alone).slice(0, QUICK), ...shuffle(open).slice(0, OWN_WORDS).map((id) => ({ own: OPEN[id], topic: OPEN[id].ask, note: OWN_WORDS_NOTE }))];
}

export function interviewScreen(app, show) {
  app.innerHTML = `
    <div class="office"><i></i><i></i></div>
    <header class="bar"><button class="chip" id="leave"><b>‹</b> House</button><span class="bar-gap"></span><span class="chip" id="count" hidden></span></header>
    <main class="interview">
      <div class="kai-box">${kaiSVG("talk")}</div>
      <section class="talk"><p class="bubble" id="says" role="status"></p><div class="answer"></div></section>
    </main>`;
  const place = app.querySelector(".answer");
  const count = app.querySelector("#count");

  function say(text, mood = "talk") {
    app.querySelector("#says").textContent = text;
    app.querySelector(".kai-box").innerHTML = kaiSVG(mood);
  }

  function chooseRound() {
    count.hidden = true;
    say("I'm Kai. I'll ask what companies ask, and I'll be nicer about it. Which interview are you getting ready for?");
    place.innerHTML = `<div class="rounds">${Object.entries(ROUNDS).map(([id, round]) => `
      <button class="course" data-round="${id}"><strong>${round.name}</strong><span>${round.detail}</span>
        ${id in state.interviews ? `<small>Your best: ${state.interviews[id]}%</small>` : ""}</button>`).join("")}
      <a class="course" href="internship/"><strong>Get a paid internship</strong><span>An eight-week plan, coding problems, a resume and where to apply</span></a></div>`;
    place.querySelectorAll("[data-round]").forEach((button) => button.addEventListener("click", () => {
      sounds.tap();
      ask(button.dataset.round, pickQuestions(ROUNDS[button.dataset.round]), 0, []);
    }));
  }

  // Asks question number "index". "results" holds { score, topic, note } for the ones before it.
  function ask(roundId, questions, index, results) {
    if (index === questions.length) return finish(roundId, results);
    const { step, own, topic, note } = questions[index];
    const next = (score) => ask(roundId, questions, index + 1, [...results, { score, topic, note }]);
    count.hidden = false;
    count.innerHTML = `Question <b>${index + 1}</b> of ${questions.length}`;
    app.querySelector(".talk").scrollTop = 0;

    if (own) return askOwnWords(own, next);
    say(index === 0 ? "Let's start with a few quick ones." : "Next question.");
    showQuestion(place, step, (right) => next(right ? 1 : 0), {
      button: "Next",
      onAnswer: (right) => say(teacherLine(right ? "joy" : "kind", "english"), right ? "joy" : "kind"),
    });
  }

  // The player says or writes an answer, then checks it against Kai's points.
  function askOwnWords(own, next) {
    say(own.ask);
    speakEnglish(own.ask);
    place.innerHTML = `
      <label for="own">Say it out loud, or write it here. Nobody else sees it.</label>
      <textarea id="own" rows="5"></textarea>
      <div class="foot"><button class="big-button is-huge" id="ready">I've answered</button></div>`;
    place.querySelector("#ready").addEventListener("click", () => {
      const written = place.querySelector("#own").value.trim();
      sounds.tap();
      say("Now be honest. Which of these did you say?");
      place.innerHTML = `
        ${written ? `<blockquote>${escapeHTML(written)}</blockquote>` : ""}
        <div class="points">${own.points.map((point) => `<label><input type="checkbox"> <span>${escapeHTML(point)}</span></label>`).join("")}</div>
        <details><summary>One way to say it</summary><p>${escapeHTML(own.example)}</p></details>
        <div class="foot"><button class="big-button is-huge" id="next">Next</button></div>`;
      app.querySelector(".talk").scrollTop = 0;
      place.querySelector("#next").addEventListener("click", () => {
        sounds.tap();
        next(place.querySelectorAll("input:checked").length / own.points.length);
      });
      place.querySelector("input").focus({ preventScroll: true });
    });
    place.querySelector("textarea").focus({ preventScroll: true });
  }

  function finish(roundId, results) {
    const percent = Math.round((results.reduce((sum, { score }) => sum + score, 0) / results.length) * 100);
    const best = state.interviews[roundId] ?? 0;
    const firstPass = percent >= PASS && best < PASS;
    state.interviews[roundId] = Math.max(best, percent);
    if (firstPass) state.stars += 1;
    save();
    const weak = [...new Map(results.filter(({ score }) => score < 0.6).map(({ topic, note }) => [topic, note]))];
    count.hidden = true;
    (percent >= PASS ? sounds.win : sounds.right)();
    say(percent >= PASS ? "That was a strong interview. I'd call you back." : "You're not there yet, and that's what practice is for. Here is what to look at.", percent >= PASS ? "joy" : "kind");
    place.innerHTML = `
      <p class="score"><b>${percent}%</b> ${percent >= PASS ? "Passed" : `You need ${PASS}% to pass`}</p>
      ${firstPass ? `<p class="stars-line">${tileArt("star")} A star for your first pass!</p>` : ""}
      ${weak.length ? `<h3>Practise these</h3><p>Tap one to read the notes.</p><ul class="weak">${weak.map(([topic, note]) => `<li><a class="notes-link" href="notes/#topic/${note}" target="_blank">${escapeHTML(topic)}</a></li>`).join("")}</ul>` : "<p>Nothing to repeat this time.</p>"}
      <div class="finish"><button class="big-button is-huge" id="again">Try another</button><button class="big-button is-huge is-blue" id="home">Go home</button></div>`;
    place.querySelector("#again").addEventListener("click", chooseRound);
    place.querySelector("#home").addEventListener("click", () => show("house"));
    place.querySelector("#again").focus({ preventScroll: true });
  }

  app.querySelector("#leave").addEventListener("click", async () => {
    if (count.hidden) return show("house");
    const answer = await askPanel({ title: "Leave the interview?", html: '<p>This interview will not be scored.</p><button class="big-button is-red" data-close="yes">Leave</button>' });
    if (answer === "yes") show("house");
  });
  chooseRound();
  return () => window.speechSynthesis?.cancel();
}
