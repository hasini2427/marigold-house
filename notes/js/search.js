// search.js
// Finds chapters by any word in them, in English or German.

import { CHAPTERS } from "./chapters.js";
import { own } from "./own.js";

const box = document.createElement("template");
const textOf = (html) => {
  box.innerHTML = html;
  return box.content.textContent;
};

// Capitals don't matter, and schon, schoen and schön all find schön.
const letters = { ä: "a", ö: "o", ü: "u", ß: "ss" };
const plain = (text) => text.toLowerCase().replace(/[äöüß]/g, (letter) => letters[letter]);
const spellings = (text) => [...new Set([plain(text), plain(text).replace(/([aou])e/g, "$1")])];

// Everything that is written in a chapter, in short pieces.
const piecesOf = ({ minis = [], open = [], step }) => [
  ...minis.flatMap(({ cards, questions }) => [
    ...cards.flatMap((card) => [...card.teach.map(textOf), ...(card.words ?? []).map(([german, english]) => `${german} = ${english}`), card.code ?? ""]),
    ...questions.map((question) => `${question.ask ?? question.fill ?? question.order ?? question.type} ${question.why}`),
  ]),
  ...open.flatMap(({ ask, points, example }) => [ask, ...points, example]),
  ...(step ? [step.idea, textOf(step.lesson), ...step.problems.map(({ name, text }) => `${name}: ${text}`)] : []),
].filter(Boolean);

const index = CHAPTERS.map((chapter) => ({
  chapter,
  title: plain(`${chapter.topic} ${chapter.book}`),
  pieces: piecesOf(chapter).map((text) => ({ text, plain: plain(text) })),
}));

// Returns [{ chapter, found }]. "found" is the piece of text with the word in it.
// Chapters with the word in their name come first.
export function search(words) {
  const wanted = spellings(words.trim());
  const has = (text) => wanted.some((word) => text.includes(word));
  return index.map(({ chapter, title, pieces }) => {
    const mine = own[chapter.id];
    const found = pieces.find((piece) => has(piece.plain))?.text ?? (mine && has(plain(mine)) ? `You wrote: ${mine}` : "");
    return { chapter, found, first: has(title) };
  }).filter(({ found, first }) => found || first).sort((a, b) => b.first - a.first);
}
