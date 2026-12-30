// teacher.js
// The two teachers: Lukas for German, Kai for coding and interviews.
// COURSES in learning.js says who teaches what. Trading has no teacher.
// Moods: "talk", "joy" (after a right answer), "kind" (after a wrong one).

import { kaiSVG } from "../art/kai.js";
import { lukasSVG } from "../art/lukas.js";
import { teacherName } from "../learning.js";

const TEACHERS = {
  // Lukas adds the meaning in brackets.
  lukas: {
    draw: lukasSVG,
    talk: ["Los geht's! (Let's go!)", "Schön, dass du da bist! (Nice that you're here!)", "Bist du bereit? (Are you ready?)", "Hör gut zu! (Listen closely!)", "Das schaffst du! (You can do it!)"],
    joy: ["Super!", "Sehr gut! (Very good!)", "Genau! (Exactly!)", "Perfekt!", "Toll gemacht! (Well done!)"],
    kind: ["Fast! (Almost!)", "Kein Problem! (No problem!)", "Nicht schlimm! (No harm done!)"],
  },
  kai: {
    draw: kaiSVG,
    talk: ["Hey. Ready when you are.", "This one is worth knowing.", "Take your time with this.", "Good to see you again.", "Let's look at this together."],
    joy: ["Exactly right.", "Nice. I'd hire you.", "Clean answer.", "You make it look easy.", "That's the one."],
    kind: ["Close. Look at this.", "Good try. Now you'll remember it.", "That one catches many people."],
  },
};

export const teacherSVG = (mood, who = teacherName()) => TEACHERS[who].draw(mood);

export function teacherLine(mood, who = teacherName()) {
  const lines = TEACHERS[who][mood];
  return lines[Math.floor(Math.random() * lines.length)];
}

// The teacher with a speech bubble. "extra" is shown above the words.
export const teacherSays = (mood, extra = "") => `<div class="teacher-row">${teacherSVG(mood)}<p class="bubble">${extra}${teacherLine(mood)}</p></div>`;
