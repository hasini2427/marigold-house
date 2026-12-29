// scene.js
// Draws a whole room: walls, floor and everything that has been placed.
// "choices" says which style was picked: { sofa: 1 }. Tasks without a choice
// are drawn old and dusty.

import { ROOMS } from "../data/rooms.js";
import { COLOURS } from "./colours.js";

const BACK = { left: 190, right: 1110, floor: 500 };   // the corners of the back wall
const EYE = { x: 650, y: 161 };                        // where the floor lines meet

// The x on the floor at height y, for a line that starts at x on the back wall.
const floorX = (x, y) => (EYE.x + ((x - EYE.x) * (y - EYE.y)) / (BACK.floor - EYE.y)).toFixed(1);

function floor(p, pattern, old) {
  const rows = pattern === "checks" ? [500, 524, 554, 592, 640, 702, 800] : [500, 545, 610, 700, 800];
  const count = pattern === "checks" ? 14 : 18;
  const width = (BACK.right - BACK.left) / 10;
  const start = EYE.x - (width * count) / 2;
  let out = `<rect y="500" width="1300" height="300" fill="${p.a}"/>`;
  for (let row = 0; row < rows.length - 1; row += 1) {
    for (let i = 0; i < count; i += 1) {
      const [x1, x2] = [start + i * width, start + (i + 1) * width];
      const [y1, y2] = [rows[row], rows[row + 1]];
      const mix = pattern === "checks" ? (row + i) % 2 : (i * 7 + row * 5) % 4;
      const fill = mix === 0 ? p.c : p.a;
      const opacity = pattern === "checks" ? 1 : [0.55, 1, 0.9, 1][mix];
      out += `<path d="M${floorX(x1, y1)} ${y1}L${floorX(x2, y1)} ${y1} ${floorX(x2, y2)} ${y2} ${floorX(x1, y2)} ${y2}z" fill="${fill}" fill-opacity="${opacity}" stroke="${p.b}" stroke-opacity=".45" stroke-width="2"/>`;
    }
  }
  if (old) out += '<g fill="#6b5a45" opacity=".55"><path d="M420 620l60-16 50 20-40 26-66-6zM860 690l70-20 64 22-52 30-70-8z"/></g><path d="M250 720l40-30 24 30 44-24" stroke="#6b5a45" stroke-width="5" fill="none"/>';
  return out;
}

function walls(p, pattern, old) {
  const art = {
    stripes: `<rect width="56" height="56" fill="${p.c}"/><rect width="28" height="56" fill="${p.a}" opacity=".55"/>`,
    dots: `<rect width="56" height="56" fill="${p.c}"/><circle cx="14" cy="14" r="7" fill="${p.a}" opacity=".7"/><circle cx="42" cy="42" r="7" fill="${p.a}" opacity=".7"/>`,
    flowers: `<rect width="56" height="56" fill="${p.c}"/><g fill="${p.a}" opacity=".75">${[[16, 16], [44, 44]].map(([x, y]) => `<circle cx="${x - 5}" cy="${y}" r="5"/><circle cx="${x + 5}" cy="${y}" r="5"/><circle cx="${x}" cy="${y - 5}" r="5"/><circle cx="${x}" cy="${y + 5}" r="5"/>`).join("")}</g><circle cx="16" cy="16" r="3" fill="#fff"/><circle cx="44" cy="44" r="3" fill="#fff"/>`,
  }[pattern];
  const trim = old ? "#a3957f" : "#fffaf0";
  const edge = old ? "#7d705d" : "#dcc7a4";
  return `<pattern id="paper" width="56" height="56" patternUnits="userSpaceOnUse">${art}</pattern>
    <path d="M0 0H1300V640L1110 500H190L0 640z" fill="url(#paper)"/>
    <path d="M0 0H190V500L0 640z" fill="#5b3a22" opacity=".13"/><path d="M1300 0H1110V500l190 140z" fill="#5b3a22" opacity=".2"/>
    <path d="M190 392H1110V500H190zM190 392L0 504V640L190 500zM1110 392l190 112v136l-190-140z" fill="${trim}"/>
    <path d="M190 392L0 504V640L190 500zM1110 392l190 112v136l-190-140z" fill="#5b3a22" opacity=".1"/>
    <path d="M0 504L190 392H1110l190 112" fill="none" stroke="${edge}" stroke-width="9"/><path d="M0 634L190 494H1110l190 140" fill="none" stroke="${edge}" stroke-width="14"/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="${206 + i * 101}" y="412" width="80" height="66" rx="5" fill="none" stroke="${edge}" stroke-width="4"/>`).join("")}
    <path d="M0 0H1300V26L1110 56H190L0 26z" fill="${trim}"/><path d="M0 28L190 58H1110l190-30" fill="none" stroke="${edge}" stroke-width="6"/>
    ${old ? '<g fill="#8d806c" opacity=".6"><path d="M380 130l60 20-10 60-54 26-20-60zM880 90l70 10 10 70-60 10z"/></g><path d="M790 230l24 40-16 30 30 44" stroke="#6b5f4e" stroke-width="5" fill="none"/>' : ""}`;
}

const sky = `<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#7fd0f5"/><stop offset="1" stop-color="#dff5ff"/></linearGradient>
  <rect width="1300" height="800" fill="url(#sky)"/><circle cx="1010" cy="170" r="92" fill="#fff6c9" opacity=".6"/><circle cx="1010" cy="170" r="58" fill="#ffdf63"/>
  <g fill="#fff"><ellipse cx="330" cy="150" rx="96" ry="28"/><ellipse cx="372" cy="126" rx="54" ry="34"/><ellipse cx="760" cy="232" rx="76" ry="20"/><ellipse cx="730" cy="216" rx="38" ry="22"/></g>
  <path d="M0 440q190-120 400-40t420-30 480 30v400H0z" fill="#a5dc7c"/>`;
const lawn = (old) => `<path d="M0 500q320-34 650-10t650 0v310H0z" fill="${old ? "#a9b06a" : "#7cc653"}"/><path d="M0 640q340-40 660 0t640-10v170H0z" fill="${old ? "#98a05c" : "#6ab744"}"/>`;

