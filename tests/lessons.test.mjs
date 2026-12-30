// lessons.test.mjs
// Checks that no lesson has a mistake in its shape: node tests/lessons.test.mjs
import assert from "node:assert/strict";
import { OPEN, ROUNDS } from "../js/data/interview-rounds.js";
import { COURSES, LESSONS } from "../js/learning.js";

for (const [course, lessons] of Object.entries(LESSONS)) {
  for (const { topic, cards, questions } of lessons) {
    assert(cards.length && questions.length, `${topic}: needs a card and a question`);
    for (const step of questions) {
      const text = step.ask ?? step.fill ?? step.order ?? step.type;
      assert(text && step.why, `${topic}: a question or its reason is missing`);
      assert(step.options || step.lines || step.answer, `${text}: has no answer`);
      const choices = step.options ?? step.lines ?? [];
      assert.equal(new Set(choices).size, choices.length, `${text}: has the same choice twice`);
      if (step.fill) assert((step.code ?? step.line).includes("___"), `${text}: has no gap`);
    }
  }
  console.log(`ok  ${course}: ${lessons.length} mini-lessons, ${lessons.flatMap((lesson) => lesson.questions).length} questions`);
}

// The mock interviews may only use subjects and questions that exist.
for (const { name, subjects, open } of Object.values(ROUNDS)) {
  for (const subject of subjects) assert(subject in COURSES.interview.books, `${name}: there is no subject ${subject}`);
  for (const id of open) assert(OPEN[id]?.points.length > 1 && OPEN[id].example, `${name}: ${id} is not finished`);
}
console.log(`ok  ${Object.keys(ROUNDS).length} mock interviews, ${Object.keys(OPEN).length} questions to answer in your own words`);
