// teacher.js
// Lukas, who teaches the German lessons.
// Moods: "talk" (friendly), "joy" (a wink after a right answer), "kind" (after a wrong one).

const EYES = {
  open: `<path d="M89 115q12-13 25 0-12 9-25 0zM127 115q13-13 25 0-13 9-25 0z" fill="#fff"/>
    <g class="cat-eyes"><circle cx="102" cy="113.5" r="6" fill="#3f8f8a"/><circle cx="139" cy="113.5" r="6" fill="#3f8f8a"/><circle cx="102" cy="113.5" r="3" fill="#1d2b2b"/><circle cx="139" cy="113.5" r="3" fill="#1d2b2b"/><circle cx="104" cy="111" r="1.8" fill="#fff"/><circle cx="141" cy="111" r="1.8" fill="#fff"/></g>
    <path d="M88 115q13-14 27 0M126 115q14-14 27 0" class="lid"/>`,
  wink: `<path d="M89 115q12-13 25 0-12 9-25 0z" fill="#fff"/><circle cx="102" cy="113.5" r="6" fill="#3f8f8a"/><circle cx="102" cy="113.5" r="3" fill="#1d2b2b"/><circle cx="104" cy="111" r="1.8" fill="#fff"/>
    <path d="M88 115q13-14 27 0M127 116q12-8 25-1" class="lid"/>`,
};

const FACES = {
  talk: { eyes: EYES.open, brows: "M86 99q13-9 29-3M154 99q-13-9-29-3", mouth: '<path d="M103 149q18 5 36-1-4 15-18 15-13 0-18-14z" fill="#8f3038"/><path d="M106 150.5q15 4 30-.5-1 5-3 6-12 3-24 0-2-2-3-5.5z" fill="#fff"/><path d="M101 147q19 7 40-1" class="lip"/>' },
  joy: { eyes: EYES.wink, brows: "M86 96q13-10 29-4M154 101q-13-7-29-3", mouth: '<path d="M100 147q21 6 42-3-4 21-21 21-16 0-21-18z" fill="#8f3038"/><path d="M103 149q18 4 36-2-1 6-4 7-14 4-28 1-3-2-4-6z" fill="#fff"/><path d="M98 145q22 8 46-3" class="lip"/>' },
  kind: { eyes: EYES.open, brows: "M87 101q12-10 28-8M153 101q-12-10-28-8", mouth: '<path d="M104 152q18 9 35-2" class="lip"/>' },
};

// What he says, with the meaning in brackets.
const SAYINGS = {
  talk: ["Los geht's! (Let's go!)", "Schön, dass du da bist! (Nice that you're here!)", "Bist du bereit? (Are you ready?)", "Hör gut zu! (Listen closely!)", "Das schaffst du! (You can do it!)"],
  joy: ["Super!", "Sehr gut! (Very good!)", "Genau! (Exactly!)", "Perfekt!", "Toll gemacht! (Well done!)"],
  kind: ["Fast! (Almost!)", "Kein Problem! (No problem!)", "Nicht schlimm! (No harm done!)"],
};

// Lukas with a speech bubble. "extra" is shown above his words.
export function teacherSays(mood, extra = "") {
  const lines = SAYINGS[mood];
  return `<div class="teacher-row">${teacherSVG(mood)}<p class="bubble">${extra}${lines[Math.floor(Math.random() * lines.length)]}</p></div>`;
}

export function teacherSVG(mood = "talk") {
  const { eyes, brows, mouth } = FACES[mood];
  return `<svg class="teacher" viewBox="20 16 200 254" role="img" aria-label="Lukas, your German teacher">
  <path d="M18 272q-2-50 36-60l46-13h40l46 13q38 10 36 60z" fill="#2f5d50"/>
  <path d="M94 156h52v50q-26 18-52 0z" fill="#dda077"/><path d="M94 168q26 30 52 0v16q-26 20-52 1z" fill="#b9774f" opacity=".55"/>
  <path d="M94 194q26 14 52 0l8 16-14 60h-40l-14-60z" fill="#fbf0dc"/><path d="M94 194q26 14 52 0l5 13q-31 16-62 0z" fill="#fff9ec"/><path d="M91 207q29 14 58 0" stroke="#dcc8a4" stroke-width="2.5" fill="none"/>
  <path d="M92 199l-24 14 10 22-9 6 34 29zM148 199l24 14-10 22 9 6-34 29z" fill="#3b7364" stroke="#234a3f" stroke-width="2" stroke-linejoin="round"/>
  <path d="M78 107q-10-4-9 8 1 13 11 15zM162 107q10-4 9 8-1 13-11 15z" fill="#e3a57d"/>
  <path d="M78 90C78 50 162 50 162 90l-1 42q-1 18-9 27l-13 15q-6 6-19 6t-19-6l-13-15q-8-9-9-27z" fill="#efb68d"/>
  <path d="M79 122q6 14 15 18 12-7 26-3 14-4 26 3 9-4 15-18v10q-1 18-9 27l-13 15q-6 6-19 6t-19-6l-13-15q-8-9-9-27z" fill="#7a4a30" opacity=".13"/>
  <path d="M121 113q-1 14-5 21 4 5 11 2" stroke="#c07f57" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M114 170q6 3 13 0" stroke="#b9774f" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>
  <g fill="#e8836f" opacity=".25"><ellipse cx="90" cy="133" rx="8" ry="5"/><ellipse cx="151" cy="133" rx="8" ry="5"/></g>
  ${eyes}
  <path d="${brows}" stroke="#3a2317" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${mouth}
  <path d="M77 116q-9-22-5-42 4-26 30-37 30-14 52 1 20 10 17 36 0 24-8 42l-3-1q1-20-7-37-17 2-33-8-15 12-32 9-8 14-7 36z" fill="#4a2c1b"/>
  <path d="M84 77q8-26 36-31M97 80q8-20 34-28 16-4 27 6M122 72q14-10 34-2" stroke="#7b4d2f" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;
}
