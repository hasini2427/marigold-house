// today.js
// What to do today, the eight-week plan and the two roads.

import { PLAN } from "../data/plan.js";
import { PLACES } from "../data/places.js";
import { PROBLEMS, STEPS } from "../data/steps.js";
import { kaiSays, link, niceDate } from "../parts/ui.js";
import { daysBetween, save, store, today } from "../store.js";

const WEEKLY = 5;      // applications a week

// The week of the plan that you are in now, counted from 0.
const weekNow = () => Math.min(Math.max(Math.floor(daysBetween(store.started, today()) / 7), 0), PLAN.length - 1);
const sentThisWeek = () => store.jobs.filter((job) => job.sent && daysBetween(job.sent, today()) < 7).length;

// A practice job is finished when all problems of its step are solved.
const isDone = (job) => (job.step ? STEPS.find((step) => step.id === job.step).problems.every((problem) => store.solved[problem.id]) : Boolean(store.done[job.id]));

function nextDate() {
  const [next] = PLACES.filter((place) => place.to && place.to >= today()).sort((a, b) => a.to.localeCompare(b.to));
  if (!next) return "";
  const open = next.from <= today();
  return `<p class="date-note"><b>${next.name}</b> ${next.sure ? "" : "should be "}${open ? `open until ${niceDate(next.to)}` : `open from ${niceDate(next.from)}`}. <a href="#apply">See all dates</a></p>`;
}

export function todayScreen(page) {
  const week = weekNow();
  const problem = PROBLEMS.find(({ id }) => !store.solved[id]);
  const sent = sentThisWeek();
  const solved = Object.keys(store.solved).length;
  const solvedToday = Object.values(store.solved).includes(today());

  const line = solvedToday ? "You solved one today. That's how people get good: one a day."
    : solved ? "Good to see you again. One problem, then one application."
      : "I'm Kai. Let's get you a paid internship. Small steps, every day, and I'll be here.";

  page.innerHTML = `
    <h1>Your internship plan</h1>
    ${kaiSays(line, solvedToday ? "joy" : "talk")}
    <section class="cards" aria-label="Today">
      <a class="card" href="${problem ? `#problem/${problem.id}` : "#test"}"><small>Solve one problem</small><strong>${problem ? problem.name : "Do a timed test"}</strong><span>${problem ? `${problem.step.name}, ${problem.level.toLowerCase()}` : "You solved them all"}</span><i>${solved} of ${PROBLEMS.length} solved</i></a>
      <a class="card" href="#apply"><small>Send applications</small><strong>${Math.min(sent, WEEKLY)} of ${WEEKLY} this week</strong><span>${sent >= WEEKLY ? "Done for this week" : "One good one a day is enough"}</span><i>${store.jobs.length} on your list</i></a>
      <a class="card" href="../"><small>Learn the theory</small><strong>Play one level</strong><span>Choose Interviews in the game</span><i>Mock interviews are there too</i></a>
    </section>
    ${nextDate()}

    <h2>Eight weeks, about 90 minutes a day</h2>
    <div class="weeks">${PLAN.map((part, i) => {
      const count = part.jobs.filter(isDone).length;
      return `<details ${i === week ? "open" : ""} class="${i === week ? "is-now" : ""}"><summary><span>Week ${i + 1}</span> <b>${part.name}</b> <i>${i === week ? "now, " : ""}${count} of ${part.jobs.length}</i></summary>
        <ul>${part.jobs.map((job) => {
          const to = job.step ? `#practice/${job.step}` : job.link;
          return `<li><label><input type="checkbox" data-job="${job.id}" ${isDone(job) ? "checked" : ""} ${job.step ? "disabled" : ""}><span>${job.text}</span></label>
            ${to ? (/^https/.test(to) ? link(to, "Open") : `<a href="${to}">Open</a>`) : ""}</li>`;
        }).join("")}</ul></details>`;
    }).join("")}</div>

    <h2>Why there are two roads</h2>
    <div class="roads">
      <section><h3>Now: a small company</h3><p>Small companies hire 2nd-years all year. They look at what you have built, and yours are already online. This is how you can get paid soon.</p></section>
      <section><h3>Next: big tech</h3><p>Google, Microsoft and Amazon choose interns almost a year early, mostly from the 3rd year, with coding tests. Nobody gets ready for those in a few weeks. If you start now, you will be ready when they open from June.</p></section>
    </div>
    <p class="small">No plan can promise you a job. This one makes sure that you apply often and can show what you know.</p>`;

  page.querySelectorAll("[data-job]").forEach((box) => box.addEventListener("change", () => {
    store.done[box.dataset.job] = box.checked;
    save();
    const part = PLAN.find((item) => item.jobs.some((job) => job.id === box.dataset.job));
    box.closest("details").querySelector("i").textContent = `${PLAN.indexOf(part) === week ? "now, " : ""}${part.jobs.filter(isDone).length} of ${part.jobs.length}`;
  }));
}
