// main.js
// Shows the page that the address asks for:
// #home, #mine, #subject/german, #book/german/German A1, #topic/ID

import { kaiSays } from "../../internship/js/parts/ui.js";
import { escapeHTML } from "../../js/parts/panel.js";
import { listenForWords } from "../../js/parts/speak.js";
import { booksOf, CHAPTERS, chaptersOf, SUBJECTS } from "./chapters.js";
import { chapterHTML } from "./draw.js";
import { own, write } from "./own.js";
import { search } from "./search.js";

const page = document.querySelector("#page");
const MOST = 40;       // results on one page

const bookLink = (subject, book) => `#book/${subject}/${encodeURIComponent(book)}`;
const ownText = (id) => (own[id] ? `<div class="own-text"><b>My notes</b><p>${escapeHTML(own[id])}</p></div>` : "");
const list = (items) => `<ul class="topics">${items.map(({ chapter, found }) => `
  <li><a href="#topic/${chapter.id}"><b>${chapter.topic}</b>${found ? `<span>${escapeHTML(found.length > 150 ? `${found.slice(0, 150)} …` : found)}</span>` : ""}
    <i>${[found !== undefined && chapter.book, chapter.learned && "Learned", found === undefined && own[chapter.id] && "My notes"].filter(Boolean).join(" · ")}</i></a></li>`).join("")}</ul>`;

function home() {
  page.innerHTML = `
    <h1>Notes</h1>
    ${kaiSays("Everything I teach is written down here. You don't have to win a level first.")}
    <label class="search">Search all notes <input type="search" id="search" placeholder="Try “recursion” or “please”" autocomplete="off"></label>
    <p class="count" role="status"></p>
    <div id="found"></div>
    <div class="cards">${Object.entries(SUBJECTS).map(([id, { name, detail }]) => `
      <a class="card" href="#subject/${id}"><strong>${name}</strong><span>${detail}</span><i>${chaptersOf(id).length} topics</i></a>`).join("")}</div>`;
  const input = page.querySelector("#search");
  input.addEventListener("input", () => {
    const words = input.value.trim();
    const results = words.length > 1 ? search(words) : [];
    page.querySelector(".cards").hidden = words.length > 1;
    page.querySelector(".count").textContent = words.length < 2 ? "" : !results.length ? `Nothing found for “${words}”. Try a shorter word.`
      : results.length > MOST ? `${results.length} topics. These are the first ${MOST}.` : `${results.length} ${results.length === 1 ? "topic" : "topics"}`;
    page.querySelector("#found").innerHTML = results.length ? list(results.slice(0, MOST)) : "";
  });
}

function mine() {
  const chapters = CHAPTERS.filter(({ id }) => own[id]);
  page.innerHTML = `
    <h1>My notes</h1>
    ${chapters.length ? `<button class="big-button is-blue" data-print>Save as PDF</button>${chapters.map((chapter) => `
      <section class="lesson"><h2><a href="#topic/${chapter.id}">${chapter.topic}</a></h2><p class="small">${chapter.book}</p><p class="own">${escapeHTML(own[chapter.id])}</p></section>`).join("")}`
      : '<p class="empty">You have not written anything yet. Open a topic, and write in the box at the end.</p><a class="big-button" href="#home">Choose a topic</a>'}
    <p class="small">What you write stays in this browser. Save a PDF if you want to keep a copy.</p>`;
}

function subject(id) {
  if (!SUBJECTS[id]) return home();
  page.innerHTML = `
    <p class="crumb"><a href="#home">‹ All notes</a></p>
    <h1>${SUBJECTS[id].name}</h1>
    ${id === "trading" ? "<p>For learning only. This is not financial advice.</p>" : ""}
    ${booksOf(id).map((book) => `
      <section><div class="book-head"><h2>${book}</h2><a class="notes-link" href="${bookLink(id, book)}">Read or save it all</a></div>
        ${list(chaptersOf(id, book).map((chapter) => ({ chapter })))}</section>`).join("")}`;
}

// All chapters of one book under each other, ready to print.
function book(id, name) {
  const chapters = chaptersOf(id, name);
  if (!name || !chapters.length) return home();
  page.innerHTML = `
    <p class="crumb"><a href="#subject/${id}">‹ ${SUBJECTS[id].name}</a></p>
    <h1>${name}</h1>
    <button class="big-button is-blue" data-print>Save as PDF</button>
    ${chapters.map((chapter) => `<article><h2>${chapter.topic}</h2>${chapterHTML(chapter, true)}${ownText(chapter.id)}</article>`).join("")}`;
}

function topic(id) {
  const place = CHAPTERS.findIndex((chapter) => chapter.id === id);
  const chapter = CHAPTERS[place];
  if (!chapter) return home();
  const near = (step) => (CHAPTERS[place + step]?.subject === chapter.subject ? CHAPTERS[place + step] : null);
  const [before, after] = [near(-1), near(1)];
  page.innerHTML = `
    <p class="crumb"><a href="#subject/${chapter.subject}">‹ ${SUBJECTS[chapter.subject].name}</a></p>
    <div class="book-head"><h1>${chapter.topic}</h1><button class="big-button is-blue" data-print>Save as PDF</button></div>
    ${chapterHTML(chapter)}
    <section class="mine"><label for="own"><b>My notes</b></label>
      <textarea id="own" rows="6" placeholder="Write it in your own words. That is how it stays in your head.">${escapeHTML(own[id] ?? "")}</textarea>
      <p class="small" id="saved" role="status"></p><div class="own-print">${ownText(id)}</div></section>
    <nav class="near" aria-label="Other topics">
      ${before ? `<a class="notes-link" href="#topic/${before.id}">‹ ${before.topic}</a>` : "<span></span>"}
      ${after ? `<a class="notes-link" href="#topic/${after.id}">${after.topic} ›</a>` : ""}</nav>`;
  page.querySelector("#own").addEventListener("input", (event) => {
    page.querySelector("#saved").textContent = write(id, event.target.value) ? "Saved in this browser." : "This browser does not allow saving, so copy your text before you leave.";
    page.querySelector(".own-print").innerHTML = ownText(id);
  });
}

const SCREENS = { home, mine, subject, book, topic };

function show() {
  const [name, ...details] = location.hash.slice(1).split("/").map(decode);
  const screen = Object.hasOwn(SCREENS, name) ? name : "home";
  SCREENS[screen](...details);
  document.title = `${page.querySelector("h1").textContent} - Marigold House`;
  document.querySelectorAll(".top nav a").forEach((link) => {
    if (link.hash === `#${screen}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  scrollTo(0, 0);
}

function decode(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return "";       // a broken address shows the first page
  }
}

page.addEventListener("click", (event) => event.target.closest("[data-print]") && print());

// Folded answers are opened for the paper and closed again afterwards.
let closed = [];
addEventListener("beforeprint", () => {
  closed = [...page.querySelectorAll("details:not([open])")];
  closed.forEach((box) => (box.open = true));
});
addEventListener("afterprint", () => closed.forEach((box) => (box.open = false)));

addEventListener("hashchange", () => {
  show();
  page.focus({ preventScroll: true });
});
listenForWords();
show();
