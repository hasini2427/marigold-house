// scene.js
// Draws the whole house and its garden, seen from above at an angle.
// "rooms" says which styles were picked: { living: { sofa: 1 } }. Tasks without
// a choice are drawn old and dusty.

import { ROOMS } from "../data/rooms.js";
import { COLOURS } from "./colours.js";
import { tree } from "./furniture.js";
import { at, block, disc, face, mix, onLeft, onRight, shades } from "./iso.js";

export const WORLD = { x: -1050, y: -300, width: 2100, height: 1240 };   // the whole picture
const WALL = 2.9;                                                          // how high the walls are

const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");

function floor({ x, y, w, d }, p, pattern, old) {
  let out = face([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], p.b);
  if (pattern === "checks") {
    for (let i = 0; i < w; i += 1) for (let j = 0; j < d; j += 1) out += face([[x + i, y + j], [x + i + 1, y + j], [x + i + 1, y + j + 1], [x + i, y + j + 1]], (i + j) % 2 ? p.c : p.a, 'stroke-opacity=".3"');
  } else {
    // Long boards, each row cut in different places.
    for (let row = 0; row < d * 2; row += 1) {
      for (let start = -((row * 1.7) % 3), i = 0; start < w; start += 3, i += 1) {
        const [a, b] = [x + Math.max(start, 0) + 0.03, x + Math.min(start + 3, w) - 0.03];
        if (b > a) out += face([[a, y + row / 2 + 0.03], [b, y + row / 2 + 0.03], [b, y + row / 2 + 0.47], [a, y + row / 2 + 0.47]], mix(p.a, (row + i) % 2 ? p.c : p.b, ((row * 3 + i) % 4) * 0.13), 'stroke="none"');
      }
    }
  }
  if (old) out += [[0.3, 0.6], [0.7, 0.35], [0.55, 0.8]].map(([a, b], i) => disc(x + w * a, y + d * b, 0, 0.7 + i * 0.2, "#6b5a45", 'opacity=".4"')).join("");
  return out;
}

// The paper on one wall, "length" steps long. 0,0 is its top left corner.
function paper(length, p, pattern, old) {
  const base = `<rect width="${length}" height="${WALL}" fill="${mix(p.c, "#ffffff", 0.25)}"/>`;
  const art = {
    stripes: repeat(length * 2, (i) => (i % 2 ? "" : `<rect x="${i / 2}" width=".5" height="${WALL}" fill="${p.a}" opacity=".45"/>`)),
    dots: repeat(length * 4, (i) => `<circle cx="${Math.floor(i / 4) + (i % 2) * 0.5 + 0.25}" cy="${(i % 4) * 0.6 + 0.35}" r=".1" fill="${p.a}"/>`),
    flowers: repeat(length * 3, (i) => { const [x, y] = [Math.floor(i / 3) + (i % 2) * 0.5 + 0.25, (i % 3) * 0.75 + 0.4]; return `<path d="M${x - 0.14} ${y}h.28M${x} ${y - 0.14}v.28" stroke="${p.a}" stroke-width=".15" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r=".06" fill="#fff"/>`; }),
  }[pattern];
  const trim = old ? "#a3957f" : "#fffaf0";
  const cracks = old ? '<path d="M1.5.4l.4.5-.3.4.5.7M5 .2l-.3.6.4.3" stroke="#75695a" stroke-width=".05" fill="none"/><path d="M3 1l.8.2-.2.7-.7-.1z" fill="#8d806c" opacity=".6"/>' : "";
  return `${base}${art}${cracks}<rect y="${WALL - 0.55}" width="${length}" height=".55" fill="${trim}"/>${repeat(length, (i) => `<rect x="${i + 0.12}" y="${WALL - 0.44}" width=".76" height=".3" fill="none" stroke="#5b3a22" stroke-opacity=".18" stroke-width=".04"/>`)}<rect width="${length}" height=".1" fill="${trim}"/>`;
}

