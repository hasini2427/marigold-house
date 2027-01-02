// learning.js
// Cuts the long lessons into mini-lessons: one or two cards and the questions
// that belong to them. One mini-lesson goes with one match-3 level.
//
// The steps of a lesson (js/data/lessons-*.js):
//   teach   a card, with an optional example (code + output or shows) or chart
//   ask     choose the right answer. The first option is right.
//   fill    choose what goes in the gap (___). The first option is right.
//   order   tap the lines in the right order. "lines" is the right order.
//   type    type the answer
// German lessons have a few extras: see js/data/lessons-german-a1.js.

import { GERMAN_A1 } from "./data/lessons-german-a1.js";
import { GERMAN_A2 } from "./data/lessons-german-a2.js";
import { GERMAN_B1 } from "./data/lessons-german-b1.js";
import { GERMAN_B2 } from "./data/lessons-german-b2.js";
import * as INTERVIEW from "./data/interview-tech.js";
import { HTML_LESSONS } from "./data/lessons-html.js";
import { JAVASCRIPT_LESSONS } from "./data/lessons-javascript.js";
import { PYTHON_LESSONS } from "./data/lessons-python.js";
import { TRADING_LESSONS } from "./data/lessons-trading.js";
import { state } from "./state.js";

export const COURSES = {
  code: { name: "Coding", detail: "With Kai: Python, JavaScript, HTML and CSS", teacher: "english", books: { Python: PYTHON_LESSONS, JavaScript: JAVASCRIPT_LESSONS, "HTML and CSS": HTML_LESSONS } },
  interview: { name: "Interviews", detail: "With Kai: the theory questions companies ask, and how to talk about yourself", teacher: "english", books: { OOP: INTERVIEW.OOP, "Data structures": INTERVIEW.STRUCTURES, Databases: INTERVIEW.DATABASES, Languages: INTERVIEW.LANGUAGES, "Operating systems": INTERVIEW.SYSTEMS, Networks: INTERVIEW.NETWORKS, HR: INTERVIEW.HR } },
  trading: { name: "Trading", detail: "Shares, charts and risk. For learning only, not financial advice", books: { Trading: TRADING_LESSONS } },
  german: { name: "German", detail: "With Kai, from your first hallo to longer conversations", teacher: "german", books: { "German A1": GERMAN_A1, "German A2": GERMAN_A2, "German B1": GERMAN_B1, "German B2": GERMAN_B2 } },
};

function cut(subject, lesson) {
  const minis = [];
  for (const step of lesson.steps) {
    const last = minis.at(-1);
    if (!step.teach) last.questions.push(step);
    else if (last && !last.questions.length) last.cards.push(step);
    else minis.push({ subject, topic: lesson.topic, cards: [step], questions: [] });
  }
  return minis;
}

export const LESSONS = Object.fromEntries(Object.entries(COURSES).map(([id, { books }]) => [
  id,
  Object.entries(books).flatMap(([subject, lessons]) => Object.values(lessons).flatMap((lesson) => cut(subject, lesson))),
]));

// The name of a topic in the address of the notes page.
export const noteId = (course, subject, topic) => `${course} ${subject} ${topic}`.toLowerCase().replace(/[^\p{L}\d]+/gu, "-").replace(/^-|-$/g, "");

export const teacherLanguage = () => COURSES[state.course].teacher;

export const nextLesson = () => LESSONS[state.course][state.learned[state.course]];

// Gives questions one by one: first about the new lesson, then older ones.
export function questionMaker() {
  const lessons = LESSONS[state.course];
  const count = state.learned[state.course];
  const fresh = [...(lessons[count]?.questions ?? [])];
  const old = shuffle(lessons.slice(0, count).flatMap((lesson) => lesson.questions));
  const used = [];
  return () => {
    const step = fresh.shift() ?? old.shift() ?? used.shift();
    used.push(step);
    return step;
  };
}

export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
