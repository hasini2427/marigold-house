// levels.js
// The boards. In a map:
//   .  a tile        #  a hole
//   b  a box         B  a box with two layers
//   d  dust          D  thick dust (two layers)
//   r  a tied tile
// "collect" says how many of each tile to gather. Boxes, dust and ropes on the
// map become goals by themselves. "moves" was set by letting a simple computer
// player try each level hundreds of times (see tests/balance.mjs).

export const TILES = ["apple", "marigold", "leaf", "cup", "cushion"];

const MAPS = {
  open6: [".......", ".......", ".......", ".......", ".......", "......."],
  open: ["........", "........", "........", "........", "........", "........", "........"],
  corners: ["#......#", "........", "........", "........", "........", "........", "#......#"],
  shelf: ["........", "........", "........", "........", "........", "bbbbbbbb"],
  boxes: ["........", "........", "...bb...", "..bbbb..", "...bb...", "........", "........"],
  sides: ["b......b", "b......b", "b......b", "........", "b......b", "b......b", "b......b"],
  dusty: ["........", "........", "..dddd..", "..dddd..", "..dddd..", "........", "........"],
  dustFrame: ["dddddddd", "d......d", "d......d", "d......d", "d......d", "d......d", "dddddddd"],
  heart: ["#..##..#", "........", "........", "dddddddd", "#dddddd#", "##dddd##", "###dd###"],
  ropes: ["........", "........", "r.r..r.r", "........", "r.r..r.r", "........", "........"],
  ropeLine: ["........", "........", "........", "rrrrrrrr", "........", "........", "........"],
  donut: ["........", "........", "..####..", "..####..", "........", "........", "........"],
  thick: ["........", "........", ".BB..BB.", ".BB..BB.", "........", "........", "........"],
  stairs: ["b.......", "bb......", "bbb.....", "bbbb....", "bbbbb...", "........", "........"],
  windows: ["........", ".dd..dd.", ".dd..dd.", "........", ".dd..dd.", ".dd..dd.", "........"],
  boxDust: ["........", "........", "........", "bdbddbdb", "........", "dddddddd", "........"],
  cross: ["##....##", "##....##", "........", "...dd...", "...dd...", "........", "##....##", "##....##"],
  attic: ["###..###", "##....##", "#......#", "........", "r......r", "dddddddd", "bbbbbbbb"],
  heavy: ["........", "........", "........", "BbBbBbBb", "........", "D.D..D.D", "........"],
  garden: ["........", "..r..r..", ".dDddDd.", "........", ".dDddDd.", "..r..r..", "........"],
};

const [apple, marigold, leaf, cup, cushion] = TILES;

// [map, tiles to collect, number of colours, moves]
const PLAN = [
  ["open6", { [apple]: 24 }, 4, 17],
  ["open6", { [marigold]: 26, [leaf]: 26 }, 4, 20],
  ["shelf", {}, 4, 19],
  ["corners", { [cup]: 20, [apple]: 20 }, 5, 23],
  ["dusty", {}, 5, 15],
  ["boxes", { [leaf]: 15 }, 5, 15],
  ["donut", { [cushion]: 22 }, 5, 26],
  ["sides", {}, 5, 25],
  ["heart", {}, 5, 30],
  ["ropes", { [marigold]: 18 }, 5, 25],
  ["windows", {}, 5, 19],
  ["thick", {}, 5, 19],
  ["corners", { [apple]: 24, [leaf]: 24 }, 5, 24],
  ["ropeLine", {}, 5, 20],
  ["cross", { [cup]: 15 }, 4, 14],
  ["stairs", {}, 5, 22],
  ["dustFrame", {}, 5, 33],
  ["boxDust", {}, 5, 20],
  ["attic", {}, 4, 16],
  ["heavy", {}, 5, 25],
  ["garden", {}, 5, 20],
  ["open", { [apple]: 25, [marigold]: 25, [cup]: 25 }, 5, 25],
  ["shelf", { [cushion]: 25 }, 5, 24],
  ["dusty", { [leaf]: 25 }, 5, 20],
  ["boxes", { [cup]: 25 }, 5, 21],
  ["heart", { [apple]: 20 }, 5, 27],
  ["thick", { [marigold]: 20 }, 5, 18],
  ["ropes", { [leaf]: 20, [cup]: 20 }, 5, 21],
  ["donut", { [apple]: 24, [cushion]: 24 }, 5, 27],
  ["windows", { [marigold]: 24 }, 5, 20],
  ["sides", { [leaf]: 25 }, 5, 26],
  ["garden", { [cup]: 20 }, 5, 20],
  ["stairs", { [apple]: 25 }, 5, 23],
  ["heavy", { [cushion]: 20 }, 5, 25],
  ["dustFrame", { [leaf]: 20 }, 5, 30],
  ["cross", { [apple]: 18, [cup]: 18 }, 4, 14],
  ["attic", { [marigold]: 20 }, 4, 16],
  ["boxDust", { [cushion]: 24 }, 5, 22],
  ["ropeLine", { [apple]: 20, [leaf]: 20 }, 5, 21],
  ["open", { [apple]: 24, [marigold]: 24, [leaf]: 24, [cup]: 24 }, 5, 24],
];

export const LEVEL_COUNT = PLAN.length;

// After the last level, the harder half comes round again.
export function getLevel(number) {
  const half = LEVEL_COUNT / 2;
  const index = number <= LEVEL_COUNT ? number - 1 : half + ((number - 1) % half);
  const [name, collect, kinds, moves] = PLAN[index];
  const map = MAPS[name];
  const count = (letters) => map.join("").split("").filter((letter) => letters.includes(letter)).length;
  const goals = { ...collect, box: count("bB"), dust: count("dD"), rope: count("r") };
  for (const key of Object.keys(goals)) if (!goals[key]) delete goals[key];
  return { number, map, kinds, moves, goals };
}
