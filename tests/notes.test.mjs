// notes.test.mjs
// Checks that every lesson and every coding step has its notes: node tests/notes.test.mjs
import assert from "node:assert/strict";
import { STEPS } from "../internship/js/data/steps.js";
import { LESSONS, noteId } from "../js/learning.js";

globalThis.document = { createElement: () => ({ set innerHTML(html) { this.content = { textContent: html.replace(/<[^>]*>/g, "") }; } }) };
globalThis.window = globalThis;
const { booksOf, CHAPTERS, SUBJECTS } = await import("../notes/js/chapters.js");
const { chapterHTML } = await import("../notes/js/draw.js");
const { search } = await import("../notes/js/search.js");

assert.equal(new Set(CHAPTERS.map(({ id }) => id)).size, CHAPTERS.length, "two chapters have the same address");
for (const [course, lessons] of Object.entries(LESSONS)) {
  for (const mini of lessons) {
    const chapter = CHAPTERS.find(({ id }) => id === noteId(course, mini.subject, mini.topic));
    assert(chapter?.minis.includes(mini), `${mini.topic}: has no notes`);
  }
}
assert.equal(CHAPTERS.filter(({ step }) => step).length, STEPS.length);
// Some lessons are about undefined, so those may use the word.
for (const chapter of CHAPTERS) {
  const html = chapterHTML(chapter);
  assert(!html.includes("[object") && (!html.includes("undefined") || JSON.stringify(chapter).includes("undefined")), `${chapter.topic}: something is missing in its notes`);
}
console.log(`ok  ${CHAPTERS.length} chapters in ${Object.keys(SUBJECTS).flatMap(booksOf).length} books`);

const first = (words) => search(words)[0]?.chapter.topic;
assert.equal(first("saying hello"), "Saying hello");
assert(search("schoen").some(({ found }) => found.includes("schön")));
assert(search("recursion").length);
assert.equal(search("zzzz").length, 0);
console.log("ok  search");
