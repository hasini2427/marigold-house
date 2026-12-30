// kai.js
// Kai, who teaches coding and asks the interview questions.
// Moods: "talk", "joy" (after a right answer) and "kind" (after a wrong one).

// One eye. "side" is -1 for the left one, which is the same drawing in a mirror.
const eye = (x, side, closed) => `<g transform="translate(${x} 127) scale(${side} 1)">${closed
  ? '<path d="M-14 3q13-13 28-1" fill="none" stroke="#17131a" stroke-width="3.6" stroke-linecap="round"/><path d="M12 1l6-2" stroke="#17131a" stroke-width="2.4" stroke-linecap="round"/>'
  : `<path d="M-13 2q11-9 26-4-3 8-13 9-9 0-13-5z" fill="#f4eff0"/>
    <g class="cat-eyes"><ellipse cy=".5" rx="6.4" ry="6.8" fill="#3b2a2a"/><path d="M-5 3q5 6 10 0-1 4-5 4.3-4-.3-5-4.3z" fill="#8a625a"/><circle r="2.8" cy=".5" fill="#0f0a0d"/><circle cx="${2.4 * side}" cy="-2" r="1.7" fill="#fff"/><circle cx="${-2.2 * side}" cy="3" r=".8" fill="#fff" opacity=".7"/></g>
    <path d="M-16 4q8-12 24-10 6 1 12 3-4 1-7 1-14-6-29 6z" fill="#17131a"/><path d="M4 7.5q6-1 9-5" fill="none" stroke="#6d4844" stroke-width="1.3" stroke-linecap="round"/>`}
  <path d="M-11-9q11-7 25-1" fill="none" stroke="#c29a90" stroke-width="1.4" stroke-linecap="round"/></g>`;

const MOUTHS = {
  talk: '<path d="M106 168q8 3 15 2 8 0 15-5" class="kai-line"/><path d="M113 176q8 3 15-1" fill="none" stroke="#cf9a92" stroke-width="2.6" stroke-linecap="round"/>',
  joy: '<path d="M103 165q17 5 34-2-4 14-17 14-12 0-17-12z" fill="#7d3036"/><path d="M106 167q14 3 28-2-1 5-4 6-10 3-20 0z" fill="#fff"/><path d="M101 164q18 6 38-3" class="kai-line"/>',
  kind: '<path d="M107 168q13 5 27 0" class="kai-line"/><path d="M113 176q8 3 15-1" fill="none" stroke="#cf9a92" stroke-width="2.6" stroke-linecap="round"/>',
};
const BROWS = { talk: "M80 111q14-6 30 1M160 111q-14-6-30 1", joy: "M80 107q14-7 30 0M160 107q-14-7-30 0", kind: "M81 112q13-8 29-5M159 112q-13-8-29-5" };

export const kaiSVG = (mood = "talk") => `<svg class="teacher" viewBox="20 16 200 254" role="img" aria-label="Kai, your interview coach">
  <path d="M74 130q-4 40-20 62 14 2 23-7-1 12-9 20 20-3 30-22h44q10 19 30 22-8-8-9-20 9 9 23 7-16-22-20-62z" fill="#17141c"/>
  <path d="M8 274q0-50 36-60l50-20h52l50 20q36 10 36 60z" fill="#aeb9c2"/><path d="M164 202l32 12q36 10 36 60h-54q6-44-14-72z" fill="#8f9ca8"/>
  <path d="M92 160h56v46l-28 38-28-38z" fill="#e3bfb0"/><path d="M92 172q28 32 56 6v20q-28 16-56-2z" fill="#a97a70" opacity=".65"/><path d="M106 208l14 22 13-24" fill="none" stroke="#b98d80" stroke-width="2"/>
  <path d="M112 236l8-6 9 6-3 12 6 24h-24l7-24z" fill="#23212b"/>
  <path d="M95 190l25 46-24 14-24-38zM145 190l-25 46 24 14 24-38z" fill="#c6d0d7" stroke="#7f8c98" stroke-width="2" stroke-linejoin="round"/>
  <path d="M72 122q-8-2-7 9 2 14 11 16zM168 122q8-2 7 9-2 14-11 16z" fill="#e3bcae"/>
  <g fill="none" stroke="#d6dce2" stroke-width="2.5"><circle cx="69" cy="150" r="4.5"/><circle cx="171" cy="150" r="4.5"/></g><circle cx="67" cy="141" r="2" fill="#20202a"/><circle cx="173" cy="141" r="2" fill="#20202a"/>
  <path d="M75 96q2-46 45-46t45 46l-1 42q-1 14-6 24l-22 26q-6 6-16 6t-16-6l-22-26q-5-10-6-24z" fill="#f3d6ca"/>
  <path d="M165 100l-1 38q-1 14-6 24l-22 26q-6 6-16 6 24-20 30-48 5-24 1-46z" fill="#dcb0a4" opacity=".55"/>
  <path d="M75 96q2-46 45-46t45 46v16q-14-10-28-8l-14-28-16 28q-16-2-32 10z" fill="#b5857b" opacity=".5"/>

  <path d="M123 146l-4 6q3 3 7 1" fill="none" stroke="#b5837a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M125 126q1 12 0 20" stroke="#e0b6aa" stroke-width="2.4" fill="none" stroke-linecap="round"/>

  <g fill="#e58f88" opacity=".2"><ellipse cx="90" cy="146" rx="11" ry="5"/><ellipse cx="150" cy="146" rx="11" ry="5"/></g>
  ${eye(97, -1, mood === "joy")}${eye(143, 1, mood === "joy")}
  <path d="${BROWS[mood]}" fill="none" stroke="#1b171f" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(12 18) scale(.9)">${MOUTHS[mood]}</g>
  <path d="M70 152C60 140 57 122 60 108 55 108 51 104 50 98 56 99 59 97 60 91 60 62 78 34 107 27 111 22 118 18 127 19 124 22 124 24 126 26 157 24 180 46 183 82 184 90 187 94 193 95 190 101 186 104 181 104 185 122 182 139 171 153 172 141 170 130 165 120 166 129 163 135 156 140 159 127 156 112 147 100 148 112 143 122 133 129 138 114 134 97 126 84 126 104 122 122 109 137 113 123 112 111 108 100 106 113 100 123 89 130 92 119 91 111 88 104 87 122 80 139 70 152z" fill="#1b1820"/>
  <path d="M126 26C104 32 88 52 84 82 78 96 72 108 66 116 62 84 78 40 126 26zM128 27C152 32 168 52 172 86 174 96 176 102 178 106 184 66 160 28 128 27z" fill="#2b2734"/>
  <path d="M78 74q10-22 32-30M92 82q6-20 24-32M136 44q20 8 26 32M132 52q14 14 18 36M118 72q4-10 6-20" fill="none" stroke="#565168" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M82 64q8-12 20-17M146 48q9 6 13 15" fill="none" stroke="#8d88a3" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M108 30q-10-4-18 1M150 32q8-4 14 1M63 118q-6 8-12 8M180 118q4 9 11 10" fill="none" stroke="#1b1820" stroke-width="3" stroke-linecap="round"/>
</svg>`;
