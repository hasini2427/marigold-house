// chapters.js
// Turns the lessons of the game and the steps of the internship page into
// chapters of notes. Nothing is written twice: a new lesson gets its notes by itself.
//
// A chapter: { id, subject, book, topic, learned } and one of these
//   minis     mini-lessons of the game, each with cards and questions
//   open      interview questions to answer in your own words
//   step      a step of the coding problems

import { STEPS } from "../../internship/js/data/steps.js";
import { OPEN } from "../../js/data/interview-rounds.js";
import { COURSES, LESSONS, noteId } from "../../js/learning.js";
import { state } from "../../js/state.js";

export const SUBJECTS = {
  ...Object.fromEntries(Object.entries(COURSES).map(([id, { name, detail }]) => [id, { name, detail }])),
  problems: { name: "Coding problems", detail: "The ten ideas behind the problems on the internship page" },
};

export const CHAPTERS = [];

for (const [subject, minis] of Object.entries(LESSONS)) {
  minis.forEach((mini, i) => {
    const id = noteId(subject, mini.subject, mini.topic);
    let chapter = CHAPTERS.find((other) => other.id === id);
    if (!chapter) CHAPTERS.push(chapter = { id, subject, book: mini.subject, topic: mini.topic, minis: [] });
    chapter.minis.push(mini);
    chapter.learned = i < state.learned[subject];     // true when its last mini-lesson is finished
  });
  if (subject === "interview") {
    CHAPTERS.push({ id: noteId(subject, "", "In your own words"), subject, book: "HR", topic: "In your own words", open: Object.values(OPEN) });
  }
}

for (const step of STEPS) {
  CHAPTERS.push({ id: noteId("problems", "", step.id), subject: "problems", book: "Coding problems", topic: step.name, step });
}

export const booksOf = (subject) => [...new Set(CHAPTERS.filter((chapter) => chapter.subject === subject).map(({ book }) => book))];
export const chaptersOf = (subject, book) => CHAPTERS.filter((chapter) => chapter.subject === subject && (!book || chapter.book === book));