function walls({ x, y, w, d }, p, pattern, old) {
  const cap = shades(old ? "#b9ab93" : "#fff4dd");
  return `${block(x - 0.3, y - 0.3, 0, w + 0.3, 0.3, WALL, cap)}${block(x - 0.3, y - 0.3, 0, 0.3, d + 0.3, WALL, cap)}
    ${onLeft(x, y, WALL, paper(w, p, pattern, old))}${onRight(x, y + d, WALL, `${paper(d, p, pattern, old)}<rect width="${d}" height="${WALL}" fill="#5b3a22" opacity=".1"/>`)}`;
}

// ---- the ground outside ----

const bush = (x, y, size = 1, flower = "") => { const [a, b] = at(x, y); return `<g transform="translate(${a} ${b}) scale(${size})"><ellipse cx="2" cy="3" rx="36" ry="13" fill="#2f5416" opacity=".25"/><circle cx="-18" cy="-12" r="18" fill="#4c9a37"/><circle cx="17" cy="-12" r="19" fill="#438c30"/><circle cx="0" cy="-22" r="21" fill="#62b546"/><circle cx="-8" cy="-28" r="9" fill="#86cc58"/>${flower ? [[-20, -16], [2, -10], [18, -20], [-4, -34]].map(([c, d]) => `<circle cx="${c}" cy="${d}" r="5" fill="${flower}"/><circle cx="${c}" cy="${d}" r="2" fill="#fff2a8"/>`).join("") : ""}</g>`; };
const GREEN = { a: "#5fae45", b: "#3f8a32", c: "#8ad062", m: "#fff" };
const FOREST = [[-4, -4], [0, -5], [5, -6], [10, -6], [15, -5.5], [20, -5], [-6, 0], [-6.5, 5], [-6, 10], [-6.5, 15], [25, 0], [26, 6], [26, 13], [27, 20], [-7, 20], [-3, 27], [4, 28.5], [25, 25], [18, 29], [29, 10], [-9, 13], [-9, 6], [9, -9], [2, -9], [16, -9], [23, -6], [28, 2], [-9, 19], [27, 24], [-8, 25]];

