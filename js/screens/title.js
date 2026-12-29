// title.js

import { catSVG } from "../art/cat.js";
import { sceneSVG } from "../art/scene.js";
import { ROOMS } from "../data/rooms.js";
import { startSound } from "../sound.js";
import { save, state } from "../state.js";

export function titleScreen(app, show) {
  const finished = Object.fromEntries(ROOMS.garden.tasks.map((task) => [task.id, 0]));
  app.innerHTML = `
    <div class="title-back">${sceneSVG("garden", finished)}</div>
    <main class="title-card">
      <h1><span>Marigold</span> <span>House</span></h1>
      <p>Match, decorate and learn coding, trading or German.</p>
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
