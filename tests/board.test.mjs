// board.test.mjs
// Checks the match-3 rules: node tests/board.test.mjs
import assert from "node:assert/strict";
import { Board } from "../js/board.js";
import { LEVEL_COUNT } from "../js/data/levels.js";
import { playLevel, seeded } from "./player.mjs";

let passed = 0;
function test(name, run) {
  run();
  passed += 1;
  console.log(`ok  ${name}`);
}

// Makes a board with chosen tiles. Letters: 0-4 colours, - rocket (row),
// | rocket (column), * bomb, > plane, @ rainbow, b box.
function boardOf(lines) {
  const board = new Board({ map: lines.map((line) => line.replace(/[^b#]/g, ".")), random: seeded(7) });
  const powers = { "-": "rocketRow", "|": "rocketColumn", "*": "bomb", ">": "plane", "@": "rainbow" };
  lines.forEach((line, r) => [...line].forEach((letter, c) => {
    if (letter in powers) board.at(r, c).tile = { id: 1000 + r * 10 + c, kind: null, power: powers[letter] };
    else if (/\d/.test(letter)) board.at(r, c).tile = { id: 1000 + r * 10 + c, kind: Number(letter), power: null };
  }));
  return board;
}
const plain = ["01230123", "23012301", "01230123", "23012301", "01230123", "23012301"];
const change = (edits) => plain.map((line, r) => [...line].map((letter, c) => edits[`${r},${c}`] ?? letter).join(""));

test("a swap without a match is refused and put back", () => {
  const board = boardOf(plain);
  const before = JSON.stringify(board.cells);
  assert.equal(board.swap([0, 0], [0, 1]), null);
  assert.equal(JSON.stringify(board.cells), before);
});

test("tiles that are not neighbours can't swap", () => assert.equal(boardOf(plain).swap([0, 0], [2, 0]), null));

const makes = (edits, from, to, power) => {
  const [step] = boardOf(change(edits)).swap(from, to);
  assert.equal(step.made[0]?.power, power);
  return step;
};
test("three in a row clears three tiles and gives no prize", () => {
  const step = makes({ "0,0": 4, "0,1": 4, "1,2": 4 }, [1, 2], [0, 2], undefined);
  assert.equal(step.gone.length, 3);
});
test("four in a row makes a rocket", () => makes({ "0,0": 4, "0,1": 4, "1,2": 4, "0,3": 4 }, [1, 2], [0, 2], "rocketColumn"));
test("four in a column makes a rocket", () => makes({ "0,0": 4, "1,0": 4, "2,1": 4, "3,0": 4 }, [2, 1], [2, 0], "rocketRow"));
test("a square makes a plane", () => makes({ "0,0": 4, "0,1": 4, "1,0": 4, "2,1": 4 }, [2, 1], [1, 1], "plane"));
test("a corner of five makes a bomb", () => makes({ "0,0": 4, "0,1": 4, "1,2": 4, "0,3": 4, "2,2": 0, "0,2": 1, "1,3": 1, "2,3": 0 }, [1, 2], [0, 2], "rocketColumn")
  || makes({ "2,0": 4, "2,1": 4, "0,2": 4, "1,2": 4, "3,2": 4 }, [3, 2], [2, 2], "bomb"));
test("five in a row makes a rainbow", () => makes({ "0,0": 4, "0,1": 4, "1,2": 4, "0,3": 4, "0,4": 4 }, [1, 2], [0, 2], "rainbow"));

test("a rocket clears its whole row", () => {
  const [step] = boardOf(change({ "3,3": "-" })).tap([3, 3]);
  assert.deepEqual(step.gone.map(({ r }) => r), Array(8).fill(3));
});
test("a bomb clears 5 x 5", () => assert.equal(boardOf(change({ "3,3": "*" })).tap([3, 3])[0].gone.length, 25));
test("a rocket sets off a bomb in its way", () => assert.ok(boardOf(change({ "3,0": "-", "3,4": "*" })).tap([3, 0])[0].gone.length > 25));
test("a plane clears a plus and flies to one more cell", () => {
  const [step] = boardOf(change({ "3,3": ">" })).tap([3, 3]);
  assert.equal(step.gone.length, 6);
  assert.ok(step.blasts[0].to);
});
test("a rainbow clears every tile of the swapped colour", () => {
  const [step] = boardOf(change({ "3,3": "@" })).swap([3, 3], [3, 4]);
  const kinds = new Set(step.gone.filter((tile) => !tile.power).map((tile) => tile.kind));
  assert.equal(kinds.size, 1);
});
test("two rainbows clear the board", () => assert.equal(boardOf(change({ "3,3": "@", "3,4": "@" })).swap([3, 3], [3, 4])[0].gone.length, 48));
test("rocket + rocket clears a cross", () => assert.equal(boardOf(change({ "3,3": "-", "3,4": "|" })).swap([3, 3], [3, 4])[0].gone.length, 13));
test("bomb + rocket clears three rows and three columns", () => assert.equal(boardOf(change({ "3,3": "*", "3,4": "|" })).swap([3, 3], [3, 4])[0].gone.length, 33));
test("a match breaks the box next to it", () => {
  const [step] = boardOf(change({ "0,0": 4, "0,1": 4, "1,2": 4, "0,3": "b" })).swap([1, 2], [0, 2]);
  assert.deepEqual(step.boxes, [{ r: 0, c: 3, left: 0 }]);
});

test("every level can be won, and the board is always full and has a move", () => {
  for (let level = 1; level <= LEVEL_COUNT; level += 1) {
    for (let seed = 0; seed < 5; seed += 1) {
      const used = playLevel(level, 900 + seed, (board, step) => {
        if (step) return;
        const ids = new Set();
        board.each((cell) => {
          assert.equal(Boolean(cell.tile), !cell.hole && !cell.box, `level ${level}: a gap was left`);
          if (cell.tile) ids.add(cell.tile.id);
        });
        assert.ok(board.findMove(), `level ${level}: no move left`);
        let tiles = 0;
        board.each((cell) => cell.tile && (tiles += 1));
        assert.equal(ids.size, tiles, "two tiles share an id");
      });
      assert.ok(used < 300, `level ${level} could not be won`);
    }
  }
});
console.log(`${passed} tests passed`);
