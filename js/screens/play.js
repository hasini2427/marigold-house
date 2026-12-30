// play.js
// The match-3 screen. The rules live in board.js: this file turns taps and
// keys into moves, and plays the steps that come back as animations.

import { catSVG } from "../art/cat.js";
import { houseSVG, roomView } from "../art/scene.js";
import { powerArt, tileArt } from "../art/tiles.js";
import { Board } from "../board.js";
import { getLevel, TILES } from "../data/levels.js";
import { ROOM_ORDER, ROOMS } from "../data/rooms.js";
import { allDone, countStep } from "../goals.js";
import { nextLesson, questionMaker, teacherName } from "../learning.js";
import { askPanel, openPanel } from "../parts/panel.js";
import { showQuestion } from "../parts/question.js";
import { teacherSVG } from "../parts/teacher.js";
import { sounds, toggleSound } from "../sound.js";
import { save, state } from "../state.js";
import { goalArt, tipFor } from "./start.js";

const FULL = 28;            // tiles to clear before the next question
const EXTRA_MOVES = 5;
const COLOURS = ["#f0504a", "#ff9d2e", "#6cc04a", "#4eb0ee", "#a968dc"];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, calm.matches ? Math.min(ms, 60) : ms));

export function playScreen(app, show) {
  const level = getLevel(state.level);
  const goals = { ...level.goals };
  const board = new Board(level);
  board.wants = (cell) => cell.tile && goals[TILES[cell.tile.kind]] > 0;
  const nextQuestion = questionMaker();
  const roomId = ROOM_ORDER.find((id) => ROOMS[id].tasks.some((task) => !(task.id in (state.rooms[id] ?? {})))) ?? "garden";

  let moves = level.moves;
  let charge = FULL;        // the first question is ready at once
  let streak = 0;
  let rescues = 2;          // how often a question can give extra moves
  let busy = false;
  let over = false;
  let picked = null;        // the tile that was tapped first
  let cursor = [Math.floor(board.rows / 2), Math.floor(board.columns / 2)];
  let size = 50;
  let hintTimer;

  app.innerHTML = `
    <div class="play-back">${houseSVG(state.rooms, roomView(roomId))}</div>
    <aside class="play-side">
      <div class="moves"><small>Moves</small><b>${moves}</b></div>
      <ul class="goals" aria-label="Goals">${Object.entries(goals).map(([key, count]) => `<li data-goal="${key}">${goalArt(key)}<b>${count}</b></li>`).join("")}</ul>
      <button class="idea" aria-label="Answer a question for a power-up"><i></i>${tileArt("bulb")}<span></span></button>
      <div class="play-buttons"><button class="chip" id="quit">Leave</button><button class="chip" id="sound"></button></div>
    </aside>
    <div class="board-box">
      <div class="board" tabindex="0" role="application" aria-label="Game board. Arrow keys move, Enter picks a tile and an arrow swaps it. Enter on a power-up fires it, and Shift with an arrow swaps it.">
        <div class="cells"></div><div class="tiles"></div><div class="effects"></div><i class="cursor"></i>
      </div>
      <p class="tip" role="status">${tipFor(level.number)}</p>
    </div>`;

  const boardElement = app.querySelector(".board");
  const cellLayer = app.querySelector(".cells");
  const tileLayer = app.querySelector(".tiles");
  const effects = app.querySelector(".effects");
  const cursorElement = app.querySelector(".cursor");
  const idea = app.querySelector(".idea");
  const elements = new Map();   // tile id -> element
  const cellElements = [];

  // ---- drawing ----

  const spot = (r, c) => `translate(${c * size}px, ${r * size}px)`;

  function layout() {
    const side = innerWidth > innerHeight && innerWidth > 700;
    const width = side ? innerWidth - 300 : innerWidth - 20;
    const height = side ? innerHeight - 76 : innerHeight - 262;
    size = Math.floor(Math.min(width / board.columns, height / board.rows, 78));
    boardElement.style.setProperty("--size", `${size}px`);
    boardElement.style.width = `${size * board.columns}px`;
    boardElement.style.height = `${size * board.rows}px`;
    board.each((cell, r, c) => {
      cellElements[r][c].style.transform = spot(r, c);
      if (cell.tile) elements.get(cell.tile.id).style.transform = spot(r, c);
    });
    moveCursor(cursor);
  }

  function drawCell(r, c) {
    const { hole, box, dust, rope } = board.at(r, c);
    const element = cellElements[r][c];
    element.className = `cell ${hole ? "is-hole" : ""}`;
    element.innerHTML = `${dust ? tileArt(`dust${dust}`) : ""}${box ? tileArt(`box${box}`) : ""}`;
    if (rope) tileElementAt(r, c).insertAdjacentHTML("beforeend", `<span class="rope">${tileArt("rope")}</span>`);
  }

  const tileElementAt = (r, c) => elements.get(board.at(r, c).tile?.id);

  function addTile({ id, kind, power }, r, c) {
    const element = document.createElement("div");
    element.className = `tile ${power ? "is-power" : ""}`;
    element.innerHTML = power ? powerArt(power) : tileArt(TILES[kind]);
    element.style.transform = spot(r, c);
    tileLayer.append(element);
    elements.set(id, element);
    return element;
  }

  // Moves an element with an animation and leaves it at the end place.
  function slide(element, to, duration, easing = "ease-out") {
    const from = element.style.transform;
    element.style.transform = to;
    if (calm.matches) return Promise.resolve();
    return element.animate([{ transform: from }, { transform: to }], { duration, easing }).finished.catch(() => {});
  }

  function grow(element, from, to, duration) {
    const place = element.style.transform;
    if (calm.matches) return Promise.resolve();
    return element.animate([{ transform: `${place} scale(${from})` }, { transform: `${place} scale(${to})` }], { duration, easing: "cubic-bezier(.3,1.5,.6,1)" }).finished.catch(() => {});
  }

  function drawNumbers() {
    app.querySelector(".moves b").textContent = moves;
    app.querySelector(".moves").classList.toggle("is-low", moves <= 5);
    for (const [key, left] of Object.entries(goals)) {
      const item = app.querySelector(`[data-goal="${key}"]`);
      item.classList.toggle("is-done", left === 0);
      item.querySelector("b").innerHTML = left === 0 ? tileArt("tick") : left;
    }
    const ready = charge >= FULL;
    idea.classList.toggle("is-ready", ready && !over);
    idea.querySelector("i").style.height = `${Math.min(1, charge / FULL) * 100}%`;
    idea.querySelector("span").textContent = ready ? "Question!" : "Idea";
    app.querySelector("#sound").textContent = state.sound ? "Sound on" : "Sound off";
  }

  // ---- effects ----

  function effect(className, r, c, style = "") {
    if (calm.matches) return null;
    const element = document.createElement("i");
    element.className = className;
    element.style.cssText = `left:${(c + 0.5) * size}px;top:${(r + 0.5) * size}px;${style}`;
    effects.append(element);
    setTimeout(() => element.remove(), 700);
    return element;
  }

  function crumbs(r, c, colour, count = 5) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const far = size * (0.5 + Math.random() * 0.7);
      effect("crumb", r, c, `--x:${Math.cos(angle) * far}px;--y:${Math.sin(angle) * far}px;background:${colour}`);
    }
  }

  // A cleared goal tile flies up to its counter.
  function flyToGoal(element, key) {
    const goal = app.querySelector(`[data-goal="${key}"] svg`);
    if (!goal || calm.matches) return;
    const from = element.getBoundingClientRect();
    const to = goal.getBoundingClientRect();
    const copy = document.createElement("div");
    copy.className = "flying";
    copy.innerHTML = tileArt(key);
    copy.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
    app.append(copy);
    const move = `translate(${to.left + to.width / 2 - from.left - from.width / 2}px, ${to.top + to.height / 2 - from.top - from.height / 2}px)`;
    copy.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)", offset: 0.25 }, { transform: `${move} scale(.5)` }], { duration: 520, easing: "ease-in" })
      .finished.catch(() => {}).then(() => copy.remove());
  }

  async function showBlasts(blasts) {
    if (!blasts.length) return;
    sounds.blast();
    const flights = [];
    for (const { power, r, c, to } of blasts.slice(0, 24)) {
      if (power === "rocketRow" || power === "cross") effect("beam is-row", r, c, `--length:${size * board.columns * 2}px;--thick:${size * (power === "cross" ? 3 : 0.8)}px`);
      if (power === "rocketColumn" || power === "cross") effect("beam is-column", r, c, `--length:${size * board.rows * 2}px;--thick:${size * (power === "cross" ? 3 : 0.8)}px`);
      const rings = { bomb: 5, bigBomb: 7, rainbow: 9, all: 16 }[power];
      if (rings) effect("ring", r, c, `--wide:${rings * size}px`);
      if (power === "plane" && to) {
        const plane = effect("flight", r, c);
        if (!plane) continue;
        plane.innerHTML = tileArt("plane");
        const [x, y] = [(to[1] - c) * size, (to[0] - r) * size];
        flights.push(plane.animate([{ transform: "translate(-50%,-50%)" }, { transform: `translate(calc(-50% + ${x / 2}px), calc(-50% + ${y / 2 - size}px)) scale(1.6)` }, { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }], { duration: 480, easing: "ease-in-out" }).finished.catch(() => {}));
      }
    }
    if (blasts.some(({ power }) => ["cross", "bigBomb", "all"].includes(power)) && !calm.matches) boardElement.animate([0, -5, 5, -3, 3, 0].map((x) => ({ translate: `${x}px 0` })), 300);
    await Promise.all([wait(150), ...flights]);
  }

  // ---- playing the steps ----

  const play = {
    async clear(step, combo) {
      await showBlasts(step.blasts);
      sounds.match(combo);
      const before = { ...goals };
      countStep(goals, step);
      const gone = step.gone.map((tile) => {
        const element = elements.get(tile.id);
        elements.delete(tile.id);
        const key = TILES[tile.kind];
        if (!tile.power && before[key] > 0) flyToGoal(element, key);
        crumbs(tile.r, tile.c, tile.power ? "#ffd257" : COLOURS[tile.kind], step.gone.length > 20 ? 2 : 5);
        return grow(element, 1, 0, 170).then(() => element.remove());
      });
      step.boxes.forEach(({ r, c }) => { crumbs(r, c, "#b9783f", 7); drawCell(r, c); });
      step.dust.forEach(({ r, c }) => { crumbs(r, c, "#a98f74", 4); cellElements[r][c].innerHTML = board.at(r, c).dust ? tileArt("dust1") : ""; });
      if (step.made.length) sounds.made();
      charge += step.gone.length;
      drawNumbers();
      await Promise.all([...gone, ...step.made.map((tile) => grow(addTile(tile, tile.r, tile.c), 0.2, 1, 260))]);
    },

    async fall({ moves: falls, born }) {
      const time = (distance) => 110 + distance * 55;
      await Promise.all([
        ...falls.map(({ id, r, c, distance }) => slide(elements.get(id), spot(r, c), time(distance), "cubic-bezier(.4,0,.8,1.1)")),
        ...born.map((tile) => {
          const element = addTile(tile, tile.r - tile.drop, tile.c);
          element.animate([{ opacity: 0 }, { opacity: 1 }], 120);
          return slide(element, spot(tile.r, tile.c), time(tile.drop), "cubic-bezier(.4,0,.8,1.1)");
        }),
      ]);
    },

    async shuffle({ tiles, made }) {
      tell("No moves left, so I mixed the tiles.");
      if (made) redraw();
      await Promise.all(tiles.map(({ id, r, c }) => slide(elements.get(id), spot(r, c), 420, "ease-in-out")));
    },
  };

  // Draws every tile again from the board.
  function redraw() {
    tileLayer.innerHTML = "";
    elements.clear();
    board.each((cell, r, c) => {
      if (cell.tile) addTile(cell.tile, r, c);
      drawCell(r, c);
    });
  }

  async function playSteps(steps) {
    let combo = 0;
    for (const step of steps) {
      await play[step.type](step, combo);
      if (step.type === "clear") combo += 1;
    }
    const praise = { 4: "Nice!", 5: "Great!", 6: "Wonderful!" }[Math.min(combo, 6)];
    if (praise && !over) tell(praise);
  }

  const tell = (text) => (app.querySelector(".board-box .tip").textContent = text);

  // ---- making a move ----

  async function move(from, to) {
    if (busy || over) return;
    pick(null);
    clearTimeout(hintTimer);
    const first = tileElementAt(...from);
    const second = tileElementAt(...to);
    const isTap = String(from) === String(to);
    const steps = isTap ? board.tap(from) : board.swap(from, to);
    busy = true;
    if (!isTap && first && second) {
      sounds.swap();
      await Promise.all([slide(first, spot(...to), 150), slide(second, spot(...from), 150)]);
      if (!steps) {
        sounds.no();
        await Promise.all([slide(first, spot(...from), 150), slide(second, spot(...to), 150)]);
      }
    }
    if (steps) {
      moves -= 1;
      drawNumbers();
      await playSteps(steps);
    }
    busy = false;
    if (allDone(goals)) win();
    else if (moves <= 0) outOfMoves();
    else planHint();
  }

  function pick(place) {
    app.querySelectorAll(".is-picked, .is-hint").forEach((element) => element.classList.remove("is-picked", "is-hint"));
    picked = place;
    if (place) tileElementAt(...place)?.classList.add("is-picked");
  }

  function planHint() {
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => {
      if (busy || over || picked || document.querySelector("dialog")) return;
      const all = board.moves();
      const [from, to] = all[Math.floor(Math.random() * all.length)];
      [from, to].forEach((place) => tileElementAt(...place)?.classList.add("is-hint"));
    }, 7000);
  }

  // ---- touch and mouse: drag a tile, or tap one and then its neighbour ----

  let drag = null;
  const near = ([r1, c1], [r2, c2]) => Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;

  function placeOf(event) {
    const box = boardElement.getBoundingClientRect();
    return [Math.floor((event.clientY - box.top) / size), Math.floor((event.clientX - box.left) / size)];
  }

  boardElement.addEventListener("pointerdown", (event) => {
    const place = placeOf(event);
    if (busy || over || !board.at(...place)?.tile) return;
    boardElement.setPointerCapture(event.pointerId);
    drag = { place, x: event.clientX, y: event.clientY };
    boardElement.classList.remove("uses-keys");
    moveCursor(place);
  });
  boardElement.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const [x, y] = [event.clientX - drag.x, event.clientY - drag.y];
    if (Math.max(Math.abs(x), Math.abs(y)) < size * 0.4) return;
    const [r, c] = drag.place;
    const to = Math.abs(x) > Math.abs(y) ? [r, c + Math.sign(x)] : [r + Math.sign(y), c];
    drag = null;
    if (board.at(...to)?.tile) move([r, c], to);
  });
  boardElement.addEventListener("pointerup", () => {
    if (!drag) return;
    const { place } = drag;
    drag = null;
    choose(place);
  });
  boardElement.addEventListener("pointercancel", () => (drag = null));

  function choose(place) {
    if (busy || over) return;
    if (picked && near(picked, place)) move(picked, place);
    else if (board.at(...place).tile?.power) move(place, place);
    else {
      const same = String(picked) === String(place);
      pick(same ? null : place);
      if (!same) sounds.tap();
    }
  }

  // ---- keyboard ----

  function moveCursor([r, c]) {
    cursor = [r, c];
    cursorElement.style.transform = spot(r, c);
  }

  boardElement.addEventListener("keydown", (event) => {
    const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key];
    if (!step && event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    boardElement.classList.add("uses-keys");
    if (!step) {
      if (board.at(...cursor).tile) choose(cursor);
      return;
    }
    const to = [cursor[0] + step[0], cursor[1] + step[1]];
    if (!board.at(...to)) return;
    const from = cursor;
    moveCursor(to);
    if ((picked || event.shiftKey) && board.at(...to).tile && board.at(...from).tile) move(from, to);
    else pick(null);
  });

  // ---- questions ----

  // Returns true if the answer was right.
  const question = (title) => new Promise((resolve) => {
    const panel = openPanel({ title, className: "question-panel", closable: false, html: "<div></div>", onClose: () => resolve(right) });
    let right = false;
    showQuestion(panel.querySelector(".panel-body > div"), nextQuestion(), (answer) => {
      right = answer;
      panel.close();
    });
  });

  idea.addEventListener("click", async () => {
    if (busy || over) return;
    if (charge < FULL) {
      tell("Clear more tiles to fill the bulb. Then answer a question to win a power-up.");
      return;
    }
    busy = true;
    pick(null);
    charge = 0;
    const right = await question("Quick question");
    streak = right ? streak + 1 : 0;
    drawNumbers();
    if (right) {
      const prizes = streak >= 3 ? ["rocket", "bomb", "rainbow"] : ["rocket", "plane", "bomb"];
      const names = { rocket: "Rocket", plane: "Plane", bomb: "Bomb", rainbow: "Rainbow" };
      const prize = await askPanel({
        title: "Choose a power-up",
        closable: false,
        html: `${streak >= 3 ? "<p>Three right answers in a row!</p>" : ""}<div class="prizes">${prizes.map((name) => `<button data-close="${name}">${powerArt(name === "rocket" ? "rocketColumn" : name)}<span>${names[name]}</span></button>`).join("")}</div>`,
      });
      givePower(prize);
      tell("Tap your power-up to use it, or swap it with another one.");
    }
    busy = false;
    boardElement.focus({ preventScroll: true });
    planHint();
  });

  function givePower(name) {
    const place = board.addPower(name);
    if (!place) return null;
    redraw();
    sounds.made();
    const element = tileElementAt(...place);
    grow(element, 2.4, 1, 420);
    element.classList.add("is-hint");
    return place;
  }

  // ---- the end of a level ----

  async function outOfMoves() {
    over = true;
    drawNumbers();
    const answer = await askPanel({
      title: "Out of moves",
      closable: false,
      html: `<ul class="goals">${Object.entries(goals).filter(([, left]) => left).map(([key, left]) => `<li>${goalArt(key)}<b>${left}</b></li>`).join("")}</ul>
        ${rescues ? `<p>So close! Answer a question to get ${EXTRA_MOVES} more moves.</p><button class="big-button is-huge" data-close="ask">Answer</button>` : "<p>So close! You will get it next time.</p>"}
        <button class="${rescues ? "text-button" : "big-button is-huge"}" data-close="again">Try again</button>
        <button class="text-button" data-close="home">Go home</button>`,
    });
    if (answer === "again") return show("play");
    if (answer === "home") return show("house");
    rescues -= 1;
    const right = await question(`${EXTRA_MOVES} more moves?`);
    if (!right) return outOfMoves();
    over = false;
    moves += EXTRA_MOVES;
    drawNumbers();
    tell(`${EXTRA_MOVES} more moves. You can do it!`);
    boardElement.focus({ preventScroll: true });
    planHint();
  }

  async function win() {
    over = true;
    const { topic } = nextLesson() ?? {};
    // Save first, so nothing is lost if the page is closed during the fireworks.
    state.level += 1;
    state.stars += 1;
    if (topic) state.learned[state.course] += 1;
    save();
    drawNumbers();
    tell("You did it!");
    sounds.win();
    // Moves that are left become rockets.
    for (let i = Math.min(moves, 5); i > 0 && !calm.matches; i -= 1) {
      moves -= 1;
      drawNumbers();
      const place = givePower("rocket");
      await wait(180);
      if (place) await playSteps(board.tap(place));
    }
    const answer = await askPanel({
      title: "Level complete!",
      className: "win-panel",
      closable: false,
      html: `<div class="win-star">${tileArt("star")}</div><div class="win-cat">${teacherName() ? teacherSVG("joy") : catSVG("joy")}</div>
        <p>You won a star for the house.${topic ? ` New in your notebook: <b>${topic}</b>.` : ""}</p>
        <button class="big-button is-huge" data-close="home">Decorate</button>`,
    });
    if (answer) show("house");
  }

  // ---- start ----

  board.each((_, r, c) => {
    const element = document.createElement("div");
    (cellElements[r] ??= [])[c] = element;
    cellLayer.append(element);
  });
  redraw();
  layout();
  drawNumbers();
  planHint();
  boardElement.focus({ preventScroll: true });
  addEventListener("resize", layout);

  app.querySelector("#sound").addEventListener("click", () => {
    toggleSound();
    drawNumbers();
  });
  app.querySelector("#quit").addEventListener("click", async () => {
    if (over) return;
    const answer = await askPanel({ title: "Leave this level?", html: '<p>You will start it again next time.</p><button class="big-button is-huge" data-close="stay">Keep playing</button><button class="text-button" data-close="leave">Leave</button>' });
    if (answer === "leave") show("house");
  });

  return () => {
    over = true;
    clearTimeout(hintTimer);
    removeEventListener("resize", layout);
  };
}
