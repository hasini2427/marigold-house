// more-furniture.js
// The furniture of the five newer rooms. It works just like furniture.js.

import { alive, rect, repeat, shadow } from "./furniture.js";
import { at, block, disc, drum, face, mix, onFloor, onLeft, onRight, shades } from "./iso.js";

const flat = (x, y, w, d, z, fill) => face([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], fill);
const BOOKS = ["#e2574c", "#5fb0dc", "#f4b63f", "#7dbb4e", "#a98be0", "#ee8098"];
const WHITE = shades("#ffffff");

// ---- library ----

export const bookcase = (p) => `${shadow(-1.9, -0.45, 3.9, 1.1)}${block(-1.9, -0.45, 0, 3.8, 0.9, 2.8, shades(p.a))}
  ${onLeft(-1.9, 0.45, 2.8, `${rect(0.14, 0.14, 3.52, 2.5, mix(p.b, "#2a1608", 0.35))}
    ${repeat(3, (row) => `${repeat(14, (i) => {
      const tall = 0.42 + ((i * 7 + row * 3) % 4) * 0.06;
      return (i + row * 5) % 9 === 4 ? "" : rect((0.2 + i * 0.245).toFixed(2), (0.84 + row * 0.83 - tall).toFixed(2), 0.2, tall.toFixed(2), BOOKS[(i * 5 + row) % 6]);
    })}${rect(0.14, (0.84 + row * 0.83).toFixed(2), 3.52, 0.1, p.c)}`)}`)}
  ${block(-2, -0.45, 2.8, 4, 1, 0.14, shades(p.b))}`;

export const armchair = (p) => {
  const body = shades(p.a);
  return `${shadow(-0.9, -1, 1.9, 2.1)}${block(-0.85, -0.7, 0.1, 0.45, 1.4, 1.65, body)}${block(-0.85, -1, 0.1, 1.65, 0.38, 0.95, body)}
    ${block(-0.4, -0.65, 0.1, 1.15, 1.3, 0.45, body)}${block(-0.38, -0.62, 0.55, 1.15, 1.24, 0.2, shades(p.c))}
    ${block(-0.36, -0.4, 0.75, 0.24, 0.8, 0.5, shades("#fff2cf"))}${block(-0.85, 0.62, 0.1, 1.65, 0.38, 0.95, body)}`;
};

export const globe = (p) => {
  const [x, y] = at(0, 0, 1.75);
  return `${disc(0, 0, 0, 0.5, "#3a2010", 'opacity=".2"')}${drum(0, 0, 0, 0.42, 0.12, shades(p.m))}${drum(0, 0, 0.12, 0.1, 0.9, shades(p.m))}
    <circle cx="${x}" cy="${y}" r="27" fill="${p.a}"/><path d="M${x - 20} ${y - 12}q10-12 20-8 3 8-6 12-2 10-10 6zM${x + 4} ${y + 2}q10-8 18-2-1 14-12 18-8-4-6-16z" fill="#8fd069"/>
    <path d="M${x - 16} ${y - 17}q8-8 18-8" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/><path d="M${x + 14} ${y - 29}q24 20 12 46-12 18-34 13" fill="none" stroke="${p.m}" stroke-width="4"/>`;
};

// ---- bathroom ----

