// apply.js
// Where to apply, your list of applications, messages to copy and a check for
// fake internships.

import { CHECKED, MESSAGES, PLACES, SIGNS, SKILLS } from "../data/places.js";
import { escapeHTML, kaiSays, link, niceDate, safeLink } from "../parts/ui.js";
import { daysBetween, save, store, today } from "../store.js";

const STATES = ["Want to apply", "Sent", "Test", "Interview", "Offer", "No"];
const GAME = "https://hasini2427.github.io/marigold-house/";

function whenText({ when, from, to, sure }) {
  if (when) return when;
  const now = today();
  const range = `${niceDate(from)} to ${niceDate(to)}`;
  if (now > to) return "Closed for this year";
  if (!sure) return `Expected from ${niceDate(from)}. Not announced yet`;
  return now >= from ? `Open now, until ${niceDate(to)}` : `${range}, in ${daysBetween(now, from)} days`;
}

const placeCard = (place) => `<li class="place"><h3>${place.name}</h3><p class="when">${whenText(place)}</p>
  <p>${place.text}</p><p class="small"><b>For:</b> ${place.who}<br><b>Pay:</b> ${place.pay}</p>${link(place.url, `Open ${place.site}`)}</li>`;

export function applyScreen(page) {
  const places = (road) => PLACES.filter((place) => place.road === road).map(placeCard).join("");
  page.innerHTML = `
    <h1>Apply</h1>
    ${kaiSays("Five good applications a week. Change two sentences for each company. Most people never do, so they will notice you.")}

    <h2>Your list</h2>
    <form class="add" id="add">
      <label>Company <input name="company" required maxlength="80"></label>
      <label>Link to the job <input name="url" inputmode="url" maxlength="400"></label>
      <button class="big-button">Add</button>
    </form>
    <div id="jobs"></div>

    <h2>Apply now</h2>
    <ul class="places">${places("now")}</ul>
    <h2>Big tech, later this year</h2>
    <ul class="places">${places("big")}</ul>

    <h2>Write a message</h2>
    <div class="writer">
      <div class="fields">
        <label>What for? <select id="kind">${Object.entries(MESSAGES).map(([id, { name }]) => `<option value="${id}">${name}</option>`).join("")}</select></label>
        <label>Company <input id="company" maxlength="80"></label>
        <label>Something you liked about them <input id="detail" maxlength="160" placeholder="how fast your search page is"></label>
      </div>
      <div><label for="message">Your message</label><textarea id="message" rows="13"></textarea><button class="big-button is-blue" id="copy">Copy</button></div>
    </div>

    <h2>Is it real?</h2>
    <p>Tick everything that is true for an offer.</p>
    <div class="signs">${SIGNS.map((sign, i) => `<label><input type="checkbox" data-sign="${i}"><span>${sign.text}</span></label>`).join("")}</div>
    <p class="verdict" role="status"></p>

    <h2>What paid internships ask for</h2>
    <p>On ${niceDate(CHECKED)}, ${SKILLS.paid} of the ${SKILLS.total} work-from-home web internships on Internshala's first page were paid. This is how many of those ${SKILLS.paid} asked for each skill:</p>
    <ul class="bars">${Object.entries(SKILLS.asked).map(([name, count]) => `<li><span>${name}</span><i style="width:${(count / SKILLS.paid) * 100}%"></i><b>${count}</b></li>`).join("")}</ul>
    <p class="small">Dates and pay were checked on ${niceDate(CHECKED)} ${CHECKED.slice(0, 4)}. Companies change them, so always read the official page.</p>`;

  const $ = (selector) => page.querySelector(selector);

  // ---- your list ----

  function drawJobs() {
    $("#jobs").innerHTML = store.jobs.length ? `<ul class="jobs">${store.jobs.map((job, i) => {
      const waited = job.state === "Sent" && job.sent ? daysBetween(job.sent, today()) : 0;
      const url = safeLink(job.url);
      return `<li><div><b>${escapeHTML(job.company)}</b> ${url ? link(url, "Job page") : ""}
          <p class="small">${job.sent ? `Sent on ${niceDate(job.sent)}` : "Not sent yet"}${waited >= 7 ? ". <strong>Time to follow up</strong>" : ""}</p></div>
        <select data-state="${i}" aria-label="Where you are with ${escapeHTML(job.company)}">${STATES.map((state) => `<option ${state === job.state ? "selected" : ""}>${state}</option>`).join("")}</select>
        <button class="remove" data-remove="${i}" aria-label="Remove ${escapeHTML(job.company)}">×</button></li>`;
    }).join("")}</ul>` : '<p class="empty">Nothing here yet. Add the first company that you like.</p>';
  }
  $("#add").addEventListener("submit", (event) => {
    event.preventDefault();
    const { company, url } = event.target.elements;
    if (!company.value.trim()) return;
    store.jobs.unshift({ company: company.value.trim(), url: url.value.trim(), state: STATES[0], sent: null });
    save();
    $("#company").value = company.value.trim();
    event.target.reset();
    drawJobs();
    write();
    company.focus();
  });
  $("#jobs").addEventListener("change", ({ target }) => {
    const job = store.jobs[target.dataset.state];
    job.state = target.value;
    if (job.state === STATES[0]) job.sent = null;
    else job.sent ??= today();
    save();
    drawJobs();
    $(`[data-state="${target.dataset.state}"]`).focus();
  });
  $("#jobs").addEventListener("click", ({ target }) => {
    if (!target.dataset.remove) return;
    // The first click asks, the second one does it.
    if (target.textContent === "×") { target.textContent = "Remove?"; return; }
    store.jobs.splice(target.dataset.remove, 1);
    save();
    drawJobs();
  });

  // ---- the message ----

  function write() {
    const words = { company: $("#company").value.trim() || "[company]", detail: $("#detail").value.trim() || "[something you liked]", name: store.resume.name?.trim() || "[your name]", link: GAME };
    $("#message").value = MESSAGES[$("#kind").value].text.replace(/\{(\w+)\}/g, (_, key) => words[key]);
  }
  ["#kind", "#company", "#detail"].forEach((field) => $(field).addEventListener("input", write));
  $("#copy").addEventListener("click", async ({ target }) => {
    const box = $("#message");
    try {
      await navigator.clipboard.writeText(box.value);
    } catch {
      box.select();
      document.execCommand("copy");
    }
    target.textContent = /\[.+\]/.test(box.value) ? "Copied. Fill in the [gaps]!" : "Copied";
    setTimeout(() => { target.textContent = "Copy"; }, 2500);
  });

  // ---- is it real? ----

  function judge() {
    const found = [...page.querySelectorAll("[data-sign]:checked")].map((box) => SIGNS[box.dataset.sign]);
    const verdict = $(".verdict");
    const bad = found.some((sign) => sign.stop) || found.length > 2;
    verdict.className = `verdict ${bad ? "is-bad" : found.length ? "is-careful" : ""}`;
    verdict.textContent = bad ? "Stop. This looks like a scam. A real company pays you, you never pay them. Don't send money or documents."
      : found.length ? "Be careful. Look up the company and its people, and ask for a written offer with the pay before you start."
        : "No warning signs ticked. Still ask for a written offer with the pay and the dates.";
  }
  page.querySelectorAll("[data-sign]").forEach((box) => box.addEventListener("change", judge));

  drawJobs();
  write();
  judge();
}
