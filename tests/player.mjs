// player.mjs
// A simple computer player, used to test the rules and to balance the levels.

import { Board } from "../js/board.js";
import { getLevel, TILES } from "../js/data/levels.js";
import { allDone, countStep } from "../js/goals.js";

// Random numbers that are the same on every run.
export function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Plays one level and returns the number of moves it took. It looks for a move
// next to something useful, and otherwise plays any move.
export function playLevel(number, seed, onStep = () => {}) {
  const random = seeded(seed);
  const level = getLevel(number);
  const goals = { ...level.goals };
  const board = new Board({ ...level, random });
  board.wants = (cell) => cell.tile && goals[TILES[cell.tile.kind]] > 0;
  const useful = ([r, c]) => [[0, 0], [0, 1], [1, 0], [0, -1], [-1, 0]].some(([y, x]) => {
    const cell = board.at(r + y, c + x);
    return cell && (cell.box || cell.dust || cell.rope);
  }) || board.wants(board.at(r, c));

  for (let used = 1; used <= 300; used += 1) {
    const moves = board.moves();
    const good = moves.filter(([a, b]) => useful(a) || useful(b));
    const list = good.length && random() < 0.75 ? good : moves;
    const [a, b] = list[Math.floor(random() * list.length)];
    const steps = String(a) === String(b) ? board.tap(a) : board.swap(a, b);
    if (!steps) throw new Error(`level ${number}: a listed move did nothing`);
    for (const step of steps) {
      countStep(goals, step);
      onStep(board, step);
    }
    onStep(board, null);
    if (allDone(goals)) return used;
  }
  return Infinity;
}