export const bathtub = (p) => {
  const [x, y] = at(-1.35, 0, 0.9);
  return `${shadow(-1.75, -0.85, 3.6, 1.8)}${block(-1.7, -0.8, 0.08, 3.4, 1.6, 0.82, shades(p.a))}${block(-1.78, -0.88, 0.82, 3.56, 1.76, 0.12, WHITE)}
    ${flat(-1.55, -0.65, 3.1, 1.3, 0.95, "#7fd0f0")}
    ${alive(`${[[-0.9, 0.1, 13], [-0.5, -0.3, 10], [-0.3, 0.3, 14], [0.2, -0.2, 11], [0.6, 0.25, 13], [1.1, -0.1, 10]].map(([a, b, r]) => { const [cx, cy] = at(a, b, 1.05); return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" opacity=".92"/><circle cx="${cx - 3}" cy="${cy - 3}" r="${r / 3}" fill="#d5eefb"/>`; }).join("")}`)}
    <path d="M${x} ${y}v-26q0-9 12-7l8 5v6" fill="none" stroke="#a9b7c3" stroke-width="6" stroke-linecap="round"/>
    ${(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="11" ry="8" fill="#ffd23f"/><circle cx="${a + 8}" cy="${b - 9}" r="7" fill="#ffd23f"/><path d="M${a + 14} ${b - 10}l8 2-7 4z" fill="#f28a2e"/><circle cx="${a + 10}" cy="${b - 11}" r="1.5" fill="#3a2010"/>`)(at(0.9, 0.3, 1.1))}`;
};

export const sink = (p) => `${onLeft(-0.75, -0.5, 2.75, `${rect(0, 0, 1.5, 1.2, p.m, 'rx=".2"')}${rect(0.1, 0.1, 1.3, 1, "#cdeaf7", 'rx=".14"')}<path d="M.3.9l.5-.7M.6.95l.3-.4" stroke="#fff" stroke-width=".08"/>`)}
  ${shadow(-0.95, -0.5, 1.9, 1.2)}${block(-0.95, -0.5, 0, 1.9, 1, 0.95, shades(p.a))}
  ${onLeft(-0.95, 0.5, 0.95, `${[0.08, 0.98].map((x) => rect(x, 0.12, 0.84, 0.74, p.c, `stroke="${p.b}" stroke-width=".04" rx=".05"`)).join("")}<circle cx=".82" cy=".5" r=".05" fill="${p.m}"/><circle cx="1.08" cy=".5" r=".05" fill="${p.m}"/>`)}
  ${block(-1.02, -0.5, 0.95, 2.04, 1.06, 0.1, WHITE)}${disc(0, 0.05, 1.06, 0.42, "#b9cbd8")}${disc(0, 0.08, 1.06, 0.34, "#e4f3fb")}
  ${(([x, y]) => `<path d="M${x} ${y}v-16q0-6 9-3l4 3" fill="none" stroke="#8fa3b3" stroke-width="5" stroke-linecap="round"/>`)(at(0, -0.3, 1.05))}${drum(0.7, 0, 1.05, 0.1, 0.3, shades("#6cc3b0"))}`;

export const toilet = (p) => `${disc(0, 0.2, 0, 0.6, "#3a2010", 'opacity=".2"')}${block(-0.45, -0.5, 0.55, 0.9, 0.35, 0.95, WHITE)}${block(-0.5, -0.54, 1.5, 1, 0.43, 0.1, shades(p.a))}
  ${drum(0, 0.2, 0, 0.26, 0.5, WHITE, 0.42)}${disc(0, 0.2, 0.55, 0.46, p.b)}${disc(0, 0.2, 0.62, 0.46, p.a)}`;

export const towels = (p) => onRight(0, 1.1, 2.2, `${rect(0, 0, 2.2, 0.08, p.m)}${rect(0.15, 0.02, 0.8, 1.1, p.a)}${rect(0.15, 0.8, 0.8, 0.12, p.c)}${rect(1.2, 0.02, 0.8, 0.9, p.c)}${rect(1.2, 0.62, 0.8, 0.12, p.a)}`);
export const mat = (p) => `${flat(-1.3, -0.8, 2.6, 1.6, 0.03, p.b)}${flat(-1.2, -0.7, 2.4, 1.4, 0.05, p.a)}${repeat(4, (i) => flat(-1 + i * 0.55, -0.7, 0.25, 1.4, 0.05, p.c))}`;

// ---- music room ----

export const piano = (p) => {
  const [x, y] = at(-0.9, -0.1, 1.95);
  return `${shadow(-1.6, -0.55, 3.3, 1.7)}${block(-1.55, -0.55, 0, 3.1, 0.75, 1.85, shades(p.a))}
    ${onLeft(-1.55, 0.2, 1.85, `${rect(0.15, 0.12, 2.8, 0.55, p.b, 'rx=".08"')}${rect(1.05, 0.2, 1, 0.5, "#fffaf0")}<path d="M1.15.32h.8M1.15.44h.8M1.15.56h.8" stroke="#8a7a66" stroke-width=".03"/>`)}
    ${block(-1.55, 0.2, 0.7, 3.1, 0.55, 0.16, shades(p.a))}${flat(-1.42, 0.26, 2.84, 0.4, 0.87, "#fffdf5")}
    ${repeat(20, (i) => (i % 7 === 2 || i % 7 === 6 ? "" : flat(-1.32 + i * 0.142, 0.26, 0.08, 0.22, 0.89, "#2a2230")))}
    ${block(-1.5, 0.55, 0, 0.15, 0.15, 0.7, shades(p.b))}${block(1.35, 0.55, 0, 0.15, 0.15, 0.7, shades(p.b))}
    ${block(-1.65, -0.6, 1.85, 3.3, 0.9, 0.1, shades(p.b))}<path d="M${x} ${y}l-3-26M${x} ${y}l7-22" stroke="#4f8a2b" stroke-width="3"/><circle cx="${x - 3}" cy="${y - 28}" r="8" fill="#ee8098"/><circle cx="${x + 8}" cy="${y - 24}" r="7" fill="#ffc93c"/>${drum(-0.9, -0.1, 1.95, 0.13, 0.28, shades("#5fb0dc"))}
    ${drum(0, 1.35, 0, 0.12, 0.5, shades(p.m))}${drum(0, 1.35, 0.5, 0.4, 0.16, shades(p.c))}`;
};

export const guitar = (p) => `${disc(0, 0, 0, 0.5, "#3a2010", 'opacity=".2"')}<path d="M-16 4L0-34 18 6M0-30L4 10" stroke="#5a5560" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g transform="rotate(8 0 -30)"><rect x="-5" y="-122" width="10" height="70" fill="${p.m}"/><path d="M-8-138h16l-2 18h-12z" fill="${p.b}"/><path d="M0-62q17 0 16 15-1 8 6 16 7 24-22 24t-22-24q7-8 6-16-1-15 16-15z" fill="${p.a}" stroke="${p.b}" stroke-width="3"/><circle cy="-38" r="7.5" fill="#4a2c1b"/><path d="M-9-20h18" stroke="${p.b}" stroke-width="4"/><path d="M-2.5-120v98M2.5-120v98" stroke="#fff4dc" stroke-width="1"/></g>`;

export const drums = (p) => {
  const cymbal = (x, y, z) => { const [[a, b], [, c]] = [at(x, y), at(x, y, z)]; return `<path d="M${a} ${b}V${c}" stroke="#8b93a1" stroke-width="3"/>${disc(x, y, z, 0.5, "#e0a92e")}${disc(x, y, z + 0.04, 0.46, "#ffd75e")}${disc(x, y, z + 0.08, 0.12, "#e0a92e")}`; };
  const shell = { top: "#fff8ea", left: p.a };
  return `${disc(0, 0, 0, 1.5, "#3a2010", 'opacity=".18"')}${cymbal(-1, 0.1, 1.9)}${cymbal(0.3, -1.1, 1.9)}
    ${drum(-0.7, -0.6, 0, 0.35, 0.45, shades("#4a4658"))}${drum(0, 0, 0, 0.72, 0.85, shell)}${drum(-0.35, 0.1, 1, 0.34, 0.35, shell)}${drum(0.25, -0.35, 1, 0.34, 0.35, shell)}
    ${drum(-0.55, 1, 0.35, 0.42, 0.32, shell)}${drum(1, -0.45, 0.15, 0.48, 0.65, shell)}`;
};

export const records = (p) => {
  const [x, y] = at(0, 0.45, 1.05);
  return `${shadow(-0.5, -1, 1.2, 2)}${block(-0.5, -1, 0, 1, 2, 0.95, shades(p.a))}${onRight(0.5, 1, 0.95, `${rect(0.1, 0.1, 1.8, 0.72, mix(p.b, "#2a1608", 0.4))}${repeat(12, (i) => rect((0.16 + i * 0.142).toFixed(2), 0.2, 0.1, 0.62, BOOKS[i % 6]))}`)}
    ${block(-0.4, -0.85, 0.95, 0.8, 1.1, 0.12, shades(p.m))}${disc(0, -0.3, 1.08, 0.38, "#2a2630")}${disc(0, -0.3, 1.09, 0.13, p.c)}
    ${drum(0, 0.45, 0.95, 0.12, 0.12, shades(p.m))}<path d="M${x} ${y}q-4-18 6-28" stroke="#c9922e" stroke-width="5" fill="none"/><path d="M${x + 1} ${y - 26}l16-24q14 4 14 24-16 8-30 0z" fill="#f4b63f"/><ellipse cx="${x + 24}" cy="${y - 38}" rx="8" ry="14" transform="rotate(-24 ${x + 24} ${y - 38})" fill="#cf8a1d"/>`;
};

// ---- study ----

export const desk = (p) => `${shadow(-1.75, -0.65, 3.6, 1.4)}${block(-1.6, -0.55, 0, 0.8, 1.1, 0.95, shades(p.a))}${block(0.8, -0.55, 0, 0.8, 1.1, 0.95, shades(p.a))}
  ${[-1.6, 0.8].map((x) => onLeft(x, 0.55, 0.95, `${rect(0.07, 0.08, 0.66, 0.36, p.c, 'rx=".04"')}${rect(0.07, 0.5, 0.66, 0.36, p.c, 'rx=".04"')}<circle cx=".4" cy=".26" r=".05" fill="${p.m}"/><circle cx=".4" cy=".68" r=".05" fill="${p.m}"/>`)).join("")}
  ${block(-1.75, -0.65, 0.95, 3.5, 1.3, 0.12, shades(p.m))}
  ${block(-0.3, -0.4, 1.07, 0.6, 0.3, 0.06, shades("#8b93a1"))}${block(-0.06, -0.32, 1.1, 0.12, 0.1, 0.3, shades("#8b93a1"))}${block(-0.8, -0.32, 1.32, 1.6, 0.1, 1, shades("#4a4658"))}
  ${onLeft(-0.8, -0.22, 2.32, `${rect(0.07, 0.07, 1.46, 0.82, "#2e2342")}${alive('<path d="M.18.22h.4M.28.36h.7M.28.5h.5M.18.64h.3" stroke="#8fd069" stroke-width=".06"/><path d="M.68.22h.5M.88.5h.4" stroke="#ffc93c" stroke-width=".06"/><path d="M.58.64h.6" stroke="#7fd0f0" stroke-width=".06"/>')}`)}
  ${block(-0.5, 0.15, 1.07, 1, 0.35, 0.05, WHITE)}${drum(1.1, 0.1, 1.07, 0.13, 0.24, shades("#e2574c"))}${block(-1.45, -0.2, 1.07, 0.6, 0.45, 0.1, shades("#5fb0dc"))}${block(-1.4, -0.18, 1.17, 0.5, 0.4, 0.09, shades("#f4b63f"))}`;

export const officeChair = (p) => `${disc(0, 0, 0, 0.6, "#3a2010", 'opacity=".2"')}${[[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].map(([x, y]) => { const [[a, b], [c, d]] = [at(0, 0, 0.15), at(x, y, 0.05)]; return `<path d="M${a} ${b}L${c} ${d}" stroke="#5a5560" stroke-width="5" stroke-linecap="round"/><circle cx="${c}" cy="${d}" r="4" fill="#3a3640"/>`; }).join("")}
  ${drum(0, 0, 0.12, 0.08, 0.4, shades("#8b93a1"))}${block(-0.42, -0.42, 0.52, 0.84, 0.84, 0.16, shades(p.a))}${block(-0.38, 0.32, 0.75, 0.76, 0.12, 0.95, shades(p.a))}`;

export const whiteboard = (p) => onRight(0, 1.6, 2.6, `${rect(0, 0, 3.2, 1.5, p.m, 'rx=".06"')}${rect(0.1, 0.1, 3, 1.3, "#fffdf8")}
  <g fill="none" stroke="${p.a}" stroke-width=".06" stroke-linecap="round"><rect x=".3" y=".3" width=".6" height=".35"/><rect x="1.3" y=".3" width=".6" height=".35"/><rect x=".8" y=".9" width=".6" height=".35"/><path d="M.9.47h.4M.6.65l.4.25M1.6.65l-.4.250"/></g><path d="M2.25.4h.6M2.25.6h.45M2.25.8h.55M2.25 1h.3" stroke="${p.b}" stroke-width=".05"/>`);

// ---- pool ----

export const deck = (p) => `${block(-4, -4, 0, 8, 8, 0.08, shades(p.b))}${repeat(16, (i) => flat(-3.95, -3.96 + i * 0.5, 7.9, 0.44, 0.09, mix(p.a, i % 2 ? p.c : p.b, ((i * 3) % 4) * 0.1)))}`;
export const pool = (p) => `${block(-2.6, -2.1, 0.08, 5.2, 4.2, 0.14, shades(p.a))}${flat(-2.25, -1.75, 4.5, 3.5, 0.23, "#2f93c4")}${flat(-2.25, -1.45, 4.2, 3.2, 0.23, "#58bfe8")}
  ${alive(onFloor(-2, -1.4, 0.23, '<path d="M.3.5q.3-.2.6 0t.6 0M2 .8q.3-.2.6 0t.6 0M.6 1.7q.3-.2.6 0t.6 0M2.4 2.1q.3-.2.6 0t.6 0M.3 2.6q.3-.2.6 0t.6 0" fill="none" stroke="#c9efff" stroke-width=".09" stroke-linecap="round"/>'))}
  ${(([a, b]) => `<path d="M${a} ${b}v-34q0-10 9-8M${a + 15} ${b + 8}v-34q0-10 9-8M${a} ${b - 14}l15 8M${a} ${b - 24}l15 8" fill="none" stroke="#c3ced8" stroke-width="4" stroke-linecap="round"/>`)(at(-2.3, 0.4, 0.3))}`;
export const float = (p) => {
  const [x, y] = at(0, 0, 0.4);
  return `<ellipse cx="${x}" cy="${y + 5}" rx="34" ry="17" fill="#1f6f99" opacity=".3"/><ellipse cx="${x}" cy="${y}" rx="26" ry="12" fill="none" stroke="${p.a}" stroke-width="14"/><ellipse cx="${x}" cy="${y}" rx="26" ry="12" fill="none" stroke="${p.c}" stroke-width="14" stroke-dasharray="16 15"/><ellipse cx="${x}" cy="${y - 4}" rx="27" ry="12" fill="none" stroke="#fff" stroke-width="2.5" opacity=".5"/>`;
};
const lounger = (x, p) => `${shadow(x - 0.45, -1.1, 0.95, 2.3)}${block(x - 0.42, -0.6, 0.08, 0.84, 1.7, 0.28, shades(p.m))}${block(x - 0.42, -0.6, 0.36, 0.84, 1.7, 0.12, shades(p.a))}${face([[x - 0.42, -0.6, 0.48], [x + 0.42, -0.6, 0.48], [x + 0.42, -1.2, 1.25], [x - 0.42, -1.2, 1.25]], p.a)}${face([[x - 0.25, -0.75, 0.7], [x + 0.25, -0.75, 0.7], [x + 0.25, -1.05, 1.1], [x - 0.25, -1.05, 1.1]], p.c)}`;
export const loungers = (p) => lounger(-0.75, p) + lounger(0.75, p);
export const parasol = (p) => {
  const [x, y] = at(0, 0, 3.1);
  return `${disc(0.2, 0.2, 0.09, 1.3, "#3a2010", 'opacity=".2"')}${drum(0, 0, 0.08, 0.3, 0.12, shades("#8b93a1"))}<path d="M0-6V${y}" stroke="${p.m}" stroke-width="6"/>
    <path d="M${x - 72} ${y + 34}Q${x - 40} ${y} ${x} ${y - 14}Q${x + 40} ${y} ${x + 72} ${y + 34}Q${x} ${y + 66} ${x - 72} ${y + 34}z" fill="${p.a}"/><path d="M${x} ${y - 14}Q${x - 34} ${y + 10} ${x - 40} ${y + 47}Q${x - 20} ${y + 52} ${x - 6} ${y + 51}zM${x} ${y - 14}Q${x + 36} ${y + 10} ${x + 42} ${y + 46}Q${x + 60} ${y + 41} ${x + 72} ${y + 34}Q${x + 40} ${y} ${x} ${y - 14}z" fill="${p.c}"/><circle cx="${x}" cy="${y - 16}" r="5" fill="${p.m}"/>`;
};
export const palm = (p) => `${drum(0, 0, 0.08, 0.38, 0.6, { top: "#6b4427", left: p.a }, 0.5)}<path d="M-7-20q14-46 2-96l12-2q14 52-2 100z" fill="#b98552"/><path d="M-3-40l12 3M-1-62l13 2M0-84l12 1M-1-104l11 0" stroke="#8f5f34" stroke-width="3"/>
  ${[[-150, 62], [-118, 58], [-62, 58], [-28, 64], [8, 56], [172, 56], [-90, 46]].map(([angle, long], i) => `<g transform="translate(3 -117) rotate(${angle})"><path d="M0-3Q${long / 2}-20 ${long} 4 ${long / 2}-4 0 5z" fill="${i % 2 ? "#5da63a" : "#74bd4b"}"/></g>`).join("")}<circle cx="-3" cy="-110" r="7" fill="#8a5230"/><circle cx="9" cy="-109" r="7" fill="#a5673f"/>`;
export const barbecue = (p) => {
  const [x, y] = at(0, 0, 1.2);
  return `${disc(0, 0, 0, 0.7, "#3a2010", 'opacity=".2"')}${[[-0.4, 0.2], [0.4, -0.2], [0.3, 0.4]].map(([a, b]) => block(a, b, 0.05, 0.1, 0.1, 0.8, shades("#5a5560"))).join("")}${drum(0, 0, 0.75, 0.38, 0.4, shades(p.a), 0.68)}${disc(0, 0, 1.16, 0.58, "#3a3640")}
    ${alive(disc(0, 0, 1.17, 0.5, "#ff8a2b"))}<path d="M${x - 20} ${y - 3}l24 12M${x - 10} ${y - 8}l26 13M${x + 2} ${y - 11}l20 10" stroke="#8b93a1" stroke-width="2.5"/><ellipse cx="${x - 7}" cy="${y - 1}" rx="8" ry="4" fill="#a24530"/><ellipse cx="${x + 9}" cy="${y + 1}" rx="8" ry="4" fill="#a24530"/>
    ${alive(`<path d="M${x - 6} ${y - 14}q-7-9 0-17t0-16M${x + 8} ${y - 14}q-7-9 0-17" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>`)}`;
};
