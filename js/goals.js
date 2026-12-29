// goals.js
// Counts what a step of the board has done for the goals of the level.

import { TILES } from "./data/levels.js";

export function countStep(goals, step) {
  if (step.type !== "clear") return;
  const add = (key) => key in goals && (goals[key] = Math.max(0, goals[key] - 1));
  step.gone.forEach((tile) => !tile.power && add(TILES[tile.kind]));
  step.boxes.forEach(({ left }) => left === 0 && add("box"));
  step.dust.forEach(({ left }) => left === 0 && add("dust"));
  step.ropes.forEach(() => add("rope"));
}

export const allDone = (goals) => Object.values(goals).every((left) => left === 0);
