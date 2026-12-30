// scene.js
// Draws the whole house and its garden, seen from above at an angle.
// "rooms" says which styles were picked: { living: { sofa: 1 } }. Tasks without
// a choice are drawn old and dusty.

import { ROOMS } from "../data/rooms.js";
import { COLOURS } from "./colours.js";
import { tree } from "./furniture.js";
import { at, block, disc, face, mix, onLeft, onRight, shades } from "./iso.js";

export const WORLD = { x: -1250, y: -850, width: 3200, height: 2250 };   // the whole picture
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
// Trees all around the house, each a little off its place in the row.
const FOREST = [];
for (let row = 0; row < 24; row += 1) for (let column = 0; column < 20; column += 1) {
  // From a place on the screen back to a place on the grid.
  const sx = WORLD.x + column * 168 + (row % 2) * 84 + ((column * 37 + row * 53) % 60) - 30;
  const sy = WORLD.y + row * 104 + ((column * 29 + row * 17) % 40);
  const [x, y] = [(sx / 32 + sy / 16) / 2, (sy / 16 - sx / 32) / 2];
  if (x < -4 || y < -13 || x > 35 || y > 27) FOREST.push([x, y]);
}

function ground(old) {
  const grass = old ? ["#a3ad62", "#959f55", "#b5bc78"] : ["#7cc653", "#6ab744", "#92d568"];
  return `<rect x="${WORLD.x}" y="${WORLD.y}" width="${WORLD.width}" height="${WORLD.height}" fill="${grass[0]}"/>
    ${repeat(40, (i) => disc(((i * 7.3) % 50) - 10, ((i * 11.9) % 48) - 16, 0, 1.6 + (i % 3) * 0.9, grass[1 + (i % 2)], 'opacity=".45"'))}
    ${repeat(70, (i) => { const [x, y] = at(((i * 5.7) % 46) - 8, ((i * 9.1) % 44) - 14); return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-4-9m4 9v-11m0 11l5-8" stroke="${grass[1]}" stroke-width="2.5" stroke-linecap="round"/>`; })}`;
}
// One tree is drawn once, and <use> repeats it.
const TREE = `<defs><g id="green-tree">${tree(GREEN, false)}</g></defs>`;
const trees = (list) => [...list].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([x, y], i) => { const [a, b] = at(x, y); return `<use href="#green-tree" transform="translate(${a.toFixed(0)} ${b.toFixed(0)}) scale(${1 + (i % 3) * 0.14})"/>`; }).join("");

// ---- everything together ----

function pin(roomId, text) {
  const [x, y] = middleOf(ROOMS[roomId]);
  const width = text.length * 11 + 34;
  return `<g class="pin" data-pin="${roomId}" transform="translate(${x} ${y - 30})"><g><path d="M-9 17h18l-9 13z" fill="#f5923e"/><rect x="${-width / 2}" y="-19" width="${width}" height="38" rx="19" fill="#fff6e3" stroke="#f5923e" stroke-width="4"/><text text-anchor="middle" y="6.5">${text}</text></g></g>`;
}

// "high" is how far above the floor it hangs.
const cobweb = (high = 1) => `<g stroke="#f4efe4" stroke-width="1.6" fill="none" opacity=".85" transform="translate(0 ${-high * 34})"><path d="M-20-17L20 17M20-17L-20 17M0-23V23M-24 0H24M-13-12Q0-6 13-12 7 0 13 12 0 6-13 12-7 0-13-12"/></g>`;
const FLAT = ["window", "pictures", "towels", "board", "path", "deck", "pool", "float", "rug", "mat"];
const depth = (task) => (FLAT.includes(task.id) ? FLAT.indexOf(task.id) - 90 : ["pendants", "lights"].includes(task.id) ? 900 : task.x + task.y);

function furniture(roomId, choices) {
  return ROOMS[roomId].tasks.filter((task) => typeof task.draw === "function").sort((a, b) => depth(a) - depth(b)).map((task) => {
    const colour = task.styles[choices[task.id]]?.[1];
    const [x, y] = at(task.x, task.y);
    return `<g class="item ${colour ? "" : "is-old"}" data-room="${roomId}" data-task="${task.id}" transform="translate(${x} ${y})"><g class="item-art">${task.draw(COLOURS[colour ?? "old"])}${colour || ["path", "fence", "rug", "lights", "deck", "mat", "float"].includes(task.id) ? "" : cobweb(task.z)}</g></g>`;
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
export function houseSVG(rooms, view = `${WORLD.x} ${WORLD.y} ${WORLD.width} ${WORLD.height}`, { pins = {}, only = Object.keys(ROOMS) } = {}) {
  const choices = (roomId) => rooms[roomId] ?? {};
  const base = shades("#c9a77c");
  const draw = (roomId) => (ROOMS[roomId].tasks[0].id === "floor" ? indoors : furniture)(roomId, choices(roomId));
  // Only the rooms in "only" are drawn, for pictures that show a small part.
  const inside = (list) => list.filter((roomId) => only.includes(roomId)).map(draw).join("");
  return `<svg class="scene" viewBox="${view}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Marigold House and its garden">${TREE}
    ${ground(!("path" in choices("garden")))}${trees(FOREST.filter(([x, y]) => x + y < 20))}${bush(-1.6, 9, 1, "#ffdc55")}${bush(-1.7, 13)}${bush(-1.6, -6, 0.9, "#ee8098")}${bush(-1.7, 3)}
    ${block(-0.4, -9.4, -0.3, 29.8, 17.6, 0.3, base)}${block(-0.4, 7.8, -0.3, 11.6, 9.5, 0.3, base)}
    ${inside(["library", "bathroom", "music", "kitchen", "bedroom", "study", "living"])}
    ${bush(30.8, -6, 0.9, "#ee8098")}${bush(30.8, 2)}
    ${inside(["garden", "pool"])}
    ${bush(0, 18.8, 0.9, "#ffffff")}${bush(20, 19.6, 1, "#ff9d3b")}${bush(28, 19.4, 1, "#ee8098")}${trees(FOREST.filter(([x, y]) => x + y >= 20))}
    <g class="pins">${Object.entries(pins).map(([id, text]) => pin(id, text)).join("")}</g>
  </svg>`;
}

// The middle of a room or of one object, on the screen.
export const middleOf = ({ area }) => at(area.x + area.w / 2, area.y + area.d / 2, 0.8);
export const placeOf = (room, task) => (task.x === undefined ? middleOf(room) : at(task.x, task.y, task.z ?? 0.8));

// A close look at one room and the rooms next to it, for behind the board.
export function roomPicture(rooms, roomId) {
  const { area } = ROOMS[roomId];
  const [x, y] = middleOf(ROOMS[roomId]);
  const only = Object.keys(ROOMS).filter((id) => Math.abs(ROOMS[id].area.x - area.x) < 13 && Math.abs(ROOMS[id].area.y - area.y) < 13);
  return houseSVG(rooms, `${x - 380} ${y - 240} 760 480`, { only });
}
