// house.js
// The house, Biscuit the cat, the to-do list and the big Play button.

import { catSVG } from "../art/cat.js";
import { COLOURS } from "../art/colours.js";
import { kaiSVG } from "../art/kai.js";
import { houseSVG } from "../art/scene.js";
import { tileArt } from "../art/tiles.js";
import { ROOM_ORDER, ROOMS } from "../data/rooms.js";
import { COURSES, LESSONS } from "../learning.js";
import { dragCamera, farView, moveCamera, nearView } from "../parts/camera.js";
import { openPanel } from "../parts/panel.js";
import { cardHTML } from "../parts/question.js";
import { sounds, toggleMusic, toggleSound } from "../sound.js";
import { restart, save, state } from "../state.js";
import { openLevel } from "./start.js";

const placed = (roomId) => state.rooms[roomId] ?? {};
const isFinished = (roomId) => ROOMS[roomId].tasks.every((task) => task.id in placed(roomId));
const isRoomOpen = (index) => index === 0 || isFinished(ROOM_ORDER[index - 1]);
const currentRoom = () => ROOM_ORDER.find((roomId) => !isFinished(roomId)) ?? ROOM_ORDER.at(-1);

export function houseScreen(app, show, { roomId = currentRoom(), says, near = false } = {}) {
  const room = ROOMS[roomId];
  const index = ROOM_ORDER.indexOf(roomId);
  let looking = near ? nearView(room) : farView(room);      // what the camera shows now

  app.innerHTML = `
    <div class="scene-box"></div>
    <header class="bar">
      <button class="chip" id="stars" aria-label="${state.stars} stars. Open the to-do list">${tileArt("star")}<b>${state.stars}</b></button>
      <button class="chip" id="course"><span>Learning</span> <b>${COURSES[state.course].name}</b></button>
      <span class="bar-gap"></span>
      <button class="chip" id="notes" aria-label="Notebook">${tileArt("book")}</button>
      <button class="chip" id="menu" aria-label="Menu"><b>☰</b></button>
    </header>
    <nav class="room-nav" aria-label="Rooms">
      <button class="arrow" id="before" aria-label="Previous room" ${index === 0 ? "disabled" : ""}>‹</button>
      <h1><button id="zoom">${room.name}</button></h1>
      <button class="arrow" id="after" aria-label="Next room" ${index < ROOM_ORDER.length - 1 && isRoomOpen(index + 1) ? "" : "disabled"}>›</button>
    </nav>
    <footer class="house-bottom">
      <div class="helper">${catSVG()}<p class="bubble" role="status"></p></div>
      <div class="actions">
        <button class="square-button is-kai" id="interview" aria-label="Mock interview with Kai">${kaiSVG()}<span>Interview</span></button>
        <button class="square-button" id="tasks">${tileArt("list")}<span>To do</span><i class="badge" hidden></i></button>
        <button class="big-button is-huge" id="play">Level ${state.level}</button>
      </div>
    </footer>`;

  const sceneBox = app.querySelector(".scene-box");
  const bubble = app.querySelector(".bubble");
  const next = () => room.tasks.filter((task) => !(task.id in placed(roomId)));
  const affordable = () => next().filter((task) => task.stars <= state.stars);

  // The name of each room and how far it is. Closed rooms say "Locked".
  const pins = () => Object.fromEntries(ROOM_ORDER.map((id, i) => [id, isRoomOpen(i) ? `${ROOMS[id].name} ${Object.keys(placed(id)).length}/${ROOMS[id].tasks.length}` : "Locked"]));

  function drawScene(choices = placed(roomId)) {
    sceneBox.innerHTML = houseSVG({ ...state.rooms, [roomId]: choices }, undefined, { pins: pins() });
    moveCamera(sceneBox.firstElementChild, looking, { smooth: false, shift: shift() });
  }

  // While a style is chosen on a wide screen, the picker covers the right side.
  const shift = () => (app.classList.contains("is-choosing") && innerWidth > 700 ? 0.15 : 0);

  function lookAt(view, smooth = true) {
    looking = view;
    app.classList.toggle("is-near", Boolean(view.near));
    moveCamera(sceneBox.firstElementChild, view, { smooth, shift: shift() });
  }

  function update() {
    app.querySelector("#stars b").textContent = state.stars;
    const badge = app.querySelector(".badge");
    badge.hidden = !affordable().length;
    badge.textContent = "!";
    app.querySelector("#tasks").classList.toggle("is-calling", affordable().length > 0);
  }

  function say(text, mood = "happy") {
    bubble.textContent = text;
    app.querySelector(".helper .cat").outerHTML = catSVG(mood);
  }

  // ---- the to-do list ----

  function openTasks() {
    const left = next();
    const panel = openPanel({
      title: "To do",
      className: "tasks-panel",
      html: `<p class="stars-line">You have ${tileArt("star")} <b>${state.stars}</b></p>
        <ul class="tasks">${room.tasks.map((task) => {
          const done = task.id in placed(roomId);
          return `<li class="${done ? "is-done" : ""}"><span>${task.label}</span>
            ${done ? tileArt("tick") : `<button class="big-button" data-task="${task.id}" ${task.stars > state.stars ? "disabled" : ""} aria-label="${task.label}, costs ${task.stars}">${task.stars} ${tileArt("star")}</button>`}</li>`;
        }).join("")}</ul>
        ${left.length && !affordable().length ? '<p>Win a level to get a star.</p><button class="big-button is-huge" data-close="play">Play</button>' : ""}`,
      onClose: (answer) => answer === "play" && openLevel(show),
    });
    panel.querySelectorAll("[data-task]").forEach((button) => button.addEventListener("click", () => {
      panel.close();
      chooseStyle(room.tasks.find((task) => task.id === button.dataset.task));
    }));
  }

  // ---- choosing one of three styles, with a live preview in the room ----

  function chooseStyle(task) {
    let choice = placed(roomId)[task.id] ?? 0;
    const isNew = !(task.id in placed(roomId));
    app.classList.add("is-choosing");
    app.insertAdjacentHTML("beforeend", `
      <section class="picker" aria-label="${task.label}">
        <h2>${task.label}</h2>
        <div class="styles">${task.styles.map(([name, colour], i) => `<button class="style" data-style="${i}">${thumbnail(task, colour)}<span>${name}</span></button>`).join("")}</div>
        <button class="big-button is-huge" id="keep">Choose this</button>
      </section>`);
    const picker = app.querySelector(".picker");
    // Zoom each small picture to the size of its drawing.
    picker.querySelectorAll("svg.thumb").forEach((svg) => {
      const { x, y, width, height } = svg.firstElementChild.getBBox();
      svg.setAttribute("viewBox", `${x} ${y} ${width} ${height}`);
    });

    function preview(value) {
      choice = value;
      picker.querySelectorAll(".style").forEach((button, i) => button.setAttribute("aria-pressed", i === value));
      drawScene({ ...placed(roomId), [task.id]: value });
      pop(task.id);
    }
    picker.querySelectorAll(".style").forEach((button, i) => button.addEventListener("click", () => {
      sounds.tap();
      preview(i);
    }));
    picker.querySelector("#keep").addEventListener("click", () => {
      picker.remove();
      app.classList.remove("is-choosing");
      if (isNew) state.stars -= task.stars;
      state.rooms[roomId] = { ...placed(roomId), [task.id]: choice };
      save();
      drawScene();
      lookAt(nearView(room));
      sounds.place();
      pop(task.id);
      sparkle(task.id);
      update();
      say(task.says, "joy");
      app.querySelector("#play").focus();
      if (isNew && isFinished(roomId)) {
        // Nothing can be pressed until the party starts, so it can't pop up over a level.
        app.inert = true;
        setTimeout(roomFinished, 1500);
      }
    });
    lookAt(nearView(room, task));
    preview(choice);
    picker.querySelector(".style").focus({ preventScroll: true });
  }

  function thumbnail(task, colour) {
    if (typeof task.draw === "function") return `<svg class="thumb"><g>${task.draw(COLOURS[colour])}</g></svg>`;
    const { a, c } = COLOURS[colour];
    return `<i class="swatch" style="--one:${a};--two:${c}"></i>`;
  }

  function pop(id) {
    sceneBox.querySelector(`.item[data-room="${roomId}"][data-task="${id}"] .item-art`)?.classList.add("is-new");
  }

  function sparkle(id) {
    const target = sceneBox.querySelector(`[data-room="${roomId}"][data-task="${id}"]`).getBoundingClientRect();
    const x = Math.min(Math.max(target.left + target.width / 2, 60), innerWidth - 60);
    const y = Math.min(target.top + target.height / 2, innerHeight * 0.55);
    for (let i = 0; i < 14; i += 1) {
      const star = document.createElement("i");
      star.className = "sparkle";
      star.innerHTML = tileArt("star");
      const angle = (i / 14) * Math.PI * 2;
      star.style.cssText = `left:${x}px;top:${y}px;--x:${Math.cos(angle) * (90 + (i % 3) * 50)}px;--y:${Math.sin(angle) * (70 + (i % 3) * 40)}px`;
      app.append(star);
      setTimeout(() => star.remove(), 1000);
    }
  }

  function roomFinished() {
    app.inert = false;
    sounds.win();
    const last = index === ROOM_ORDER.length - 1;
    openPanel({
      title: `${room.name} finished!`,
      html: `<div class="big-cat">${catSVG("joy")}</div><p>${room.done}</p><button class="big-button is-huge" data-close="next">${last ? "Hooray!" : `Open the ${ROOMS[ROOM_ORDER[index + 1]].name}`}</button>`,
      onClose: () => show("house", last ? { roomId } : {}),
    });
  }

  // ---- the other panels ----

  function openCourses() {
    openPanel({
      title: "What do you want to learn?",
      html: `<p>You can switch whenever you like. Your house stays the same.</p>
        <div class="courses">${Object.entries(COURSES).map(([id, course]) => `
          <button class="course" data-close="${id}" aria-pressed="${id === state.course}"><strong>${course.name}</strong><span>${course.detail}</span>
          <progress max="${LESSONS[id].length}" value="${state.learned[id]}" aria-label="Lessons finished"></progress><small>${state.learned[id]} of ${LESSONS[id].length} mini-lessons</small></button>`).join("")}</div>`,
      onClose(answer) {
        if (answer in COURSES) state.course = answer;
        save();
        show("house", { roomId, says: answer in COURSES ? `${COURSES[answer].name} it is! Press the big button to play.` : undefined });
      },
    });
  }

  function openNotes() {
    const notes = Object.keys(COURSES).map((id) => {
      let topic = "";
      const cards = LESSONS[id].slice(0, state.learned[id]).map((lesson) => {
        const heading = lesson.topic === topic ? "" : `<h4>${lesson.subject}: ${lesson.topic}</h4>`;
        topic = lesson.topic;
        return `${heading}<div class="note">${lesson.cards.map(cardHTML).join("")}</div>`;
      }).join("");
      return cards ? `<h3>${COURSES[id].name}</h3>${cards}` : "";
    }).join("");
    openPanel({ title: "Notebook", className: "notes-panel", html: notes || "<p>Everything you learn is kept here. Win a level to write the first page.</p>" });
  }

  function openMenu() {
    openPanel({
      title: "Menu",
      html: `<div class="menu"><button class="big-button is-blue" id="sound">Sound: ${state.sound ? "on" : "off"}</button>
        <button class="big-button is-blue" id="music">Music: ${state.music ? "on" : "off"}</button>
        <a class="big-button" href="internship/">Get an internship</a>
        <button class="text-button" id="restart">Start a new game</button></div>
        <p class="small">Trading lessons are for learning only. They are not financial advice.</p>`,
    }).addEventListener("click", (event) => {
      if (event.target.id === "sound") {
        toggleSound();
        event.target.textContent = `Sound: ${state.sound ? "on" : "off"}`;
      }
      if (event.target.id === "music") {
        toggleMusic();
        event.target.textContent = `Music: ${state.music ? "on" : "off"}`;
      }
      if (event.target.id === "restart") {
        event.target.outerHTML = '<p>This empties your house and your notebook. Are you sure?</p><button class="big-button is-red" id="really">Yes, start again</button>';
      }
      if (event.target.id === "really") {
        event.currentTarget.close();
        restart();
        show("house");
      }
    });
  }

  drawScene();
  lookAt(looking);
  update();
  say(says ?? (affordable().length ? "You have a star! Open the to-do list and let us fix something." : isFinished(roomId) ? "Everything here is perfect. Shall we play?" : Object.keys(placed(roomId)).length ? "Win a level to get a star for the next job." : room.hello));

  app.querySelector("#play").addEventListener("click", () => openLevel(show));
  app.querySelector("#interview").addEventListener("click", () => show("interview"));
  app.querySelector("#zoom").addEventListener("click", () => lookAt(looking.near ? farView(room) : nearView(room)));
  app.querySelector("#tasks").addEventListener("click", openTasks);
  app.querySelector("#stars").addEventListener("click", openTasks);
  app.querySelector("#course").addEventListener("click", openCourses);
  app.querySelector("#notes").addEventListener("click", openNotes);
  app.querySelector("#menu").addEventListener("click", openMenu);
  app.querySelector("#before").addEventListener("click", () => show("house", { roomId: ROOM_ORDER[index - 1], near: true }));
  app.querySelector("#after").addEventListener("click", () => show("house", { roomId: ROOM_ORDER[index + 1], near: true }));

  dragCamera(sceneBox, (view) => lookAt({ ...view, near: looking.near }, false));

  // Tap a room to go there. Tap a finished object in this room to change its style for free.
  sceneBox.addEventListener("click", (event) => {
    if (app.classList.contains("is-choosing")) return;
    const { room: tapped, task: id } = event.target.closest("[data-room]")?.dataset ?? {};
    const goal = event.target.closest("[data-pin]")?.dataset.pin ?? tapped;
    if (!goal || !isRoomOpen(ROOM_ORDER.indexOf(goal))) return;
    if (goal !== roomId) show("house", { roomId: goal, near: true });
    else if (!looking.near) lookAt(nearView(room));
    else if (id in placed(roomId)) chooseStyle(room.tasks.find((task) => task.id === id));
  });
  const onResize = () => lookAt(looking, false);
  addEventListener("resize", onResize);

  if (!state.started) {
    state.started = true;
    save();
    openCourses();
  }
  return () => removeEventListener("resize", onResize);
}
