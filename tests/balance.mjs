// balance.mjs
// Prints how many moves each level needs: node tests/balance.mjs
// To check only some levels: node tests/balance.mjs 1 10
import { LEVEL_COUNT } from "../js/data/levels.js";
import { playLevel } from "./player.mjs";

const out = [];
const [first = 1, last = LEVEL_COUNT] = process.argv.slice(2).map(Number);
for (let level = first; level <= last; level += 1) {
  const used = Array.from({ length: 150 }, (_, seed) => playLevel(level, seed)).sort((a, b) => a - b);
  // Early levels are easy (90% of tries win), later ones are harder (60%).
  const share = level <= 3 ? 0.95 : Math.max(0.6, 0.9 - level * 0.01);
  const moves = Math.min(40, Math.max(12, used[Math.floor(used.length * share)]));
  out.push(moves);
  console.log(`level ${level}: middle ${used[75]}, slowest ${used[149]} -> ${moves} moves, wins ${Math.round(used.filter((n) => n <= moves).length / 1.5)}%`);
}
console.log(out.join());