function ground(old) {
  const grass = old ? ["#a3ad62", "#959f55", "#b5bc78"] : ["#7cc653", "#6ab744", "#92d568"];
  return `<rect x="${WORLD.x}" y="${WORLD.y}" width="${WORLD.width}" height="${WORLD.height}" fill="${grass[0]}"/>
    ${repeat(26, (i) => disc(((i * 7.3) % 36) - 9, ((i * 11.9) % 38) - 9, 0, 1.6 + (i % 3) * 0.9, grass[1 + (i % 2)], 'opacity=".45"'))}
    ${repeat(60, (i) => { const [x, y] = at(((i * 5.7) % 34) - 8, ((i * 9.1) % 36) - 8); return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-4-9m4 9v-11m0 11l5-8" stroke="${grass[1]}" stroke-width="2.5" stroke-linecap="round"/>`; })}`;
}
const trees = (list) => [...list].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([x, y], i) => { const [a, b] = at(x, y); return `<g transform="translate(${a} ${b}) scale(${1 + (i % 3) * 0.14})">${tree(GREEN, false)}</g>`; }).join("");

// ---- everything together ----

function pin(roomId, text) {
  const [x, y] = middleOf(ROOMS[roomId]);
  const width = text.length * 11 + 34;
  return `<g class="pin" data-pin="${roomId}" transform="translate(${x} ${y - 30})"><g><path d="M-9 17h18l-9 13z" fill="#f5923e"/><rect x="${-width / 2}" y="-19" width="${width}" height="38" rx="19" fill="#fff6e3" stroke="#f5923e" stroke-width="4"/><text text-anchor="middle" y="6.5">${text}</text></g></g>`;
}

// "high" is how far above the floor it hangs.
const cobweb = (high = 1) => `<g stroke="#f4efe4" stroke-width="1.6" fill="none" opacity=".85" transform="translate(0 ${-high * 34})"><path d="M-20-17L20 17M20-17L-20 17M0-23V23M-24 0H24M-13-12Q0-6 13-12 7 0 13 12 0 6-13 12-7 0-13-12"/></g>`;
const FLAT = ["windows", "window", "pictures", "path", "rug"];
const depth = (task) => (FLAT.includes(task.id) ? FLAT.indexOf(task.id) - 90 : ["pendants", "lights"].includes(task.id) ? 900 : task.x + task.y);

function furniture(roomId, choices) {
  return ROOMS[roomId].tasks.filter((task) => typeof task.draw === "function").sort((a, b) => depth(a) - depth(b)).map((task) => {
    const colour = task.styles[choices[task.id]]?.[1];
    const [x, y] = at(task.x, task.y);
    return `<g class="item ${colour ? "" : "is-old"}" data-room="${roomId}" data-task="${task.id}" transform="translate(${x} ${y})"><g class="item-art">${task.draw(COLOURS[colour ?? "old"])}${colour || ["path", "fence", "rug", "lights"].includes(task.id) ? "" : cobweb(task.z)}</g></g>`;
  }).join("");
}

function indoors(roomId, choices) {
  const { area, tasks } = ROOMS[roomId];
  const paint = (id, draw, plain) => {
    const style = tasks.find((task) => task.id === id).styles[choices[id]];
    return `<g data-room="${roomId}" data-task="${id}">${style ? draw(area, COLOURS[style[1]], style[2], false) : draw(area, COLOURS.old, plain, true)}</g>`;
  };
  return paint("floor", floor, "boards") + paint("walls", walls, "stripes") + furniture(roomId, choices);
}

// "view" is the part of the picture to show: "x y width height". "pins" are the
// names above the rooms: { living: "Living Room" }.
export function houseSVG(rooms, view = `${WORLD.x} ${WORLD.y} ${WORLD.width} ${WORLD.height}`, pins = {}) {
  const choices = (roomId) => rooms[roomId] ?? {};
  const base = shades("#c9a77c");
  return `<svg class="scene" viewBox="${view}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Marigold House and its garden">
    ${ground(!("path" in choices("garden")))}${trees(FOREST.filter(([x, y]) => x + y < 18))}${bush(-1.6, 9, 1, "#ffdc55")}${bush(-1.7, 13)}
    ${block(-0.4, -0.4, -0.3, 19.7, 8.6, 0.3, base)}${block(-0.4, 7.8, -0.3, 11.6, 9.5, 0.3, base)}
    ${indoors("kitchen", choices("kitchen"))}${indoors("bedroom", choices("bedroom"))}${indoors("living", choices("living"))}
    ${bush(20.6, 5.5, 0.9, "#ee8098")}${bush(20.8, 8.4)}
    ${furniture("garden", choices("garden"))}
    ${bush(0, 18.8, 0.9, "#ffffff")}${bush(20.8, 18.5, 1, "#ff9d3b")}${trees(FOREST.filter(([x, y]) => x + y >= 18))}
    <g class="pins">${Object.entries(pins).map(([id, text]) => pin(id, text)).join("")}</g>
  </svg>`;
}

// The middle of a room or of one object, on the screen.
export const middleOf = ({ area }) => at(area.x + area.w / 2, area.y + area.d / 2, 0.8);
export const placeOf = (room, task) => (task.x === undefined ? middleOf(room) : at(task.x, task.y, task.z ?? 0.8));

// A close look at one room, for behind the board and the title.
export function roomView(roomId, zoom = 1) {
  const [x, y] = middleOf(ROOMS[roomId]);
  const [width, height] = [760 / zoom, 480 / zoom];
  return `${x - width / 2} ${y - height / 2} ${width} ${height}`;
}
