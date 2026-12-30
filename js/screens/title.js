// title.js

import { catSVG } from "../art/cat.js";
import { houseSVG } from "../art/scene.js";
import { ROOMS } from "../data/rooms.js";
import { startSound } from "../sound.js";
import { save, state } from "../state.js";

export function titleScreen(app, show) {
  // The picture shows the finished house, as a promise.
  const finished = Object.fromEntries(Object.entries(ROOMS).map(([id, room]) => [id, Object.fromEntries(room.tasks.map((task, i) => [task.id, i % 3]))]));
  app.innerHTML = `
    <div class="title-back">${houseSVG(finished, "-590 -270 1840 1090")}</div>
    <main class="title-card">
      <h1><span>Marigold</span> <span>House</span></h1>
      <p>Match, decorate, learn, and get ready for interviews.</p>
      <button class="big-button is-huge" data-sound="yes">${state.started ? "Continue" : "Play"}</button>
      <button class="text-button" data-sound="no">${state.started ? "Continue" : "Play"} without sound</button>
    </main>
    <div class="title-cat">${catSVG("joy")}</div>`;
  app.querySelectorAll("[data-sound]").forEach((button) => button.addEventListener("click", () => {
    state.sound = button.dataset.sound === "yes";
    save();
    startSound();
    show("house");
  }));
}
