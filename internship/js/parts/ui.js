// ui.js
// Small pieces that several pages use.

import { kaiSVG } from "../../../js/art/kai.js";

export const escapeHTML = (text) => String(text ?? "").replace(/[&<>"]/g, (sign) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]);

// Only real web addresses become links.
export const safeLink = (text) => {
  const address = String(text ?? "").trim();
  if (!address) return "";
  const full = /^https?:\/\//i.test(address) ? address : `https://${address}`;
  return /^https?:\/\/[^\s/]+\.[^\s]+$/i.test(full) ? full : "";
};

// Links to other websites open in a new tab.
export const link = (url, text) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">${text}</a>`;

export const kaiSays = (text, mood = "talk") => `<div class="teacher-row kai">${kaiSVG(mood)}<p class="bubble" role="status">${text}</p></div>`;

export const niceDate = (day) => new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
