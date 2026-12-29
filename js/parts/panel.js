// panel.js
// The pop-up card used everywhere. It is a real <dialog>, so the browser keeps
// the keyboard inside it.

import { sounds } from "../sound.js";

export const escapeHTML = (text) => String(text).replace(/[&<>"]/g, (sign) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]);

// Any element with data-close closes the panel. Its value goes to onClose.
export function openPanel({ title, html, className = "", closable = true, onClose = () => {} }) {
  const panel = document.createElement("dialog");
  panel.className = `panel ${className}`;
  panel.setAttribute("aria-label", title);
  panel.innerHTML = `
    <h2 class="ribbon">${title}</h2>
    ${closable ? '<button class="cross" data-close="cross" aria-label="Close">×</button>' : ""}
    <div class="panel-body">${html}</div>`;
  document.body.append(panel);

  let answer = "cross";
  panel.addEventListener("click", (event) => {
    const button = event.target.closest("[data-close]");
    if (!button) return;
    answer = button.dataset.close;
    sounds.tap();
    panel.close();
  });
  panel.addEventListener("cancel", (event) => !closable && event.preventDefault());
  panel.addEventListener("close", () => {
    panel.remove();
    onClose(answer);
  });
  panel.showModal();
  return panel;
}

// The same, but waits for the answer: const answer = await askPanel({ ... })
export const askPanel = (options) => new Promise((resolve) => openPanel({ ...options, onClose: resolve }));