const cobweb = `<g stroke="#f4efe4" stroke-width="3" fill="none" opacity=".75"><path d="M-46-40L46 40M46-40L-46 40M0-52V52M-56 0H56M-30-27Q0-14 30-27 16 0 30 27 0 14-30 27-16 0-30-27M-14-12Q0-6 14-12 8 0 14 12 0 6-14 12-8 0-14-12"/></g>`;
const weeds = `<g stroke="#8d8b4a" stroke-width="7" fill="none" stroke-linecap="round"><path d="M-40 0q-4-34-20-44M-26 0q4-40-4-62M-8 0q8-30 24-42"/></g>`;

function placed(task, colour, isOld, outside) {
  const art = task.draw(isOld ? COLOURS.old : COLOURS[colour]);
  const wide = ["path", "fence", "lights", "rug"].includes(task.id);
  const cover = !isOld || wide ? "" : `<g transform="translate(-40 ${task.id === "window" || task.id === "pictures" || task.id === "pendants" ? 0 : -100})">${outside ? weeds : cobweb}</g>`;
  const tilt = isOld && !wide ? "rotate(-2.5)" : "";
  return `<g class="item ${isOld ? "is-old" : ""}" data-task="${task.id}" transform="translate(${task.x} ${task.y}) scale(${task.size}) ${tilt}"><g class="item-art">${art}${cover}</g></g>`;
}

export function sceneSVG(roomId, choices = {}) {
  const room = ROOMS[roomId];
  const pick = (id) => {
    const task = room.tasks.find((item) => item.id === id);
    const style = task.styles[choices[id]];
    return style ? [COLOURS[style[1]], style[2], false] : [COLOURS.old, id === "floor" ? "boards" : "stripes", true];
  };
  const base = room.outside
    ? sky + lawn(!Object.keys(choices).length)
    : `<g data-task="walls">${walls(...pick("walls"))}</g><g data-task="floor">${floor(...pick("floor"))}</g>`;
  const items = room.tasks
    .filter((task) => typeof task.draw === "function")
    // Things on the wall or flat on the ground first, then from back to front.
    .sort((a, b) => depth(a) - depth(b))
    .map((task) => placed(task, task.styles[choices[task.id]]?.[1], !(task.id in choices), room.outside))
    .join("");
  const light = !room.outside && "window" in choices ? '<path d="M560 420L740 420 1010 800H420z" fill="#fff3b0" opacity=".2"/>' : "";
  return `<svg class="scene" viewBox="0 0 1300 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${room.name}">${base}${items}${light}</svg>`;
}

const FLAT = ["window", "pictures", "path", "rug"];
const depth = (task) => (FLAT.includes(task.id) ? FLAT.indexOf(task.id) : ["pendants", "lights"].includes(task.id) ? 2000 : task.y);
