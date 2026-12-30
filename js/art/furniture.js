// furniture.js
// Everything that can stand in the house. Each function gets a colour set
// (see colours.js) and returns SVG shapes. 0,0 is the middle of the object on
// the floor, so data/rooms.js can place it easily. See iso.js for the tools.

import { at, block, disc, drum, face, mix, onFloor, onLeft, onRight, shades } from "./iso.js";

export const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
export const rect = (x, y, w, h, fill, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
export const shadow = (x, y, w, d) => face([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], "#3a2010", 'opacity=".2" transform="translate(0 5)"');
// Fire, light and water: hidden while the object is still old (see house.css).
export const alive = (shapes) => `<g class="alive">${shapes}</g>`;
export const glow = (x, y, z, r) => { const [cx, cy] = at(x, y, z); return alive(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe9a3" opacity=".32"/>`); };
export const CREAM = shades("#fdf0d8");

// ---- on the walls ----

// "side" is the wall it hangs on: onLeft or onRight.
const window = (side) => (p) => side(-1.5 * (side === onLeft), 1.5 * (side === onRight), 2.45, `
  ${rect(-0.1, -0.1, 3.2, 1.9, p.m)}${rect(0.05, 0.05, 2.9, 1.6, "#a8e0fa")}
  <circle cx="2.2" cy=".45" r=".26" fill="#ffe27a"/><path d="M.05 1.2q.8-.6 1.5-.2t1.4-.2v.85h-2.9z" fill="#7cc653"/><ellipse cx=".9" cy=".4" rx=".38" ry=".12" fill="#fff"/><ellipse cx="1.15" cy=".32" rx=".22" ry=".12" fill="#fff"/>
  <path d="M1.5.05v1.6M.05.85h2.9" stroke="${p.m}" stroke-width=".1"/>${rect(-0.2, 1.68, 3.4, 0.16, mix(p.m, "#ffffff", 0.35))}
  <path d="M-.2-.2h1q-.1 1-.6 1.9h-.5z" fill="${p.a}"/><path d="M3.2-.2h-1q.1 1 .6 1.9h.5z" fill="${p.a}"/><path d="M.1-.1q0 .9-.15 1.7M.45-.1q-.05.8-.3 1.5M2.9-.1q0 .9.15 1.7M2.55-.1q.05.8.3 1.5" stroke="${p.b}" stroke-width=".05" fill="none"/>
  <path d="M-.3-.25h3.6v.2q-.3.3-.6 0-.3.3-.6 0-.3.3-.6 0-.3.3-.6 0-.3.3-.6 0-.3.3-.6 0z" fill="${p.c}"/>`);
export const windowLeft = window(onLeft);
export const windowRight = window(onRight);

export const pictures = (p) => {
  const frame = (x, y, w, h, art) => `<g transform="translate(${x} ${y})">${rect(0, 0, w, h, p.m)}${rect(0.08, 0.08, w - 0.16, h - 0.16, p.c)}${art}</g>`;
  return onLeft(-1.3, 0, 2.6, `
    ${frame(0, 0.1, 0.8, 1, `<circle cx=".4" cy=".46" r=".2" fill="#f2a24b"/><path d="M.24.36l0-.18.14.09zM.56.36l0-.18-.14.09z" fill="#f2a24b"/><path d="M.15.9q.25-.4.5 0z" fill="${p.a}"/>`)}
    ${frame(0.95, 0, 0.75, 0.55, '<path d="M.1.45q.15-.25.28-.08.13-.2.28.08z" fill="#66b445"/><circle cx=".55" cy=".18" r=".07" fill="#ffc93c"/>')}
    ${frame(0.95, 0.65, 0.75, 0.5, `<circle cx=".37" cy=".25" r=".13" fill="${p.a}"/>`)}
    ${frame(1.85, 0.15, 0.7, 0.9, `<path d="M.35.75V.4" stroke="#4f8a2b" stroke-width=".05"/><circle cx=".35" cy=".33" r=".15" fill="${p.b}"/>`)}`);
};

// ---- living room ----

export const sofa = (p) => {
  const [body, light] = [shades(p.a), shades(p.c)];
  return `${shadow(-0.9, -2.3, 1.95, 4.7)}
  ${block(-0.85, -2.2, 0.1, 0.55, 4.4, 1.4, body)}${block(-0.85, -2.4, 0.1, 1.8, 0.5, 0.95, body)}${block(-0.35, -1.9, 0.1, 1.25, 3.8, 0.45, body)}
  ${block(-0.32, -1.85, 0.55, 1.25, 1.8, 0.22, light)}${block(-0.32, 0.05, 0.55, 1.25, 1.8, 0.22, light)}
  ${block(-0.3, -1.6, 0.77, 0.28, 0.85, 0.6, shades("#fff2cf"))}${block(-0.3, 0.8, 0.77, 0.28, 0.85, 0.6, shades(p.b))}${block(-0.3, -0.6, 0.77, 0.25, 0.75, 0.55, shades("#6cc3b0"))}
  ${block(-0.85, 1.9, 0.1, 1.8, 0.5, 0.95, body)}`;
};

export const fireplace = (p) => {
  const bricks = repeat(8, (row) => repeat(6, (i) => rect((-0.25 * (row % 2) + i * 0.5 + 0.03).toFixed(2), (row * 0.25 + 0.03).toFixed(2), 0.44, 0.19, (row * 3 + i) % 4 ? mix(p.a, p.b, 0.25) : p.c, 'rx=".04"')));
  return `${shadow(-1.6, -0.45, 3.2, 1.2)}
  ${block(-0.8, -0.45, 2, 1.6, 0.6, 0.9, shades(p.a))}
  ${block(-1.5, -0.45, 0, 3, 0.9, 2, shades(p.a))}
  ${onLeft(-1.5, 0.45, 2, `<svg width="3" height="2" viewBox="0 0 3 2">${bricks}</svg><path d="M.7 2v-.8q0-.6.8-.6t.8.6v.8z" fill="#33201d" stroke="${p.b}" stroke-width=".12"/>
    ${alive('<ellipse cx="1.5" cy="1.7" rx=".6" ry=".4" fill="#ff9d3b" opacity=".4"/><path d="M1.5.85q.45.45.32.85-.1.25-.32.25t-.32-.25q-.08-.25.1-.45.05.15.14.18-.04-.32.08-.58z" fill="#ff8a2b"/><path d="M1.54 1.3q.2.25.13.45-.06.15-.17.15t-.17-.15q-.04-.15.06-.25.05.08.1.06z" fill="#ffe07a"/>')}<path d="M1.05 1.9l.9-.1M1.1 1.78l.9.12" stroke="#8a5230" stroke-width=".12" stroke-linecap="round"/>`)}
  ${block(-1.7, -0.45, 2, 3.4, 1.05, 0.16, shades(p.m))}
  ${drum(-1.2, 0.1, 2.16, 0.16, 0.35, shades("#5fb0dc"))}${[[-14, -26, "#ff9d3b"], [0, -34, "#f7c945"], [12, -24, "#ee8098"]].map(([x, y, c]) => { const [cx, cy] = at(-1.2, 0.1, 2.5); return `<circle cx="${cx + x}" cy="${cy + y + 12}" r="8" fill="${c}"/><circle cx="${cx + x}" cy="${cy + y + 12}" r="3" fill="#8a4b14"/>`; }).join("")}
  ${block(0.9, 0, 2.16, 0.14, 0.14, 0.45, CREAM)}${block(1.25, 0, 2.16, 0.14, 0.14, 0.3, CREAM)}`;
};

export const lamp = (p) => {
  const [cx, cy] = at(0, 0, 2.2);
  return `${disc(0, 0, 0, 0.42, "#3a2010", 'opacity=".2"')}${drum(0, 0, 0, 0.32, 0.08, shades(p.m))}<path d="M0-4V${cy}" stroke="${p.m}" stroke-width="5"/>
  ${glow(0, 0, 2.4, 62)}<path d="M${cx - 14} ${cy - 30}h28l12 36q-26 12-52 0z" fill="${p.a}"/><path d="M${cx - 14} ${cy - 30}h10l-6 41q-9-1-16-5z" fill="${p.c}"/><ellipse cx="${cx}" cy="${cy - 30}" rx="14" ry="5" fill="${p.c}"/>`;
};

const leaf = (angle, length, fill) => `<g transform="translate(0 -26) rotate(${angle})"><path d="M0 0V${-length / 2}" stroke="#4f8a2b" stroke-width="3"/><path d="M0 ${-length}q15 14 12 32-4 14-12 16-8-2-12-16-3-18 12-32z" fill="${fill}"/><path d="M0 ${-length + 6}v34" stroke="#fff" stroke-width="1.5" opacity=".4"/></g>`;
const LEAVES = [[-70, 56, "#5da63a"], [70, 56, "#5da63a"], [-38, 76, "#74bd4b"], [38, 74, "#69b242"], [0, 88, "#86cc58"], [-16, 62, "#9bdb6c"], [20, 60, "#86cc58"]];
export const plant = (p) => `${disc(0, 0, 0, 0.5, "#3a2010", 'opacity=".2"')}${LEAVES.map((item) => leaf(...item)).join("")}${drum(0, 0, 0, 0.3, 0.75, { top: "#6b4427", left: p.a }, 0.42)}<path d="M-17-10q17 9 34 0" stroke="${p.c}" stroke-width="5" fill="none"/>${leaf(-54, 40, "#86cc58")}${leaf(50, 42, "#9bdb6c")}`;

// A rug with a small wooden table on it.
export const rug = (p) => `${disc(0, 0, 0, 2.25, p.b)}${disc(0, 0, 0.04, 2.2, p.a)}${disc(0, 0, 0.04, 1.8, "none", 'stroke="#fff7e6" stroke-width="4" stroke-dasharray="11 8"')}${disc(0, 0, 0.04, 1.45, p.c)}
  ${repeat(10, (i) => disc(Math.cos(i * 0.628) * 0.95, Math.sin(i * 0.628) * 0.95, 0.04, 0.2, p.a))}`;
export const bedroomRug = rug;
export const teaRug = (p) => `${rug(p)}${disc(0.1, 0.1, 0.04, 0.7, "#3a2010", 'opacity=".25"')}${drum(0, 0, 0.05, 0.2, 0.5, shades(p.m))}${drum(0, 0, 0.5, 0.72, 0.1, shades(p.m))}
  ${drum(-0.2, 0.1, 0.6, 0.14, 0.2, shades("#ffffff"))}${block(0.05, -0.35, 0.6, 0.5, 0.35, 0.1, shades("#5fb0dc"))}${block(0.1, -0.32, 0.7, 0.42, 0.3, 0.08, shades("#e2574c"))}`;

// ---- kitchen ----

export const counter = (p) => {
  const [sx, sy] = at(0, 0.02, 1.1);
  return `${shadow(-2.5, -0.55, 5, 1.35)}${block(-2.5, -0.55, 0, 5, 1.1, 1, shades(p.a))}
  ${onLeft(-2.5, 0.55, 1, repeat(5, (i) => `${rect(i + 0.07, 0.08, 0.86, 0.22, p.c, `stroke="${p.b}" stroke-width=".03" rx=".04"`)}${rect(i + 0.07, 0.36, 0.86, 0.54, p.c, `stroke="${p.b}" stroke-width=".03" rx=".04"`)}<circle cx="${i + 0.5}" cy=".19" r=".05" fill="${p.m}"/><circle cx="${i + 0.8}" cy=".6" r=".05" fill="${p.m}"/>`))}
  ${block(-2.6, -0.55, 1, 5.2, 1.2, 0.1, CREAM)}
  ${onFloor(-0.5, -0.3, 1.1, `${rect(0, 0, 1.1, 0.65, "#8fa3b3", 'rx=".1"')}${rect(0.08, 0.08, 0.94, 0.49, "#b9cbd8", 'rx=".08"')}`)}<path d="M${sx + 6} ${sy - 9}v-20q0-9-9-6l-5 4v5" stroke="#8fa3b3" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${drum(-2, 0, 1.1, 0.17, 0.4, shades("#6cc3b0"))}${(([x, y]) => `<path d="M${x - 3} ${y}l-7-22M${x} ${y}v-26M${x + 3} ${y}l8-20" stroke="#b9783f" stroke-width="4" stroke-linecap="round"/>`)(at(-2, 0, 1.5))}
  ${drum(1.8, 0.05, 1.1, 0.2, 0.18, shades("#ffffff"), 0.34)}${(([x, y]) => `<circle cx="${x - 7}" cy="${y - 5}" r="7" fill="#ee5a4a"/><circle cx="${x + 7}" cy="${y - 5}" r="7" fill="#ffc93c"/><circle cx="${x}" cy="${y - 10}" r="7" fill="#8fd069"/>`)(at(1.8, 0.05, 1.3))}`;
};

export const cooker = (p) => {
  const [x, y] = at(0.05, 0.35, 1.35);
  return `${shadow(-0.55, -0.75, 1.35, 1.5)}${block(-0.55, -0.75, 0, 1.1, 1.5, 1.05, shades(p.a))}
  ${onRight(0.55, 0.75, 1.05, `${rect(0, 0, 1.5, 0.24, p.b)}${repeat(4, (i) => `<circle cx="${0.27 + i * 0.32}" cy=".12" r=".08" fill="#fff4e0"/>`)}${rect(0.15, 0.34, 1.2, 0.56, "#4b3a3a", 'rx=".08"')}${alive(rect(0.27, 0.44, 0.96, 0.36, "#ff9d3b", 'opacity=".8" rx=".05"'))}`)}
  ${block(-0.58, -0.78, 1.05, 1.16, 1.56, 0.07, shades("#5a5560"))}${disc(0.05, -0.38, 1.13, 0.24, "#3a3640")}
  ${drum(0.05, 0.35, 1.13, 0.27, 0.3, { top: "#f4897f", left: "#d9493e" })}${drum(0.05, -0.38, 1.13, 0.22, 0.25, shades(p.c))}
  ${alive(`<path d="M${x - 5} ${y - 12}q-6-8 0-15t0-14M${x + 7} ${y - 12}q-6-8 0-15" stroke="#fff" stroke-width="3" fill="none" opacity=".75" stroke-linecap="round"/>`)}
  ${block(-0.55, -0.3, 2.75, 0.45, 0.6, 0.75, shades(p.a))}${block(-0.55, -0.7, 2.45, 0.8, 1.4, 0.3, shades(p.b))}`;
};

export const fridge = (p) => `${shadow(-0.6, -0.6, 1.4, 1.4)}${block(-0.6, -0.6, 0.05, 1.2, 1.2, 2.5, shades(p.a))}
  ${onLeft(-0.6, 0.6, 2.55, `<path d="M0 .85h1.2" stroke="${p.b}" stroke-width=".05"/>${rect(1, 0.25, 0.08, 0.45, p.m)}${rect(1, 1, 0.08, 0.7, p.m)}${rect(0.2, 1.05, 0.42, 0.4, "#fff8ea")}<path d="M.28 1.18h.25M.28 1.3h.18" stroke="#c9a15c" stroke-width=".04"/><circle cx=".4" cy="1.03" r=".05" fill="#ee5a4a"/><path d="M.3.5q.1-.18.2 0-.1.22-.2 0z" fill="#ffb02e"/>`)}
  ${block(-0.4, -0.35, 2.55, 0.8, 0.7, 0.3, shades("#d69a5b"))}`;

const chair = (x, y, side, p) => {
  const wood = shades(p.m);
  const legs = [[-0.3, -0.3], [0.22, -0.3], [-0.3, 0.22], [0.22, 0.22]].map(([a, b]) => block(x + a, y + b, 0, 0.08, 0.08, 0.5, wood)).join("");
  const seat = block(x - 0.32, y - 0.32, 0.5, 0.64, 0.64, 0.12, shades(p.c));
  const back = { back: block(x - 0.32, y - 0.34, 0.5, 0.64, 0.08, 0.85, wood), left: block(x - 0.34, y - 0.32, 0.5, 0.08, 0.64, 0.85, wood), front: block(x - 0.32, y + 0.26, 0.5, 0.64, 0.08, 0.85, wood), right: block(x + 0.26, y - 0.32, 0.5, 0.08, 0.64, 0.85, wood) }[side];
  return ["back", "left"].includes(side) ? legs + back + seat : legs + seat + back;
};
export const diningTable = (p) => `${disc(0, 0, 0, 1.7, "#3a2010", 'opacity=".16"')}${chair(0, -1.35, "back", p)}${chair(-1.35, 0, "left", p)}
  ${drum(0, 0, 0, 0.45, 0.8, shades(p.m), 0.2)}${drum(0, 0, 0.55, 1.12, 0.35, { top: p.a, left: mix(p.a, p.b, 0.4) }, 1.1)}${disc(0, 0, 0.91, 0.8, p.c)}
  ${drum(-0.1, -0.1, 0.92, 0.2, 0.3, shades("#ffffff"))}${drum(0.5, 0.2, 0.92, 0.22, 0.2, { top: "#ffd5de", left: "#f2a9b8" })}${drum(-0.35, 0.55, 0.92, 0.12, 0.14, shades("#5fb0dc"))}
  ${chair(1.35, 0, "right", p)}${chair(0, 1.35, "front", p)}`;

export const pendants = (p) => [-1.1, 0, 1.1].map((x) => {
  const [cx, cy] = at(x, 0, 2.7);
  return `<path d="M${cx} ${cy - 20}v-46" stroke="#6b5a48" stroke-width="2.5"/>${glow(x, 0, 2.6, 34)}<ellipse cx="${cx}" cy="${cy}" rx="9" ry="6" fill="#fff3b8"/><path d="M${cx - 21} ${cy}q2-24 21-25 19 1 21 25-21 9-42 0z" fill="${p.a}"/><path d="M${cx - 21} ${cy}q2-24 21-25-12 8-12 29-6-1-9-4z" fill="${p.c}"/>`;
}).join("");

// ---- bedroom ----

export const bed = (p) => {
  const wood = shades(p.m);
  return `${shadow(-1.7, -2.1, 3.6, 4.3)}${block(-1.7, -2.1, 0, 3.4, 0.22, 1.6, shades(p.b))}${onLeft(-1.7, -1.88, 1.6, repeat(3, (i) => rect(0.15 + i * 1.07, 0.12, 0.95, 0.8, p.c, 'rx=".12"')))}
  ${block(-1.6, -1.88, 0.05, 3.2, 3.95, 0.35, wood)}${block(-1.5, -1.85, 0.4, 3, 3.85, 0.32, CREAM)}
  ${[-1.3, 0.15].map((x) => `${block(x, -1.75, 0.72, 1.15, 0.7, 0.22, shades("#ffffff"))}`).join("")}
  ${block(-1.56, -0.75, 0.42, 3.12, 2.8, 0.42, shades(p.a))}${face([[-1.56, -0.75, 0.86], [1.56, -0.75, 0.86], [1.56, -0.2, 0.86], [-1.56, -0.2, 0.86]], p.c)}
  ${onFloor(-1.56, -0.2, 0.86, repeat(9, (i) => `<circle cx="${0.5 + (i % 3) * 1.05}" cy="${0.4 + Math.floor(i / 3) * 0.75}" r=".16" fill="#fff" opacity=".85"/><circle cx="${0.5 + (i % 3) * 1.05}" cy="${0.4 + Math.floor(i / 3) * 0.75}" r=".06" fill="${p.b}"/>`))}`;
};

export const wardrobe = (p) => `${shadow(-0.6, -1.1, 1.4, 2.2)}${block(-0.6, -1.1, 0, 1.2, 2.2, 2.6, shades(p.a))}
  ${onRight(0.6, 1.1, 2.6, `${[0.08, 1.14].map((x) => `${rect(x, 0.1, 0.98, 1.75, p.c, `stroke="${p.b}" stroke-width=".04" rx=".06"`)}${rect(x + 0.14, 0.26, 0.7, 1.43, "none", `stroke="${p.a}" stroke-width=".06" rx=".2"`)}`).join("")}${rect(0.08, 1.95, 2.04, 0.5, p.c, `stroke="${p.b}" stroke-width=".04" rx=".06"`)}<circle cx=".98" cy="1" r=".06" fill="${p.m}"/><circle cx="1.22" cy="1" r=".06" fill="${p.m}"/><circle cx="1.1" cy="2.2" r=".06" fill="${p.m}"/>`)}
  ${block(-0.68, -1.18, 2.6, 1.36, 2.36, 0.14, shades(p.b))}${block(-0.4, -0.6, 2.74, 0.8, 1.1, 0.4, shades("#f2a9b8"))}`;

export const nightstand = (p) => `${shadow(-0.5, -0.45, 1.15, 1.05)}${block(-0.5, -0.45, 0.08, 1, 0.9, 0.75, shades(p.a))}
  ${onLeft(-0.5, 0.45, 0.83, `${rect(0.08, 0.08, 0.84, 0.26, p.c, 'rx=".04"')}${rect(0.08, 0.4, 0.84, 0.26, p.c, 'rx=".04"')}<circle cx=".5" cy=".21" r=".05" fill="${p.m}"/><circle cx=".5" cy=".53" r=".05" fill="${p.m}"/>`)}
  ${block(-0.55, -0.5, 0.83, 1.1, 1, 0.08, shades(p.b))}${glow(-0.1, -0.1, 1.6, 40)}${drum(-0.1, -0.1, 0.91, 0.13, 0.3, shades("#6cc3b0"))}
  ${(([x, y]) => `<path d="M${x - 9} ${y - 18}h18l8 20q-17 7-34 0z" fill="#ffe9ae"/>`)(at(-0.1, -0.1, 1.35))}${block(0.12, 0.05, 0.91, 0.35, 0.28, 0.08, shades("#e2574c"))}`;

// ---- garden ----

// The terrace between the rooms, and stones that lead to the gate.
const STONES = [[12.6, 17.6], [13.4, 18.6], [12.7, 19.5], [13.5, 20.4], [12.8, 21.4], [13.6, 22.3]];
export const path = (p) => `${block(-3.9, -4.1, 0, 8, 7.8, 0.06, shades(p.b))}
  ${repeat(64, (i) => face([[-3.8 + (i % 8) * 0.98, -4 + Math.floor(i / 8) * 0.96, 0.07], [-2.9 + (i % 8) * 0.98, -4 + Math.floor(i / 8) * 0.96, 0.07], [-2.9 + (i % 8) * 0.98, -3.12 + Math.floor(i / 8) * 0.96, 0.07], [-3.8 + (i % 8) * 0.98, -3.12 + Math.floor(i / 8) * 0.96, 0.07]], (i * 5 + Math.floor(i / 8) * 3) % 4 ? p.a : p.c))}
  ${STONES.map(([x, y]) => `${disc(x - 15.4, y - 13.2, 0, 0.62, p.b)}${disc(x - 15.4, y - 13.2, 0.1, 0.58, p.a)}${disc(x - 15.5, y - 13.3, 0.1, 0.28, p.c)}`).join("")}`;

const post = (x, y, p) => block(x - 0.09, y - 0.09, 0, 0.18, 0.18, 0.95, { top: p.c, left: p.a, right: p.b });
export const fence = (p) => {
  const rail = (x, y, w, d) => [0.3, 0.65].map((z) => block(x, y, z, w, d, 0.1, { top: p.c, left: p.a, right: p.b })).join("");
  // Two sides of the garden, with a gate in the longer one.
  return `${rail(17.6, -22, 0.06, 32.2)}${repeat(41, (i) => post(17.6, -22 + i * 0.8, p))}
  ${rail(-17.7, 10.1, 14.6, 0.06)}${repeat(19, (i) => post(-17.6 + i * 0.8, 10.15, p))}${rail(-1.1, 10.1, 18.7, 0.06)}${repeat(22, (i) => post(-1 + i * 0.88, 10.15, p))}
  ${block(-3.2, 10, 0, 0.25, 0.25, 1.9, shades(p.b))}${block(-1.25, 10, 0, 0.25, 0.25, 1.9, shades(p.b))}${block(-3.4, 10, 1.9, 2.6, 0.25, 0.2, shades(p.a))}
  ${[-3.1, -2.6, -2.1, -1.6, -1.1].map((x, i) => { const [cx, cy] = at(x, 10.1, 2.15); return `<circle cx="${cx}" cy="${cy}" r="11" fill="#5da63a"/><circle cx="${cx}" cy="${cy - 3}" r="6" fill="${i % 2 ? "#ff9d3b" : "#ee8098"}"/>`; }).join("")}`;
};

const ball = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
export const tree = (p, fruit = true) => `<ellipse cx="4" cy="2" rx="62" ry="24" fill="#2f5416" opacity=".28"/><path d="M-10 4q5-34-2-70l24-2q-6 40 4 72-13 7-26 0z" fill="#a56a3c"/><path d="M-3 2q4-34 0-62" stroke="#c98d5c" stroke-width="4" fill="none"/>
  ${[[-36, -92, 33], [36, -94, 34], [0, -84, 34], [0, -126, 42]].map(([x, y, r]) => ball(x, y, r, p.b)).join("")}${[[-40, -98, 27], [30, -102, 29], [-4, -92, 28], [-3, -134, 35]].map(([x, y, r]) => ball(x, y, r, p.a)).join("")}${[[-46, -108, 12], [22, -114, 13], [-14, -148, 16]].map(([x, y, r]) => ball(x, y, r, p.c)).join("")}
  ${fruit ? [[-30, -84], [14, -100], [44, -88], [-14, -116], [22, -138], [-52, -92]].map(([x, y]) => ball(x, y, 6, p.m) + ball(x - 2, y - 2, 2, "#fff")).join("") : ""}`;

export const flowers = (p) => `${block(-3.4, -0.6, 0, 6.8, 1.2, 0.18, shades("#a9703f"))}${face([[-3.25, -0.48, 0.19], [3.25, -0.48, 0.19], [3.25, 0.48, 0.19], [-3.25, 0.48, 0.19]], "#6e4526")}
  ${repeat(22, (i) => {
    const [x, y] = at(-3.05 + Math.floor(i / 2) * 0.61, i % 2 ? 0.26 : -0.26, 0.2);
    const colour = [p.a, p.c, p.b][i % 3];
    return `<ellipse cx="${x}" cy="${y - 4}" rx="13" ry="9" fill="${i % 2 ? "#5da63a" : "#74bd4b"}"/>${repeat(5, (n) => ball((x + Math.cos(n * 1.257) * 5).toFixed(1), (y - 17 + Math.sin(n * 1.257) * 5).toFixed(1), 4.4, colour))}${ball(x, y - 17, 3.4, "#fff2a8")}`;
  })}`;

export const fountain = (p) => {
  const [x, y] = at(0, 0, 1.75);
  const stone = { top: p.c, left: p.a };
  return `${disc(0, 0, 0, 1.95, "#2f5416", 'opacity=".22"')}${drum(0, 0, 0, 1.75, 0.5, stone)}${disc(0, 0, 0.47, 1.55, "#4fb4e2")}${disc(-0.1, -0.1, 0.47, 1.2, "#7fd0f0")}
  ${drum(0, 0, 0.4, 0.28, 0.75, stone, 0.2)}${drum(0, 0, 1.05, 0.35, 0.3, stone, 0.85)}${disc(0, 0, 1.33, 0.72, "#7fd0f0")}${drum(0, 0, 1.3, 0.16, 0.4, stone, 0.12)}
  ${alive(`<g fill="none" stroke="#d6f3ff" stroke-width="4" stroke-linecap="round"><path d="M${x} ${y}q-3-24-20-6-6 8-6 18M${x} ${y}q3-24 20-6 6 8 6 18M${x} ${y}v-15"/><path d="M${x - 36} ${y + 18}q-9 12-9 30M${x + 36} ${y + 18}q9 12 9 30M${x - 16} ${y + 32}v22M${x + 16} ${y + 32}v22" stroke-width="3"/></g>`)}`;
};

export const bench = (p) => {
  const [wood, iron] = [shades(p.a), shades(p.m)];
  return `${shadow(-1.3, -0.45, 2.7, 1.1)}${[-1.2, 1.08].map((x) => block(x, -0.4, 0, 0.12, 0.12, 1.2, iron) + block(x, 0.25, 0, 0.12, 0.12, 0.5, iron)).join("")}
  ${[0.65, 0.95].map((z) => block(-1.3, -0.4, z, 2.6, 0.08, 0.2, wood)).join("")}${[-0.3, 0, 0.27].map((y) => block(-1.3, y, 0.48, 2.6, 0.22, 0.08, wood)).join("")}
  ${block(-1, -0.25, 0.56, 0.6, 0.2, 0.5, shades("#fff2cf"))}`;
};

// Lights on poles, all around the terrace.
export const lights = (p) => {
  const corners = [[-3.9, -4], [4.1, -4], [4.1, 3.7], [-3.9, 3.7]];
  const string = ([x1, y1], [x2, y2], n) => repeat(7, (i) => {
    const t = (i + 0.5) / 7;
    const [x, y] = at(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 3 - Math.sin(t * Math.PI) * 0.7);
    return `${alive(ball(x.toFixed(1), (y + 8).toFixed(1), 15, "#fff0a8").replace("/>", ' opacity=".35"/>'))}<ellipse cx="${x.toFixed(1)}" cy="${(y + 8).toFixed(1)}" rx="5" ry="7" fill="${[p.a, p.c, p.b][(i + n) % 3]}"/>`;
  }) + (([[a, b], [c, d]]) => `<path d="M${a} ${b}Q${(a + c) / 2} ${(b + d) / 2 + 46} ${c} ${d}" fill="none" stroke="#5e4c3a" stroke-width="2"/>`)([at(x1, y1, 3), at(x2, y2, 3)]);
  return `${corners.map(([x, y]) => block(x - 0.07, y - 0.07, 0, 0.14, 0.14, 3.05, shades("#8f6a45"))).join("")}${corners.map((corner, i) => string(corner, corners[(i + 1) % 4], i)).join("")}`;
};
